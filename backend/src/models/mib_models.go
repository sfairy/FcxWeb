// Package models —— ISMServer 逆向还原（SNMP MIB 文本解析）。
// 依据:
//   - analysis/symbols.json（pclntab 确证 models.ParseMib 符号）；
//   - analysis/schema.sql：snmp_devices_data_model（oid / name / oid_type / data_unit /
//     conversion_expression 列），说明解析产物需能直接装配为 SNMP 点位；
//   - models/protocol_models.go 的 snmpMibEntry / SnmpModelMibSave：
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
			obj := newMibObjectFromDefinition(line)
			// 定义行同行可能已带点分 OID（部分导出工具的简写形式）
			if oid := extractMibDottedOID(line); oid != "" {
				obj.OID = oid
			}
			pending = &obj
		case isMibIdentityAssignment(line):
			flush()
			obj := newMibObjectFromIdentity(line)
			if len(obj.NumericOID) == 0 && obj.OID == "" {
				continue
			}
			out = append(out, obj)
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
	for _, value := range raw {
		if len(value) > mibMaxLineLen {
			value = value[:mibMaxLineLen]
		}
		out = append(out, value)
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
	name := strings.Fields(line)
	obj := MibObject{}
	if len(name) > 0 {
		obj.Name = strings.TrimSpace(name[0])
	}
	up := strings.ToUpper(line)
	obj.Access = extractMibKeywordValue(up, "ACCESS", "READ-ONLY", "READ-WRITE", "NOT-ACCESS")
	obj.Status = extractMibKeywordValue(up, "STATUS", "current", "deprecated", "mandatory", "obsolete")
	if idx := indexUpCase(up, "SYNAX", "SYNTAX"); idx >= 0 {
		rest := strings.Fields(line[idx:])
		if len(rest) >= 2 {
			obj.Syntax = strings.Join(rest[1:minInt(3, len(rest)-1)], " ")
		}
	}
	if desc := extractMibQuoted(line); desc != "" {
		obj.Description = desc
	}
	return obj
}

// minInt 取较小值（避免引入额外依赖）
func minInt(count, count2 int) int {
	if count < count2 {
		return count
	}
	return count2
}

// isMibIdentityAssignment 判断是否为 OBJECT IDENTIFIER / NOTIFICATION-TYPE 数字赋值行
func isMibIdentityAssignment(line string) bool {
	up := strings.ToUpper(line)
	return strings.Contains(up, "OBJECT IDENTIFIER") && strings.Contains(up, "::=")
}

// newMibObjectFromIdentity 从赋值行取对象名、数字段与拼接后的点分 OID
func newMibObjectFromIdentity(line string) MibObject {
	obj := MibObject{}
	if name := strings.TrimSpace(strings.SplitN(line, "OBJECT IDENTIFIER", 2)[0]); name != "" {
		obj.Name = strings.TrimRight(strings.TrimSpace(name), "=")
	}
	obj.NumericOID = parseMibNumericList(line)
	if len(obj.NumericOID) > 0 {
		obj.OID = joinMibDigits(obj.NumericOID)
	}
	return obj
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
	for _, value := range strings.Fields(body) {
		value = strings.Trim(value, ",.")
		if value == "" {
			continue
		}
		value2, ok := parseMibDigit(value)
		if ok {
			out = append(out, value2)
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
	for _, value := range text {
		if value < '0' || value > '9' {
			return 0, false
		}
		number = number*10 + int(value-'0')
		if number > 1<<31-1 {
			return 0, false
		}
	}
	return number, true
}

// joinMibDigits 数字段 → 点分十进制（前缀去 .0，符合 SNMP 惯例）
func joinMibDigits(nums []int) string {
	parts := make([]string, 0, len(nums))
	for _, value := range nums {
		value2 := itoaMib(value)
		if len(parts) == 0 && value2 == "0" {
			continue
		}
		parts = append(parts, value2)
	}
	return strings.Join(parts, ".")
}

// itoaMib 十进制整型转串（避免为本文件引入 strconv 之外的依赖，实际复用标准库）
func itoaMib(count int) string {
	if count == 0 {
		return "0"
	}
	var buf [12]byte
	i := len(buf)
	for count > 0 && i > 0 {
		i--
		buf[i] = byte('0' + count%10)
		count /= 10
	}
	return string(buf[i:])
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
func applyMibSubClause(obj *MibObject, line string) {
	up := strings.ToUpper(line)
	switch {
	case strings.Contains(up, "SYNAX"), strings.Contains(up, "SYNTAX"):
		if obj.Syntax == "" {
			if idx := indexUpCase(up, "SYNAX", "SYNTAX"); idx >= 0 {
				rest := strings.Fields(line[idx:])
				if len(rest) >= 2 {
					obj.Syntax = strings.Join(rest[1:minInt(3, len(rest)-1)], " ")
				}
			}
		}
	case strings.Contains(up, "ACCESS"):
		if obj.Access == "" {
			obj.Access = extractMibKeywordValue(up, "ACCESS", "READ-ONLY", "READ-WRITE", "NOT-ACCESS")
		}
	case strings.Contains(up, "STATUS"):
		if obj.Status == "" {
			obj.Status = extractMibKeywordValue(up, "STATUS", "current", "deprecated", "mandatory", "obsolete")
		}
	case strings.Contains(up, "MODULE-IDENTITY"), strings.Contains(up, "MODULE-COMPLIANCE"):
		if obj.Module == "" {
			obj.Module = obj.Name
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
	for _, value := range candidates {
		if strings.HasPrefix(rest, value) {
			return value
		}
	}
	return ""
}

// extractMibDottedOID 提取行内的点分 OID（形如 1.3.6.1.2.1.1.1）
func extractMibDottedOID(line string) string {
	var best string
	for _, value := range strings.Fields(line) {
		value = strings.Trim(value, ",;")
		if !isMibDottedShape(value) {
			continue
		}
		if len(value) > len(best) {
			best = value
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
	for _, value := range objs {
		if value.OID == "" || value.Name == "" {
			continue
		}
		module := mibName
		if module == "" {
			module = value.Module
		}
		out = append(out, &SnmpDevicesDataModel{
			Name:     value.Name,
			OID:      value.OID,
			Uuid:     RandString(16),
			Auth:     "read_only",
			OidType:  module,
			Muid:     muid,
			DataUnit: value.Syntax,
		})
	}
	return out
}
