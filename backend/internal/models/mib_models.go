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

// pending 为「已见对象名但尚未拿到 OID/描述」的中间态，按行序累积

// 定义行同行可能已带点分 OID（部分导出工具的简写形式）

// 无归属对象的游离描述：挂到匿名对象上，保留文本不丢弃

// 跨行的数字花括号（`::={` 与 `1 3 6 }` 分行）

// SYNAX / ACCESS / STATUS 等子句：补充到当前对象

// splitMibLines 按行切分并做单行长度保护

// mibObjectKeywords OBJECT-TYPE 定义行的关键字（RFC 1212 简写）
var mibObjectKeywords = []string{
	"OBJECT-TYPE", "OBJECT TYPE", "NOTIFICATION-TYPE", "TRAP-TYPE",
	"GENERIC-TRAP", "NOTIFICATION GROUP",
}

// isMibObjectDefinition 判断是否为对象/通知定义行

// newMibObjectFromDefinition 从定义行取对象名（关键字之前的首个 token）

// minInt 取较小值（避免引入额外依赖）

// isMibIdentityAssignment 判断是否为 OBJECT IDENTIFIER / NOTIFICATION-TYPE 数字赋值行

// newMibObjectFromIdentity 从赋值行取对象名、数字段与拼接后的点分 OID

// parseMibNumericList 提取行内花括号（或全部）数字 token 序列

// parseMibDigit 解析纯数字 token（非数字返回 ok=false）

// joinMibDigits 数字段 → 点分十进制（前缀去 .0，符合 SNMP 惯例）

// itoaMib 十进制整型转串（避免为本文件引入 strconv 之外的依赖，实际复用标准库）

// isMibDescriptionLine 判断是否为文本描述行

// extractMibQuoted 提取首个双引号内的文本

// applyMibSubClause 将 SYNAX/ACCESS/STATUS 等子句补充到当前对象

// indexUpCase 在已转大写的行中查找首个命中的关键字（支持多种拼写）

// extractMibKeywordValue 取「关键字 值」中的值（值需在候选集合内，大小写不敏感）

// extractMibDottedOID 提取行内的点分 OID（形如 1.3.6.1.2.1.1.1）

// isMibDottedShape 判断是否为「数字.数字...」形态（至少两段）

// MibObjectsToPoints 将 MIB 解析产物装配为 SNMP 点位（oid_type 归组为 MIB 名称）。
// 供 SnmpModelMibSave 直接落库；仅保留同时具备 OID 与名称的条目。
