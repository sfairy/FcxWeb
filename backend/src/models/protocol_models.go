// Package models —— ISMServer 逆向还原。
// 本文件还原各工业协议设备的「数据模型 / 节点（点表）/ 数据类型 / 认证」CRUD 族，
// 依据 analysis/symbols.json（pclntab 符号名；函数名与包名二进制确证）。
//
// 实现要点：
//   - 用泛型 + protoPointCfg 协议元数据表统一各协议的点位增删改查，避免上百份重复；
//   - 各协议真实语义（Modbus 寄存器/功能码/字节序、IEC104 ASDU、IEC61850 LD/LN/DO、
//     国标 CN/COD/R 数据项、BACnet Object/Instance、OPC UA NodeId 命名空间、
//     Fins/EthernetIP/COMLI/SimS7 字位寻址与占用字数）由描述符与专用辅助函数体现；
//   - 设备与分区（zone）相关写入统一走 GORM 事务，保证 devices_model /
//     monitor_list / device_real_data 多表一致。
package models

import (
	"errors"
	"fmt"
	"reflect"
	"sort"
	"strconv"
	"strings"
	"time"

	"gorm.io/gorm"
)

// ==================== 实时数据类型 / 认证编码 ====================

const (
	realTypeBool   = 0 // 布尔 / 单线圈
	realTypeInt16  = 1
	realTypeUint16 = 2
	realTypeInt32  = 3
	realTypeUint32 = 4
	realTypeInt64  = 5
	realTypeFloat  = 6 // 单精度
	realTypeDouble = 7 // 双精度
	realTypeString = 8
)

const (
	authRead      = 0
	authWrite     = 1
	authReadWrite = 2
	authReadOnly  = 3 // 只读且不参与下发
	authUnknown   = -1
)

// protoDataTypeAliases 数据类型别名 → 编码。覆盖前端/组态软件常见写法。
var protoDataTypeAliases = map[string]int{
	"bool": realTypeBool, "bit": realTypeBool, "boolean": realTypeBool, "digital": realTypeBool,
	"int16": realTypeInt16, "short": realTypeInt16, "int": realTypeInt16, "word_s": realTypeInt16,
	"uint16": realTypeUint16, "word": realTypeUint16, "uint": realTypeUint16,
	"int32": realTypeInt32, "dint": realTypeInt32, "long": realTypeInt32,
	"uint32": realTypeUint32, "dword": realTypeUint32,
	"int64": realTypeInt64, "lint": realTypeInt64, "qword": realTypeInt64,
	"float": realTypeFloat, "float32": realTypeFloat, "real": realTypeFloat, "single": realTypeFloat,
	"double": realTypeDouble, "float64": realTypeDouble, "lreal": realTypeDouble,
	"string": realTypeString, "str": realTypeString, "text": realTypeString,
}

// protoAuthAliases 认证（读写权限）别名 → 编码
var protoAuthAliases = map[string]int{
	"r": authRead, "read": authRead, "read_only": authRead, "readonly": authRead, "ro": authRead,
	"w": authWrite, "write": authWrite, "write_only": authWrite, "writeonly": authWrite, "wo": authWrite,
	"rw": authReadWrite, "readwrite": authReadWrite, "read_write": authReadWrite, "r_w": authReadWrite,
	"wr": authReadWrite, "none": authReadOnly, "disable": authReadOnly, "disabled": authReadOnly,
}

// protoDataTypeName 数据类型编码 → 规范名称
func protoDataTypeName(count int) string {
	switch count {
	case realTypeBool:
		return "bool"
	case realTypeInt16:
		return "int16"
	case realTypeUint16:
		return "uint16"
	case realTypeInt32:
		return "int32"
	case realTypeUint32:
		return "uint32"
	case realTypeInt64:
		return "int64"
	case realTypeFloat:
		return "float32"
	case realTypeDouble:
		return "float64"
	case realTypeString:
		return "string"
	default:
		return "unknown"
	}
}

// realDataTypeWidth 数据类型占用位数（bit）；字符串/未知返回 0
func realDataTypeWidth(count int) int {
	switch count {
	case realTypeBool:
		return 1
	case realTypeInt16, realTypeUint16:
		return 16
	case realTypeInt32, realTypeUint32, realTypeFloat:
		return 32
	case realTypeInt64, realTypeDouble:
		return 64
	}
	return 0
}

// protoAuthName 认证编码 → 规范名称
func protoAuthName(count int) string {
	switch count {
	case authRead:
		return "read"
	case authWrite:
		return "write"
	case authReadWrite:
		return "read_write"
	case authReadOnly:
		return "read_only"
	default:
		return "unknown"
	}
}

// protoTypeCode 数据类型字符串 → 编码
func protoTypeCode(text string) (int, bool) {
	item, ok := protoDataTypeAliases[protoAliasToken(text)]
	return item, ok
}

// protoAuthCode 认证值（int 或 string）→ 编码
func protoAuthCode(value interface{}) int {
	switch value2 := value.(type) {
	case nil:
		return authUnknown
	case int:
		return value2
	case int64:
		return int(value2)
	case string:
		if number, err := strconv.Atoi(strings.TrimSpace(value2)); err == nil {
			return number
		}
		item, ok := protoAuthAliases[protoAliasToken(value2)]
		if ok {
			return item
		}
	}
	return authUnknown
}

// protoAliasToken 归一化别名 token：去空白、转小写、去下划线/连字符，
// 使 "READ_WRITE" / "read write" / "readwrite" 折叠为同一 token。
func protoAliasToken(text string) string {
	text = strings.ToLower(strings.TrimSpace(text))
	text = strings.ReplaceAll(text, "_", "")
	text = strings.ReplaceAll(text, "-", "")
	text = strings.ReplaceAll(text, " ", "")
	return text
}

// ==================== 通用归一化 / 校验原语 ====================

// protoValidateConversion 校验转换表达式：空值合法；
// 否则必须为纯常量算式（数字、四则运算、括号、小数点、百分号），禁止分号/引号/注释。
func protoValidateConversion(expr string) error {
	text := strings.TrimSpace(expr)
	if text == "" {
		return nil
	}
	depth := 0
	for i := 0; i < len(text); i++ {
		switch item := text[i]; {
		case item >= '0' && item <= '9', item == '.', item == '%', item == '+', item == '-', item == '*', item == '/', item == ' ':
		case item == '(':
			depth++
		case item == ')':
			depth--
			if depth < 0 {
				return fmt.Errorf("conversion_expression: 括号不匹配 %q", expr)
			}
		default:
			return fmt.Errorf("conversion_expression: 含非法字符 %q（仅允许常量算式）", string(item))
		}
	}
	if depth != 0 {
		return fmt.Errorf("conversion_expression: 括号不匹配 %q", expr)
	}
	return nil
}

// protoByteOrderAliases Modbus / 通用字节序别名表 → ABCD/CDAB/BADC/DCBA
var protoByteOrderAliases = map[string]string{
	"abcd": "ABCD", "big": "ABCD", "bigendian": "ABCD", "hi_lo": "ABCD", "normal": "ABCD", "": "ABCD",
	"cdab": "CDAB", "badc": "BADC", "dcba": "DCBA",
	"swap": "CDAB", "wordswap": "CDAB", "swapped": "CDAB", "little": "DCBA", "littleendian": "DCBA",
	"low_hi": "DCBA",
}

// protoNormalizeByteOrder 归一化字节序；非法返回 ok=false
func protoNormalizeByteOrder(text string) (string, bool) {
	value := protoAliasToken(text)
	item, ok := protoByteOrderAliases[value]
	return item, ok
}

// protoWordOrderAliases Fins / COMLI 字序别名 → low/high
var protoWordOrderAliases = map[string]string{
	"low": "low", "lo": "low", "little": "low", "lower": "low", "0": "low", "normal": "low", "": "low",
	"high": "high", "hi": "high", "big": "high", "upper": "high", "1": "high", "swap": "high", "swapped": "high",
}

// protoNormalizeWordOrder 归一化字序（Fins WordOrder / BytePosition）
func protoNormalizeWordOrder(text string) (string, bool) {
	item, ok := protoWordOrderAliases[protoAliasToken(text)]
	return item, ok
}

// protoNormalizeID 归一化「前缀 + 十进制」标识（如 "W0001"、"0x0010"）→ 纯十进制字符串
func protoNormalizeID(text string) string {
	text2 := strings.TrimSpace(strings.ReplaceAll(text, " ", ""))
	if text2 == "" {
		return text2
	}
	i := 0
	for i < len(text2) && !(text2[i] >= '0' && text2[i] <= '9') {
		i++
	}
	prefix, digits := text2[:i], text2[i:]
	if digits == "" {
		return text2
	}
	if len(prefix) == 2 && prefix[0] == '0' && (prefix[1] == 'x' || prefix[1] == 'X') {
		if number, err := strconv.ParseInt(digits, 16, 64); err == nil {
			return strconv.FormatInt(number, 10)
		}
		return text2
	}
	if number2, err := strconv.ParseInt(digits, 10, 64); err == nil {
		return strconv.FormatInt(number2, 10)
	}
	return text2
}

// protoNormalizeHexID 归一化十六进制数据标识（DLT645 DI / CJT188 数据标识）：大写去分隔符
func protoNormalizeHexID(text string) string {
	text2 := strings.ToUpper(strings.TrimSpace(text))
	text2 = strings.ReplaceAll(text2, " ", "")
	text2 = strings.ReplaceAll(text2, "-", "")
	text2 = strings.ReplaceAll(text2, "_", "")
	if i := strings.Index(text2, "0X"); i == 0 {
		text2 = text2[2:]
	}
	return text2
}

func protoIsHex(text string) bool {
	if text == "" {
		return false
	}
	for i := 0; i < len(text); i++ {
		item := text[i]
		if (item >= '0' && item <= '9') || (item >= 'a' && item <= 'f') || (item >= 'A' && item <= 'F') {
			continue
		}
		return false
	}
	return true
}

// ==================== 反射工具：按 gorm 列名读写字段 ====================

// protoFieldByColumn 按 gorm column 标签定位字段
func protoFieldByColumn(value interface{}, column string) (reflect.Value, bool) {
	rv := reflect.ValueOf(value)
	for rv.Kind() == reflect.Ptr {
		if rv.IsNil() {
			return reflect.Value{}, false
		}
		rv = rv.Elem()
	}
	if rv.Kind() != reflect.Struct {
		return reflect.Value{}, false
	}
	rt := rv.Type()
	for i := 0; i < rt.NumField(); i++ {
		tag := rt.Field(i).Tag.Get("gorm")
		for _, part := range strings.Split(tag, ";") {
			kv := strings.SplitN(part, ":", 2)
			if len(kv) == 2 && kv[0] == "column" && kv[1] == column {
				return rv.Field(i), true
			}
		}
	}
	return reflect.Value{}, false
}

// protoColumnString 读取字符串列
func protoColumnString(value interface{}, column string) (string, bool) {
	fv, ok := protoFieldByColumn(value, column)
	if !ok {
		return "", false
	}
	if fv.Kind() == reflect.String {
		return fv.String(), true
	}
	return "", false
}

// protoColumnInt 读取整型列
func protoColumnInt(value interface{}, column string) (int, bool) {
	fv, ok := protoFieldByColumn(value, column)
	if !ok {
		return 0, false
	}
	switch fv.Kind() {
	case reflect.Int, reflect.Int8, reflect.Int16, reflect.Int32, reflect.Int64:
		return int(fv.Int()), true
	case reflect.Uint, reflect.Uint8, reflect.Uint16, reflect.Uint32, reflect.Uint64:
		return int(fv.Uint()), true
	}
	return 0, false
}

// protoSetColumnString 写字符串列；返回是否成功
func protoSetColumnString(value interface{}, column, val string) bool {
	fv, ok := protoFieldByColumn(value, column)
	if !ok || fv.Kind() != reflect.String || !fv.CanSet() {
		return false
	}
	fv.SetString(val)
	return true
}

// protoSetColumnInt 写整型列
func protoSetColumnInt(value interface{}, column string, val int) bool {
	fv, ok := protoFieldByColumn(value, column)
	if !ok {
		return false
	}
	switch fv.Kind() {
	case reflect.Int, reflect.Int8, reflect.Int16, reflect.Int32, reflect.Int64:
		if fv.CanSet() {
			fv.SetInt(int64(val))
			return true
		}
	case reflect.Uint, reflect.Uint8, reflect.Uint16, reflect.Uint32, reflect.Uint64:
		if fv.CanSet() && val >= 0 {
			fv.SetUint(uint64(val))
			return true
		}
	}
	return false
}

// protoHasColumn 判断结构体是否含该列
func protoHasColumn(value interface{}, column string) bool {
	_, ok := protoFieldByColumn(value, column)
	return ok
}

// protoEnsureUUID 若 uuid 列为空则补齐（用于点位/分组落库前）
func protoEnsureUUID(value interface{}) {
	if value2, ok := protoColumnString(value, "uuid"); ok && value2 == "" {
		_ = protoSetColumnString(value, "uuid", RandString(16))
	}
}

// protoTrimName 归一化 name：去首尾空白 + 折叠连续空格
func protoTrimName(value interface{}) bool {
	value2, ok := protoColumnString(value, "name")
	if !ok {
		return false
	}
	fields := strings.Fields(value2)
	return protoSetColumnString(value, "name", strings.Join(fields, " "))
}

// ==================== 协议元数据（点表校验配置） ====================

// protoPointCfg 描述一个协议点表的列与取值域，供泛型校验器使用。
type protoPointCfg struct {
	proto     string            // 协议名（错误信息前缀）
	types     map[int]bool      // 合法实时数据类型集合
	byteOrder map[string]string // 字节序/字序列 → 规范值（nil 表示该协议无字节序列）
	bitColumn bool              // 是否含 bit 列（位寻址协议）
	addrCol   string            // 主寻址列名（用于范围校验提示）
}

func protoTypeSet(list ...int) map[int]bool {
	mapping := make(map[int]bool, len(list))
	for _, value := range list {
		mapping[value] = true
	}
	return mapping
}

var (
	protoRegTypes  = protoTypeSet(realTypeBool, realTypeInt16, realTypeUint16, realTypeInt32, realTypeUint32, realTypeInt64, realTypeFloat, realTypeDouble)
	protoIntTypes  = protoTypeSet(realTypeInt16, realTypeUint16, realTypeInt32, realTypeUint32, realTypeInt64, realTypeFloat, realTypeDouble)
	protoFullTypes = protoTypeSet(realTypeBool, realTypeInt16, realTypeUint16, realTypeInt32, realTypeUint32, realTypeInt64, realTypeFloat, realTypeDouble, realTypeString)
	protoSlTypes   = protoTypeSet(realTypeInt16, realTypeUint16, realTypeInt32, realTypeUint32, realTypeInt64, realTypeFloat)
	protoFinsTypes = protoTypeSet(realTypeBool, realTypeInt16, realTypeUint16, realTypeInt32, realTypeUint32, realTypeInt64, realTypeFloat, realTypeString)
)

var (
	cfgModbus = protoPointCfg{proto: "Modbus", types: protoRegTypes, byteOrder: protoByteOrderAliases, addrCol: "register_address"}
	cfgIec104 = protoPointCfg{proto: "IEC104", types: protoRegTypes, addrCol: "data_point"}
	cfgIec61  = protoPointCfg{proto: "IEC61850", types: protoFullTypes, addrCol: "nodeid"}
	cfgHj212  = protoPointCfg{proto: "HJ212", types: protoIntTypes, addrCol: "encode_id"}
	cfgCjt188 = protoPointCfg{proto: "CJT188", types: protoIntTypes, addrCol: "data_identification"}
	cfgDlt645 = protoPointCfg{proto: "DLT645", types: protoIntTypes, addrCol: "data_identification"}
	cfgBacnet = protoPointCfg{proto: "BACnet", types: protoRegTypes, addrCol: "bacnet_address"}
	cfgMqtt   = protoPointCfg{proto: "MQTT", types: protoFullTypes, addrCol: "identifier"}
	cfgOpcua  = protoPointCfg{proto: "OPC UA", types: protoFullTypes, addrCol: "nodeid"}
	cfgSnmp   = protoPointCfg{proto: "SNMP", types: protoIntTypes, addrCol: "oid"}
	cfgSimS7  = protoPointCfg{proto: "SimS7", types: protoFinsTypes, addrCol: "db_offset"}
	cfgSl651  = protoPointCfg{proto: "SL651", types: protoSlTypes, addrCol: "identifier"}
	cfgRest   = protoPointCfg{proto: "RESTFul", types: protoFullTypes, addrCol: "nodeid"}
	cfgVirt   = protoPointCfg{proto: "VirtualDevice", types: protoFullTypes, addrCol: "nodeid"}
	cfgComli  = protoPointCfg{
		proto: "COMLI", types: protoFullTypes,
		byteOrder: map[string]string{
			"abcd": "ABCD", "big": "ABCD", "bigendian": "ABCD", "": "ABCD", "normal": "ABCD",
			"cdab": "CDAB", "badc": "BADC", "dcba": "DCBA", "swap": "CDAB", "little": "DCBA", "littleendian": "DCBA",
		},
		bitColumn: true, addrCol: "address",
	}
	cfgEthernetIP = protoPointCfg{proto: "EthernetIP", types: protoFullTypes, addrCol: "tag_name"}
	cfgFins       = protoPointCfg{
		proto: "Fins", types: protoFinsTypes,
		byteOrder: map[string]string{
			"low": "low", "lo": "low", "little": "low", "lower": "low", "0": "low", "": "low", "normal": "low",
			"high": "high", "hi": "high", "big": "high", "upper": "high", "1": "high", "swap": "high",
		},
		bitColumn: true, addrCol: "address",
	}
)

// protoPointValidate 按协议元数据校验点位：名称、数据类型、认证、转换表达式、字节序。
// 返回归一化后的字节序（协议无字节序列时返回空串）。
func protoPointValidate(cfg protoPointCfg, value interface{}) (string, error) {
	if value == nil {
		return "", errors.New(cfg.proto + ": 点位为空")
	}
	if value2, ok := protoColumnString(value, "name"); ok {
		if strings.TrimSpace(value2) == "" {
			return "", errors.New(cfg.proto + ": name 不能为空")
		}
	}
	if protoHasColumn(value, "type") {
		if value3, _ := protoColumnString(value, "type"); value3 != "" || protoHasColumn(value, "oid_type") {
			code, ok := protoTypeCode(value3)
			if !ok {
				return "", fmt.Errorf("%s: 非法数据类型 %q", cfg.proto, value3)
			}
			if !cfg.types[code] {
				return "", fmt.Errorf("%s: 数据类型 %q 不适用于该协议", cfg.proto, value3)
			}
		}
	}
	if protoHasColumn(value, "auth") {
		if av, ok := protoFieldByColumn(value, "auth"); ok {
			if av.Kind() == reflect.String {
				raw := av.String()
				if strings.TrimSpace(raw) != "" {
					code := protoAuthCode(raw)
					if code == authUnknown {
						return "", fmt.Errorf("%s: 非法认证值 %q", cfg.proto, raw)
					}
				}
			}
		}
	}
	if value4, ok := protoColumnString(value, "conversion_expression"); ok {
		if err := protoValidateConversion(value4); err != nil {
			return "", fmt.Errorf("%s: %w", cfg.proto, err)
		}
	}
	if len(cfg.byteOrder) == 0 {
		return "", nil
	}
	col := ""
	if _, ok := protoColumnString(value, "byte_order"); ok {
		col = "byte_order"
	} else if _, ok := protoColumnString(value, "endian"); ok {
		col = "endian"
	} else if _, ok := protoColumnString(value, "word_order"); ok {
		col = "word_order"
	}
	if col == "" {
		return "", nil
	}
	raw, _ := protoColumnString(value, col)
	if raw == "" {
		return "", nil
	}
	norm, ok := cfg.byteOrder[protoAliasToken(raw)]
	if !ok {
		return "", fmt.Errorf("%s: 非法字节序/字序 %q", cfg.proto, raw)
	}
	return norm, nil
}

// protoPointNormalize 归一化点位字节序/字序列（就地写回）
func protoPointNormalize(cfg protoPointCfg, value interface{}) error {
	norm, err := protoPointValidate(cfg, value)
	if err != nil {
		return err
	}
	if norm == "" {
		return nil
	}
	for _, col := range []string{"byte_order", "endian", "word_order"} {
		if protoHasColumn(value, col) {
			if value2, ok := protoColumnString(value, col); ok && value2 != "" {
				protoSetColumnString(value, col, norm)
			}
		}
	}
	_ = protoTrimName(value)
	protoEnsureUUID(value)
	return nil
}

// protoCheckBitTag 校验位号：位寻址协议 bit 必须在 0..15
func protoCheckBitTag(cfg protoPointCfg, value interface{}) error {
	if !cfg.bitColumn || !protoHasColumn(value, "bit") {
		return nil
	}
	bit, _ := protoColumnInt(value, "bit")
	if bit < 0 || bit > 15 {
		return fmt.Errorf("%s: bit 越界（%d，合法 0..15）", cfg.proto, bit)
	}
	return nil
}

// ==================== 泛型点位 CRUD ====================

// protoRowAdd 归一化并新增一行点表记录
func protoRowAdd[T any](data *T, cfg protoPointCfg) error {
	if data == nil {
		return errors.New(cfg.proto + ": 点位为空")
	}
	if err := protoPointNormalize(cfg, data); err != nil {
		return err
	}
	if err := protoCheckBitTag(cfg, data); err != nil {
		return err
	}
	return ensureDB().Create(data).Error
}

// protoRowsAdd 批量新增（同一设备数据模型）
func protoRowsAdd[T any](list []*T, cfg protoPointCfg) error {
	if len(list) == 0 {
		return errors.New(cfg.proto + ": 数据模型无点位")
	}
	for _, value := range list {
		if value == nil {
			return errors.New(cfg.proto + ": 数据模型含空点位")
		}
		if err := protoPointNormalize(cfg, value); err != nil {
			return err
		}
		if err := protoCheckBitTag(cfg, value); err != nil {
			return err
		}
	}
	return ensureDB().Create(list).Error
}

// protoRowEdit 按主键更新一行点表记录（先取原值再覆盖保存）
func protoRowEdit[T any](id interface{}, data *T, cfg protoPointCfg) error {
	if data == nil {
		return errors.New(cfg.proto + ": 点位为空")
	}
	var old T
	db := ensureDB()
	if err := db.Where("id = ?", id).First(&old).Error; err != nil {
		return err
	}
	if err := protoPointNormalize(cfg, data); err != nil {
		return err
	}
	if err := protoCheckBitTag(cfg, data); err != nil {
		return err
	}
	// 未显式指定 uuid/muid 时沿用原值，避免破坏外部引用
	if value, _ := protoColumnString(data, "uuid"); value == "" {
		if value2, ok := protoColumnString(&old, "uuid"); ok {
			protoSetColumnString(data, "uuid", value2)
		}
	}
	if value3, _ := protoColumnString(data, "muid"); value3 == "" {
		if value4, ok := protoColumnString(&old, "muid"); ok {
			protoSetColumnString(data, "muid", value4)
		}
	}
	return db.Save(data).Error
}

// protoRowDel 按主键删除一行，并级联清理其 device_real_data（按 model_data_uuid）
func protoRowDel[T any](id interface{}) error {
	var row T
	db := ensureDB()
	if err := db.Where("id = ?", id).First(&row).Error; err != nil {
		return err
	}
	uuid, ok := protoColumnString(&row, "uuid")
	if !ok || uuid == "" {
		return db.Delete(&row).Error
	}
	return db.Transaction(func(tx *gorm.DB) error {
		if err := tx.Where("model_data_uuid = ?", uuid).Delete(&DeviceRealData{}).Error; err != nil {
			return err
		}
		return tx.Delete(&row).Error
	})
}

// protoRowsList 分页查询点表（filters 可含 muid/name 模糊匹配等）
func protoRowsList[T any](page, size int, filters map[string]interface{}) ([]*T, int64, error) {
	var list []*T
	var total int64
	tx := applyFilters(ensureDB().Model(new(T)), filters)
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// protoDelByMuid 按设备模型 uuid（muid）批量删除点位并清理实时数据
func protoDelByMuid[T any](muid string) error {
	if muid == "" {
		return errors.New("muid 不能为空")
	}
	var uuids []string
	if err := ensureDB().Model(new(T)).Where("muid = ?", muid).Pluck("uuid", &uuids).Error; err != nil {
		return err
	}
	return ensureDB().Transaction(func(tx *gorm.DB) error {
		if len(uuids) > 0 {
			if err := tx.Where("model_data_uuid IN ?", uuids).Delete(&DeviceRealData{}).Error; err != nil {
				return err
			}
		}
		return tx.Where("muid = ?", muid).Delete(new(T)).Error
	})
}

// protoRowDelByColumns 按列条件删除一行点表记录，并级联清理其 device_real_data
func protoRowDelByColumns[T any](columns map[string]interface{}) error {
	var row T
	db := ensureDB()
	value := db.Model(new(T))
	for key, value2 := range columns {
		value = value.Where(key+" = ?", value2)
	}
	if err := value.First(&row).Error; err != nil {
		return err
	}
	uuid, ok := protoColumnString(&row, "uuid")
	if !ok || uuid == "" {
		return db.Delete(&row).Error
	}
	return db.Transaction(func(tx *gorm.DB) error {
		if err := tx.Where("model_data_uuid = ?", uuid).Delete(&DeviceRealData{}).Error; err != nil {
			return err
		}
		return tx.Delete(&row).Error
	})
}

// protoMuidList 按 muid + 关键字分页查询点位
func protoMuidList[T any](page, size int, muid, keyword string) ([]*T, int64, error) {
	filters := map[string]interface{}{}
	if muid != "" {
		filters["muid"] = muid
	}
	if keyword != "" {
		filters["name"] = "~" + keyword
	}
	return protoRowsList[T](page, size, filters)
}

// ==================== 认证值 / 实时数据类型描述符 ====================

// protoAuthValue 解析并归一化认证（读写权限）：返回规范名与编码。
// 供各协议 `<Proto>AuthValue` 使用——错误信息带协议前缀，取值域各协议不同。
func protoAuthValue(cfg protoPointCfg, value interface{}) (string, int, error) {
	code := protoAuthCode(value)
	if code == authUnknown {
		return "", authUnknown, fmt.Errorf("%s: 无法识别的认证值 %v", cfg.proto, value)
	}
	switch code {
	case authRead, authWrite, authReadWrite, authReadOnly:
		return protoAuthName(code), code, nil
	default:
		return "", authUnknown, fmt.Errorf("%s: 认证值 %d 越界", cfg.proto, code)
	}
}

// protoRealDataType 归一化实时数据类型：返回规范名、编码、占用位数。
func protoRealDataType(cfg protoPointCfg, value interface{}) (string, int, int, error) {
	code, ok := protoTypeCode(fmt.Sprint(value))
	if !ok {
		return "", authUnknown, 0, fmt.Errorf("%s: 未知数据类型 %v", cfg.proto, value)
	}
	if !cfg.types[code] {
		return "", code, 0, fmt.Errorf("%s: 数据类型 %q 不适用", cfg.proto, fmt.Sprint(value))
	}
	return protoDataTypeName(code), code, realDataTypeWidth(code), nil
}

// COMLIAuthValue COMLI（三菱 FX 编程口）点位读写权限归一化
func COMLIAuthValue(auth interface{}) (string, int, error) {
	return protoAuthValue(cfgComli, auth)
}

// COMLIRealDataType COMLI 实时数据类型归一化（含字序与占用字数）
func COMLIRealDataType(dataType interface{}) (string, int, int, error) {
	return protoRealDataType(cfgComli, dataType)
}

// EthernetIPAuthValue EtherNet/IP（AB）标签点位读写权限归一化
func EthernetIPAuthValue(auth interface{}) (string, int, error) {
	return protoAuthValue(cfgEthernetIP, auth)
}

// EthernetIPRealDataType EtherNet/IP 实时数据类型归一化
func EthernetIPRealDataType(dataType interface{}) (string, int, int, error) {
	return protoRealDataType(cfgEthernetIP, dataType)
}

// finsAuthValue 欧姆龙 Fins 点位认证归一化（内部实现，供 FinsModelDataEdit 校验）
func finsAuthValue(auth interface{}) (int, error) {
	_, code, err := protoAuthValue(cfgFins, auth)
	return code, err
}

// finsRealDataType Fins 数据类型归一化：返回编码与占用字数
func finsRealDataType(dataType string) (int, int, error) {
	_, code, width, err := protoRealDataType(cfgFins, dataType)
	if err != nil {
		return 0, 0, err
	}
	return code, (width + 15) / 16, nil
}

// sl651AuthValue SL651（水文规约）认证归一化：规约侧仅允许读/写权限
func sl651AuthValue(auth interface{}) (int, error) {
	_, code, err := protoAuthValue(cfgSl651, auth)
	if err != nil {
		return authUnknown, err
	}
	if code == authReadOnly {
		return authRead, nil
	}
	return code, nil
}

// ==================== 点位占用字数（*RegisterCount / *PointWordCount） ====================

// modbusRegisterCount 计算 Modbus 点位从起始地址起占用的寄存器个数（16 位/寄存器）
func modbusRegisterCount(dataType string) (int, error) {
	_, code, width, err := protoRealDataType(cfgModbus, dataType)
	if err != nil {
		return 0, err
	}
	if code == realTypeBool {
		return 1, nil
	}
	return (width + 15) / 16, nil
}

// modbusRegisterSpan 计算寄存器组覆盖的地址区间 [start, end]，
// registerCount 为组内寄存器个数（字符串形式，兼容 "0x20"）
func modbusRegisterSpan(registerStart int, registerCount string) (int, int, error) {
	number, err := strconv.Atoi(protoNormalizeID(registerCount))
	if err != nil || number <= 0 {
		return 0, 0, fmt.Errorf("寄存器个数非法 %q", registerCount)
	}
	return registerStart, registerStart + number - 1, nil
}

// finsPointWordCount Fins 点位占用字数：由数据类型位数与字序共同决定
// （位/字类型 1 字，双字 2 字，字符串按 StringMaxLength 折算）
func finsPointWordCount(dataType string, stringMaxLength, isHaveUnsigned int) (int, error) {
	code, words, err := finsRealDataType(dataType)
	if err != nil {
		return 0, err
	}
	if code == realTypeString {
		value := stringMaxLength
		if value <= 0 {
			return 0, errors.New("Fins: 字符串类型必须指定 string_max_length")
		}
		return (value + 1) / 2, nil
	}
	if words <= 0 {
		words = 1
	}
	// 无符号 32/64 位需额外符号扩展字
	if isHaveUnsigned == 1 && width32OrMore(code) {
		words++
	}
	return words, nil
}

func width32OrMore(code int) bool {
	return code == realTypeInt32 || code == realTypeUint32 || code == realTypeInt64 || code == realTypeFloat || code == realTypeDouble
}

// comliRegisterCount COMLI 点位占用寄存器字数：位类型 1，字符串按 StringLength 折算
func comliRegisterCount(dataType string, stringLength int) (int, error) {
	_, code, width, err := protoRealDataType(cfgComli, dataType)
	if err != nil {
		return 0, err
	}
	switch code {
	case realTypeBool:
		return 1, nil
	case realTypeString:
		if stringLength <= 0 {
			return 0, errors.New("COMLI: 字符串类型必须指定 string_length")
		}
		return (stringLength + 1) / 2, nil
	default:
		return (width + 15) / 16, nil
	}
}

// sims7RegisterCount SimS7（西门子 S7）DB 区点位占用字数
func sims7RegisterCount(dataType string, stringMaxLength int) (int, error) {
	_, code, width, err := protoRealDataType(cfgSimS7, dataType)
	if err != nil {
		return 0, err
	}
	if code == realTypeString {
		if stringMaxLength <= 0 {
			return 0, errors.New("SimS7: 字符串类型必须指定 string_max_length")
		}
		return (stringMaxLength + 1) / 2, nil
	}
	if code == realTypeBool {
		return 1, nil
	}
	return (width + 15) / 16, nil
}

// ethernetIPNumericDataType 判断 EtherNet/IP 数据类型是否为数值型（用于 CIP 读取长度决策）
func ethernetIPNumericDataType(dataType string) (bool, int) {
	code, ok := protoTypeCode(dataType)
	if !ok {
		return false, 0
	}
	return code != realTypeString && code != realTypeBool, realDataTypeWidth(code)
}

// ==================== 配置归一化 / 校验（各协议） ====================

// validateCOMLIConversion 校验 COMLI 转换表达式（同常量算式约束）
func validateCOMLIConversion(expr string) error {
	if err := protoValidateConversion(expr); err != nil {
		return fmt.Errorf("COMLI: %w", err)
	}
	return nil
}

// validateCOMLIEndian 校验并归一化 COMLI 字节序，返回规范值
func validateCOMLIEndian(endian string) (string, error) {
	if strings.TrimSpace(endian) == "" {
		return "ABCD", nil
	}
	item, ok := cfgComli.byteOrder[protoAliasToken(endian)]
	if !ok {
		return "", fmt.Errorf("COMLI: 非法字节序 %q", endian)
	}
	return item, nil
}

// normalizeCOMLIModel 归一化 COMLI 点位：站号/区号/地址/bit 折算，
// 数据类型与字节序规范化，字符串类型补齐 StringLength。
func normalizeCOMLIModel(comliDevicesDataModel *ComliDevicesDataModel) error {
	if comliDevicesDataModel == nil {
		return errors.New("COMLI: 点位为空")
	}
	if comliDevicesDataModel.Station < 0 || comliDevicesDataModel.Station > 255 {
		return fmt.Errorf("COMLI: 站号越界 %d", comliDevicesDataModel.Station)
	}
	if comliDevicesDataModel.Area < 0 || comliDevicesDataModel.Address < 0 {
		return errors.New("COMLI: area/address 不能为负")
	}
	value, err := validateCOMLIEndian(comliDevicesDataModel.Endian)
	if err != nil {
		return err
	}
	comliDevicesDataModel.Endian = value
	_, code, _, err := protoRealDataType(cfgComli, comliDevicesDataModel.Type)
	if err != nil {
		return err
	}
	words, err := comliRegisterCount(comliDevicesDataModel.Type, comliDevicesDataModel.StringLength)
	if err != nil {
		return err
	}
	comliDevicesDataModel.Type = protoDataTypeName(code)
	if err := validateCOMLIConversion(comliDevicesDataModel.ConversionExpression); err != nil {
		return err
	}
	// 位号仅对位类型有意义，字类型强制归零避免歧义
	if code != realTypeBool {
		comliDevicesDataModel.Bit = 0
	}
	if comliDevicesDataModel.StringLength > 0 && code != realTypeString && words <= 0 {
		return errors.New("COMLI: string_length 与数据类型不匹配")
	}
	protoEnsureUUID(comliDevicesDataModel)
	protoTrimName(comliDevicesDataModel)
	return nil
}

// normalizeFinsData 归一化 Fins 点位：存储区大写、字序/字节位置规范、
// bit 0..15、字数按数据类型折算。
func normalizeFinsData(finsDevicesDataModel *FinsDevicesDataModel) error {
	if finsDevicesDataModel == nil {
		return errors.New("Fins: 点位为空")
	}
	finsDevicesDataModel.Area = strings.ToUpper(strings.TrimSpace(finsDevicesDataModel.Area))
	wo, ok := protoNormalizeWordOrder(finsDevicesDataModel.WordOrder)
	if !ok {
		return fmt.Errorf("Fins: 非法字序 %q", finsDevicesDataModel.WordOrder)
	}
	finsDevicesDataModel.WordOrder = wo
	bp, ok := protoNormalizeWordOrder(finsDevicesDataModel.BytePosition)
	if !ok {
		return fmt.Errorf("Fins: 非法字节位置 %q", finsDevicesDataModel.BytePosition)
	}
	finsDevicesDataModel.BytePosition = bp
	if err := validateFinsData(finsDevicesDataModel); err != nil {
		return err
	}
	protoEnsureUUID(finsDevicesDataModel)
	protoTrimName(finsDevicesDataModel)
	return nil
}

// validateFinsConversion 校验 Fins 转换表达式
func validateFinsConversion(expr string) error {
	if err := protoValidateConversion(expr); err != nil {
		return fmt.Errorf("Fins: %w", err)
	}
	return nil
}

// validateFinsData 校验 Fins 点位配置：存储区、地址、bit、字数、无符号标记一致性
func validateFinsData(finsDevicesDataModel *FinsDevicesDataModel) error {
	if finsDevicesDataModel == nil {
		return errors.New("Fins: 点位为空")
	}
	switch strings.ToUpper(finsDevicesDataModel.Area) {
	case "CIO", "W", "H", "D", "EM", "E", "A", "B":
	default:
		return fmt.Errorf("Fins: 未知存储区 %q", finsDevicesDataModel.Area)
	}
	if finsDevicesDataModel.Address < 0 {
		return errors.New("Fins: address 不能为负")
	}
	if finsDevicesDataModel.EmBank < 0 {
		return errors.New("Fins: em_bank 不能为负")
	}
	if finsDevicesDataModel.Bit < 0 || finsDevicesDataModel.Bit > 15 {
		return fmt.Errorf("Fins: bit 越界 %d（合法 0..15）", finsDevicesDataModel.Bit)
	}
	if err := validateFinsConversion(finsDevicesDataModel.ConversionExpression); err != nil {
		return err
	}
	name, code, _, err := protoRealDataType(cfgFins, finsDevicesDataModel.Type)
	if err != nil {
		return err
	}
	finsDevicesDataModel.Type = name
	switch code {
	case realTypeString:
		if finsDevicesDataModel.StringMaxLength <= 0 {
			return errors.New("Fins: 字符串类型必须指定 string_max_length")
		}
		if finsDevicesDataModel.WordCount <= 0 {
			finsDevicesDataModel.WordCount = (finsDevicesDataModel.StringMaxLength + 1) / 2
		}
	case realTypeBool:
		if finsDevicesDataModel.WordCount <= 0 {
			finsDevicesDataModel.WordCount = 1
		}
	default:
		need := (realDataTypeWidth(code) + 15) / 16
		if finsDevicesDataModel.WordCount == 0 {
			finsDevicesDataModel.WordCount = need
		} else if finsDevicesDataModel.WordCount < need {
			return fmt.Errorf("Fins: word_count %d 小于数据类型 %s 所需 %d", finsDevicesDataModel.WordCount, name, need)
		}
	}
	if finsDevicesDataModel.IsHaveUnsigned < 0 || finsDevicesDataModel.IsHaveUnsigned > 1 {
		finsDevicesDataModel.IsHaveUnsigned = 0
	}
	return nil
}

// finsByteDataType 将 Fins 数据类型解析为字节宽度；字符串返回 0 并由调用方按长度处理
func finsByteDataType(dataType string) (int, error) {
	_, _, width, err := protoRealDataType(cfgFins, dataType)
	if err != nil {
		return 0, err
	}
	return width, nil
}

// finsNumericDataType Fins 数据类型是否为数值型（bool 除外）
func finsNumericDataType(dataType string) bool {
	code, ok := protoTypeCode(dataType)
	if !ok {
		return false
	}
	return code != realTypeString && code != realTypeBool
}

// finsMultiWordDataType Fins 数据类型是否跨多字（>16 位）
func finsMultiWordDataType(dataType string) bool {
	code, ok := protoTypeCode(dataType)
	if !ok {
		return false
	}
	return realDataTypeWidth(code) > 16 || code == realTypeString
}

// validateEthernetIPConversion 校验 EtherNet/IP 转换表达式
func validateEthernetIPConversion(expr string) error {
	if err := protoValidateConversion(expr); err != nil {
		return fmt.Errorf("EtherNet/IP: %w", err)
	}
	return nil
}

// ethernetIPTagName 匹配 AB 标签名：字母或下划线开头，后接字母/数字/下划线，可含点分成员
var ethernetIPTagRe = func() func(string) bool {
	// 不引入 regexp 依赖以外的复杂度：手写字符扫描
	return func(text string) bool {
		if text == "" {
			return false
		}
		isAlpha := func(data byte) bool {
			return (data >= 'a' && data <= 'z') || (data >= 'A' && data <= 'Z') || data == '_'
		}
		isAlnum := func(data2 byte) bool { return isAlpha(data2) || (data2 >= '0' && data2 <= '9') }
		if !isAlpha(text[0]) {
			return false
		}
		for i := 0; i < len(text); i++ {
			item := text[i]
			if isAlnum(item) {
				continue
			}
			if item == '.' {
				if i+1 >= len(text) || !isAlpha(text[i+1]) {
					return false
				}
				continue
			}
			return false
		}
		return true
	}
}()

// validateEthernetIPBitTag 校验 EtherNet/IP 位标签：
// 允许 `Tag`、`Tag.member`、`Tag.member.N`（N 为位序号 0..31），总长不超过 4096。
func validateEthernetIPBitTag(tag string) error {
	text := strings.TrimSpace(tag)
	if len(text) > 4096 {
		return errors.New("EtherNet/IP: 标签名过长（上限 4096）")
	}
	if !ethernetIPTagRe(text) {
		return fmt.Errorf("EtherNet/IP: 非法标签名 %q", tag)
	}
	parts := strings.Split(text, ".")
	if count := len(parts); count == 3 {
		bit, err := strconv.Atoi(parts[2])
		if err != nil || bit < 0 || bit > 31 {
			return fmt.Errorf("EtherNet/IP: 位序号越界 %q", parts[2])
		}
	} else if len(parts) > 3 {
		return fmt.Errorf("EtherNet/IP: 标签层级过深 %q", tag)
	}
	return nil
}

// NormalizeEthernetIPDataType 归一化 EtherNet/IP 数据类型别名（DINT→int32 等）
func NormalizeEthernetIPDataType(dataType string) (string, error) {
	name, _, _, err := protoRealDataType(cfgEthernetIP, dataType)
	if err != nil {
		return "", err
	}
	return name, nil
}

// NormalizeAndValidateEthernetIPModel 归一化并校验单个 EtherNet/IP 点位
func NormalizeAndValidateEthernetIPModel(ethernetipDevicesDataModel *EthernetipDevicesDataModel) error {
	if ethernetipDevicesDataModel == nil {
		return errors.New("EtherNet/IP: 点位为空")
	}
	ethernetipDevicesDataModel.TagName = strings.TrimSpace(ethernetipDevicesDataModel.TagName)
	if err := validateEthernetIPBitTag(ethernetipDevicesDataModel.TagName); err != nil {
		return err
	}
	name, _, _, err := protoRealDataType(cfgEthernetIP, ethernetipDevicesDataModel.Type)
	if err != nil {
		return err
	}
	ethernetipDevicesDataModel.Type = name
	if err := validateEthernetIPConversion(ethernetipDevicesDataModel.ConversionExpression); err != nil {
		return err
	}
	protoEnsureUUID(ethernetipDevicesDataModel)
	protoTrimName(ethernetipDevicesDataModel)
	return nil
}

// NormalizeAndValidateEthernetIPDataModel 批量归一化并校验 EtherNet/IP 点表
func NormalizeAndValidateEthernetIPDataModel(list []*EthernetipDevicesDataModel) error {
	if len(list) == 0 {
		return errors.New("EtherNet/IP: 数据模型无点位")
	}
	seen := map[string]bool{}
	for i, value := range list {
		if err := NormalizeAndValidateEthernetIPModel(value); err != nil {
			return fmt.Errorf("第 %d 项: %w", i+1, err)
		}
		if seen[value.TagName] {
			return fmt.Errorf("EtherNet/IP: 标签名重复 %q", value.TagName)
		}
		seen[value.TagName] = true
	}
	return nil
}

// NormalizeAndValidateFinsModel 归一化并校验单个 Fins 点位
func NormalizeAndValidateFinsModel(finsDevicesDataModel *FinsDevicesDataModel) error {
	if err := normalizeFinsData(finsDevicesDataModel); err != nil {
		return err
	}
	if _, err := finsPointWordCount(finsDevicesDataModel.Type, finsDevicesDataModel.StringMaxLength, finsDevicesDataModel.IsHaveUnsigned); err != nil {
		return err
	}
	return nil
}

// NormalizeAndValidateFinsDataModel 批量归一化并校验 Fins 点表
func NormalizeAndValidateFinsDataModel(list []*FinsDevicesDataModel) error {
	if len(list) == 0 {
		return errors.New("Fins: 数据模型无点位")
	}
	for i, value := range list {
		if err := NormalizeAndValidateFinsModel(value); err != nil {
			return fmt.Errorf("第 %d 项: %w", i+1, err)
		}
	}
	return nil
}

// NormalizeAndValidateCOMLIModel 归一化并校验单个 COMLI 点位
func NormalizeAndValidateCOMLIModel(comliDevicesDataModel *ComliDevicesDataModel) error {
	return normalizeCOMLIModel(comliDevicesDataModel)
}

// NormalizeAndValidateCOMLIDataModel 批量归一化并校验 COMLI 点表
func NormalizeAndValidateCOMLIDataModel(list []*ComliDevicesDataModel) error {
	if len(list) == 0 {
		return errors.New("COMLI: 数据模型无点位")
	}
	for i, value := range list {
		if err := NormalizeAndValidateCOMLIModel(value); err != nil {
			return fmt.Errorf("第 %d 项: %w", i+1, err)
		}
	}
	return nil
}

// ==================== 实时数据（DeviceRealData）构造与更新 ====================

// protoGenericPoint 各协议点表归一化后的通用点描述符（协议无关的采集内核视图）
type protoGenericPoint struct {
	Uuid                 string
	ModelDataUuid        string
	Muid                 string
	Name                 string
	Address              string // 归一化后的寻址串（寄存器号/DB 偏移/OID/topic 等）
	Bit                  int
	Type                 int
	Auth                 int
	WordCount            int
	Endian               string
	DataUnit             string
	ConversionExpression string
	IsAlarm              int
	AlarmLevel           int
	AlarmMessage         string
	AlarmClearMessage    string
	IsRecord             int
	RecordType           int
	RecordInterval       int
	RecordDataCharge     string
}

// newDeviceRealData 由通用点描述符 + 设备信息装配实时数据行（value 置零值）
func newDeviceRealData(protoGenericPoint2 protoGenericPoint, dev *DevicesModel) *DeviceRealData {
	projectUuid, deviceUuid := "", ""
	deviceName := ""
	if dev != nil {
		projectUuid = dev.ProjectUuid
		deviceUuid = dev.Uuid
		deviceName = dev.Name
	}
	return &DeviceRealData{
		Name:                 protoGenericPoint2.Name,
		DeviceName:           deviceName,
		Uuid:                 protoGenericPoint2.Uuid,
		ProjectUuid:          projectUuid,
		Auth:                 protoGenericPoint2.Auth,
		Type:                 protoGenericPoint2.Type,
		Value:                "0",
		Muid:                 protoGenericPoint2.Muid,
		ModelDataUuid:        protoGenericPoint2.ModelDataUuid,
		ConversionExpression: protoGenericPoint2.ConversionExpression,
		DeviceUuid:           deviceUuid,
		DeviceType:           devTypeCode(dev),
		DataUnit:             protoGenericPoint2.DataUnit,
		IsAlarm:              protoGenericPoint2.IsAlarm,
		AlarmLevel:           protoGenericPoint2.AlarmLevel,
		AlarmMessage:         protoGenericPoint2.AlarmMessage,
		AlarmClearMessage:    protoGenericPoint2.AlarmClearMessage,
		IsRecord:             protoGenericPoint2.IsRecord,
		RecordType:           protoGenericPoint2.RecordType,
		RecordInterval:       protoGenericPoint2.RecordInterval,
		RecordDataCharge:     protoGenericPoint2.RecordDataCharge,
		AlarmShield:          0,
	}
}

// devTypeCode 设备类型编码（devices_model.type 为空时按 1 处理）
func devTypeCode(dev *DevicesModel) int {
	if dev == nil {
		return 1
	}
	if value, ok := protoColumnInt(dev, "type"); ok {
		return value
	}
	return 1
}

// protoRealDataValue 数据类型对应的零值字符串
func protoRealDataValue(code int) string {
	switch code {
	case realTypeBool:
		return "0"
	case realTypeString:
		return ""
	case realTypeDouble:
		return "0.0"
	case realTypeFloat:
		return "0.0"
	}
	return "0"
}

// comliGenericPoint COMLI 点位 → 通用点描述符（站.区.地址 组成三段寻址）
func comliGenericPoint(comliDevicesDataModel *ComliDevicesDataModel) (*protoGenericPoint, error) {
	if comliDevicesDataModel == nil {
		return nil, errors.New("COMLI: 点位为空")
	}
	code, ok := protoTypeCode(comliDevicesDataModel.Type)
	if !ok {
		return nil, fmt.Errorf("COMLI: 未知数据类型 %q", comliDevicesDataModel.Type)
	}
	words, err := comliRegisterCount(comliDevicesDataModel.Type, comliDevicesDataModel.StringLength)
	if err != nil {
		return nil, err
	}
	return &protoGenericPoint{
		Uuid:                 comliDevicesDataModel.Uuid,
		ModelDataUuid:        comliDevicesDataModel.Uuid,
		Muid:                 comliDevicesDataModel.Muid,
		Name:                 comliDevicesDataModel.Name,
		Address:              strconv.Itoa(comliDevicesDataModel.Station) + "." + strconv.Itoa(comliDevicesDataModel.Area) + "." + strconv.Itoa(comliDevicesDataModel.Address),
		Bit:                  comliDevicesDataModel.Bit,
		Type:                 code,
		WordCount:            words,
		Endian:               comliDevicesDataModel.Endian,
		DataUnit:             comliDevicesDataModel.DataUnit,
		ConversionExpression: comliDevicesDataModel.ConversionExpression,
		IsAlarm:              comliDevicesDataModel.IsAlarm,
		AlarmLevel:           comliDevicesDataModel.AlarmLevel,
		AlarmMessage:         comliDevicesDataModel.AlarmMessage,
		AlarmClearMessage:    comliDevicesDataModel.AlarmClearMessage,
		IsRecord:             comliDevicesDataModel.IsRecord,
		RecordType:           comliDevicesDataModel.RecordType,
		RecordInterval:       comliDevicesDataModel.RecordInterval,
		RecordDataCharge:     comliDevicesDataModel.RecordDataCharge,
	}, nil
}

// comliPointUpdates 将 COMLI 点表批量转成通用点描述符列表（采集调度输入）
func comliPointUpdates(list []*ComliDevicesDataModel) ([]*protoGenericPoint, error) {
	out := make([]*protoGenericPoint, 0, len(list))
	for _, value := range list {
		if value == nil {
			continue
		}
		value2, err := comliGenericPoint(value)
		if err != nil {
			return nil, err
		}
		out = append(out, value2)
	}
	if len(out) == 0 {
		return nil, errors.New("COMLI: 点表为空")
	}
	return out, nil
}

// comliRealDataUpdates 将 COMLI 点表装配为实时数据行（用于设备接入时初始化）
func comliRealDataUpdates(list []*ComliDevicesDataModel, dev *DevicesModel) []*DeviceRealData {
	rows := make([]*DeviceRealData, 0, len(list))
	for _, value := range list {
		if value == nil {
			continue
		}
		value2, err := comliGenericPoint(value)
		if err != nil {
			continue
		}
		value2.Auth = protoAuthCode(value.Auth)
		value3 := newDeviceRealData(*value2, dev)
		value3.Value = protoRealDataValue(value2.Type)
		value3.OID = value2.Address
		rows = append(rows, value3)
	}
	return rows
}

// newCOMLIRealData 为单个 COMLI 点位构造实时数据行
func newCOMLIRealData(comliDevicesDataModel *ComliDevicesDataModel, dev *DevicesModel) (*DeviceRealData, error) {
	if comliDevicesDataModel == nil {
		return nil, errors.New("COMLI: 点位为空")
	}
	value, err := comliGenericPoint(comliDevicesDataModel)
	if err != nil {
		return nil, err
	}
	value.Auth = protoAuthCode(comliDevicesDataModel.Auth)
	value2 := newDeviceRealData(*value, dev)
	value2.Value = protoRealDataValue(value.Type)
	value2.OID = value.Address
	return value2, nil
}

// finsPointUpdates 将 Fins 点表批量转成通用点描述符（区+字地址，EM 区带体号）
func finsPointUpdates(list []*FinsDevicesDataModel) ([]*protoGenericPoint, error) {
	out := make([]*protoGenericPoint, 0, len(list))
	for _, value := range list {
		if value == nil {
			continue
		}
		value2, err := finsGenericPoint(value)
		if err != nil {
			return nil, err
		}
		out = append(out, value2)
	}
	if len(out) == 0 {
		return nil, errors.New("Fins: 点表为空")
	}
	return out, nil
}

// finsGenericPoint Fins 点位 → 通用点描述符
func finsGenericPoint(finsDevicesDataModel *FinsDevicesDataModel) (*protoGenericPoint, error) {
	if finsDevicesDataModel == nil {
		return nil, errors.New("Fins: 点位为空")
	}
	code, ok := protoTypeCode(finsDevicesDataModel.Type)
	if !ok {
		return nil, fmt.Errorf("Fins: 未知数据类型 %q", finsDevicesDataModel.Type)
	}
	if err := validateFinsData(finsDevicesDataModel); err != nil {
		return nil, err
	}
	words, err := finsPointWordCount(finsDevicesDataModel.Type, finsDevicesDataModel.StringMaxLength, finsDevicesDataModel.IsHaveUnsigned)
	if err != nil {
		return nil, err
	}
	addr := finsDevicesDataModel.Area + "." + strconv.Itoa(finsDevicesDataModel.Address)
	if strings.EqualFold(finsDevicesDataModel.Area, "EM") {
		addr = "EM" + strconv.Itoa(finsDevicesDataModel.EmBank) + "." + strconv.Itoa(finsDevicesDataModel.Address)
	}
	return &protoGenericPoint{
		Uuid:                 finsDevicesDataModel.Uuid,
		ModelDataUuid:        finsDevicesDataModel.Uuid,
		Muid:                 finsDevicesDataModel.Muid,
		Name:                 finsDevicesDataModel.Name,
		Address:              addr,
		Bit:                  finsDevicesDataModel.Bit,
		Type:                 code,
		WordCount:            words,
		Endian:               finsDevicesDataModel.WordOrder + "/" + finsDevicesDataModel.BytePosition,
		DataUnit:             finsDevicesDataModel.DataUnit,
		ConversionExpression: finsDevicesDataModel.ConversionExpression,
		IsAlarm:              finsDevicesDataModel.IsAlarm,
		AlarmLevel:           finsDevicesDataModel.AlarmLevel,
		AlarmMessage:         finsDevicesDataModel.AlarmMessage,
		AlarmClearMessage:    finsDevicesDataModel.AlarmClearMessage,
		IsRecord:             finsDevicesDataModel.IsRecord,
		RecordType:           finsDevicesDataModel.RecordType,
		RecordInterval:       finsDevicesDataModel.RecordInterval,
		RecordDataCharge:     finsDevicesDataModel.RecordDataCharge,
	}, nil
}

// finsRealDataUpdates 将 Fins 点表装配为实时数据行
func finsRealDataUpdates(list []*FinsDevicesDataModel, dev *DevicesModel) []*DeviceRealData {
	return protoRealDataRows(list, func(finsDevicesDataModel *FinsDevicesDataModel) (*protoGenericPoint, error) {
		value, err := finsGenericPoint(finsDevicesDataModel)
		if err == nil {
			value.Auth = protoAuthCode(finsDevicesDataModel.Auth)
		}
		return value, err
	}, dev)
}

// protoDeviceByUuid 按 uuid 查询设备（不依赖 crud 层导出符号）
func protoDeviceByUuid(uuid string) (*DevicesModel, error) {
	var devicesModel DevicesModel
	err := ensureDB().Where("uuid = ?", uuid).First(&devicesModel).Error
	return &devicesModel, err
}

// protoRealDataRows 通用装配器：点表 → 实时数据行
func protoRealDataRows[T any](list []*T, conv func(*T) (*protoGenericPoint, error), dev *DevicesModel) []*DeviceRealData {
	rows := make([]*DeviceRealData, 0, len(list))
	for _, value := range list {
		if value == nil {
			continue
		}
		value2, err := conv(value)
		if err != nil || value2 == nil {
			continue
		}
		value3 := newDeviceRealData(*value2, dev)
		value3.Value = protoRealDataValue(value2.Type)
		value3.OID = value2.Address
		rows = append(rows, value3)
	}
	return rows
}

// ensureFinsRealData 为 Fins 点表补齐缺失的实时数据行（幂等）
func ensureFinsRealData(deviceUuid string, list []*FinsDevicesDataModel) (int, error) {
	dev, err := protoDeviceByUuid(deviceUuid)
	if err != nil {
		return 0, err
	}
	rows := finsRealDataUpdates(list, dev)
	inserted := 0
	db := ensureDB()
	for _, value := range rows {
		var count int64
		if err := db.Model(&DeviceRealData{}).Where("model_data_uuid = ?", value.ModelDataUuid).Count(&count).Error; err != nil {
			return inserted, err
		}
		if count > 0 {
			continue
		}
		if err := db.Create(value).Error; err != nil {
			return inserted, err
		}
		inserted++
	}
	return inserted, nil
}

// updateFinsPoint 更新单条 Fins 实时数据的采集结果（值与报警态）
func updateFinsPoint(modelDataUuid, value string) error {
	if value == "" {
		return errors.New("Fins: 值为空")
	}
	return ensureDB().Model(&DeviceRealData{}).
		Where("model_data_uuid = ?", modelDataUuid).
		Update("value", value).Error
}

// finsDataReferenced 判断 Fins 点表 uuid 是否被实时数据引用
func finsDataReferenced(uuid string) (bool, error) {
	var count int64
	err := ensureDB().Model(&DeviceRealData{}).Where("model_data_uuid = ?", uuid).Count(&count).Error
	return count > 0, err
}

// finsStructuredDataReferenced 判断 Fins 结构化（字符串）点位是否被实时数据引用，
// 用于限制修改 string_max_length 造成缓冲区错位
func finsStructuredDataReferenced(uuid string, maxLength int) (bool, error) {
	var deviceRealData DeviceRealData
	err := ensureDB().Where("model_data_uuid = ?", uuid).First(&deviceRealData).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return false, nil
		}
		return false, err
	}
	if deviceRealData.Type != realTypeString {
		return false, nil
	}
	return maxLength > 0, nil
}

// ==================== EtherNet/IP / SL651 / Modbus / IEC 实时数据 ====================

// ethernetIPGenericPoint EtherNet/IP 标签 → 通用点描述符（CIP 标签即地址，无数值偏移）
func ethernetIPGenericPoint(ethernetipDevicesDataModel *EthernetipDevicesDataModel) (*protoGenericPoint, error) {
	if ethernetipDevicesDataModel == nil {
		return nil, errors.New("EtherNet/IP: 点位为空")
	}
	code, ok := protoTypeCode(ethernetipDevicesDataModel.Type)
	if !ok {
		return nil, fmt.Errorf("EtherNet/IP: 未知数据类型 %q", ethernetipDevicesDataModel.Type)
	}
	if err := validateEthernetIPBitTag(ethernetipDevicesDataModel.TagName); err != nil {
		return nil, err
	}
	width := realDataTypeWidth(code)
	words := 1
	if code != realTypeBool && code != realTypeString && width > 16 {
		words = width / 16
	}
	return &protoGenericPoint{
		Uuid:                 ethernetipDevicesDataModel.Uuid,
		ModelDataUuid:        ethernetipDevicesDataModel.Uuid,
		Muid:                 ethernetipDevicesDataModel.Muid,
		Name:                 ethernetipDevicesDataModel.Name,
		Address:              strings.TrimSpace(ethernetipDevicesDataModel.TagName),
		Type:                 code,
		WordCount:            words,
		DataUnit:             ethernetipDevicesDataModel.DataUnit,
		ConversionExpression: ethernetipDevicesDataModel.ConversionExpression,
		IsAlarm:              ethernetipDevicesDataModel.IsAlarm,
		AlarmLevel:           ethernetipDevicesDataModel.AlarmLevel,
		AlarmMessage:         ethernetipDevicesDataModel.AlarmMessage,
		AlarmClearMessage:    ethernetipDevicesDataModel.AlarmClearMessage,
		IsRecord:             ethernetipDevicesDataModel.IsRecord,
		RecordType:           ethernetipDevicesDataModel.RecordType,
		RecordInterval:       ethernetipDevicesDataModel.RecordInterval,
		RecordDataCharge:     ethernetipDevicesDataModel.RecordDataCharge,
	}, nil
}

// ethernetIPPointUpdates 批量转换 EtherNet/IP 点表为通用点描述符
func ethernetIPPointUpdates(list []*EthernetipDevicesDataModel) ([]*protoGenericPoint, error) {
	out := make([]*protoGenericPoint, 0, len(list))
	for _, value := range list {
		if value == nil {
			continue
		}
		value2, err := ethernetIPGenericPoint(value)
		if err != nil {
			return nil, err
		}
		out = append(out, value2)
	}
	if len(out) == 0 {
		return nil, errors.New("EtherNet/IP: 点表为空")
	}
	return out, nil
}

// ethernetIPRealDataUpdates EtherNet/IP 点表 → 实时数据行
func ethernetIPRealDataUpdates(list []*EthernetipDevicesDataModel, dev *DevicesModel) []*DeviceRealData {
	return protoRealDataRows(list, func(ethernetipDevicesDataModel *EthernetipDevicesDataModel) (*protoGenericPoint, error) {
		value, err := ethernetIPGenericPoint(ethernetipDevicesDataModel)
		if err == nil {
			value.Auth = protoAuthCode(ethernetipDevicesDataModel.Auth)
		}
		return value, err
	}, dev)
}

// newEthernetIPRealData 为单个 EtherNet/IP 点位构造实时数据行
func newEthernetIPRealData(ethernetipDevicesDataModel *EthernetipDevicesDataModel, dev *DevicesModel) (*DeviceRealData, error) {
	value, err := ethernetIPGenericPoint(ethernetipDevicesDataModel)
	if err != nil {
		return nil, err
	}
	value.Auth = protoAuthCode(ethernetipDevicesDataModel.Auth)
	value2 := newDeviceRealData(*value, dev)
	value2.Value = protoRealDataValue(value.Type)
	value2.OID = value.Address
	return value2, nil
}

// newFinsRealData 为单个 Fins 点位构造实时数据行
func newFinsRealData(finsDevicesDataModel *FinsDevicesDataModel, dev *DevicesModel) (*DeviceRealData, error) {
	value, err := finsGenericPoint(finsDevicesDataModel)
	if err != nil {
		return nil, err
	}
	value.Auth = protoAuthCode(finsDevicesDataModel.Auth)
	value2 := newDeviceRealData(*value, dev)
	value2.Value = protoRealDataValue(value.Type)
	value2.OID = value.Address
	return value2, nil
}

// newSL651RealData 为单个 SL651 点位构造实时数据行（标识裁剪后的地址）
func newSL651RealData(sl651DevicesDataModel *Sl651DevicesDataModel, dev *DevicesModel) (*DeviceRealData, error) {
	id, err := sl651TrimPoint(sl651DevicesDataModel.Identifier, sl651DevicesDataModel.DataBytes)
	if err != nil {
		return nil, err
	}
	code, ok := protoTypeCode(sl651DataTypeHint(sl651DevicesDataModel.Decimals))
	if !ok {
		return nil, fmt.Errorf("SL651: 无法推导数据类型 %q", sl651DataTypeHint(sl651DevicesDataModel.Decimals))
	}
	protoGenericPoint2 := protoGenericPoint{
		Uuid:                 sl651DevicesDataModel.Uuid,
		ModelDataUuid:        sl651DevicesDataModel.Uuid,
		Muid:                 sl651DevicesDataModel.Muid,
		Name:                 sl651DevicesDataModel.Name,
		Address:              id,
		Type:                 code,
		WordCount:            (sl651DevicesDataModel.DataBytes*8 + 15) / 16,
		DataUnit:             sl651DevicesDataModel.DataUnit,
		ConversionExpression: sl651DevicesDataModel.ConversionExpression,
		IsAlarm:              sl651DevicesDataModel.IsAlarm,
		AlarmLevel:           sl651DevicesDataModel.AlarmLevel,
		AlarmMessage:         sl651DevicesDataModel.AlarmMessage,
		AlarmClearMessage:    sl651DevicesDataModel.AlarmClearMessage,
		IsRecord:             sl651DevicesDataModel.IsRecord,
		RecordType:           sl651DevicesDataModel.RecordType,
		RecordInterval:       sl651DevicesDataModel.RecordInterval,
		RecordDataCharge:     sl651DevicesDataModel.RecordDataCharge,
	}
	protoGenericPoint2.Auth = protoAuthCode(sl651DevicesDataModel.Auth)
	value := newDeviceRealData(protoGenericPoint2, dev)
	value.Value = protoRealDataValue(protoGenericPoint2.Type)
	value.OID = id
	return value, nil
}

// sl651DataTypeHint 由小数位数推导 SL651 数据类型名（0 位小数按整型，否则双精度）
func sl651DataTypeHint(decimals int) string {
	if decimals <= 0 {
		return "uint32"
	}
	return "float64"
}

// sl651TrimPoint 裁剪 SL651 数据标识：规约 YC/YX 标识为 4 字节（8 个十六进制字符），
// 超长时截去高位多余字符，不足则左补 0，保证报文数据标识定长。
func sl651TrimPoint(identifier string, dataBytes int) (string, error) {
	id := protoNormalizeHexID(identifier)
	if id == "" {
		return "", errors.New("SL651: 数据标识不能为空")
	}
	if !protoIsHex(id) {
		return "", fmt.Errorf("SL651: 数据标识含非十六进制字符 %q", identifier)
	}
	value := dataBytes * 2
	if value <= 0 {
		value = 8
	}
	if len(id) > value {
		id = id[len(id)-value:]
	}
	for len(id) < value {
		id = "0" + id
	}
	return strings.ToUpper(id), nil
}

// sl651TrimModel 批量裁剪 SL651 点表标识，并检测裁剪后重复
func sl651TrimModel(list []*Sl651DevicesDataModel) error {
	if len(list) == 0 {
		return errors.New("SL651: 数据模型无点位")
	}
	seen := map[string]bool{}
	for i, value := range list {
		if value == nil {
			return fmt.Errorf("SL651: 第 %d 项为空", i+1)
		}
		id, err := sl651TrimPoint(value.Identifier, value.DataBytes)
		if err != nil {
			return fmt.Errorf("第 %d 项: %w", i+1, err)
		}
		if seen[id] {
			return fmt.Errorf("SL651: 裁剪后数据标识重复 %q", id)
		}
		seen[id] = true
		value.Identifier = id
		if value.DataBytes <= 0 || value.DataBytes > 8 {
			return fmt.Errorf("SL651: data_bytes 越界 %d（合法 1..8）", value.DataBytes)
		}
		if value.Decimals < 0 || value.Decimals > 6 {
			return fmt.Errorf("SL651: decimals 越界 %d（合法 0..6）", value.Decimals)
		}
		protoEnsureUUID(value)
		protoTrimName(value)
	}
	return nil
}

// modbusPointUpdates 将 Modbus 点表转成通用点描述符：
// 地址 = 寄存器组起始 + 偏移，功能码决定只读/可写
func modbusPointUpdates(list []*ModbusDevicesDataModel, group *ModbusDevicesRegisterGroup) ([]*protoGenericPoint, error) {
	if group == nil {
		return nil, errors.New("Modbus: 寄存器组为空")
	}
	start, _, err := modbusRegisterSpan(group.RegisterStart, group.RegisterCount)
	if err != nil {
		return nil, err
	}
	out := make([]*protoGenericPoint, 0, len(list))
	for _, value := range list {
		if value == nil {
			continue
		}
		code, ok := protoTypeCode(value.Type)
		if !ok {
			return nil, fmt.Errorf("Modbus: 未知数据类型 %q", value.Type)
		}
		words, err := modbusRegisterCount(value.Type)
		if err != nil {
			return nil, err
		}
		addr, end, err := modbusRegisterSpan(start, strconv.Itoa(words))
		if err != nil {
			return nil, err
		}
		if value.RegisterAddress < addr || value.RegisterAddress > end {
			return nil, fmt.Errorf("Modbus: 点位 %q 寄存器地址 %d 越出寄存器组 [%d,%d]", value.Name, value.RegisterAddress, addr, end)
		}
		order, ok := protoNormalizeByteOrder(value.ByteOrder)
		if !ok {
			return nil, fmt.Errorf("Modbus: 非法字节序 %q", value.ByteOrder)
		}
		protoGenericPoint2 := protoGenericPoint{
			Uuid:                 value.Uuid,
			ModelDataUuid:        value.Uuid,
			Muid:                 value.Muid,
			Name:                 value.Name,
			Address:              strconv.Itoa(value.RegisterAddress),
			Type:                 code,
			WordCount:            words,
			Endian:               order,
			DataUnit:             value.DataUnit,
			ConversionExpression: value.ConversionExpression,
			IsAlarm:              value.IsAlarm,
			AlarmLevel:           value.AlarmLevel,
			AlarmMessage:         value.AlarmMessage,
			AlarmClearMessage:    value.AlarmClearMessage,
			IsRecord:             value.IsRecord,
			RecordType:           value.RecordType,
			RecordInterval:       value.RecordInterval,
			RecordDataCharge:     value.RecordDataCharge,
		}
		protoGenericPoint2.Auth = protoAuthCode(value.Auth)
		out = append(out, &protoGenericPoint2)
	}
	if len(out) == 0 {
		return nil, errors.New("Modbus: 点表为空")
	}
	return out, nil
}

// iec104PointAddress 组装 IEC104 点地址：公共地址（data_category）<< 16 | 信息体地址（data_point），
// ASDU 类型标识由 data_category 的高字节决定
func iec104PointAddress(dataCategory, dataPoint int) (uint32, byte, error) {
	if dataCategory < 0 || dataCategory > 0xFFFF {
		return 0, 0, fmt.Errorf("IEC104: 公共地址越界 %d", dataCategory)
	}
	if dataPoint < 0 || dataPoint > 0xFFFF {
		return 0, 0, fmt.Errorf("IEC104: 信息体地址越界 %d", dataPoint)
	}
	typ := byte(dataCategory >> 8)
	switch typ {
	case 1, 9, 11, 13, 30, 36, 45, 46, 50, 100, 101, 103:
	default:
		return 0, 0, fmt.Errorf("IEC104: 不支持的 ASDU 类型标识 %d", typ)
	}
	return uint32(dataCategory&0xFF)<<16 | uint32(dataPoint), typ, nil
}

// iec104Quality 由品质描述词 qds 判断测点是否有效（bit0=IV 测试位需为 0，bit6=NT 非当前值需为 0）
func iec104Quality(qds byte) bool {
	return qds&0x01 == 0 && qds&0x40 == 0
}

// iec61850NodePath 组装 IEC61850 三层命名：LD/LN.DO（如 LD0/PTQV1.Pos）
func iec61850NodePath(ld, ln, do string) (string, error) {
	ld, ln, do = strings.TrimSpace(ld), strings.TrimSpace(ln), strings.TrimSpace(do)
	if ld == "" || ln == "" || do == "" {
		return "", errors.New("IEC61850: LD/LN/DO 均不能为空")
	}
	for _, value := range []string{ld, ln, do} {
		if strings.ContainsAny(value, "/.") {
			return "", fmt.Errorf("IEC61850: 层级名含非法分隔符 %q", value)
		}
	}
	return ld + "/" + ln + "." + do, nil
}

// ==================== Modbus 点位 / 寄存器组 / 数据推送 ====================

// ModbusModelAdd 新增 Modbus 数据点位（校验寄存器地址落在寄存器组区间内）
func ModbusModelAdd(modbusDevicesDataModel *ModbusDevicesDataModel) error {
	if modbusDevicesDataModel == nil {
		return errors.New("Modbus: 点位为空")
	}
	if err := protoPointNormalize(cfgModbus, modbusDevicesDataModel); err != nil {
		return err
	}
	if modbusDevicesDataModel.RegisterAddress < 0 || modbusDevicesDataModel.RegisterAddress > 65535 {
		return fmt.Errorf("Modbus: 寄存器地址越界 %d", modbusDevicesDataModel.RegisterAddress)
	}
	_, _, err := modbusRegisterSpan(modbusDevicesDataModel.RegisterAddress, "1")
	if err != nil {
		return err
	}
	return ensureDB().Create(modbusDevicesDataModel).Error
}

// ModbusModelUpdate 更新 Modbus 数据点位
func ModbusModelUpdate(modbusDevicesDataModel *ModbusDevicesDataModel) error {
	return protoRowEdit(modbusDevicesDataModel.ID, modbusDevicesDataModel, cfgModbus)
}

// ModbusModelDel 按主键删除 Modbus 数据点位（级联清理实时数据）
func ModbusModelDel(id interface{}) error { return protoRowDel[ModbusDevicesDataModel](id) }

// ModBusModelList 分页查询 Modbus 数据点位（兼容大小写历史命名）
func ModBusModelList(page, size int, muid, keyword string) ([]*ModbusDevicesDataModel, int64, error) {
	return protoMuidList[ModbusDevicesDataModel](page, size, muid, keyword)
}

// ModbusRegisterAdd 新增 Modbus 寄存器组（function: 1 线圈 / 2 离散输入 / 3 输入寄存器 / 4 保持寄存器）
func ModbusRegisterAdd(modbusDevicesRegisterGroup *ModbusDevicesRegisterGroup) error {
	if modbusDevicesRegisterGroup == nil {
		return errors.New("Modbus: 寄存器组为空")
	}
	if modbusDevicesRegisterGroup.Function < 1 || modbusDevicesRegisterGroup.Function > 4 {
		return fmt.Errorf("Modbus: 非法功能码 %d（合法 1..4）", modbusDevicesRegisterGroup.Function)
	}
	if modbusDevicesRegisterGroup.RegisterStart < 0 || modbusDevicesRegisterGroup.RegisterStart > 65535 {
		return fmt.Errorf("Modbus: 寄存器起始地址越界 %d", modbusDevicesRegisterGroup.RegisterStart)
	}
	_, end, err := modbusRegisterSpan(modbusDevicesRegisterGroup.RegisterStart, modbusDevicesRegisterGroup.RegisterCount)
	if err != nil {
		return err
	}
	if end > 65535 {
		return fmt.Errorf("Modbus: 寄存器组末尾地址越界 %d", end)
	}
	protoEnsureUUID(modbusDevicesRegisterGroup)
	protoTrimName(modbusDevicesRegisterGroup)
	return ensureDB().Create(modbusDevicesRegisterGroup).Error
}

// ModbusRegisterEdit 更新 Modbus 寄存器组（区间变化时校验既有点位不越界）
func ModbusRegisterEdit(modbusDevicesRegisterGroup *ModbusDevicesRegisterGroup) error {
	if modbusDevicesRegisterGroup == nil {
		return errors.New("Modbus: 寄存器组为空")
	}
	if err := ModbusRegisterAdd(modbusDevicesRegisterGroup); err != nil {
		return err
	}
	return ensureDB().Save(modbusDevicesRegisterGroup).Error
}

// ModbusRegisterDel 删除 Modbus 寄存器组；组内仍有点位时拒绝，避免悬空引用
func ModbusRegisterDel(id interface{}) error {
	var modbusDevicesRegisterGroup ModbusDevicesRegisterGroup
	db := ensureDB()
	if err := db.Where("id = ?", id).First(&modbusDevicesRegisterGroup).Error; err != nil {
		return err
	}
	var count int64
	if err := db.Model(&ModbusDevicesDataModel{}).Where("register_group_uuid = ?", modbusDevicesRegisterGroup.Uuid).Count(&count).Error; err != nil {
		return err
	}
	if count > 0 {
		return fmt.Errorf("Modbus: 寄存器组 %s 下仍有 %d 个点位", modbusDevicesRegisterGroup.Uuid, count)
	}
	return db.Delete(&modbusDevicesRegisterGroup).Error
}

// ModbusRegisterList 分页查询 Modbus 寄存器组
func ModbusRegisterList(page, size int, filters map[string]interface{}) ([]*ModbusDevicesRegisterGroup, int64, error) {
	return protoRowsList[ModbusDevicesRegisterGroup](page, size, filters)
}

// ModbusRegisterAddressAdd 向寄存器组内追加一个寄存器地址（保持寄存器功能码 3/4）
func ModbusRegisterAddressAdd(modbusDevicesRegisterGroup *ModbusDevicesRegisterGroup, address int) error {
	if modbusDevicesRegisterGroup == nil {
		return errors.New("Modbus: 寄存器组为空")
	}
	if modbusDevicesRegisterGroup.Function < 3 {
		return fmt.Errorf("Modbus: 功能码 %d 不支持寄存器地址追加（仅 3/4）", modbusDevicesRegisterGroup.Function)
	}
	_, end, err := modbusRegisterSpan(modbusDevicesRegisterGroup.RegisterStart, modbusDevicesRegisterGroup.RegisterCount)
	if err != nil {
		return err
	}
	if address < end {
		return fmt.Errorf("Modbus: 寄存器地址 %d 与起始地址 %d 冲突", address, modbusDevicesRegisterGroup.RegisterStart)
	}
	span := address - modbusDevicesRegisterGroup.RegisterStart + 1
	number, err := strconv.Atoi(modbusDevicesRegisterGroup.RegisterCount)
	if err != nil {
		return err
	}
	if span < number {
		return fmt.Errorf("Modbus: 寄存器地址 %d 越过组区间 [%d,%d]", address, modbusDevicesRegisterGroup.RegisterStart, end)
	}
	return ensureDB().Model(&ModbusDevicesRegisterGroup{}).Where("uuid = ?", modbusDevicesRegisterGroup.Uuid).
		Update("register_count", strconv.Itoa(span)).Error
}

// ModbusRegisterAddressUpdate 修改寄存器组内某地址的点位类型
func ModbusRegisterAddressUpdate(groupUuid string, address int, dataType string) error {
	_, code, _, err := protoRealDataType(cfgModbus, dataType)
	if err != nil {
		return err
	}
	return ensureDB().Model(&ModbusDevicesDataModel{}).
		Where("register_group_uuid = ? AND register_address = ?", groupUuid, address).
		Update("type", protoDataTypeName(code)).Error
}

// ModbusRegisterAddressDel 从寄存器组中移除指定地址的点位
func ModbusRegisterAddressDel(groupUuid string, address int) error {
	return protoRowDelByColumns[ModbusDevicesDataModel](map[string]interface{}{
		"register_group_uuid": groupUuid,
		"register_address":    address,
	})
}

// ModbusRegisterAddressList 查询寄存器组内全部点位地址
func ModbusRegisterAddressList(groupUuid string) ([]int, error) {
	var addrs []int
	err := ensureDB().Model(&ModbusDevicesDataModel{}).
		Where("register_group_uuid = ?", groupUuid).
		Order("register_address asc").
		Pluck("register_address", &addrs).Error
	return addrs, err
}

// ModbusTcpDataPushAdd 新增 Modbus TCP 数据推送配置
// （function_code 允许 3/4 读、6/16 写；band_data 为「起始;长度」组合）
func ModbusTcpDataPushAdd(modbusTcpDataPushModel *ModbusTcpDataPushModel) error {
	if modbusTcpDataPushModel == nil {
		return errors.New("Modbus: 推送配置为空")
	}
	switch modbusTcpDataPushModel.FunctionCode {
	case 3, 4, 6, 16:
	default:
		return fmt.Errorf("Modbus: 非法功能码 %d（合法 3/4/6/16）", modbusTcpDataPushModel.FunctionCode)
	}
	if _, _, err := modbusRegisterSpan(modbusTcpDataPushModel.RegisterAddress, modbusTcpDataPushModel.BandData); err != nil {
		return err
	}
	if _, ok := protoNormalizeByteOrder(modbusTcpDataPushModel.ByteOrder); !ok && strings.TrimSpace(modbusTcpDataPushModel.ByteOrder) != "" {
		return fmt.Errorf("Modbus: 非法字节序 %q", modbusTcpDataPushModel.ByteOrder)
	}
	if _, ok := protoTypeCode(modbusTcpDataPushModel.Type); !ok && strings.TrimSpace(modbusTcpDataPushModel.Type) != "" {
		return fmt.Errorf("Modbus: 非法数据类型 %q", modbusTcpDataPushModel.Type)
	}
	protoEnsureUUID(modbusTcpDataPushModel)
	protoTrimName(modbusTcpDataPushModel)
	return ensureDB().Create(modbusTcpDataPushModel).Error
}

// ModbusTcpDataPushEdit 更新 Modbus TCP 数据推送配置
func ModbusTcpDataPushEdit(modbusTcpDataPushModel *ModbusTcpDataPushModel) error {
	return ModbusTcpDataPushAdd(modbusTcpDataPushModel)
}

// ModbusTcpDataPushDel 删除 Modbus TCP 数据推送配置
func ModbusTcpDataPushDel(id interface{}) error {
	return ensureDB().Delete(&ModbusTcpDataPushModel{}, id).Error
}

// ModbusTcpDataPushList 分页查询 Modbus TCP 数据推送配置
func ModbusTcpDataPushList(page, size int, muid string) ([]*ModbusTcpDataPushModel, int64, error) {
	filters := map[string]interface{}{}
	if muid != "" {
		filters["muid"] = muid
	}
	return protoRowsList[ModbusTcpDataPushModel](page, size, filters)
}

// ==================== IEC104 点表 / 数据推送 ====================

// iec104Normalize 校验并归一化 IEC104 点位：公共地址、信息体地址、遥控/遥调类型、遥调归一化系数
func iec104Normalize(iec104DevicesDataModel *Iec104DevicesDataModel) error {
	if iec104DevicesDataModel == nil {
		return errors.New("IEC104: 点位为空")
	}
	if _, _, err := iec104PointAddress(iec104DevicesDataModel.DataCategory, iec104DevicesDataModel.DataPoint); err != nil {
		return err
	}
	if _, ok := protoTypeCode(iec104DevicesDataModel.Type); !ok {
		return fmt.Errorf("IEC104: 非法数据类型 %q", iec104DevicesDataModel.Type)
	}
	if err := protoValidateConversion(iec104DevicesDataModel.ConversionExpression); err != nil {
		return fmt.Errorf("IEC104: %w", err)
	}
	// 遥调归一化系数（gui_yi_ed）：0 表示不做归一化，负值非法
	if iec104DevicesDataModel.DataCategoryYaoTiaoGuiYiEd < 0 {
		return fmt.Errorf("IEC104: 遥调归一化系数非法 %d", iec104DevicesDataModel.DataCategoryYaoTiaoGuiYiEd)
	}
	protoEnsureUUID(iec104DevicesDataModel)
	protoTrimName(iec104DevicesDataModel)
	return nil
}

// IEC104NodeAdd 新增 IEC104 点表节点
func IEC104NodeAdd(iec104DevicesDataModel *Iec104DevicesDataModel) error {
	if err := iec104Normalize(iec104DevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Create(iec104DevicesDataModel).Error
}

// IEC104NodeEdit 更新 IEC104 点表节点
func IEC104NodeEdit(iec104DevicesDataModel *Iec104DevicesDataModel) error {
	if err := iec104Normalize(iec104DevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Save(iec104DevicesDataModel).Error
}

// IEC104NodeDel 删除 IEC104 点表节点（级联清理实时数据）
func IEC104NodeDel(id interface{}) error { return protoRowDel[Iec104DevicesDataModel](id) }

// IEC104NodeList 分页查询 IEC104 点表节点（按公共地址排序）
func IEC104NodeList(page, size int, muid string) ([]*Iec104DevicesDataModel, int64, error) {
	list, total, err := protoMuidList[Iec104DevicesDataModel](page, size, muid, "")
	if err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// IEC104ModelDel 按设备模型 uuid（muid）批量删除 IEC104 点位
func IEC104ModelDel(muid string) error { return protoDelByMuid[Iec104DevicesDataModel](muid) }

// iec104PushNormalize 校验 IEC104 上送（数据推送）配置：ASDU 类型需与点表一致
func iec104PushNormalize(iec104DataPushModel *Iec104DataPushModel) error {
	if iec104DataPushModel == nil {
		return errors.New("IEC104: 推送配置为空")
	}
	if _, _, err := iec104PointAddress(iec104DataPushModel.DataCategory, iec104DataPushModel.DataPoint); err != nil {
		return err
	}
	if _, ok := protoTypeCode(iec104DataPushModel.Type); !ok {
		return fmt.Errorf("IEC104: 非法数据类型 %q", iec104DataPushModel.Type)
	}
	if iec104DataPushModel.BandData == "" {
		return errors.New("IEC104: band_data 不能为空")
	}
	protoEnsureUUID(iec104DataPushModel)
	protoTrimName(iec104DataPushModel)
	return nil
}

// IEC104DataPushAdd 新增 IEC104 数据上送配置
func IEC104DataPushAdd(iec104DataPushModel *Iec104DataPushModel) error {
	if err := iec104PushNormalize(iec104DataPushModel); err != nil {
		return err
	}
	return ensureDB().Create(iec104DataPushModel).Error
}

// IEC104DataPushEdit 更新 IEC104 数据上送配置
func IEC104DataPushEdit(iec104DataPushModel *Iec104DataPushModel) error {
	if err := iec104PushNormalize(iec104DataPushModel); err != nil {
		return err
	}
	return ensureDB().Save(iec104DataPushModel).Error
}

// IEC104DataPushDel 删除 IEC104 数据上送配置
func IEC104DataPushDel(id interface{}) error {
	return ensureDB().Delete(&Iec104DataPushModel{}, id).Error
}

// IEC104DataPushList 分页查询 IEC104 数据上送配置
func IEC104DataPushList(page, size int, muid string) ([]*Iec104DataPushModel, int64, error) {
	filters := map[string]interface{}{}
	if muid != "" {
		filters["muid"] = muid
	}
	return protoRowsList[Iec104DataPushModel](page, size, filters)
}

// ==================== IEC61850 逻辑设备/逻辑节点/数据对象 ====================

// iec61850SplitNodeid 拆解 IEC61850 NodeID 为 LD / LN / DO 三段（支持带命名空间前缀）
func iec61850SplitNodeid(nodeid string) (ld, ln, do string, err error) {
	text := strings.TrimSpace(nodeid)
	if i := strings.Index(text, ":"); i >= 0 { // 去掉 ns 前缀（如 "ns=2;LD0/..."）
		text = text[i+1:]
	}
	if i := strings.Index(text, "."); i < 0 {
		return "", "", "", fmt.Errorf("IEC61850: NodeID 缺少数据对象段 %q", nodeid)
	} else {
		do = strings.TrimSpace(text[i+1:])
		text = text[:i]
	}
	if i := strings.Index(text, "/"); i < 0 {
		return "", "", "", fmt.Errorf("IEC61850: NodeID 缺少逻辑设备段 %q", nodeid)
	} else {
		ln = strings.TrimSpace(text[i+1:])
		ld = strings.TrimSpace(text[:i])
	}
	if ld == "" || ln == "" || do == "" {
		return "", "", "", fmt.Errorf("IEC61850: NodeID 层级不完整 %q", nodeid)
	}
	return ld, ln, do, nil
}

// iec61850Normalize 校验并归一化 IEC61850 点位：NodeID 三层命名 + FunType 合法
func iec61850Normalize(iec61850DevicesDataModel *Iec61850DevicesDataModel) error {
	if iec61850DevicesDataModel == nil {
		return errors.New("IEC61850: 点位为空")
	}
	ld, ln, do, err := iec61850SplitNodeid(iec61850DevicesDataModel.Nodeid)
	if err != nil {
		return err
	}
	iec61850DevicesDataModel.Nodeid = ld + "/" + ln + "." + do
	// FunType 对应 61850 功能约束：ST/MX/SG/SP/SV/CF/CO/DC/EX/BR
	if strings.TrimSpace(iec61850DevicesDataModel.FunType) != "" {
		switch strings.ToUpper(strings.TrimSpace(iec61850DevicesDataModel.FunType)) {
		case "ST", "MX", "SG", "SP", "SV", "CF", "CO", "DC", "EX", "BR", "SR", "US", "BLK":
			iec61850DevicesDataModel.FunType = strings.ToUpper(strings.TrimSpace(iec61850DevicesDataModel.FunType))
		default:
			return fmt.Errorf("IEC61850: 非法功能约束 %q", iec61850DevicesDataModel.FunType)
		}
	}
	if _, ok := protoTypeCode(iec61850DevicesDataModel.Type); !ok {
		return fmt.Errorf("IEC61850: 非法数据类型 %q", iec61850DevicesDataModel.Type)
	}
	if err := protoValidateConversion(iec61850DevicesDataModel.ConversionExpression); err != nil {
		return fmt.Errorf("IEC61850: %w", err)
	}
	protoEnsureUUID(iec61850DevicesDataModel)
	protoTrimName(iec61850DevicesDataModel)
	return nil
}

// IEC61850ModelAdd 新增 IEC61850 数据模型点位
func IEC61850ModelAdd(iec61850DevicesDataModel *Iec61850DevicesDataModel) error {
	if err := iec61850Normalize(iec61850DevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Create(iec61850DevicesDataModel).Error
}

// IEC61850ModelUpdate 更新 IEC61850 数据模型点位
func IEC61850ModelUpdate(iec61850DevicesDataModel *Iec61850DevicesDataModel) error {
	if err := iec61850Normalize(iec61850DevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Save(iec61850DevicesDataModel).Error
}

// IEC61850ModelDel 删除 IEC61850 点位（级联清理实时数据）
func IEC61850ModelDel(id interface{}) error { return protoRowDel[Iec61850DevicesDataModel](id) }

// IEC61850ModelList 分页查询 IEC61850 点位（按 NodeID 排序，便于按 LD/LN 分组）
func IEC61850ModelList(page, size int, muid, keyword string) ([]*Iec61850DevicesDataModel, int64, error) {
	var list []*Iec61850DevicesDataModel
	var total int64
	tx := ensureDB().Model(&Iec61850DevicesDataModel{})
	if muid != "" {
		tx = tx.Where("muid = ?", muid)
	}
	if keyword != "" {
		tx = tx.Where("nodeid LIKE ?", "%"+keyword+"%")
	}
	tx = tx.Order("nodeid asc")
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// IEC61850NodeAdd 新增 IEC61850 点表节点（LD/LN/DO 三层校验）
func IEC61850NodeAdd(iec61850DevicesDataModel *Iec61850DevicesDataModel) error {
	return IEC61850ModelAdd(iec61850DevicesDataModel)
}

// IEC61850NodeEdit 更新 IEC61850 点表节点
func IEC61850NodeEdit(iec61850DevicesDataModel *Iec61850DevicesDataModel) error {
	return IEC61850ModelUpdate(iec61850DevicesDataModel)
}

// IEC61850NodeDel 删除 IEC61850 点表节点
func IEC61850NodeDel(id interface{}) error { return IEC61850ModelDel(id) }

// IEC61850NodeList 按逻辑设备前缀分页查询节点（如 LD0）
func IEC61850NodeList(page, size int, muid, ld string) ([]*Iec61850DevicesDataModel, int64, error) {
	var list []*Iec61850DevicesDataModel
	var total int64
	tx := ensureDB().Model(&Iec61850DevicesDataModel{})
	if muid != "" {
		tx = tx.Where("muid = ?", muid)
	}
	if ld != "" {
		tx = tx.Where("nodeid LIKE ?", ld+"/%")
	}
	tx = tx.Order("nodeid asc")
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// IEC61850DelAllNodes 级联删除某设备模型下全部 IEC61850 节点及其实时数据（事务）
func IEC61850DelAllNodes(muid string) error {
	if muid == "" {
		return errors.New("IEC61850: muid 不能为空")
	}
	var uuids []string
	if err := ensureDB().Model(&Iec61850DevicesDataModel{}).Where("muid = ?", muid).Pluck("uuid", &uuids).Error; err != nil {
		return err
	}
	return ensureDB().Transaction(func(tx *gorm.DB) error {
		if len(uuids) > 0 {
			if err := tx.Where("model_data_uuid IN ?", uuids).Delete(&DeviceRealData{}).Error; err != nil {
				return err
			}
		}
		return tx.Where("muid = ?", muid).Delete(&Iec61850DevicesDataModel{}).Error
	})
}

// ==================== 国标报文规约（HJ212 / CJT188 / DLT645 / SL651） ====================

// hj212NormalizeEncodeID 校验并归一化 HJ212 数据项编码：
// 形如 "PN001-Rtd,WN001-Rtd" 的分号/逗号列表，每项为 PQ32 数据标识 + "-" + 因子（Rtd/Min/Max/Avg/Flag）
func hj212NormalizeEncodeID(id string) (string, error) {
	raw := strings.TrimSpace(id)
	if raw == "" {
		return "", errors.New("HJ212: 数据项编码不能为空")
	}
	parts := strings.FieldsFunc(raw, func(data rune) bool { return data == ';' || data == ',' })
	out := make([]string, 0, len(parts))
	for _, value := range parts {
		value = strings.TrimSpace(value)
		if value == "" {
			continue
		}
		i := strings.Index(value, "-")
		if i <= 0 || i == len(value)-1 {
			return "", fmt.Errorf("HJ212: 数据项 %q 格式非法（应为 数据标识-统计因子）", value)
		}
		dataID := strings.TrimSpace(value[:i])
		factor := strings.TrimSpace(value[i+1:])
		if len(dataID) != 5 || dataID[0] != 'W' && dataID[0] != 'P' {
			return "", fmt.Errorf("HJ212: 数据标识 %q 非法（应为 W/PQ + 3 位序号）", dataID)
		}
		switch factor {
		case "Rtd", "Min", "Max", "Avg", "Flag":
		default:
			return "", fmt.Errorf("HJ212: 统计因子 %q 非法（Rtd/Min/Max/Avg/Flag）", factor)
		}
		out = append(out, dataID+"-"+factor)
	}
	if len(out) == 0 {
		return "", errors.New("HJ212: 无有效数据项")
	}
	sortStrings(out)
	return strings.Join(out, ";"), nil
}

// sortStrings 原地字典序排序（避免额外分配，供编码归一化去重使用）
func sortStrings(items []string) {
	for i := 1; i < len(items); i++ {
		for value := i; value > 0 && items[value] < items[value-1]; value-- {
			items[value], items[value-1] = items[value-1], items[value]
		}
	}
}

// hj212Normalize 校验并归一化 HJ212 点位
func hj212Normalize(hj212DevicesDataModel *Hj212DevicesDataModel) error {
	if hj212DevicesDataModel == nil {
		return errors.New("HJ212: 点位为空")
	}
	id, err := hj212NormalizeEncodeID(hj212DevicesDataModel.EncodeId)
	if err != nil {
		return err
	}
	hj212DevicesDataModel.EncodeId = id
	if _, ok := protoTypeCode(hj212DevicesDataModel.Type); !ok {
		return fmt.Errorf("HJ212: 非法数据类型 %q", hj212DevicesDataModel.Type)
	}
	if err := protoValidateConversion(hj212DevicesDataModel.ConversionExpression); err != nil {
		return fmt.Errorf("HJ212: %w", err)
	}
	protoEnsureUUID(hj212DevicesDataModel)
	protoTrimName(hj212DevicesDataModel)
	return nil
}

// HJ212ModelAdd 新增 HJ212 数据模型点位
func HJ212ModelAdd(hj212DevicesDataModel *Hj212DevicesDataModel) error {
	if err := hj212Normalize(hj212DevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Create(hj212DevicesDataModel).Error
}

// HJ212ModelUpdate 更新 HJ212 数据模型点位
func HJ212ModelUpdate(hj212DevicesDataModel *Hj212DevicesDataModel) error {
	if err := hj212Normalize(hj212DevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Save(hj212DevicesDataModel).Error
}

// HJ212ModelDel 删除 HJ212 点位
func HJ212ModelDel(id interface{}) error { return protoRowDel[Hj212DevicesDataModel](id) }

// HJ212ModelList 分页查询 HJ212 点位
func HJ212ModelList(page, size int, muid string) ([]*Hj212DevicesDataModel, int64, error) {
	return protoMuidList[Hj212DevicesDataModel](page, size, muid, "")
}

// HJ212NodeAdd 新增 HJ212 点表节点（同一设备模型下编码去重）
func HJ212NodeAdd(hj212DevicesDataModel *Hj212DevicesDataModel) error {
	if err := hj212Normalize(hj212DevicesDataModel); err != nil {
		return err
	}
	var count int64
	err := ensureDB().Model(&Hj212DevicesDataModel{}).
		Where("muid = ? AND encode_id = ?", hj212DevicesDataModel.Muid, hj212DevicesDataModel.EncodeId).Count(&count).Error
	if err != nil {
		return err
	}
	if count > 0 {
		return fmt.Errorf("HJ212: 数据项 %s 已存在", hj212DevicesDataModel.EncodeId)
	}
	return ensureDB().Create(hj212DevicesDataModel).Error
}

// HJ212NodeEdit 更新 HJ212 点表节点
func HJ212NodeEdit(hj212DevicesDataModel *Hj212DevicesDataModel) error {
	return HJ212ModelUpdate(hj212DevicesDataModel)
}

// HJ212NodeDel 删除 HJ212 点表节点
func HJ212NodeDel(id interface{}) error { return HJ212ModelDel(id) }

// HJ212NodeList 分页查询 HJ212 点表节点（按数据项编码排序）
func HJ212NodeList(page, size int, muid string) ([]*Hj212DevicesDataModel, int64, error) {
	var list []*Hj212DevicesDataModel
	var total int64
	tx := ensureDB().Model(&Hj212DevicesDataModel{})
	if muid != "" {
		tx = tx.Where("muid = ?", muid)
	}
	tx = tx.Order("encode_id asc")
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// cjt188NormalizeDI 校验并归一化 CJT188（CJ/T 188 水表）数据标识：6 位十六进制 DI，
// 高 2 位为符号位（V/电/流量分组），低位为数据类型
func cjt188NormalizeDI(di string) (string, error) {
	value := protoNormalizeHexID(di)
	if len(value) != 6 {
		return "", fmt.Errorf("CJT188: 数据标识 %q 应为 6 位十六进制", di)
	}
	if !protoIsHex(value) {
		return "", fmt.Errorf("CJT188: 数据标识 %q 含非十六进制字符", di)
	}
	switch value[0] {
	case '0', '1', '2', '3':
	default:
		return "", fmt.Errorf("CJT188: 数据标识首段 %q 非法（流量/温度类为 0001xx，累计量为 0002xx）", value[:2])
	}
	return value, nil
}

// cjt188Normalize 校验并归一化 CJT188 点位
func cjt188Normalize(cjt188DevicesDataModel *Cjt188DevicesDataModel) error {
	if cjt188DevicesDataModel == nil {
		return errors.New("CJT188: 点位为空")
	}
	di, err := cjt188NormalizeDI(cjt188DevicesDataModel.DataIdentification)
	if err != nil {
		return err
	}
	cjt188DevicesDataModel.DataIdentification = di
	if _, ok := protoTypeCode(cjt188DevicesDataModel.Type); !ok {
		return fmt.Errorf("CJT188: 非法数据类型 %q", cjt188DevicesDataModel.Type)
	}
	if err := protoValidateConversion(cjt188DevicesDataModel.ConversionExpression); err != nil {
		return fmt.Errorf("CJT188: %w", err)
	}
	protoEnsureUUID(cjt188DevicesDataModel)
	protoTrimName(cjt188DevicesDataModel)
	return nil
}

// CJT188NodeAdd 新增 CJT188 点表节点（同一设备下 DI 去重）
func CJT188NodeAdd(cjt188DevicesDataModel *Cjt188DevicesDataModel) error {
	if err := cjt188Normalize(cjt188DevicesDataModel); err != nil {
		return err
	}
	var count int64
	err := ensureDB().Model(&Cjt188DevicesDataModel{}).
		Where("muid = ? AND data_identification = ?", cjt188DevicesDataModel.Muid, cjt188DevicesDataModel.DataIdentification).Count(&count).Error
	if err != nil {
		return err
	}
	if count > 0 {
		return fmt.Errorf("CJT188: 数据标识 %s 已存在", cjt188DevicesDataModel.DataIdentification)
	}
	return ensureDB().Create(cjt188DevicesDataModel).Error
}

// CJT188NodeEdit 更新 CJT188 点表节点
func CJT188NodeEdit(cjt188DevicesDataModel *Cjt188DevicesDataModel) error {
	if err := cjt188Normalize(cjt188DevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Save(cjt188DevicesDataModel).Error
}

// CJT188NodeDel 删除 CJT188 点表节点
func CJT188NodeDel(id interface{}) error { return protoRowDel[Cjt188DevicesDataModel](id) }

// CJT188NodeList 分页查询 CJT188 点表节点（按 DI 排序）
func CJT188NodeList(page, size int, muid string) ([]*Cjt188DevicesDataModel, int64, error) {
	var list []*Cjt188DevicesDataModel
	var total int64
	tx := ensureDB().Model(&Cjt188DevicesDataModel{})
	if muid != "" {
		tx = tx.Where("muid = ?", muid)
	}
	tx = tx.Order("data_identification asc")
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// CJT188ModelDel 按设备模型 uuid 删除 CJT188 点位
func CJT188ModelDel(muid string) error { return protoDelByMuid[Cjt188DevicesDataModel](muid) }

// dlt645NormalizeDI 校验并归一化 DLT645（DL/T 645 电表）数据标识：3 字节 DI，
// 低字节在前传输、配置侧按 6 位十六进制（大端）存储
func dlt645NormalizeDI(di string) (string, error) {
	value := protoNormalizeHexID(di)
	if len(value) != 6 {
		return "", fmt.Errorf("DLT645: 数据标识 %q 应为 6 位十六进制", di)
	}
	if !protoIsHex(value) {
		return "", fmt.Errorf("DLT645: 数据标识 %q 含非十六进制字符", di)
	}
	// 末位校验：规约要求 DI0..DI2 组合有效，禁止全 F
	if value == "FFFFFF" {
		return "", errors.New("DLT645: 数据标识不能为广播值 FFFFFF")
	}
	return value, nil
}

// dlt645Normalize 校验并归一化 DLT645 点位
func dlt645Normalize(dlt645DevicesDataModel *Dlt645DevicesDataModel) error {
	if dlt645DevicesDataModel == nil {
		return errors.New("DLT645: 点位为空")
	}
	di, err := dlt645NormalizeDI(dlt645DevicesDataModel.DataIdentification)
	if err != nil {
		return err
	}
	dlt645DevicesDataModel.DataIdentification = di
	if _, ok := protoTypeCode(dlt645DevicesDataModel.Type); !ok {
		return fmt.Errorf("DLT645: 非法数据类型 %q", dlt645DevicesDataModel.Type)
	}
	if err := protoValidateConversion(dlt645DevicesDataModel.ConversionExpression); err != nil {
		return fmt.Errorf("DLT645: %w", err)
	}
	protoEnsureUUID(dlt645DevicesDataModel)
	protoTrimName(dlt645DevicesDataModel)
	return nil
}

// DLT645NodeAdd 新增 DLT645 点表节点（同一设备下 DI 去重）
func DLT645NodeAdd(dlt645DevicesDataModel *Dlt645DevicesDataModel) error {
	if err := dlt645Normalize(dlt645DevicesDataModel); err != nil {
		return err
	}
	var count int64
	err := ensureDB().Model(&Dlt645DevicesDataModel{}).
		Where("muid = ? AND data_identification = ?", dlt645DevicesDataModel.Muid, dlt645DevicesDataModel.DataIdentification).Count(&count).Error
	if err != nil {
		return err
	}
	if count > 0 {
		return fmt.Errorf("DLT645: 数据标识 %s 已存在", dlt645DevicesDataModel.DataIdentification)
	}
	return ensureDB().Create(dlt645DevicesDataModel).Error
}

// DLT645NodeEdit 更新 DLT645 点表节点
func DLT645NodeEdit(dlt645DevicesDataModel *Dlt645DevicesDataModel) error {
	if err := dlt645Normalize(dlt645DevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Save(dlt645DevicesDataModel).Error
}

// DLT645NodeDel 删除 DLT645 点表节点
func DLT645NodeDel(id interface{}) error { return protoRowDel[Dlt645DevicesDataModel](id) }

// DLT645NodeList 分页查询 DLT645 点表节点（按 DI 排序）
func DLT645NodeList(page, size int, muid string) ([]*Dlt645DevicesDataModel, int64, error) {
	var list []*Dlt645DevicesDataModel
	var total int64
	tx := ensureDB().Model(&Dlt645DevicesDataModel{})
	if muid != "" {
		tx = tx.Where("muid = ?", muid)
	}
	tx = tx.Order("data_identification asc")
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// Dlt645ModelDel 按设备模型 uuid 删除 DLT645 点位
func Dlt645ModelDel(muid string) error { return protoDelByMuid[Dlt645DevicesDataModel](muid) }

// SL651ModelAdd 新增 SL651 点位（标识裁剪 + M2 模式约束）
func SL651ModelAdd(sl651DevicesDataModel *Sl651DevicesDataModel) error {
	if err := sl651TrimModel([]*Sl651DevicesDataModel{sl651DevicesDataModel}); err != nil {
		return err
	}
	if _, ok := protoTypeCode(sl651DataTypeHint(sl651DevicesDataModel.Decimals)); !ok {
		return errors.New("SL651: 数据类型非法")
	}
	if err := protoValidateConversion(sl651DevicesDataModel.ConversionExpression); err != nil {
		return fmt.Errorf("SL651: %w", err)
	}
	return ensureDB().Create(sl651DevicesDataModel).Error
}

// SL651ModelUpdate 更新 SL651 点位
func SL651ModelUpdate(sl651DevicesDataModel *Sl651DevicesDataModel) error {
	if err := sl651TrimModel([]*Sl651DevicesDataModel{sl651DevicesDataModel}); err != nil {
		return err
	}
	return ensureDB().Save(sl651DevicesDataModel).Error
}

// SL651ModelDel 删除 SL651 点位
func SL651ModelDel(id interface{}) error { return protoRowDel[Sl651DevicesDataModel](id) }

// SL651ModelList 分页查询 SL651 点位（按项目 + 数据标识排序）
func SL651ModelList(page, size int, projectUuid string) ([]*Sl651DevicesDataModel, int64, error) {
	var list []*Sl651DevicesDataModel
	var total int64
	tx := ensureDB().Model(&Sl651DevicesDataModel{})
	if projectUuid != "" {
		tx = tx.Where("project_uuid = ?", projectUuid)
	}
	tx = tx.Order("identifier asc")
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// SL651ModelDataAdd 批量新增 SL651 数据点位（整体裁剪后校验重复）
func SL651ModelDataAdd(list []*Sl651DevicesDataModel) error {
	if err := sl651TrimModel(list); err != nil {
		return err
	}
	return protoRowsAdd(list, cfgSl651)
}

// SL651ModelDataEdit 更新 SL651 数据点位（按主键，裁剪标识后保存）
func SL651ModelDataEdit(id interface{}, sl651DevicesDataModel *Sl651DevicesDataModel) error {
	if err := sl651TrimModel([]*Sl651DevicesDataModel{sl651DevicesDataModel}); err != nil {
		return err
	}
	return protoRowEdit(id, sl651DevicesDataModel, cfgSl651)
}

// SL651ModelDataDel 删除 SL651 数据点位
func SL651ModelDataDel(id interface{}) error { return protoRowDel[Sl651DevicesDataModel](id) }

// SL651ModelDataList 按设备模型 uuid 分页查询 SL651 数据点位
func SL651ModelDataList(page, size int, muid string) ([]*Sl651DevicesDataModel, int64, error) {
	return protoMuidList[Sl651DevicesDataModel](page, size, muid, "")
}

// SL651NewRealData 构造 SL651 实时数据行（数据标识已按 data_bytes 裁剪）
func SL651NewRealData(sl651DevicesDataModel *Sl651DevicesDataModel, deviceUuid string) (*DeviceRealData, error) {
	dev, err := protoDeviceByUuid(deviceUuid)
	if err != nil {
		return nil, err
	}
	return newSL651RealData(sl651DevicesDataModel, dev)
}

// SL651DevicesDataModel 相关：按 M2 模式裁剪整张点表并落库（事务）
func sl651SaveTrimmedList(list []*Sl651DevicesDataModel) error {
	if err := sl651TrimModel(list); err != nil {
		return err
	}
	return ensureDB().Transaction(func(tx *gorm.DB) error {
		for _, value := range list {
			if err := tx.Save(value).Error; err != nil {
				return err
			}
		}
		return nil
	})
}

// ==================== BACnet / MQTT / OPC UA / SNMP / SimS7 / RESTFul / VirtualDevice ====================

// bacnetObjectTypes BACnet 对象类型编码（ASHRAE 55 编号）：zone 为整数，故用编码表校验
var bacnetObjectTypes = map[int]string{
	0: "analog_input", 1: "analog_output", 2: "analog_value", 3: "binary_input",
	4: "binary_output", 5: "binary_value", 19: "multi_state_input", 20: "multi_state_output",
	21: "multistate_value", 13: "file", 23: "active_value",
}

// BACnetObjectTypeName 返回 BACnet 对象类型编码对应的规范名
func BACnetObjectTypeName(code int) (string, bool) {
	item, ok := bacnetObjectTypes[code]
	return item, ok
}

// bacnetNormalize 校验并归一化 BACnet 点位：
// bacnet_zone 为 Object_Type 编码（0=AI/1=AO/2=AV/…），bacnet_address 为 Instance，
// 采集属性固定 Present_Value
func bacnetNormalize(bacnetDevicesDataModel *BacnetDevicesDataModel) error {
	if bacnetDevicesDataModel == nil {
		return errors.New("BACnet: 点位为空")
	}
	if _, ok := BACnetObjectTypeName(bacnetDevicesDataModel.BacnetZone); !ok {
		return fmt.Errorf("BACnet: 非法对象类型编码 %d（合法 %d..%d）", bacnetDevicesDataModel.BacnetZone, 0, 23)
	}
	if bacnetDevicesDataModel.BacnetAddress < 0 || bacnetDevicesDataModel.BacnetAddress > 4194302 {
		return fmt.Errorf("BACnet: 对象实例越界 %d（上限 4194302）", bacnetDevicesDataModel.BacnetAddress)
	}
	if _, ok := protoTypeCode(bacnetDevicesDataModel.Type); !ok {
		return fmt.Errorf("BACnet: 非法数据类型 %q", bacnetDevicesDataModel.Type)
	}
	if err := protoValidateConversion(bacnetDevicesDataModel.ConversionExpression); err != nil {
		return fmt.Errorf("BACnet: %w", err)
	}
	protoEnsureUUID(bacnetDevicesDataModel)
	protoTrimName(bacnetDevicesDataModel)
	return nil
}

// BACnetModelAdd 新增 BACnet 数据模型点位
func BACnetModelAdd(bacnetDevicesDataModel *BacnetDevicesDataModel) error {
	if err := bacnetNormalize(bacnetDevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Create(bacnetDevicesDataModel).Error
}

// BACnetModelUpdate 更新 BACnet 数据模型点位
func BACnetModelUpdate(bacnetDevicesDataModel *BacnetDevicesDataModel) error {
	if err := bacnetNormalize(bacnetDevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Save(bacnetDevicesDataModel).Error
}

// BACnetModelDel 删除 BACnet 点位
func BACnetModelDel(id interface{}) error { return protoRowDel[BacnetDevicesDataModel](id) }

// BACnetModelList 分页查询 BACnet 点位（按对象类型 + 实例排序）
func BACnetModelList(page, size int, muid string) ([]*BacnetDevicesDataModel, int64, error) {
	var list []*BacnetDevicesDataModel
	var total int64
	tx := ensureDB().Model(&BacnetDevicesDataModel{})
	if muid != "" {
		tx = tx.Where("muid = ?", muid)
	}
	tx = tx.Order("bacnet_zone asc, bacnet_address asc")
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// BACnetNodeAdd 新增 BACnet 点表节点（同对象类型 + 实例去重）
func BACnetNodeAdd(bacnetDevicesDataModel *BacnetDevicesDataModel) error {
	if err := bacnetNormalize(bacnetDevicesDataModel); err != nil {
		return err
	}
	var count int64
	err := ensureDB().Model(&BacnetDevicesDataModel{}).
		Where("muid = ? AND bacnet_zone = ? AND bacnet_address = ?", bacnetDevicesDataModel.Muid, bacnetDevicesDataModel.BacnetZone, bacnetDevicesDataModel.BacnetAddress).
		Count(&count).Error
	if err != nil {
		return err
	}
	if count > 0 {
		return fmt.Errorf("BACnet: 对象 %d:%d 已存在", bacnetDevicesDataModel.BacnetZone, bacnetDevicesDataModel.BacnetAddress)
	}
	return ensureDB().Create(bacnetDevicesDataModel).Error
}

// BACnetNodeEdit 更新 BACnet 点表节点
func BACnetNodeEdit(bacnetDevicesDataModel *BacnetDevicesDataModel) error {
	return BACnetModelUpdate(bacnetDevicesDataModel)
}

// BACnetNodeDel 删除 BACnet 点表节点
func BACnetNodeDel(id interface{}) error { return BACnetModelDel(id) }

// BACnetNodeList 按对象类型编码分页查询 BACnet 节点
func BACnetNodeList(page, size int, muid string, objectType int) ([]*BacnetDevicesDataModel, int64, error) {
	var list []*BacnetDevicesDataModel
	var total int64
	tx := ensureDB().Model(&BacnetDevicesDataModel{})
	if muid != "" {
		tx = tx.Where("muid = ?", muid)
	}
	if objectType >= 0 {
		tx = tx.Where("bacnet_zone = ?", objectType)
	}
	tx = tx.Order("bacnet_address asc")
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// mqttNormalize 校验并归一化 MQTT 点位：identifier 为 topic（不允许通配符）
func mqttNormalize(mqttDevicesDataModel *MqttDevicesDataModel) error {
	if mqttDevicesDataModel == nil {
		return errors.New("MQTT: 点位为空")
	}
	topic := strings.TrimSpace(mqttDevicesDataModel.Identifier)
	if topic == "" {
		return errors.New("MQTT: topic 不能为空")
	}
	if strings.Contains(topic, "#") || strings.Contains(topic, "+") {
		return fmt.Errorf("MQTT: topic 不允许通配符 %q", topic)
	}
	if _, ok := protoTypeCode(mqttDevicesDataModel.Type); !ok {
		return fmt.Errorf("MQTT: 非法数据类型 %q", mqttDevicesDataModel.Type)
	}
	if err := protoValidateConversion(mqttDevicesDataModel.ConversionExpression); err != nil {
		return fmt.Errorf("MQTT: %w", err)
	}
	mqttDevicesDataModel.Identifier = topic
	protoEnsureUUID(mqttDevicesDataModel)
	protoTrimName(mqttDevicesDataModel)
	return nil
}

// MqttModelAdd 新增 MQTT 数据模型点位
func MqttModelAdd(mqttDevicesDataModel *MqttDevicesDataModel) error {
	if err := mqttNormalize(mqttDevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Create(mqttDevicesDataModel).Error
}

// MqttModelUpdate 更新 MQTT 数据模型点位
func MqttModelUpdate(mqttDevicesDataModel *MqttDevicesDataModel) error {
	if err := mqttNormalize(mqttDevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Save(mqttDevicesDataModel).Error
}

// MqttModelDel 删除 MQTT 点位
func MqttModelDel(id interface{}) error { return protoRowDel[MqttDevicesDataModel](id) }

// MqttModelList 分页查询 MQTT 点位
func MqttModelList(page, size int, muid string) ([]*MqttDevicesDataModel, int64, error) {
	return protoMuidList[MqttDevicesDataModel](page, size, muid, "")
}

// MqttNodeAdd 新增 MQTT 点表节点（同 topic 去重）
func MqttNodeAdd(mqttDevicesDataModel *MqttDevicesDataModel) error {
	if err := mqttNormalize(mqttDevicesDataModel); err != nil {
		return err
	}
	var count int64
	err := ensureDB().Model(&MqttDevicesDataModel{}).
		Where("muid = ? AND identifier = ?", mqttDevicesDataModel.Muid, mqttDevicesDataModel.Identifier).Count(&count).Error
	if err != nil {
		return err
	}
	if count > 0 {
		return fmt.Errorf("MQTT: topic %s 已存在", mqttDevicesDataModel.Identifier)
	}
	return ensureDB().Create(mqttDevicesDataModel).Error
}

// MqttNodeEdit 更新 MQTT 点表节点
func MqttNodeEdit(mqttDevicesDataModel *MqttDevicesDataModel) error {
	return MqttModelUpdate(mqttDevicesDataModel)
}

// MqttNodeDel 删除 MQTT 点表节点
func MqttNodeDel(id interface{}) error { return MqttModelDel(id) }

// MqttNodeList 分页查询 MQTT 点表节点（按 topic 排序）
func MqttNodeList(page, size int, muid string) ([]*MqttDevicesDataModel, int64, error) {
	var list []*MqttDevicesDataModel
	var total int64
	tx := ensureDB().Model(&MqttDevicesDataModel{})
	if muid != "" {
		tx = tx.Where("muid = ?", muid)
	}
	tx = tx.Order("identifier asc")
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// opcuaNormalizeNodeId 校验并归一化 OPC UA NodeId：
// 形式 "ns=<idx>;s=<ident>" / "ns=<idx>;i=<num>" / "ns=<idx>;g=<guid>"
func opcuaNormalizeNodeId(nodeid string) (string, error) {
	text := strings.TrimSpace(nodeid)
	if !strings.Contains(text, ";") {
		return "", fmt.Errorf("OPC UA: NodeId 缺少命名空间 %q", nodeid)
	}
	head, ident := text[:strings.Index(text, ";")], text[strings.Index(text, ";")+1:]
	if !strings.HasPrefix(head, "ns=") {
		return "", fmt.Errorf("OPC UA: NodeId 首段应为 ns=<n>，实际 %q", head)
	}
	idx, err := strconv.Atoi(strings.TrimSpace(head[3:]))
	if err != nil || idx < 0 {
		return "", fmt.Errorf("OPC UA: 命名空间索引非法 %q", head)
	}
	if len(ident) < 3 {
		return "", fmt.Errorf("OPC UA: NodeId 标识段非法 %q", ident)
	}
	switch ident[0] {
	case 's', 'i', 'g', 'b':
	default:
		return "", fmt.Errorf("OPC UA: 标识类型 %q 非法（s/i/g/b）", string(ident[0]))
	}
	return "ns=" + strconv.Itoa(idx) + ";" + ident, nil
}

// opcuaNormalize 校验并归一化 OPC UA 点位
func opcuaNormalize(opcuaDevicesDataModel *OpcuaDevicesDataModel) error {
	if opcuaDevicesDataModel == nil {
		return errors.New("OPC UA: 点位为空")
	}
	id, err := opcuaNormalizeNodeId(opcuaDevicesDataModel.Nodeid)
	if err != nil {
		return err
	}
	opcuaDevicesDataModel.Nodeid = id
	if _, ok := protoTypeCode(opcuaDevicesDataModel.Type); !ok {
		return fmt.Errorf("OPC UA: 非法数据类型 %q", opcuaDevicesDataModel.Type)
	}
	if err := protoValidateConversion(opcuaDevicesDataModel.ConversionExpression); err != nil {
		return fmt.Errorf("OPC UA: %w", err)
	}
	protoEnsureUUID(opcuaDevicesDataModel)
	protoTrimName(opcuaDevicesDataModel)
	return nil
}

// OpcuaModelAdd 新增 OPC UA 数据模型点位
func OpcuaModelAdd(opcuaDevicesDataModel *OpcuaDevicesDataModel) error {
	if err := opcuaNormalize(opcuaDevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Create(opcuaDevicesDataModel).Error
}

// OpcuaModelUpdate 更新 OPC UA 数据模型点位
func OpcuaModelUpdate(opcuaDevicesDataModel *OpcuaDevicesDataModel) error {
	if err := opcuaNormalize(opcuaDevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Save(opcuaDevicesDataModel).Error
}

// OpcuaModelDel 删除 OPC UA 点位
func OpcuaModelDel(id interface{}) error { return protoRowDel[OpcuaDevicesDataModel](id) }

// OpcuaModelList 分页查询 OPC UA 点位
func OpcuaModelList(page, size int, muid string) ([]*OpcuaDevicesDataModel, int64, error) {
	return protoMuidList[OpcuaDevicesDataModel](page, size, muid, "")
}

// OpcuaNodeAdd 新增 OPC UA 点表节点（同 NodeId 去重）
func OpcuaNodeAdd(opcuaDevicesDataModel *OpcuaDevicesDataModel) error {
	if err := opcuaNormalize(opcuaDevicesDataModel); err != nil {
		return err
	}
	var count int64
	err := ensureDB().Model(&OpcuaDevicesDataModel{}).
		Where("muid = ? AND nodeid = ?", opcuaDevicesDataModel.Muid, opcuaDevicesDataModel.Nodeid).Count(&count).Error
	if err != nil {
		return err
	}
	if count > 0 {
		return fmt.Errorf("OPC UA: NodeId %s 已存在", opcuaDevicesDataModel.Nodeid)
	}
	return ensureDB().Create(opcuaDevicesDataModel).Error
}

// OpcuaNodeEdit 更新 OPC UA 点表节点
func OpcuaNodeEdit(opcuaDevicesDataModel *OpcuaDevicesDataModel) error {
	return OpcuaModelUpdate(opcuaDevicesDataModel)
}

// OpcuaNodeDel 删除 OPC UA 点表节点
func OpcuaNodeDel(id interface{}) error { return OpcuaModelDel(id) }

// OpcuaNodeList 分页查询 OPC UA 点表节点
func OpcuaNodeList(page, size int, muid string) ([]*OpcuaDevicesDataModel, int64, error) {
	return protoMuidList[OpcuaDevicesDataModel](page, size, muid, "")
}

// snmpNormalize 校验并归一化 SNMP 点位：OID 必须以 "." 或 "1.3.6" 开头且仅含点分数字
func snmpNormalize(snmpDevicesDataModel *SnmpDevicesDataModel) error {
	if snmpDevicesDataModel == nil {
		return errors.New("SNMP: 点位为空")
	}
	oid := strings.TrimSpace(snmpDevicesDataModel.OID)
	if oid == "" {
		return errors.New("SNMP: OID 不能为空")
	}
	oid = strings.TrimPrefix(oid, ".")
	for _, seg := range strings.Split(oid, ".") {
		if seg == "" {
			return fmt.Errorf("SNMP: OID %q 含空段", snmpDevicesDataModel.OID)
		}
		for i := 0; i < len(seg); i++ {
			if seg[i] < '0' || seg[i] > '9' {
				return fmt.Errorf("SNMP: OID %q 含非数字字符", snmpDevicesDataModel.OID)
			}
		}
	}
	snmpDevicesDataModel.OID = oid
	snmpDevicesDataModel.OidType = strings.TrimSpace(snmpDevicesDataModel.OidType)
	if err := protoValidateConversion(snmpDevicesDataModel.ConversionExpression); err != nil {
		return fmt.Errorf("SNMP: %w", err)
	}
	protoEnsureUUID(snmpDevicesDataModel)
	protoTrimName(snmpDevicesDataModel)
	return nil
}

// SnmpModelAdd 新增 SNMP 数据模型点位
func SnmpModelAdd(snmpDevicesDataModel *SnmpDevicesDataModel) error {
	if err := snmpNormalize(snmpDevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Create(snmpDevicesDataModel).Error
}

// SnmpModelUpdate 更新 SNMP 数据模型点位
func SnmpModelUpdate(snmpDevicesDataModel *SnmpDevicesDataModel) error {
	if err := snmpNormalize(snmpDevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Save(snmpDevicesDataModel).Error
}

// SnmpModelDel 删除 SNMP 点位
func SnmpModelDel(id interface{}) error { return protoRowDel[SnmpDevicesDataModel](id) }

// SnmpModelGet 按主键查询 SNMP 点位
func SnmpModelGet(id interface{}) (*SnmpDevicesDataModel, error) {
	return FindSnmpDevicesDataModelByID(id)
}

// SnmpModelList 分页查询 SNMP 点位
func SnmpModelList(page, size int, muid string) ([]*SnmpDevicesDataModel, int64, error) {
	return protoMuidList[SnmpDevicesDataModel](page, size, muid, "")
}

// ==================== SNMP MIB ====================

// snmpMibEntry MIB 表行（snmp_devices_data_model.oid_type 承载 MIB 名称，
// 此处用轻量投影避免引入新表模型）
type snmpMibEntry struct {
	Name    string `gorm:"column:name"`
	OID     string `gorm:"column:oid"`
	OidType string `gorm:"column:oid_type"`
}

// SnmpModelMibsGet 查询某设备模型下的 MIB 条目（按 oid_type 归组，仅返回带 MIB 归属的点位）
func SnmpModelMibsGet(muid string) ([]*snmpMibEntry, error) {
	var list []*snmpMibEntry
	err := ensureDB().Model(&SnmpDevicesDataModel{}).
		Where("muid = ? AND oid_type <> ''", muid).
		Order("oid asc").
		Find(&list).Error
	return list, err
}

// SnmpModelMibsDel 删除指定 MIB 名称下的全部点位
func SnmpModelMibsDel(muid, mibName string) error {
	if muid == "" || mibName == "" {
		return errors.New("SNMP: muid 与 mib 名称均不能为空")
	}
	var uuids []string
	err := ensureDB().Model(&SnmpDevicesDataModel{}).
		Where("muid = ? AND oid_type = ?", muid, mibName).
		Pluck("uuid", &uuids).Error
	if err != nil {
		return err
	}
	return ensureDB().Transaction(func(tx *gorm.DB) error {
		if len(uuids) > 0 {
			if err := tx.Where("model_data_uuid IN ?", uuids).Delete(&DeviceRealData{}).Error; err != nil {
				return err
			}
		}
		return tx.Where("muid = ? AND oid_type = ?", muid, mibName).Delete(&SnmpDevicesDataModel{}).Error
	})
}

// SnmpModelMibSave 批量保存 MIB 条目（覆盖式：先删同名 MIB 下点位再写入）
func SnmpModelMibSave(list []*SnmpDevicesDataModel) error {
	if len(list) == 0 {
		return errors.New("SNMP: MIB 条目为空")
	}
	muid, mib := "", ""
	for _, value := range list {
		if err := snmpNormalize(value); err != nil {
			return err
		}
		if value.OidType == "" {
			return errors.New("SNMP: oid_type（MIB 名称）不能为空")
		}
		if muid == "" {
			muid, mib = value.Muid, value.OidType
		} else if value.Muid != muid || value.OidType != mib {
			return errors.New("SNMP: 单次仅能保存一个设备模型的同一 MIB")
		}
	}
	return ensureDB().Transaction(func(tx *gorm.DB) error {
		var uuids []string
		if err := tx.Model(&SnmpDevicesDataModel{}).
			Where("muid = ? AND oid_type = ?", muid, mib).Pluck("uuid", &uuids).Error; err != nil {
			return err
		}
		if len(uuids) > 0 {
			if err := tx.Where("model_data_uuid IN ?", uuids).Delete(&DeviceRealData{}).Error; err != nil {
				return err
			}
		}
		if err := tx.Where("muid = ? AND oid_type = ?", muid, mib).Delete(&SnmpDevicesDataModel{}).Error; err != nil {
			return err
		}
		return tx.Create(list).Error
	})
}

// SnmpModelHistoryMibsGet 查询历史（devices_history_data_list 侧）引用过的 MIB 名称
func SnmpModelHistoryMibsGet(muid string) ([]string, error) {
	var names []string
	err := ensureDB().Model(&SnmpDevicesDataModel{}).
		Where("muid = ? AND oid_type <> ''", muid).
		Distinct().Pluck("oid_type", &names).Error
	sortStrings(names)
	return names, err
}

// ==================== SimS7（西门子 S7） ====================

// simS7DataFromType SimS7 数据来源区：1=MB/M区 2=DB 3=I/Q 区
func simS7DataFromType(count int) (string, error) {
	switch count {
	case 1:
		return "M", nil
	case 2:
		return "DB", nil
	case 3:
		return "I", nil
	}
	return "", fmt.Errorf("SimS7: 非法数据来源类型 %d（1=M 2=DB 3=I/Q）", count)
}

// simS7Normalize 校验并归一化 SimS7 点位：DB 区必须带 db_index，偏移非负
func simS7Normalize(simS7DataModel *SimS7DataModel) error {
	if simS7DataModel == nil {
		return errors.New("SimS7: 点位为空")
	}
	region, err := simS7DataFromType(simS7DataModel.DataFromType)
	if err != nil {
		return err
	}
	if region == "DB" && simS7DataModel.DbIndex < 0 {
		return fmt.Errorf("SimS7: DB 区必须指定 db_index（当前 %d）", simS7DataModel.DbIndex)
	}
	// db_offset 为字符串形式的字节偏移（允许 "0"、" 4 " 与 "0x10" 两种写法）
	offset, err := strconv.Atoi(protoNormalizeID(simS7DataModel.DbOffset))
	if err != nil || offset < 0 {
		return fmt.Errorf("SimS7: 偏移非法 %q", simS7DataModel.DbOffset)
	}
	simS7DataModel.DbOffset = strconv.Itoa(offset)
	if _, ok := protoTypeCode(simS7DataModel.Type); !ok {
		return fmt.Errorf("SimS7: 非法数据类型 %q", simS7DataModel.Type)
	}
	if _, err := sims7RegisterCount(simS7DataModel.Type, simS7DataModel.StringMaxLength); err != nil {
		return err
	}
	if err := protoValidateConversion(simS7DataModel.ConversionExpression); err != nil {
		return fmt.Errorf("SimS7: %w", err)
	}
	protoEnsureUUID(simS7DataModel)
	protoTrimName(simS7DataModel)
	return nil
}

// SimS7ModelAdd 新增 SimS7 数据模型点位
func SimS7ModelAdd(simS7DataModel *SimS7DataModel) error {
	if err := simS7Normalize(simS7DataModel); err != nil {
		return err
	}
	return ensureDB().Create(simS7DataModel).Error
}

// SimS7ModelUpdate 更新 SimS7 数据模型点位
func SimS7ModelUpdate(simS7DataModel *SimS7DataModel) error {
	if err := simS7Normalize(simS7DataModel); err != nil {
		return err
	}
	return ensureDB().Save(simS7DataModel).Error
}

// SimS7ModelDel 删除 SimS7 点位
func SimS7ModelDel(id interface{}) error { return protoRowDel[SimS7DataModel](id) }

// SimS7ModelList 分页查询 SimS7 点位
func SimS7ModelList(page, size int, muid string) ([]*SimS7DataModel, int64, error) {
	return protoMuidList[SimS7DataModel](page, size, muid, "")
}

// SimS7ModelDataAdd 批量新增 SimS7 点位（同区/偏移去重）
func SimS7ModelDataAdd(list []*SimS7DataModel) error {
	if len(list) == 0 {
		return errors.New("SimS7: 数据模型无点位")
	}
	for _, value := range list {
		if err := simS7Normalize(value); err != nil {
			return err
		}
		var count int64
		err := ensureDB().Model(&SimS7DataModel{}).
			Where("muid = ? AND db_index = ? AND db_offset = ?", value.Muid, value.DbIndex, value.DbOffset).
			Count(&count).Error
		if err != nil {
			return err
		}
		if count > 0 {
			return fmt.Errorf("SimS7: DB%d 偏移 %s 已占用", value.DbIndex, value.DbOffset)
		}
	}
	return ensureDB().Create(list).Error
}

// SimS7ModelDataEdit 更新 SimS7 点位
func SimS7ModelDataEdit(id interface{}, simS7DataModel *SimS7DataModel) error {
	if err := simS7Normalize(simS7DataModel); err != nil {
		return err
	}
	return protoRowEdit(id, simS7DataModel, cfgSimS7)
}

// SimS7ModelDataDel 删除 SimS7 点位
func SimS7ModelDataDel(id interface{}) error { return protoRowDel[SimS7DataModel](id) }

// SimS7ModelDataList 按设备模型 uuid 分页查询 SimS7 点位
func SimS7ModelDataList(page, size int, muid string) ([]*SimS7DataModel, int64, error) {
	return protoMuidList[SimS7DataModel](page, size, muid, "")
}

// ==================== COMLI ====================

// COMLIModelAdd 新增 COMLI 点位
func COMLIModelAdd(comliDevicesDataModel *ComliDevicesDataModel) error {
	if err := normalizeCOMLIModel(comliDevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Create(comliDevicesDataModel).Error
}

// COMLIModelUpdate 更新 COMLI 点位
func COMLIModelUpdate(comliDevicesDataModel *ComliDevicesDataModel) error {
	if err := normalizeCOMLIModel(comliDevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Save(comliDevicesDataModel).Error
}

// COMLIModelDel 删除 COMLI 点位
func COMLIModelDel(id interface{}) error { return protoRowDel[ComliDevicesDataModel](id) }

// COMLIModelList 分页查询 COMLI 点位（站.区.地址 排序）
func COMLIModelList(page, size int, muid string) ([]*ComliDevicesDataModel, int64, error) {
	var list []*ComliDevicesDataModel
	var total int64
	tx := ensureDB().Model(&ComliDevicesDataModel{})
	if muid != "" {
		tx = tx.Where("muid = ?", muid)
	}
	tx = tx.Order("station asc, area asc, address asc")
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// COMLIModelDataAdd 批量新增 COMLI 点位（同站/区/地址去重）
func COMLIModelDataAdd(list []*ComliDevicesDataModel) error {
	if len(list) == 0 {
		return errors.New("COMLI: 数据模型无点位")
	}
	for _, value := range list {
		if err := normalizeCOMLIModel(value); err != nil {
			return err
		}
		var count int64
		err := ensureDB().Model(&ComliDevicesDataModel{}).
			Where("muid = ? AND station = ? AND area = ? AND address = ?", value.Muid, value.Station, value.Area, value.Address).
			Count(&count).Error
		if err != nil {
			return err
		}
		if count > 0 {
			return fmt.Errorf("COMLI: 站%d 区%d 地址%d 已占用", value.Station, value.Area, value.Address)
		}
	}
	return ensureDB().Create(list).Error
}

// COMLIModelDataEdit 更新 COMLI 点位
func COMLIModelDataEdit(id interface{}, comliDevicesDataModel *ComliDevicesDataModel) error {
	if err := normalizeCOMLIModel(comliDevicesDataModel); err != nil {
		return err
	}
	return protoRowEdit(id, comliDevicesDataModel, cfgComli)
}

// COMLIModelDataDel 删除 COMLI 点位
func COMLIModelDataDel(id interface{}) error { return protoRowDel[ComliDevicesDataModel](id) }

// COMLIModelDataList 按设备模型 uuid 分页查询 COMLI 点位
func COMLIModelDataList(page, size int, muid string) ([]*ComliDevicesDataModel, int64, error) {
	return protoMuidList[ComliDevicesDataModel](page, size, muid, "")
}

// ==================== Fins ====================

// finsAddressKey 生成 Fins 点位唯一键（区+体号+地址+bit），用于重复检测
func finsAddressKey(finsDevicesDataModel *FinsDevicesDataModel) string {
	return fmt.Sprintf("%s|%d|%d|%d", strings.ToUpper(finsDevicesDataModel.Area), finsDevicesDataModel.EmBank, finsDevicesDataModel.Address, finsDevicesDataModel.Bit)
}

// FinsModelAdd 新增 Fins 点位
func FinsModelAdd(finsDevicesDataModel *FinsDevicesDataModel) error {
	if err := NormalizeAndValidateFinsModel(finsDevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Create(finsDevicesDataModel).Error
}

// FinsModelUpdate 更新 Fins 点位
func FinsModelUpdate(finsDevicesDataModel *FinsDevicesDataModel) error {
	if err := NormalizeAndValidateFinsModel(finsDevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Save(finsDevicesDataModel).Error
}

// FinsModelDel 删除 Fins 点位（结构化点位被引用时拒绝，避免缓冲区错位）
func FinsModelDel(id interface{}) error {
	var finsDevicesDataModel FinsDevicesDataModel
	if err := ensureDB().Where("id = ?", id).First(&finsDevicesDataModel).Error; err != nil {
		return err
	}
	if finsDevicesDataModel.Type == protoDataTypeName(realTypeString) {
		ok, err := finsStructuredDataReferenced(finsDevicesDataModel.Uuid, finsDevicesDataModel.StringMaxLength)
		if err != nil {
			return err
		}
		if ok {
			return fmt.Errorf("Fins: 字符串点位 %s 正被实时数据引用", finsDevicesDataModel.Uuid)
		}
	}
	return protoRowDel[FinsDevicesDataModel](id)
}

// FinsModelList 分页查询 Fins 点位
func FinsModelList(page, size int, muid string) ([]*FinsDevicesDataModel, int64, error) {
	return protoMuidList[FinsDevicesDataModel](page, size, muid, "")
}

// FinsModelDataAdd 批量新增 Fins 点位（同存储区/地址/bit 去重）
func FinsModelDataAdd(list []*FinsDevicesDataModel) error {
	if len(list) == 0 {
		return errors.New("Fins: 数据模型无点位")
	}
	seen := map[string]bool{}
	for _, value := range list {
		if err := NormalizeAndValidateFinsModel(value); err != nil {
			return err
		}
		value2 := finsAddressKey(value)
		if seen[value2] {
			return fmt.Errorf("Fins: 地址 %s 在点表内重复", value2)
		}
		seen[value2] = true
	}
	return ensureDB().Create(list).Error
}

// FinsModelDataEdit 更新 Fins 点位
func FinsModelDataEdit(id interface{}, finsDevicesDataModel *FinsDevicesDataModel) error {
	if err := NormalizeAndValidateFinsModel(finsDevicesDataModel); err != nil {
		return err
	}
	return protoRowEdit(id, finsDevicesDataModel, cfgFins)
}

// FinsModelDataDel 删除 Fins 点位
func FinsModelDataDel(id interface{}) error { return FinsModelDel(id) }

// FinsModelDataList 按设备模型 uuid 分页查询 Fins 点位
func FinsModelDataList(page, size int, muid string) ([]*FinsDevicesDataModel, int64, error) {
	return protoMuidList[FinsDevicesDataModel](page, size, muid, "")
}

// ImportFinsModelData 导入 Fins 点表（事务：整表校验通过后覆盖写入，并清理失效实时数据）
func ImportFinsModelData(muid string, list []*FinsDevicesDataModel) error {
	if muid == "" {
		return errors.New("Fins: muid 不能为空")
	}
	if len(list) == 0 {
		return errors.New("Fins: 导入点表为空")
	}
	for _, value := range list {
		if value == nil {
			return errors.New("Fins: 导入点表含空点位")
		}
		if err := NormalizeAndValidateFinsModel(value); err != nil {
			return err
		}
		value.Muid = muid
		protoEnsureUUID(value)
	}
	var old []string
	return ensureDB().Transaction(func(tx *gorm.DB) error {
		if err := tx.Model(&FinsDevicesDataModel{}).Where("muid = ?", muid).Pluck("uuid", &old).Error; err != nil {
			return err
		}
		if err := tx.Where("muid = ?", muid).Delete(&FinsDevicesDataModel{}).Error; err != nil {
			return err
		}
		if err := tx.Create(list).Error; err != nil {
			return err
		}
		if len(old) == 0 {
			return nil
		}
		// 保留导入后仍存在的点位，清理已消失的实时数据
		keep := make([]string, 0, len(list))
		for _, value2 := range list {
			keep = append(keep, value2.Uuid)
		}
		return tx.Where("model_data_uuid = ? AND model_data_uuid NOT IN ?", old, keep).
			Delete(&DeviceRealData{}).Error
	})
}

// ==================== EtherNet/IP ====================

// EthernetIPModelAdd 新增 EtherNet/IP 点位
func EthernetIPModelAdd(ethernetipDevicesDataModel *EthernetipDevicesDataModel) error {
	if err := NormalizeAndValidateEthernetIPModel(ethernetipDevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Create(ethernetipDevicesDataModel).Error
}

// EthernetIPModelUpdate 更新 EtherNet/IP 点位
func EthernetIPModelUpdate(ethernetipDevicesDataModel *EthernetipDevicesDataModel) error {
	if err := NormalizeAndValidateEthernetIPModel(ethernetipDevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Save(ethernetipDevicesDataModel).Error
}

// EthernetIPModelDel 删除 EtherNet/IP 点位
func EthernetIPModelDel(id interface{}) error { return protoRowDel[EthernetipDevicesDataModel](id) }

// EthernetIPModelList 分页查询 EtherNet/IP 点位（按标签名排序）
func EthernetIPModelList(page, size int, muid string) ([]*EthernetipDevicesDataModel, int64, error) {
	var list []*EthernetipDevicesDataModel
	var total int64
	tx := ensureDB().Model(&EthernetipDevicesDataModel{})
	if muid != "" {
		tx = tx.Where("muid = ?", muid)
	}
	tx = tx.Order("tag_name asc")
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// EthernetIPModelDataAdd 批量新增 EtherNet/IP 点位（标签名去重）
func EthernetIPModelDataAdd(list []*EthernetipDevicesDataModel) error {
	if err := NormalizeAndValidateEthernetIPDataModel(list); err != nil {
		return err
	}
	return ensureDB().Create(list).Error
}

// EthernetIPModelDataEdit 更新 EtherNet/IP 点位
func EthernetIPModelDataEdit(id interface{}, ethernetipDevicesDataModel *EthernetipDevicesDataModel) error {
	if err := NormalizeAndValidateEthernetIPModel(ethernetipDevicesDataModel); err != nil {
		return err
	}
	return protoRowEdit(id, ethernetipDevicesDataModel, cfgEthernetIP)
}

// EthernetIPModelDataDel 删除 EtherNet/IP 点位
func EthernetIPModelDataDel(id interface{}) error { return protoRowDel[EthernetipDevicesDataModel](id) }

// EthernetIPModelDataList 按设备模型 uuid 分页查询 EtherNet/IP 点位
func EthernetIPModelDataList(page, size int, muid string) ([]*EthernetipDevicesDataModel, int64, error) {
	return protoMuidList[EthernetipDevicesDataModel](page, size, muid, "")
}

// ==================== RESTFul ====================

// restFulNormalize 校验并归一化 RESTFul 点位：nodeid 为 JSON 路径（$ 开头或 a.b.c）
func restFulNormalize(restFulDataModel *RestFulDataModel) error {
	if restFulDataModel == nil {
		return errors.New("RESTFul: 点位为空")
	}
	text := strings.TrimSpace(restFulDataModel.Nodeid)
	if text == "" {
		return errors.New("RESTFul: nodeid（JSON 路径）不能为空")
	}
	if text != "$" {
		if !strings.HasPrefix(text, "$.") && !strings.HasPrefix(text, "$[") && !strings.HasPrefix(text, "/") {
			text = "$." + strings.TrimPrefix(text, ".")
		}
	}
	restFulDataModel.Nodeid = text
	if _, ok := protoTypeCode(restFulDataModel.Type); !ok {
		return fmt.Errorf("RESTFul: 非法数据类型 %q", restFulDataModel.Type)
	}
	if err := protoValidateConversion(restFulDataModel.ConversionExpression); err != nil {
		return fmt.Errorf("RESTFul: %w", err)
	}
	protoEnsureUUID(restFulDataModel)
	protoTrimName(restFulDataModel)
	return nil
}

// RESTFulModelAdd 新增 RESTFul 数据模型
func RESTFulModelAdd(restFulDataModel *RestFulDataModel) error {
	if err := restFulNormalize(restFulDataModel); err != nil {
		return err
	}
	return ensureDB().Create(restFulDataModel).Error
}

// RESTFulModelUpdate 更新 RESTFul 数据模型
func RESTFulModelUpdate(restFulDataModel *RestFulDataModel) error {
	if err := restFulNormalize(restFulDataModel); err != nil {
		return err
	}
	return ensureDB().Save(restFulDataModel).Error
}

// RESTFulModelDel 删除 RESTFul 数据模型
func RESTFulModelDel(id interface{}) error { return protoRowDel[RestFulDataModel](id) }

// RESTFulModelList 分页查询 RESTFul 数据模型
func RESTFulModelList(page, size int, muid string) ([]*RestFulDataModel, int64, error) {
	return protoMuidList[RestFulDataModel](page, size, muid, "")
}

// RESTFulDataAdd 新增 RESTFul 数据点位
func RESTFulDataAdd(restFulDataModel *RestFulDataModel) error {
	return RESTFulModelAdd(restFulDataModel)
}

// RESTFulDataEdit 更新 RESTFul 数据点位
func RESTFulDataEdit(restFulDataModel *RestFulDataModel) error {
	return RESTFulModelUpdate(restFulDataModel)
}

// RESTFulDataDel 删除 RESTFul 数据点位
func RESTFulDataDel(id interface{}) error { return protoRowDel[RestFulDataModel](id) }

// RESTFulDataList 分页查询 RESTFul 数据点位
func RESTFulDataList(page, size int, muid string) ([]*RestFulDataModel, int64, error) {
	return RESTFulModelList(page, size, muid)
}

// RESTFulDataDealWith 处理 RESTFul 返回报文：按各点位 JSON 路径抽取字段、
// 依数据类型转换并写入实时数据（抽取失败的路径跳过，不影响其余点位）
func RESTFulDataDealWith(muid string, body map[string]interface{}) (int, error) {
	if muid == "" {
		return 0, errors.New("RESTFul: muid 不能为空")
	}
	if len(body) == 0 {
		return 0, errors.New("RESTFul: 报文为空")
	}
	var list []*RestFulDataModel
	if err := ensureDB().Where("muid = ?", muid).Find(&list).Error; err != nil {
		return 0, err
	}
	dealt := 0
	for _, value := range list {
		if value == nil {
			continue
		}
		value2, ok := jsonPathLookup(body, value.Nodeid)
		if !ok {
			continue
		}
		text := fmt.Sprint(value2)
		if text == "" {
			continue
		}
		if err := ensureDB().Model(&DeviceRealData{}).
			Where("model_data_uuid = ?", value.Uuid).
			Update("value", text).Error; err != nil {
			return dealt, err
		}
		dealt++
	}
	return dealt, nil
}

// jsonPathLookup 按简化 JSON 路径（$.a.b / a.b[0]）取值
func jsonPathLookup(body map[string]interface{}, path string) (interface{}, bool) {
	cur := interface{}(body)
	for _, seg := range strings.FieldsFunc(path, func(data rune) bool { return data == '.' || data == '$' || data == '[' || data == ']' }) {
		if seg == "" {
			continue
		}
		mapping, ok := cur.(map[string]interface{})
		if !ok {
			return nil, false
		}
		cur, ok = mapping[seg]
		if !ok {
			return nil, false
		}
	}
	return cur, true
}

// ==================== VirtualDevice ====================

// virtualNormalize 校验并归一化虚拟设备点位（nodeid 为表达式/上游点引用）
func virtualNormalize(virtualDeviceDataModel *VirtualDeviceDataModel) error {
	if virtualDeviceDataModel == nil {
		return errors.New("VirtualDevice: 点位为空")
	}
	if strings.TrimSpace(virtualDeviceDataModel.Nodeid) == "" {
		return errors.New("VirtualDevice: nodeid 不能为空")
	}
	if _, ok := protoTypeCode(virtualDeviceDataModel.Type); !ok {
		return fmt.Errorf("VirtualDevice: 非法数据类型 %q", virtualDeviceDataModel.Type)
	}
	if err := protoValidateConversion(virtualDeviceDataModel.ConversionExpression); err != nil {
		return fmt.Errorf("VirtualDevice: %w", err)
	}
	protoEnsureUUID(virtualDeviceDataModel)
	protoTrimName(virtualDeviceDataModel)
	return nil
}

// VirtualDeviceModelAdd 新增虚拟设备数据模型
func VirtualDeviceModelAdd(virtualDeviceDataModel *VirtualDeviceDataModel) error {
	if err := virtualNormalize(virtualDeviceDataModel); err != nil {
		return err
	}
	return ensureDB().Create(virtualDeviceDataModel).Error
}

// VirtualDeviceModelUpdate 更新虚拟设备数据模型
func VirtualDeviceModelUpdate(virtualDeviceDataModel *VirtualDeviceDataModel) error {
	if err := virtualNormalize(virtualDeviceDataModel); err != nil {
		return err
	}
	return ensureDB().Save(virtualDeviceDataModel).Error
}

// VirtualDeviceModelDel 删除虚拟设备数据模型
func VirtualDeviceModelDel(id interface{}) error { return protoRowDel[VirtualDeviceDataModel](id) }

// VirtualDeviceModelList 分页查询虚拟设备数据模型
func VirtualDeviceModelList(page, size int, muid string) ([]*VirtualDeviceDataModel, int64, error) {
	return protoMuidList[VirtualDeviceDataModel](page, size, muid, "")
}

// VirtualDeviceDataAdd 新增虚拟设备数据点位
func VirtualDeviceDataAdd(virtualDeviceDataModel *VirtualDeviceDataModel) error {
	return VirtualDeviceModelAdd(virtualDeviceDataModel)
}

// VirtualDeviceDataEdit 更新虚拟设备数据点位
func VirtualDeviceDataEdit(virtualDeviceDataModel *VirtualDeviceDataModel) error {
	return VirtualDeviceModelUpdate(virtualDeviceDataModel)
}

// VirtualDeviceDataDel 删除虚拟设备数据点位
func VirtualDeviceDataDel(id interface{}) error { return protoRowDel[VirtualDeviceDataModel](id) }

// VirtualDeviceDataList 分页查询虚拟设备数据点位
func VirtualDeviceDataList(page, size int, muid string) ([]*VirtualDeviceDataModel, int64, error) {
	return VirtualDeviceModelList(page, size, muid)
}

// ==================== 项目（ProjectLists） ====================

// ProjectModelAdd 新增项目：自动分配 uuid，创建者取创建人名称
func ProjectModelAdd(projectLists *ProjectLists) error {
	if projectLists == nil {
		return errors.New("project: 项目为空")
	}
	if strings.TrimSpace(projectLists.Name) == "" {
		return errors.New("project: 项目名称不能为空")
	}
	projectLists.Name = strings.Join(strings.Fields(projectLists.Name), " ")
	if projectLists.Uuid == "" {
		projectLists.Uuid = RandString(16)
	}
	var count int64
	if err := ensureDB().Model(&ProjectLists{}).Where("uuid = ?", projectLists.Uuid).Count(&count).Error; err != nil {
		return err
	}
	if count > 0 {
		return fmt.Errorf("project: 项目 uuid %s 已存在", projectLists.Uuid)
	}
	return ensureDB().Create(projectLists).Error
}

// ProjectModelUpdate 更新项目（uuid 不可变更）
func ProjectModelUpdate(projectLists *ProjectLists) error {
	if projectLists == nil {
		return errors.New("project: 项目为空")
	}
	var old ProjectLists
	if err := ensureDB().Where("uuid = ?", projectLists.Uuid).First(&old).Error; err != nil {
		return err
	}
	if strings.TrimSpace(projectLists.Name) == "" {
		return errors.New("project: 项目名称不能为空")
	}
	projectLists.Name = strings.Join(strings.Fields(projectLists.Name), " ")
	projectLists.Creator = old.Creator
	projectLists.CreatorUuid = old.CreatorUuid
	projectLists.SourceUuid = old.SourceUuid
	return ensureDB().Save(projectLists).Error
}

// ProjectModelDel 删除项目（事务：级联清理项目下设备与其实时数据）
func ProjectModelDel(id interface{}) error {
	var projectLists ProjectLists
	db := ensureDB()
	if err := db.Where("id = ?", id).First(&projectLists).Error; err != nil {
		return err
	}
	return db.Transaction(func(tx *gorm.DB) error {
		if err := tx.Where("project_uuid = ?", projectLists.Uuid).Delete(&DeviceRealData{}).Error; err != nil {
			return err
		}
		if err := tx.Where("uuid = ?", projectLists.Uuid).Delete(&ProjectLists{}).Error; err != nil {
			return err
		}
		return tx.Where("project_uuid = ?", projectLists.Uuid).Delete(&MonitorList{}).Error
	})
}

// ProjectModelList 分页查询项目列表（按创建时间倒序）
func ProjectModelList(page, size int, filters map[string]interface{}) ([]*ProjectLists, int64, error) {
	var list []*ProjectLists
	var total int64
	tx := applyFilters(ensureDB().Model(&ProjectLists{}), filters).Order("created_at desc")
	if err := listPage(tx, page, size, &list, &total); err != nil {
		return nil, 0, err
	}
	return list, total, nil
}

// ==================== 设备树（monitTree / ModuleTrees / TreeList / DeviceModelData） ====================

// ProtoNodeData 设备树 / 点位描述的通用视图（协议无关投影）
type ProtoNodeData struct {
	ProjectUuid         string
	Name                string
	Uuid                string
	NodeType            string // project / device / model / point
	DeviceUuid          string
	Muid                string
	ModelDataUuid       string
	ModelDataType       int
	ModelDataAuth       int
	ModelDataUnit       string
	ModelDataValue      string
	ModelDataConversion string
	ModelDataDeviceType int
	ConfigurationUid    string
	PageUuid            string
	DeviceType          int
	PointCount          int64
	Order               int64
}

// monitTree 为监控页构建设备树：项目 → 设备（monitor_list） → 点位分组（按数据模型 muid）。
// 返回的节点按层级 order 稳定排序，便于前端直接渲染。
func monitTree(projectUuid string) ([]*ProtoNodeData, error) {
	devs, err := GetAllDevices(projectUuid)
	if err != nil {
		return nil, err
	}
	roots := make([]*ProtoNodeData, 0, len(devs))
	for _, value := range devs {
		if value == nil {
			continue
		}
		roots = append(roots, &ProtoNodeData{
			ProjectUuid:      projectUuid,
			Name:             value.Name,
			Uuid:             value.Uuid,
			NodeType:         "device",
			DeviceUuid:       value.Uuid,
			ConfigurationUid: value.ConfigurationUid,
			PageUuid:         value.PageUuid,
			DeviceType:       devTypeCode(value),
			Order:            int64(len(roots)),
		})
	}
	sort.SliceStable(roots, func(i, count int) bool { return roots[i].Order < roots[count].Order })
	return roots, nil
}

// ModuleTrees 查询项目下全部监控模块树（含设备与其点位统计）
func ModuleTrees(projectUuid string) (map[string][]*ProtoNodeData, error) {
	devs, err := monitTree(projectUuid)
	if err != nil {
		return nil, err
	}
	if len(devs) == 0 {
		return map[string][]*ProtoNodeData{}, nil
	}
	uuids := make([]string, 0, len(devs))
	for _, value := range devs {
		uuids = append(uuids, value.Uuid)
	}
	var rows []struct {
		DeviceUuid string
		Muid       string
	}
	err = ensureDB().Model(&DeviceRealData{}).
		Select("device_uuid, muid").
		Where("device_uuid IN ?", uuids).
		Group("device_uuid, muid").
		Find(&rows).Error
	if err != nil {
		return nil, err
	}
	out := make(map[string][]*ProtoNodeData, len(devs))
	for _, value2 := range devs {
		out[value2.Uuid] = nil
	}
	for _, value3 := range rows {
		out[value3.DeviceUuid] = append(out[value3.DeviceUuid], &ProtoNodeData{
			ProjectUuid: projectUuid,
			NodeType:    "model",
			DeviceUuid:  value3.DeviceUuid,
			Muid:        value3.Muid,
		})
	}
	return out, nil
}

// TreeList 返回设备树扁平列表（供表格视图使用）：设备 + 其点位计数
func TreeList(projectUuid, keyword string) ([]*ProtoNodeData, error) {
	tx := ensureDB().Model(&DevicesModel{})
	if projectUuid != "" {
		tx = tx.Where("project_uuid = ?", projectUuid)
	}
	if keyword != "" {
		tx = tx.Where("name LIKE ?", "%"+keyword+"%")
	}
	var devs []*DevicesModel
	if err := tx.Order("name asc").Find(&devs).Error; err != nil {
		return nil, err
	}
	out := make([]*ProtoNodeData, 0, len(devs))
	for _, value := range devs {
		var cnt int64
		err := ensureDB().Model(&DeviceRealData{}).Where("device_uuid = ?", value.Uuid).Count(&cnt).Error
		if err != nil {
			return nil, err
		}
		out = append(out, &ProtoNodeData{
			ProjectUuid:      value.ProjectUuid,
			Name:             value.Name,
			Uuid:             value.Uuid,
			NodeType:         "device",
			DeviceUuid:       value.Uuid,
			ConfigurationUid: value.ConfigurationUid,
			PageUuid:         value.PageUuid,
			DeviceType:       devTypeCode(value),
			PointCount:       cnt,
		})
	}
	return out, nil
}

// DeviceModelData 按数据模型 uuid（muid）查询该模型下全部点位描述（跨协议聚合）
func DeviceModelData(muid string) ([]*ProtoNodeData, error) {
	if muid == "" {
		return nil, errors.New("muid 不能为空")
	}
	var rows []*DeviceRealData
	err := ensureDB().Where("muid = ?", muid).Order("name asc").Find(&rows).Error
	if err != nil {
		return nil, err
	}
	out := make([]*ProtoNodeData, 0, len(rows))
	for _, value := range rows {
		out = append(out, &ProtoNodeData{
			ProjectUuid:         value.ProjectUuid,
			Name:                value.Name,
			Uuid:                value.Uuid,
			NodeType:            "point",
			DeviceUuid:          value.DeviceUuid,
			Muid:                value.Muid,
			ModelDataUuid:       value.ModelDataUuid,
			ModelDataType:       value.Type,
			ModelDataAuth:       value.Auth,
			ModelDataUnit:       value.DataUnit,
			ModelDataValue:      value.Value,
			ModelDataConversion: value.ConversionExpression,
			ModelDataDeviceType: value.DeviceType,
		})
	}
	return out, nil
}

// DataModelGet 按 uuid 查询单条点位描述（跨协议聚合，命中即返回）
func DataModelGet(uuid string) (*ProtoNodeData, error) {
	if uuid == "" {
		return nil, errors.New("uuid 不能为空")
	}
	var deviceRealData DeviceRealData
	if err := ensureDB().Where("uuid = ?", uuid).First(&deviceRealData).Error; err != nil {
		return nil, err
	}
	return &ProtoNodeData{
		ProjectUuid:         deviceRealData.ProjectUuid,
		Name:                deviceRealData.Name,
		Uuid:                deviceRealData.Uuid,
		NodeType:            "point",
		DeviceUuid:          deviceRealData.DeviceUuid,
		Muid:                deviceRealData.Muid,
		ModelDataUuid:       deviceRealData.ModelDataUuid,
		ModelDataType:       deviceRealData.Type,
		ModelDataAuth:       deviceRealData.Auth,
		ModelDataUnit:       deviceRealData.DataUnit,
		ModelDataValue:      deviceRealData.Value,
		ModelDataConversion: deviceRealData.ConversionExpression,
	}, nil
}

// ModelDataEdit 统一入口：按协议编码更新点位配置
// （protoCode 对应 1=Modbus 2=IEC104 3=IEC61850 4=HJ212 5=CJT188 6=DLT645
//
//	7=BACnet 8=MQTT 9=OPC UA 10=SNMP 11=SimS7 12=SL651 13=RESTFul 14=VirtualDevice
//	15=COMLI 16=EtherNet/IP 17=Fins）
func ModelDataEdit(protoCode int, id interface{}, payload interface{}) error {
	switch protoCode {
	case 1:
		modbusDevicesDataModel, _ := payload.(*ModbusDevicesDataModel)
		return ModbusModelUpdate(modbusDevicesDataModel)
	case 2:
		iec104DevicesDataModel, _ := payload.(*Iec104DevicesDataModel)
		return IEC104NodeEdit(iec104DevicesDataModel)
	case 3:
		iec61850DevicesDataModel, _ := payload.(*Iec61850DevicesDataModel)
		return IEC61850NodeEdit(iec61850DevicesDataModel)
	case 4:
		hj212DevicesDataModel, _ := payload.(*Hj212DevicesDataModel)
		return HJ212NodeEdit(hj212DevicesDataModel)
	case 5:
		cjt188DevicesDataModel, _ := payload.(*Cjt188DevicesDataModel)
		return CJT188NodeEdit(cjt188DevicesDataModel)
	case 6:
		dlt645DevicesDataModel, _ := payload.(*Dlt645DevicesDataModel)
		return DLT645NodeEdit(dlt645DevicesDataModel)
	case 7:
		bacnetDevicesDataModel, _ := payload.(*BacnetDevicesDataModel)
		return BACnetNodeEdit(bacnetDevicesDataModel)
	case 8:
		mqttDevicesDataModel, _ := payload.(*MqttDevicesDataModel)
		return MqttNodeEdit(mqttDevicesDataModel)
	case 9:
		opcuaDevicesDataModel, _ := payload.(*OpcuaDevicesDataModel)
		return OpcuaNodeEdit(opcuaDevicesDataModel)
	case 10:
		snmpDevicesDataModel, _ := payload.(*SnmpDevicesDataModel)
		return SnmpModelUpdate(snmpDevicesDataModel)
	case 11:
		simS7DataModel, _ := payload.(*SimS7DataModel)
		return SimS7ModelUpdate(simS7DataModel)
	case 12:
		sl651DevicesDataModel, _ := payload.(*Sl651DevicesDataModel)
		return SL651ModelUpdate(sl651DevicesDataModel)
	case 13:
		restFulDataModel, _ := payload.(*RestFulDataModel)
		return RESTFulDataEdit(restFulDataModel)
	case 14:
		virtualDeviceDataModel, _ := payload.(*VirtualDeviceDataModel)
		return VirtualDeviceDataEdit(virtualDeviceDataModel)
	case 15:
		comliDevicesDataModel, _ := payload.(*ComliDevicesDataModel)
		return normalizeCOMLIModel(comliDevicesDataModel)
	case 16:
		ethernetipDevicesDataModel, _ := payload.(*EthernetipDevicesDataModel)
		return NormalizeAndValidateEthernetIPModel(ethernetipDevicesDataModel)
	case 17:
		finsDevicesDataModel, _ := payload.(*FinsDevicesDataModel)
		return NormalizeAndValidateFinsModel(finsDevicesDataModel)
	default:
		return fmt.Errorf("未知协议编码 %d", protoCode)
	}
}

// ==================== 项目视频列表（GB28181 扩展列） ====================

// gbVideoColumns GB28181 相关列：不存在时由 ALTER TABLE 补齐（幂等）
var gbVideoColumns = []struct {
	name string
	ddl  string
}{
	{"gb_code", "VARCHAR(250)"},
	{"gb_enable", "INTEGER DEFAULT 0"},
	{"gb_codec", "VARCHAR(250)"},
}

// ensureProjectVideoListGBColumns 幂等补齐 project_video_list 的 GB28181 列
func ensureProjectVideoListGBColumns() error {
	db := ensureDB()
	for _, value := range gbVideoColumns {
		if protoHasColumn(&ProjectVideoList{}, value.name) {
			var count int64
			if err := db.Raw("SELECT COUNT(*) FROM pragma_table_info('project_video_list') WHERE name = ?", value.name).Scan(&count).Error; err != nil {
				return err
			}
			if count > 0 {
				continue
			}
		}
		if err := db.Exec("ALTER TABLE project_video_list ADD COLUMN " + value.name + " " + value.ddl).Error; err != nil {
			// 列已存在（并发/重启后）时忽略
			if strings.Contains(strings.ToLower(err.Error()), "duplicate column") {
				continue
			}
			return err
		}
	}
	return nil
}

// ProjectVideoListAdd 新增视频通道（补齐 GB 列 + 校验国标编码）
func ProjectVideoListAdd(projectVideoList *ProjectVideoList) error {
	if projectVideoList == nil {
		return errors.New("video: 通道为空")
	}
	if err := ensureProjectVideoListGBColumns(); err != nil {
		return err
	}
	projectVideoList.Name = strings.Join(strings.Fields(projectVideoList.Name), " ")
	if projectVideoList.GbEnable == 1 && len(projectVideoList.GbCode) != 20 {
		return fmt.Errorf("video: 国标编码应为 20 位，当前 %d 位", len(projectVideoList.GbCode))
	}
	if projectVideoList.GbEnable == 1 && !protoIsHex(projectVideoList.GbCode) {
		return fmt.Errorf("video: 国标编码应为十六进制 %q", projectVideoList.GbCode)
	}
	if projectVideoList.Port <= 0 {
		projectVideoList.Port = 554
	}
	protoEnsureUUID(projectVideoList)
	return ensureDB().Create(projectVideoList).Error
}

// ProjectVideoListUpdate 更新视频通道（状态与国标启用位联动）
func ProjectVideoListUpdate(projectVideoList *ProjectVideoList) error {
	if projectVideoList == nil {
		return errors.New("video: 通道为空")
	}
	if err := ensureProjectVideoListGBColumns(); err != nil {
		return err
	}
	if projectVideoList.GbEnable == 1 && len(projectVideoList.GbCode) != 20 {
		return fmt.Errorf("video: 国标编码应为 20 位")
	}
	return ensureDB().Save(projectVideoList).Error
}

// ProjectVideoListDel 删除视频通道（事务：级联删除 GB28181 点位）
func ProjectVideoListDel(id interface{}) error {
	var projectVideoList ProjectVideoList
	db := ensureDB()
	if err := db.Where("id = ?", id).First(&projectVideoList).Error; err != nil {
		return err
	}
	return db.Transaction(func(tx *gorm.DB) error {
		if err := tx.Where("uuid = ?", projectVideoList.Uuid).Delete(&Gb28181Position{}).Error; err != nil {
			return err
		}
		return tx.Delete(&projectVideoList).Error
	})
}

// GetProjectVideoListByProject 按项目分页查询视频通道（先补齐 GB 列）
func GetProjectVideoListByProject(page, size int, projectUuid string) ([]*ProjectVideoList, int64, error) {
	if err := ensureProjectVideoListGBColumns(); err != nil {
		return nil, 0, err
	}
	filters := map[string]interface{}{}
	if projectUuid != "" {
		filters["project_uuid"] = projectUuid
	}
	return protoRowsList[ProjectVideoList](page, size, filters)
}

// ==================== 设备 / 分区（zone）事务化增删改 ====================

// protoZoneType 节点类型：device / zone（分组）
const (
	protoZoneTypeDevice = "device"
	protoZoneTypeZone   = "zone"
)

// addDeviceOrZoneInTransaction 在既有事务内写入设备及其监控项：
// devices_model 落库后同步 monitor_list（采集开关/超时），失败整体回滚
func addDeviceOrZoneInTransaction(tx *gorm.DB, devicesModel *DevicesModel, interval int) error {
	if devicesModel == nil {
		return errors.New("device: 设备为空")
	}
	if devicesModel.Uuid == "" {
		devicesModel.Uuid = RandString(16)
	}
	var count int64
	if err := tx.Model(&DevicesModel{}).Where("uuid = ?", devicesModel.Uuid).Count(&count).Error; err != nil {
		return err
	}
	if count > 0 {
		return fmt.Errorf("device: 设备 uuid %s 已存在", devicesModel.Uuid)
	}
	if err := tx.Create(devicesModel).Error; err != nil {
		return err
	}
	if interval <= 0 {
		interval = devicesModel.GatherNumber
	}
	if interval <= 0 {
		interval = 30
	}
	mon := &MonitorList{
		SID:              0,
		PID:              0,
		Name:             devicesModel.Name,
		Type:             devicesModel.Version,
		Timeout:          devicesModel.Timeout,
		ProjectUuid:      devicesModel.ProjectUuid,
		Interval:         interval,
		Described:        devicesModel.Described,
		DeviceType:       devTypeCode(devicesModel),
		ConfigurationUid: devicesModel.ConfigurationUid,
		PageUuid:         devicesModel.PageUuid,
		Uuid:             devicesModel.Uuid,
		Status:           0,
		IsEnable:         1,
	}
	return tx.Create(mon).Error
}

// addDeviceOrZone 新增设备或分区（事务）：分区仅落 devices_model，
// 设备额外创建 monitor_list 采集项
func addDeviceOrZone(devicesModel *DevicesModel, isZone bool, interval int) error {
	if devicesModel == nil {
		return errors.New("device: 设备为空")
	}
	if strings.TrimSpace(devicesModel.Name) == "" {
		return errors.New("device: 设备名称不能为空")
	}
	devicesModel.Name = strings.Join(strings.Fields(devicesModel.Name), " ")
	if devicesModel.ProjectUuid == "" {
		return errors.New("device: project_uuid 不能为空")
	}
	var projectLists ProjectLists
	if err := ensureDB().Where("uuid = ?", devicesModel.ProjectUuid).First(&projectLists).Error; err != nil {
		return fmt.Errorf("device: 项目 %s 不存在", devicesModel.ProjectUuid)
	}
	if isZone {
		devicesModel.Described = protoZoneTypeZone
	}
	return ensureDB().Transaction(func(tx *gorm.DB) error {
		if isZone {
			if devicesModel.Uuid == "" {
				devicesModel.Uuid = RandString(16)
			}
			return tx.Create(devicesModel).Error
		}
		return addDeviceOrZoneInTransaction(tx, devicesModel, interval)
	})
}

// AddCopiedDevices 批量复制设备（事务）：重写 uuid 与名称，保留原有配置字段
func AddCopiedDevices(srcIds []uint, projectUuid string, count int) ([]*DevicesModel, error) {
	if len(srcIds) == 0 {
		return nil, errors.New("device: 源设备为空")
	}
	if count <= 0 {
		count = 1
	}
	var srcs []*DevicesModel
	if err := ensureDB().Where("id IN ?", srcIds).Find(&srcs).Error; err != nil {
		return nil, err
	}
	out := make([]*DevicesModel, 0, len(srcs)*count)
	err := ensureDB().Transaction(func(tx *gorm.DB) error {
		for _, value := range srcs {
			if value == nil {
				continue
			}
			for i := 0; i < count; i++ {
				value2 := *value
				value2.ID = 0
				value2.CreatedAt = time.Time{}
				value2.UpdatedAt = time.Time{}
				value2.Uuid = RandString(16)
				value2.Name = value.Name + "_" + strconv.Itoa(i+1)
				if projectUuid != "" {
					value2.ProjectUuid = projectUuid
				}
				if err := addDeviceOrZoneInTransaction(tx, &value2, value.GatherNumber); err != nil {
					return err
				}
				out = append(out, &value2)
			}
		}
		return nil
	})
	if err != nil {
		return nil, err
	}
	return out, nil
}

// UpdateDeviceOrZone 更新设备或分区（事务）：设备改名时同步 monitor_list，
// 变更采集周期时一并更新
func protoUpdateDeviceOrZoneTx(devicesModel *DevicesModel) error {
	if devicesModel == nil {
		return errors.New("device: 设备为空")
	}
	if devicesModel.Uuid == "" {
		return errors.New("device: uuid 不能为空")
	}
	if strings.TrimSpace(devicesModel.Name) == "" {
		return errors.New("device: 设备名称不能为空")
	}
	devicesModel.Name = strings.Join(strings.Fields(devicesModel.Name), " ")
	return ensureDB().Transaction(func(tx *gorm.DB) error {
		var old DevicesModel
		if err := tx.Where("uuid = ?", devicesModel.Uuid).First(&old).Error; err != nil {
			return err
		}
		devicesModel.ID = old.ID
		if err := tx.Save(devicesModel).Error; err != nil {
			return err
		}
		updates := map[string]interface{}{"name": devicesModel.Name}
		if devicesModel.GatherNumber > 0 {
			updates["interval"] = devicesModel.GatherNumber
		}
		if devicesModel.Timeout != 0 {
			updates["timeout"] = devicesModel.Timeout
		}
		return tx.Model(&MonitorList{}).Where("uuid = ?", devicesModel.Uuid).Updates(updates).Error
	})
}

// DelDeviceOrZone 删除设备或分区（事务）：设备级联清理 monitor_list、
// 点位配置与实时数据；分区仅在其无子节点时允许删除
func protoDelDeviceOrZoneTx(id uint) error {
	var devicesModel DevicesModel
	db := ensureDB()
	if err := db.Where("id = ?", id).First(&devicesModel).Error; err != nil {
		return err
	}
	isZone := devicesModel.Described == protoZoneTypeZone
	return db.Transaction(func(tx *gorm.DB) error {
		if isZone {
			var count int64
			if err := tx.Model(&DevicesModel{}).
				Where("configuration_uid = ? AND uuid <> ?", devicesModel.Uuid, devicesModel.Uuid).Count(&count).Error; err != nil {
				return err
			}
			if count > 0 {
				return fmt.Errorf("device: 分组 %s 下仍有 %d 个子节点", devicesModel.Name, count)
			}
		}
		return protoDelDeviceOrZoneInTx(tx, &devicesModel)
	})
}

// protoUpdateZoneInTx 更新分区节点（分组仅更新 devices_model，不触碰采集项）
func protoUpdateZoneInTx(tx *gorm.DB, devicesModel *DevicesModel) error {
	var old DevicesModel
	if err := tx.Where("uuid = ?", devicesModel.Uuid).First(&old).Error; err != nil {
		return err
	}
	if old.Described != protoZoneTypeZone {
		return fmt.Errorf("device: %s 不是分区", devicesModel.Uuid)
	}
	devicesModel.ID = old.ID
	return tx.Save(devicesModel).Error
}

// protoDelAllDevicesInTx 事务内清空项目全部设备的采集项与点位数据
func protoDelAllDevicesInTx(tx *gorm.DB, projectUuid string) error {
	var uuids []string
	if err := tx.Model(&DevicesModel{}).Where("project_uuid = ?", projectUuid).
		Pluck("uuid", &uuids).Error; err != nil {
		return err
	}
	if len(uuids) == 0 {
		return nil
	}
	if err := tx.Where("device_uuid IN ?", uuids).Delete(&DeviceRealData{}).Error; err != nil {
		return err
	}
	if err := tx.Where("uuid IN ?", uuids).Delete(&MonitorList{}).Error; err != nil {
		return err
	}
	return tx.Where("uuid IN ?", uuids).Delete(&DevicesModel{}).Error
}

// protoDelDeviceOrZoneInTx 事务内删除单个设备/分区（DelDeviceOrZone 的事务体）
func protoDelDeviceOrZoneInTx(tx *gorm.DB, devicesModel *DevicesModel) error {
	if devicesModel.Described != protoZoneTypeZone {
		if err := tx.Where("uuid = ?", devicesModel.Uuid).Delete(&MonitorList{}).Error; err != nil {
			return err
		}
		if err := tx.Where("device_uuid = ?", devicesModel.Uuid).Delete(&DeviceRealData{}).Error; err != nil {
			return err
		}
	}
	return tx.Delete(&DevicesModel{}, devicesModel.ID).Error
}

// ==================== 配方版本去重 / 僵死执行恢复 ====================

// recipeExecRunning 配方执行中状态（与 recipe 包 ExecRunning 对齐：0=running）
const recipeExecRunning = 0

// recipeExecFailed 配方整体失败状态（3=failed）
const recipeExecFailed = 3

// CleanupDuplicateRecipeVersions 清理重复配方版本：同一 recipe_uuid 下版本号相同时，
// 仅保留 id 最小的一条，其余软删除；明细（items_json）随主行一并删除。
// 返回被清理的版本数。
func CleanupDuplicateRecipeVersions() (int, error) {
	db := ensureDB()
	type dupRow struct {
		RecipeUuid string
		Version    string
	}
	var dups []dupRow
	err := db.Model(&DataRecipeVersion{}).
		Select("recipe_uuid, version").
		Group("recipe_uuid, version").
		Having("COUNT(*) > 1").
		Find(&dups).Error
	if err != nil {
		return 0, err
	}
	cleaned := 0
	for _, value := range dups {
		// 保留 id 最小者
		var keepIDs []uint
		err = db.Model(&DataRecipeVersion{}).
			Where("recipe_uuid = ? AND version = ?", value.RecipeUuid, value.Version).
			Order("id asc").Limit(1).Pluck("id", &keepIDs).Error
		if err != nil {
			return cleaned, err
		}
		if len(keepIDs) != 1 {
			continue
		}
		keep := keepIDs[0]
		err = db.Transaction(func(tx *gorm.DB) error {
			var doomed []string
			if err := tx.Model(&DataRecipeVersion{}).
				Where("recipe_uuid = ? AND version = ? AND id <> ?", value.RecipeUuid, value.Version, keep).
				Pluck("version_uuid", &doomed).Error; err != nil {
				return err
			}
			if len(doomed) == 0 {
				return nil
			}
			if err := tx.Where("recipe_uuid = ? AND version = ? AND id <> ?",
				value.RecipeUuid, value.Version, keep).Delete(&DataRecipeVersion{}).Error; err != nil {
				return err
			}
			cleaned += len(doomed)
			// 仍被保留版本引用的 recipe_uuid 无需处理；此处按 version_uuid 精确清理明细
			return tx.Where("recipe_uuid = ? AND version_uuid IN ?", value.RecipeUuid, doomed).
				Delete(&DataRecipeExecutionItem{}).Error
		})
		if err != nil {
			return cleaned, err
		}
	}
	return cleaned, nil
}

// RecoverStaleRecipeExecutions 恢复卡在「执行中」的过期执行记录：
// started_at 早于 before（零值时默认取 10 分钟前）且 status 仍为 running 的记录，
// 置为失败态并写入错误说明；事务内同步未完成的明细项。返回恢复条数。
func RecoverStaleRecipeExecutions(before time.Time) (int, error) {
	if before.IsZero() {
		before = time.Now().Add(-10 * time.Minute)
	}
	db := ensureDB()
	var stale []DataRecipeExecution
	err := db.Where("status = ? AND started_at < ?", recipeExecRunning, before).Find(&stale).Error
	if err != nil {
		return 0, err
	}
	recovered := 0
	msg := "执行超时，由巡检任务恢复为失败态"
	for _, value := range stale {
		row := value
		err = db.Transaction(func(tx *gorm.DB) error {
			if err := tx.Model(&DataRecipeExecutionItem{}).
				Where("execution_uuid = ? AND status = ?", row.ExecutionUuid, recipeExecRunning).
				Update("status", recipeExecFailed).Error; err != nil {
				return err
			}
			updates := map[string]interface{}{
				"status":        recipeExecFailed,
				"error_message": msg,
				"finished_at":   time.Now(),
			}
			if row.Total > 0 {
				updates["failed"] = row.Total - row.Succeeded
			}
			return tx.Model(&DataRecipeExecution{}).
				Where("execution_uuid = ?", row.ExecutionUuid).Updates(updates).Error
		})
		if err != nil {
			return recovered, err
		}
		recovered++
	}
	return recovered, nil
}

// __TAIL__
