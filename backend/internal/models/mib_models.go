// Package models —— ISMServer 逆向还原（SNMP MIB 文本解析）。
// 依据:
//   - legacy/analysis/symbols.json（pclntab 确证 models.ParseMib 符号）；
//   - legacy/analysis/schema.sql：snmp_devices_data_model（oid / name / oid_type / data_unit /
//     conversion_expression 列），说明解析产物需能直接装配为 SNMP 点位；
//   - models/ProtocolModels.go 的 snmpMibEntry / SnmpModelMibSave：
//     oid_type 承载 MIB 名称、单次仅保存同一设备模型的同一 MIB。
//
// 实现推断：输入为 net-snmp 风格的 MIB 纯文本（RFC 1212 简写），需要同时识别
//   - OID 赋值行：`sysDescr OBJECT-TYPE ... 1.3.6.1.2.1.1.1`（行尾点分 OID）
//     以及 `foo OBJECT IDENTIFIER ::= { 1 3 6 }` 的 ARC/赋值形式；
//   - 文本描述行：`DESCRIFTION "A text description"` / 对象名 + 引号描述。
//
// 输出为点表描述（OID → 名称/描述/所属 MIB），供 SNMP 点位导入使用。
package models

import (
	"fcxweb/backend/internal/utils/randutil"
	"strings"
)

// mibMaxLineLen 单行长度上限：MIB 文本偶有超长 DESCRIPTION 续行，超限即截断防御
const mibMaxLineLen = 4096

// MibObject MIB 解析产出的单个对象（点表描述行）。
// 字段与 snmp_devices_data_model 的列一一对应，便于上层直接装配点位。
type MibObject struct {
	// Name 对象名（MIB 中的符号名，如 sysDescr）
	Name string
	// OID 点分十进制 OID（由赋值行的数字段还原）
	OID string
	// Description 文本描述（DESCRIPTION 子句或同行引号文本，已压缩空白）
	Description string
	// Syntax 语法/类型串（OBJECT-TYPE 后的 SYNAX 子句，如 OCTET STRING）
	Syntax string
	// Access 访问权限（READ-WRITE / READ-ONLY / NOT-ACCESS）
	Access string
	// Status 状态子句（current / deprecated / mandatory / obsolete）
	Status string
	// Module 所属 MIB 模块名（MODULE-IDENTITY / MODULE-COMPLIANCE 推导，可能为空）
	Module string
	// NumericOID 数字段序列（赋值花括号内的原始 token，供上层做父子拼接）
	NumericOID []int
}

// ParseMib 解析 SNMP MIB 文本（RFC 1212 简写形式），产出点表描述。
// 支持两类行：
//  1. OID 赋值行 —— `xxx OBJECT-TYPE` 定义（行内/后续行取点分 OID 或数字花括号）
//     与 `xxx OBJECT IDENTIFIER ::= { 1 3 6 }` 形式；
//  2. 文本描述行 —— `DESCRIFTION/DESCRIPTION "..."`、对象名后的引号文本。
//
// 解析容错：注释（`--` 开头）跳过、括号跨行拼接、未知语法忽略，
// 不因个别畸形行整体失败（真实 MIB 文件常有非标准扩展）。
func ParseMib(text string) []MibObject {
	out := make([]MibObject, 0, 64)
	if strings.TrimSpace(text) == "" {
		return out
	}
	lines := splitMibLines(text)

	// pending 为「已见对象名但尚未拿到 OID/描述」的中间态，按行序累积
	var pending *MibObject
	flush := func() {
		if pending != nil {
			if pending.OID != "" || pending.Description != "" {
				out = append(out, *pending)
			}
			pending = nil
		}
	}

	for _, line := range lines {
		line = strings.TrimSpace(line)
		if line == "" || strings.HasPrefix(line, "--") {
			continue
		}
		switch {
		case isMibObjectDefinition(line):
			flush()
			targetObject := newMibObjectFromDefinition(line)
			// 定义行同行可能已带点分 OID（部分导出工具的简写形式）
			if oid := extractMibDottedOID(line); oid != "" {
				targetObject.OID = oid
			}
			pending = &targetObject
		case isMibIdentityAssignment(line):
			flush()
			currentTargetObject := newMibObjectFromIdentity(line)
			if len(currentTargetObject.NumericOID) == 0 && currentTargetObject.OID == "" {
				continue
			}
			out = append(out, currentTargetObject)
		case isMibDescriptionLine(line):
			desc := extractMibQuoted(line)
			if desc == "" {
				continue
			}
			if pending == nil {
				// 无归属对象的游离描述：挂到匿名对象上，保留文本不丢弃
				pending = &MibObject{Name: ""}
				out = append(out, *pending)
				pending = nil
				out[len(out)-1].Description = desc
				continue
			}
			if pending.Description == "" {
				pending.Description = desc
			}
		case strings.HasSuffix(line, "}") && pending != nil:
			// 跨行的数字花括号（`::={` 与 `1 3 6 }` 分行）
			if nums := parseMibNumericList(line); len(nums) > 0 {
				pending.NumericOID = append(pending.NumericOID, nums...)
				if pending.OID == "" {
					pending.OID = joinMibDigits(pending.NumericOID)
				}
			}
		default:
			// SYNAX / ACCESS / STATUS 等子句：补充到当前对象
			if pending != nil {
				applyMibSubClause(pending, line)
			}
		}
	}
	flush()
	return out
}

// splitMibLines 按行切分并做单行长度保护
func splitMibLines(text string) []string {
	text = strings.ReplaceAll(text, "\r\n", "\n")
	raw := strings.Split(text, "\n")
	out := make([]string, 0, len(raw))
	for _, linesValue := range raw {
		if len(linesValue) > mibMaxLineLen {
			linesValue = linesValue[:mibMaxLineLen]
		}
		out = append(out, linesValue)
	}
	return out
}

// mibObjectKeywords OBJECT-TYPE 定义行的关键字（RFC 1212 简写）
var mibObjectKeywords = []string{
	"OBJECT-TYPE", "OBJECT TYPE", "NOTIFICATION-TYPE", "TRAP-TYPE",
	"GENERIC-TRAP", "NOTIFICATION GROUP",
}

// isMibObjectDefinition 判断是否为对象/通知定义行
func isMibObjectDefinition(line string) bool {
	up := strings.ToUpper(line)
	for _, kw := range mibObjectKeywords {
		if strings.Contains(up, kw) {
			return true
		}
	}
	return false
}

// newMibObjectFromDefinition 从定义行取对象名（关键字之前的首个 token）
func newMibObjectFromDefinition(line string) MibObject {
	definitionName := strings.Fields(line)
	mibObject := MibObject{}
	if len(definitionName) > 0 {
		mibObject.Name = strings.TrimSpace(definitionName[0])
	}
	up := strings.ToUpper(line)
	mibObject.Access = extractMibKeywordValue(up, "ACCESS", "READ-ONLY", "READ-WRITE", "NOT-ACCESS")
	mibObject.Status = extractMibKeywordValue(up, "STATUS", "current", "deprecated", "mandatory", "obsolete")
	if definitionIndex := indexUpCase(up, "SYNAX", "SYNTAX"); definitionIndex >= 0 {
		rest := strings.Fields(line[definitionIndex:])
		if len(rest) >= 2 {
			mibObject.Syntax = strings.Join(rest[1:minInt(3, len(rest)-1)], " ")
		}
	}
	if desc := extractMibQuoted(line); desc != "" {
		mibObject.Description = desc
	}
	return mibObject
}

// minInt 取较小值（避免引入额外依赖）
func minInt(count, currentCount int) int {
	if count < currentCount {
		return count
	}
	return currentCount
}

// isMibIdentityAssignment 判断是否为 OBJECT IDENTIFIER / NOTIFICATION-TYPE 数字赋值行
func isMibIdentityAssignment(line string) bool {
	up := strings.ToUpper(line)
	return strings.Contains(up, "OBJECT IDENTIFIER") && strings.Contains(up, "::=")
}

// newMibObjectFromIdentity 从赋值行取对象名、数字段与拼接后的点分 OID
func newMibObjectFromIdentity(line string) MibObject {
	mibObject := MibObject{}
	if identityName := strings.TrimSpace(strings.SplitN(line, "OBJECT IDENTIFIER", 2)[0]); identityName != "" {
		mibObject.Name = strings.TrimRight(strings.TrimSpace(identityName), "=")
	}
	mibObject.NumericOID = parseMibNumericList(line)
	if len(mibObject.NumericOID) > 0 {
		mibObject.OID = joinMibDigits(mibObject.NumericOID)
	}
	return mibObject
}

// parseMibNumericList 提取行内花括号（或全部）数字 token 序列
func parseMibNumericList(line string) []int {
	body := line
	if start := strings.Index(body, "{"); start >= 0 {
		body = body[start+1:]
	}
	if end := strings.Index(body, "}"); end >= 0 {
		body = body[:end]
	}
	var out []int
	for _, numericValue := range strings.Fields(body) {
		numericValue = strings.Trim(numericValue, ",.")
		if numericValue == "" {
			continue
		}
		currentNumericValue, ok := parseMibDigit(numericValue)
		if ok {
			out = append(out, currentNumericValue)
		}
	}
	return out
}

// parseMibDigit 解析纯数字 token（非数字返回 ok=false）
func parseMibDigit(text string) (int, bool) {
	if text == "" {
		return 0, false
	}
	number := 0
	for _, digitValue := range text {
		if digitValue < '0' || digitValue > '9' {
			return 0, false
		}
		number = number*10 + int(digitValue-'0')
		if number > 1<<31-1 {
			return 0, false
		}
	}
	return number, true
}

// joinMibDigits 数字段 → 点分十进制（前缀去 .0，符合 SNMP 惯例）
func joinMibDigits(nums []int) string {
	parts := make([]string, 0, len(nums))
	for _, digitsValue := range nums {
		currentDigitsValue := itoaMib(digitsValue)
		if len(parts) == 0 && currentDigitsValue == "0" {
			continue
		}
		parts = append(parts, currentDigitsValue)
	}
	return strings.Join(parts, ".")
}

// itoaMib 十进制整型转串（避免为本文件引入 strconv 之外的依赖，实际复用标准库）
func itoaMib(count int) string {
	if count == 0 {
		return "0"
	}
	var payloadBuffer [12]byte
	i := len(payloadBuffer)
	for count > 0 && i > 0 {
		i--
		payloadBuffer[i] = byte('0' + count%10)
		count /= 10
	}
	return string(payloadBuffer[i:])
}

// isMibDescriptionLine 判断是否为文本描述行
func isMibDescriptionLine(line string) bool {
	up := strings.ToUpper(line)
	return strings.Contains(up, "DESCRIPTION") && strings.Contains(line, "\"")
}

// extractMibQuoted 提取首个双引号内的文本
func extractMibQuoted(line string) string {
	start := strings.Index(line, "\"")
	if start < 0 {
		return ""
	}
	rest := line[start+1:]
	end := strings.Index(rest, "\"")
	if end < 0 {
		return ""
	}
	return strings.Join(strings.Fields(rest[:end]), " ")
}

// applyMibSubClause 将 SYNAX/ACCESS/STATUS 等子句补充到当前对象
func applyMibSubClause(mibObject *MibObject, line string) {
	up := strings.ToUpper(line)
	switch {
	case strings.Contains(up, "SYNAX"), strings.Contains(up, "SYNTAX"):
		if mibObject.Syntax == "" {
			if clauseIndex := indexUpCase(up, "SYNAX", "SYNTAX"); clauseIndex >= 0 {
				rest := strings.Fields(line[clauseIndex:])
				if len(rest) >= 2 {
					mibObject.Syntax = strings.Join(rest[1:minInt(3, len(rest)-1)], " ")
				}
			}
		}
	case strings.Contains(up, "ACCESS"):
		if mibObject.Access == "" {
			mibObject.Access = extractMibKeywordValue(up, "ACCESS", "READ-ONLY", "READ-WRITE", "NOT-ACCESS")
		}
	case strings.Contains(up, "STATUS"):
		if mibObject.Status == "" {
			mibObject.Status = extractMibKeywordValue(up, "STATUS", "current", "deprecated", "mandatory", "obsolete")
		}
	case strings.Contains(up, "MODULE-IDENTITY"), strings.Contains(up, "MODULE-COMPLIANCE"):
		if mibObject.Module == "" {
			mibObject.Module = mibObject.Name
		}
	}
}

// indexUpCase 在已转大写的行中查找首个命中的关键字（支持多种拼写）
func indexUpCase(up string, keywords ...string) int {
	best := -1
	for _, kw := range keywords {
		if i := strings.Index(up, kw); i >= 0 && (best < 0 || i < best) {
			best = i
		}
	}
	return best
}

// extractMibKeywordValue 取「关键字 值」中的值（值需在候选集合内，大小写不敏感）
func extractMibKeywordValue(up, keyword string, candidates ...string) string {
	i := strings.Index(up, keyword)
	if i < 0 {
		return ""
	}
	rest := strings.ToUpper(strings.TrimSpace(up[i+len(keyword):]))
	for _, keywordValue := range candidates {
		if strings.HasPrefix(rest, keywordValue) {
			return keywordValue
		}
	}
	return ""
}

// extractMibDottedOID 提取行内的点分 OID（形如 1.3.6.1.2.1.1.1）
func extractMibDottedOID(line string) string {
	var best string
	for _, oidValue := range strings.Fields(line) {
		oidValue = strings.Trim(oidValue, ",;")
		if !isMibDottedShape(oidValue) {
			continue
		}
		if len(oidValue) > len(best) {
			best = oidValue
		}
	}
	return best
}

// isMibDottedShape 判断是否为「数字.数字...」形态（至少两段）
func isMibDottedShape(text string) bool {
	if !strings.Contains(text, ".") {
		return false
	}
	for _, part := range strings.Split(text, ".") {
		if _, ok := parseMibDigit(part); !ok {
			return false
		}
	}
	return true
}

// MibObjectsToPoints 将 MIB 解析产物装配为 SNMP 点位（oid_type 归组为 MIB 名称）。
// 供 SnmpModelMibSave 直接落库；仅保留同时具备 OID 与名称的条目。
func MibObjectsToPoints(muid, mibName string, objs []MibObject) []*SnmpDevicesDataModel {
	out := make([]*SnmpDevicesDataModel, 0, len(objs))
	for _, pointsValue := range objs {
		if pointsValue.OID == "" || pointsValue.Name == "" {
			continue
		}
		module := mibName
		if module == "" {
			module = pointsValue.Module
		}
		out = append(out, &SnmpDevicesDataModel{
			Name:     pointsValue.Name,
			OID:      pointsValue.OID,
			Uuid:     randutil.RandString(16),
			Auth:     "read_only",
			OidType:  module,
			Muid:     muid,
			DataUnit: pointsValue.Syntax,
		})
	}
	return out
}
