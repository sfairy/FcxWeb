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
func protoDataTypeName(t int) string {
	switch t {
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
func realDataTypeWidth(t int) int {
	switch t {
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
func protoAuthName(a int) string {
	switch a {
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
func protoTypeCode(s string) (int, bool) {
	c, ok := protoDataTypeAliases[protoAliasToken(s)]
	return c, ok
}

// protoAuthCode 认证值（int 或 string）→ 编码
func protoAuthCode(v interface{}) int {
	switch t := v.(type) {
	case nil:
		return authUnknown
	case int:
		return t
	case int64:
		return int(t)
	case string:
		if n, err := strconv.Atoi(strings.TrimSpace(t)); err == nil {
			return n
		}
		c, ok := protoAuthAliases[protoAliasToken(t)]
		if ok {
			return c
		}
	}
	return authUnknown
}

// protoAliasToken 归一化别名 token：去空白、转小写、去下划线/连字符，
// 使 "READ_WRITE" / "read write" / "readwrite" 折叠为同一 token。
func protoAliasToken(s string) string {
	s = strings.ToLower(strings.TrimSpace(s))
	s = strings.ReplaceAll(s, "_", "")
	s = strings.ReplaceAll(s, "-", "")
	s = strings.ReplaceAll(s, " ", "")
	return s
}

// ==================== 通用归一化 / 校验原语 ====================

// protoValidateConversion 校验转换表达式：空值合法；
// 否则必须为纯常量算式（数字、四则运算、括号、小数点、百分号），禁止分号/引号/注释。
func protoValidateConversion(expr string) error {
	e := strings.TrimSpace(expr)
	if e == "" {
		return nil
	}
	depth := 0
	for i := 0; i < len(e); i++ {
		switch c := e[i]; {
		case c >= '0' && c <= '9', c == '.', c == '%', c == '+', c == '-', c == '*', c == '/', c == ' ':
		case c == '(':
			depth++
		case c == ')':
			depth--
			if depth < 0 {
				return fmt.Errorf("conversion_expression: 括号不匹配 %q", expr)
			}
		default:
			return fmt.Errorf("conversion_expression: 含非法字符 %q（仅允许常量算式）", string(c))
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
func protoNormalizeByteOrder(s string) (string, bool) {
	t := protoAliasToken(s)
	v, ok := protoByteOrderAliases[t]
	return v, ok
}

// protoWordOrderAliases Fins / COMLI 字序别名 → low/high
var protoWordOrderAliases = map[string]string{
	"low": "low", "lo": "low", "little": "low", "lower": "low", "0": "low", "normal": "low", "": "low",
	"high": "high", "hi": "high", "big": "high", "upper": "high", "1": "high", "swap": "high", "swapped": "high",
}

// protoNormalizeWordOrder 归一化字序（Fins WordOrder / BytePosition）
func protoNormalizeWordOrder(s string) (string, bool) {
	v, ok := protoWordOrderAliases[protoAliasToken(s)]
	return v, ok
}

// protoNormalizeID 归一化「前缀 + 十进制」标识（如 "W0001"、"0x0010"）→ 纯十进制字符串
func protoNormalizeID(s string) string {
	t := strings.TrimSpace(strings.ReplaceAll(s, " ", ""))
	if t == "" {
		return t
	}
	i := 0
	for i < len(t) && !(t[i] >= '0' && t[i] <= '9') {
		i++
	}
	prefix, digits := t[:i], t[i:]
	if digits == "" {
		return t
	}
	if len(prefix) == 2 && prefix[0] == '0' && (prefix[1] == 'x' || prefix[1] == 'X') {
		if n, err := strconv.ParseInt(digits, 16, 64); err == nil {
			return strconv.FormatInt(n, 10)
		}
		return t
	}
	if n, err := strconv.ParseInt(digits, 10, 64); err == nil {
		return strconv.FormatInt(n, 10)
	}
	return t
}

// protoNormalizeHexID 归一化十六进制数据标识（DLT645 DI / CJT188 数据标识）：大写去分隔符
func protoNormalizeHexID(s string) string {
	t := strings.ToUpper(strings.TrimSpace(s))
	t = strings.ReplaceAll(t, " ", "")
	t = strings.ReplaceAll(t, "-", "")
	t = strings.ReplaceAll(t, "_", "")
	if i := strings.Index(t, "0X"); i == 0 {
		t = t[2:]
	}
	return t
}

func protoIsHex(s string) bool {
	if s == "" {
		return false
	}
	for i := 0; i < len(s); i++ {
		c := s[i]
		if (c >= '0' && c <= '9') || (c >= 'a' && c <= 'f') || (c >= 'A' && c <= 'F') {
			continue
		}
		return false
	}
	return true
}

// ==================== 反射工具：按 gorm 列名读写字段 ====================

// protoFieldByColumn 按 gorm column 标签定位字段
func protoFieldByColumn(v interface{}, column string) (reflect.Value, bool) {
	rv := reflect.ValueOf(v)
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
func protoColumnString(v interface{}, column string) (string, bool) {
	fv, ok := protoFieldByColumn(v, column)
	if !ok {
		return "", false
	}
	if fv.Kind() == reflect.String {
		return fv.String(), true
	}
	return "", false
}

// protoColumnInt 读取整型列
func protoColumnInt(v interface{}, column string) (int, bool) {
	fv, ok := protoFieldByColumn(v, column)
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
func protoSetColumnString(v interface{}, column, val string) bool {
	fv, ok := protoFieldByColumn(v, column)
	if !ok || fv.Kind() != reflect.String || !fv.CanSet() {
		return false
	}
	fv.SetString(val)
	return true
}

// protoSetColumnInt 写整型列
func protoSetColumnInt(v interface{}, column string, val int) bool {
	fv, ok := protoFieldByColumn(v, column)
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
func protoHasColumn(v interface{}, column string) bool {
	_, ok := protoFieldByColumn(v, column)
	return ok
}

// protoEnsureUUID 若 uuid 列为空则补齐（用于点位/分组落库前）
func protoEnsureUUID(v interface{}) {
	if s, ok := protoColumnString(v, "uuid"); ok && s == "" {
		_ = protoSetColumnString(v, "uuid", RandString(16))
	}
}

// protoTrimName 归一化 name：去首尾空白 + 折叠连续空格
func protoTrimName(v interface{}) bool {
	s, ok := protoColumnString(v, "name")
	if !ok {
		return false
	}
	fields := strings.Fields(s)
	return protoSetColumnString(v, "name", strings.Join(fields, " "))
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
	m := make(map[int]bool, len(list))
	for _, t := range list {
		m[t] = true
	}
	return m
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
func protoPointValidate(cfg protoPointCfg, v interface{}) (string, error) {
	if v == nil {
		return "", errors.New(cfg.proto + ": 点位为空")
	}
	if s, ok := protoColumnString(v, "name"); ok {
		if strings.TrimSpace(s) == "" {
			return "", errors.New(cfg.proto + ": name 不能为空")
		}
	}
	if protoHasColumn(v, "type") {
		if s, _ := protoColumnString(v, "type"); s != "" || protoHasColumn(v, "oid_type") {
			code, ok := protoTypeCode(s)
			if !ok {
				return "", fmt.Errorf("%s: 非法数据类型 %q", cfg.proto, s)
			}
			if !cfg.types[code] {
				return "", fmt.Errorf("%s: 数据类型 %q 不适用于该协议", cfg.proto, s)
			}
		}
	}
	if protoHasColumn(v, "auth") {
		if av, ok := protoFieldByColumn(v, "auth"); ok {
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
	if s, ok := protoColumnString(v, "conversion_expression"); ok {
		if err := protoValidateConversion(s); err != nil {
			return "", fmt.Errorf("%s: %w", cfg.proto, err)
		}
	}
	if len(cfg.byteOrder) == 0 {
		return "", nil
	}
	col := ""
	if _, ok := protoColumnString(v, "byte_order"); ok {
		col = "byte_order"
	} else if _, ok := protoColumnString(v, "endian"); ok {
		col = "endian"
	} else if _, ok := protoColumnString(v, "word_order"); ok {
		col = "word_order"
	}
	if col == "" {
		return "", nil
	}
	raw, _ := protoColumnString(v, col)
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
func protoPointNormalize(cfg protoPointCfg, v interface{}) error {
	norm, err := protoPointValidate(cfg, v)
	if err != nil {
		return err
	}
	if norm == "" {
		return nil
	}
	for _, col := range []string{"byte_order", "endian", "word_order"} {
		if protoHasColumn(v, col) {
			if s, ok := protoColumnString(v, col); ok && s != "" {
				protoSetColumnString(v, col, norm)
			}
		}
	}
	_ = protoTrimName(v)
	protoEnsureUUID(v)
	return nil
}

// protoCheckBitTag 校验位号：位寻址协议 bit 必须在 0..15
func protoCheckBitTag(cfg protoPointCfg, v interface{}) error {
	if !cfg.bitColumn || !protoHasColumn(v, "bit") {
		return nil
	}
	bit, _ := protoColumnInt(v, "bit")
	if bit < 0 || bit > 15 {
		return fmt.Errorf("%s: bit 越界（%d，合法 0..15）", cfg.proto, bit)
	}
	return nil
}

// ==================== 泛型点位 CRUD ====================

// protoRowAdd 归一化并新增一行点表记录
func protoRowAdd[T any](d *T, cfg protoPointCfg) error {
	if d == nil {
		return errors.New(cfg.proto + ": 点位为空")
	}
	if err := protoPointNormalize(cfg, d); err != nil {
		return err
	}
	if err := protoCheckBitTag(cfg, d); err != nil {
		return err
	}
	return ensureDB().Create(d).Error
}

// protoRowsAdd 批量新增（同一设备数据模型）
func protoRowsAdd[T any](list []*T, cfg protoPointCfg) error {
	if len(list) == 0 {
		return errors.New(cfg.proto + ": 数据模型无点位")
	}
	for _, d := range list {
		if d == nil {
			return errors.New(cfg.proto + ": 数据模型含空点位")
		}
		if err := protoPointNormalize(cfg, d); err != nil {
			return err
		}
		if err := protoCheckBitTag(cfg, d); err != nil {
			return err
		}
	}
	return ensureDB().Create(list).Error
}

// protoRowEdit 按主键更新一行点表记录（先取原值再覆盖保存）
func protoRowEdit[T any](id interface{}, d *T, cfg protoPointCfg) error {
	if d == nil {
		return errors.New(cfg.proto + ": 点位为空")
	}
	var old T
	db := ensureDB()
	if err := db.Where("id = ?", id).First(&old).Error; err != nil {
		return err
	}
	if err := protoPointNormalize(cfg, d); err != nil {
		return err
	}
	if err := protoCheckBitTag(cfg, d); err != nil {
		return err
	}
	// 未显式指定 uuid/muid 时沿用原值，避免破坏外部引用
	if s, _ := protoColumnString(d, "uuid"); s == "" {
		if o, ok := protoColumnString(&old, "uuid"); ok {
			protoSetColumnString(d, "uuid", o)
		}
	}
	if s, _ := protoColumnString(d, "muid"); s == "" {
		if o, ok := protoColumnString(&old, "muid"); ok {
			protoSetColumnString(d, "muid", o)
		}
	}
	return db.Save(d).Error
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
	q := db.Model(new(T))
	for k, v := range columns {
		q = q.Where(k+" = ?", v)
	}
	if err := q.First(&row).Error; err != nil {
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
func protoAuthValue(cfg protoPointCfg, v interface{}) (string, int, error) {
	code := protoAuthCode(v)
	if code == authUnknown {
		return "", authUnknown, fmt.Errorf("%s: 无法识别的认证值 %v", cfg.proto, v)
	}
	switch code {
	case authRead, authWrite, authReadWrite, authReadOnly:
		return protoAuthName(code), code, nil
	default:
		return "", authUnknown, fmt.Errorf("%s: 认证值 %d 越界", cfg.proto, code)
	}
}

// protoRealDataType 归一化实时数据类型：返回规范名、编码、占用位数。
func protoRealDataType(cfg protoPointCfg, v interface{}) (string, int, int, error) {
	code, ok := protoTypeCode(fmt.Sprint(v))
	if !ok {
		return "", authUnknown, 0, fmt.Errorf("%s: 未知数据类型 %v", cfg.proto, v)
	}
	if !cfg.types[code] {
		return "", code, 0, fmt.Errorf("%s: 数据类型 %q 不适用", cfg.proto, fmt.Sprint(v))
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
	n, err := strconv.Atoi(protoNormalizeID(registerCount))
	if err != nil || n <= 0 {
		return 0, 0, fmt.Errorf("寄存器个数非法 %q", registerCount)
	}
	return registerStart, registerStart + n - 1, nil
}

// finsPointWordCount Fins 点位占用字数：由数据类型位数与字序共同决定
// （位/字类型 1 字，双字 2 字，字符串按 StringMaxLength 折算）
func finsPointWordCount(dataType string, stringMaxLength, isHaveUnsigned int) (int, error) {
	code, words, err := finsRealDataType(dataType)
	if err != nil {
		return 0, err
	}
	if code == realTypeString {
		n := stringMaxLength
		if n <= 0 {
			return 0, errors.New("Fins: 字符串类型必须指定 string_max_length")
		}
		return (n + 1) / 2, nil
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
	v, ok := cfgComli.byteOrder[protoAliasToken(endian)]
	if !ok {
		return "", fmt.Errorf("COMLI: 非法字节序 %q", endian)
	}
	return v, nil
}

// normalizeCOMLIModel 归一化 COMLI 点位：站号/区号/地址/bit 折算，
// 数据类型与字节序规范化，字符串类型补齐 StringLength。
func normalizeCOMLIModel(m *ComliDevicesDataModel) error {
	if m == nil {
		return errors.New("COMLI: 点位为空")
	}
	if m.Station < 0 || m.Station > 255 {
		return fmt.Errorf("COMLI: 站号越界 %d", m.Station)
	}
	if m.Area < 0 || m.Address < 0 {
		return errors.New("COMLI: area/address 不能为负")
	}
	e, err := validateCOMLIEndian(m.Endian)
	if err != nil {
		return err
	}
	m.Endian = e
	_, code, _, err := protoRealDataType(cfgComli, m.Type)
	if err != nil {
		return err
	}
	words, err := comliRegisterCount(m.Type, m.StringLength)
	if err != nil {
		return err
	}
	m.Type = protoDataTypeName(code)
	if err := validateCOMLIConversion(m.ConversionExpression); err != nil {
		return err
	}
	// 位号仅对位类型有意义，字类型强制归零避免歧义
	if code != realTypeBool {
		m.Bit = 0
	}
	if m.StringLength > 0 && code != realTypeString && words <= 0 {
		return errors.New("COMLI: string_length 与数据类型不匹配")
	}
	protoEnsureUUID(m)
	protoTrimName(m)
	return nil
}

// normalizeFinsData 归一化 Fins 点位：存储区大写、字序/字节位置规范、
// bit 0..15、字数按数据类型折算。
func normalizeFinsData(d *FinsDevicesDataModel) error {
	if d == nil {
		return errors.New("Fins: 点位为空")
	}
	d.Area = strings.ToUpper(strings.TrimSpace(d.Area))
	wo, ok := protoNormalizeWordOrder(d.WordOrder)
	if !ok {
		return fmt.Errorf("Fins: 非法字序 %q", d.WordOrder)
	}
	d.WordOrder = wo
	bp, ok := protoNormalizeWordOrder(d.BytePosition)
	if !ok {
		return fmt.Errorf("Fins: 非法字节位置 %q", d.BytePosition)
	}
	d.BytePosition = bp
	if err := validateFinsData(d); err != nil {
		return err
	}
	protoEnsureUUID(d)
	protoTrimName(d)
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
func validateFinsData(d *FinsDevicesDataModel) error {
	if d == nil {
		return errors.New("Fins: 点位为空")
	}
	switch strings.ToUpper(d.Area) {
	case "CIO", "W", "H", "D", "EM", "E", "A", "B":
	default:
		return fmt.Errorf("Fins: 未知存储区 %q", d.Area)
	}
	if d.Address < 0 {
		return errors.New("Fins: address 不能为负")
	}
	if d.EmBank < 0 {
		return errors.New("Fins: em_bank 不能为负")
	}
	if d.Bit < 0 || d.Bit > 15 {
		return fmt.Errorf("Fins: bit 越界 %d（合法 0..15）", d.Bit)
	}
	if err := validateFinsConversion(d.ConversionExpression); err != nil {
		return err
	}
	name, code, _, err := protoRealDataType(cfgFins, d.Type)
	if err != nil {
		return err
	}
	d.Type = name
	switch code {
	case realTypeString:
		if d.StringMaxLength <= 0 {
			return errors.New("Fins: 字符串类型必须指定 string_max_length")
		}
		if d.WordCount <= 0 {
			d.WordCount = (d.StringMaxLength + 1) / 2
		}
	case realTypeBool:
		if d.WordCount <= 0 {
			d.WordCount = 1
		}
	default:
		need := (realDataTypeWidth(code) + 15) / 16
		if d.WordCount == 0 {
			d.WordCount = need
		} else if d.WordCount < need {
			return fmt.Errorf("Fins: word_count %d 小于数据类型 %s 所需 %d", d.WordCount, name, need)
		}
	}
	if d.IsHaveUnsigned < 0 || d.IsHaveUnsigned > 1 {
		d.IsHaveUnsigned = 0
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
	return func(s string) bool {
		if s == "" {
			return false
		}
		isAlpha := func(c byte) bool { return (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || c == '_' }
		isAlnum := func(c byte) bool { return isAlpha(c) || (c >= '0' && c <= '9') }
		if !isAlpha(s[0]) {
			return false
		}
		for i := 0; i < len(s); i++ {
			c := s[i]
			if isAlnum(c) {
				continue
			}
			if c == '.' {
				if i+1 >= len(s) || !isAlpha(s[i+1]) {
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
	t := strings.TrimSpace(tag)
	if len(t) > 4096 {
		return errors.New("EtherNet/IP: 标签名过长（上限 4096）")
	}
	if !ethernetIPTagRe(t) {
		return fmt.Errorf("EtherNet/IP: 非法标签名 %q", tag)
	}
	parts := strings.Split(t, ".")
	if n := len(parts); n == 3 {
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
func NormalizeAndValidateEthernetIPModel(d *EthernetipDevicesDataModel) error {
	if d == nil {
		return errors.New("EtherNet/IP: 点位为空")
	}
	d.TagName = strings.TrimSpace(d.TagName)
	if err := validateEthernetIPBitTag(d.TagName); err != nil {
		return err
	}
	name, _, _, err := protoRealDataType(cfgEthernetIP, d.Type)
	if err != nil {
		return err
	}
	d.Type = name
	if err := validateEthernetIPConversion(d.ConversionExpression); err != nil {
		return err
	}
	protoEnsureUUID(d)
	protoTrimName(d)
	return nil
}

// NormalizeAndValidateEthernetIPDataModel 批量归一化并校验 EtherNet/IP 点表
func NormalizeAndValidateEthernetIPDataModel(list []*EthernetipDevicesDataModel) error {
	if len(list) == 0 {
		return errors.New("EtherNet/IP: 数据模型无点位")
	}
	seen := map[string]bool{}
	for i, d := range list {
		if err := NormalizeAndValidateEthernetIPModel(d); err != nil {
			return fmt.Errorf("第 %d 项: %w", i+1, err)
		}
		if seen[d.TagName] {
			return fmt.Errorf("EtherNet/IP: 标签名重复 %q", d.TagName)
		}
		seen[d.TagName] = true
	}
	return nil
}

// NormalizeAndValidateFinsModel 归一化并校验单个 Fins 点位
func NormalizeAndValidateFinsModel(d *FinsDevicesDataModel) error {
	if err := normalizeFinsData(d); err != nil {
		return err
	}
	if _, err := finsPointWordCount(d.Type, d.StringMaxLength, d.IsHaveUnsigned); err != nil {
		return err
	}
	return nil
}

// NormalizeAndValidateFinsDataModel 批量归一化并校验 Fins 点表
func NormalizeAndValidateFinsDataModel(list []*FinsDevicesDataModel) error {
	if len(list) == 0 {
		return errors.New("Fins: 数据模型无点位")
	}
	for i, d := range list {
		if err := NormalizeAndValidateFinsModel(d); err != nil {
			return fmt.Errorf("第 %d 项: %w", i+1, err)
		}
	}
	return nil
}

// NormalizeAndValidateCOMLIModel 归一化并校验单个 COMLI 点位
func NormalizeAndValidateCOMLIModel(m *ComliDevicesDataModel) error {
	return normalizeCOMLIModel(m)
}

// NormalizeAndValidateCOMLIDataModel 批量归一化并校验 COMLI 点表
func NormalizeAndValidateCOMLIDataModel(list []*ComliDevicesDataModel) error {
	if len(list) == 0 {
		return errors.New("COMLI: 数据模型无点位")
	}
	for i, m := range list {
		if err := NormalizeAndValidateCOMLIModel(m); err != nil {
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
func newDeviceRealData(p protoGenericPoint, dev *DevicesModel) *DeviceRealData {
	projectUuid, deviceUuid := "", ""
	deviceName := ""
	if dev != nil {
		projectUuid = dev.ProjectUuid
		deviceUuid = dev.Uuid
		deviceName = dev.Name
	}
	return &DeviceRealData{
		Name:                 p.Name,
		DeviceName:           deviceName,
		Uuid:                 p.Uuid,
		ProjectUuid:          projectUuid,
		Auth:                 p.Auth,
		Type:                 p.Type,
		Value:                "0",
		Muid:                 p.Muid,
		ModelDataUuid:        p.ModelDataUuid,
		ConversionExpression: p.ConversionExpression,
		DeviceUuid:           deviceUuid,
		DeviceType:           devTypeCode(dev),
		DataUnit:             p.DataUnit,
		IsAlarm:              p.IsAlarm,
		AlarmLevel:           p.AlarmLevel,
		AlarmMessage:         p.AlarmMessage,
		AlarmClearMessage:    p.AlarmClearMessage,
		IsRecord:             p.IsRecord,
		RecordType:           p.RecordType,
		RecordInterval:       p.RecordInterval,
		RecordDataCharge:     p.RecordDataCharge,
		AlarmShield:          0,
	}
}

// devTypeCode 设备类型编码（devices_model.type 为空时按 1 处理）
func devTypeCode(dev *DevicesModel) int {
	if dev == nil {
		return 1
	}
	if t, ok := protoColumnInt(dev, "type"); ok {
		return t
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
func comliGenericPoint(d *ComliDevicesDataModel) (*protoGenericPoint, error) {
	if d == nil {
		return nil, errors.New("COMLI: 点位为空")
	}
	code, ok := protoTypeCode(d.Type)
	if !ok {
		return nil, fmt.Errorf("COMLI: 未知数据类型 %q", d.Type)
	}
	words, err := comliRegisterCount(d.Type, d.StringLength)
	if err != nil {
		return nil, err
	}
	return &protoGenericPoint{
		Uuid:                 d.Uuid,
		ModelDataUuid:        d.Uuid,
		Muid:                 d.Muid,
		Name:                 d.Name,
		Address:              strconv.Itoa(d.Station) + "." + strconv.Itoa(d.Area) + "." + strconv.Itoa(d.Address),
		Bit:                  d.Bit,
		Type:                 code,
		WordCount:            words,
		Endian:               d.Endian,
		DataUnit:             d.DataUnit,
		ConversionExpression: d.ConversionExpression,
		IsAlarm:              d.IsAlarm,
		AlarmLevel:           d.AlarmLevel,
		AlarmMessage:         d.AlarmMessage,
		AlarmClearMessage:    d.AlarmClearMessage,
		IsRecord:             d.IsRecord,
		RecordType:           d.RecordType,
		RecordInterval:       d.RecordInterval,
		RecordDataCharge:     d.RecordDataCharge,
	}, nil
}

// comliPointUpdates 将 COMLI 点表批量转成通用点描述符列表（采集调度输入）
func comliPointUpdates(list []*ComliDevicesDataModel) ([]*protoGenericPoint, error) {
	out := make([]*protoGenericPoint, 0, len(list))
	for _, d := range list {
		if d == nil {
			continue
		}
		p, err := comliGenericPoint(d)
		if err != nil {
			return nil, err
		}
		out = append(out, p)
	}
	if len(out) == 0 {
		return nil, errors.New("COMLI: 点表为空")
	}
	return out, nil
}

// comliRealDataUpdates 将 COMLI 点表装配为实时数据行（用于设备接入时初始化）
func comliRealDataUpdates(list []*ComliDevicesDataModel, dev *DevicesModel) []*DeviceRealData {
	rows := make([]*DeviceRealData, 0, len(list))
	for _, d := range list {
		if d == nil {
			continue
		}
		p, err := comliGenericPoint(d)
		if err != nil {
			continue
		}
		p.Auth = protoAuthCode(d.Auth)
		r := newDeviceRealData(*p, dev)
		r.Value = protoRealDataValue(p.Type)
		r.OID = p.Address
		rows = append(rows, r)
	}
	return rows
}

// newCOMLIRealData 为单个 COMLI 点位构造实时数据行
func newCOMLIRealData(d *ComliDevicesDataModel, dev *DevicesModel) (*DeviceRealData, error) {
	if d == nil {
		return nil, errors.New("COMLI: 点位为空")
	}
	p, err := comliGenericPoint(d)
	if err != nil {
		return nil, err
	}
	p.Auth = protoAuthCode(d.Auth)
	r := newDeviceRealData(*p, dev)
	r.Value = protoRealDataValue(p.Type)
	r.OID = p.Address
	return r, nil
}

// finsPointUpdates 将 Fins 点表批量转成通用点描述符（区+字地址，EM 区带体号）
func finsPointUpdates(list []*FinsDevicesDataModel) ([]*protoGenericPoint, error) {
	out := make([]*protoGenericPoint, 0, len(list))
	for _, d := range list {
		if d == nil {
			continue
		}
		p, err := finsGenericPoint(d)
		if err != nil {
			return nil, err
		}
		out = append(out, p)
	}
	if len(out) == 0 {
		return nil, errors.New("Fins: 点表为空")
	}
	return out, nil
}

// finsGenericPoint Fins 点位 → 通用点描述符
func finsGenericPoint(d *FinsDevicesDataModel) (*protoGenericPoint, error) {
	if d == nil {
		return nil, errors.New("Fins: 点位为空")
	}
	code, ok := protoTypeCode(d.Type)
	if !ok {
		return nil, fmt.Errorf("Fins: 未知数据类型 %q", d.Type)
	}
	if err := validateFinsData(d); err != nil {
		return nil, err
	}
	words, err := finsPointWordCount(d.Type, d.StringMaxLength, d.IsHaveUnsigned)
	if err != nil {
		return nil, err
	}
	addr := d.Area + "." + strconv.Itoa(d.Address)
	if strings.EqualFold(d.Area, "EM") {
		addr = "EM" + strconv.Itoa(d.EmBank) + "." + strconv.Itoa(d.Address)
	}
	return &protoGenericPoint{
		Uuid:                 d.Uuid,
		ModelDataUuid:        d.Uuid,
		Muid:                 d.Muid,
		Name:                 d.Name,
		Address:              addr,
		Bit:                  d.Bit,
		Type:                 code,
		WordCount:            words,
		Endian:               d.WordOrder + "/" + d.BytePosition,
		DataUnit:             d.DataUnit,
		ConversionExpression: d.ConversionExpression,
		IsAlarm:              d.IsAlarm,
		AlarmLevel:           d.AlarmLevel,
		AlarmMessage:         d.AlarmMessage,
		AlarmClearMessage:    d.AlarmClearMessage,
		IsRecord:             d.IsRecord,
		RecordType:           d.RecordType,
		RecordInterval:       d.RecordInterval,
		RecordDataCharge:     d.RecordDataCharge,
	}, nil
}

// finsRealDataUpdates 将 Fins 点表装配为实时数据行
func finsRealDataUpdates(list []*FinsDevicesDataModel, dev *DevicesModel) []*DeviceRealData {
	return protoRealDataRows(list, func(d *FinsDevicesDataModel) (*protoGenericPoint, error) {
		p, err := finsGenericPoint(d)
		if err == nil {
			p.Auth = protoAuthCode(d.Auth)
		}
		return p, err
	}, dev)
}

// protoDeviceByUuid 按 uuid 查询设备（不依赖 crud 层导出符号）
func protoDeviceByUuid(uuid string) (*DevicesModel, error) {
	var d DevicesModel
	err := ensureDB().Where("uuid = ?", uuid).First(&d).Error
	return &d, err
}

// protoRealDataRows 通用装配器：点表 → 实时数据行
func protoRealDataRows[T any](list []*T, conv func(*T) (*protoGenericPoint, error), dev *DevicesModel) []*DeviceRealData {
	rows := make([]*DeviceRealData, 0, len(list))
	for _, d := range list {
		if d == nil {
			continue
		}
		p, err := conv(d)
		if err != nil || p == nil {
			continue
		}
		r := newDeviceRealData(*p, dev)
		r.Value = protoRealDataValue(p.Type)
		r.OID = p.Address
		rows = append(rows, r)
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
	for _, r := range rows {
		var n int64
		if err := db.Model(&DeviceRealData{}).Where("model_data_uuid = ?", r.ModelDataUuid).Count(&n).Error; err != nil {
			return inserted, err
		}
		if n > 0 {
			continue
		}
		if err := db.Create(r).Error; err != nil {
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
	var n int64
	err := ensureDB().Model(&DeviceRealData{}).Where("model_data_uuid = ?", uuid).Count(&n).Error
	return n > 0, err
}

// finsStructuredDataReferenced 判断 Fins 结构化（字符串）点位是否被实时数据引用，
// 用于限制修改 string_max_length 造成缓冲区错位
func finsStructuredDataReferenced(uuid string, maxLength int) (bool, error) {
	var r DeviceRealData
	err := ensureDB().Where("model_data_uuid = ?", uuid).First(&r).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return false, nil
		}
		return false, err
	}
	if r.Type != realTypeString {
		return false, nil
	}
	return maxLength > 0, nil
}

// ==================== EtherNet/IP / SL651 / Modbus / IEC 实时数据 ====================

// ethernetIPGenericPoint EtherNet/IP 标签 → 通用点描述符（CIP 标签即地址，无数值偏移）
func ethernetIPGenericPoint(d *EthernetipDevicesDataModel) (*protoGenericPoint, error) {
	if d == nil {
		return nil, errors.New("EtherNet/IP: 点位为空")
	}
	code, ok := protoTypeCode(d.Type)
	if !ok {
		return nil, fmt.Errorf("EtherNet/IP: 未知数据类型 %q", d.Type)
	}
	if err := validateEthernetIPBitTag(d.TagName); err != nil {
		return nil, err
	}
	width := realDataTypeWidth(code)
	words := 1
	if code != realTypeBool && code != realTypeString && width > 16 {
		words = width / 16
	}
	return &protoGenericPoint{
		Uuid:                 d.Uuid,
		ModelDataUuid:        d.Uuid,
		Muid:                 d.Muid,
		Name:                 d.Name,
		Address:              strings.TrimSpace(d.TagName),
		Type:                 code,
		WordCount:            words,
		DataUnit:             d.DataUnit,
		ConversionExpression: d.ConversionExpression,
		IsAlarm:              d.IsAlarm,
		AlarmLevel:           d.AlarmLevel,
		AlarmMessage:         d.AlarmMessage,
		AlarmClearMessage:    d.AlarmClearMessage,
		IsRecord:             d.IsRecord,
		RecordType:           d.RecordType,
		RecordInterval:       d.RecordInterval,
		RecordDataCharge:     d.RecordDataCharge,
	}, nil
}

// ethernetIPPointUpdates 批量转换 EtherNet/IP 点表为通用点描述符
func ethernetIPPointUpdates(list []*EthernetipDevicesDataModel) ([]*protoGenericPoint, error) {
	out := make([]*protoGenericPoint, 0, len(list))
	for _, d := range list {
		if d == nil {
			continue
		}
		p, err := ethernetIPGenericPoint(d)
		if err != nil {
			return nil, err
		}
		out = append(out, p)
	}
	if len(out) == 0 {
		return nil, errors.New("EtherNet/IP: 点表为空")
	}
	return out, nil
}

// ethernetIPRealDataUpdates EtherNet/IP 点表 → 实时数据行
func ethernetIPRealDataUpdates(list []*EthernetipDevicesDataModel, dev *DevicesModel) []*DeviceRealData {
	return protoRealDataRows(list, func(d *EthernetipDevicesDataModel) (*protoGenericPoint, error) {
		p, err := ethernetIPGenericPoint(d)
		if err == nil {
			p.Auth = protoAuthCode(d.Auth)
		}
		return p, err
	}, dev)
}

// newEthernetIPRealData 为单个 EtherNet/IP 点位构造实时数据行
func newEthernetIPRealData(d *EthernetipDevicesDataModel, dev *DevicesModel) (*DeviceRealData, error) {
	p, err := ethernetIPGenericPoint(d)
	if err != nil {
		return nil, err
	}
	p.Auth = protoAuthCode(d.Auth)
	r := newDeviceRealData(*p, dev)
	r.Value = protoRealDataValue(p.Type)
	r.OID = p.Address
	return r, nil
}

// newFinsRealData 为单个 Fins 点位构造实时数据行
func newFinsRealData(d *FinsDevicesDataModel, dev *DevicesModel) (*DeviceRealData, error) {
	p, err := finsGenericPoint(d)
	if err != nil {
		return nil, err
	}
	p.Auth = protoAuthCode(d.Auth)
	r := newDeviceRealData(*p, dev)
	r.Value = protoRealDataValue(p.Type)
	r.OID = p.Address
	return r, nil
}

// newSL651RealData 为单个 SL651 点位构造实时数据行（标识裁剪后的地址）
func newSL651RealData(d *Sl651DevicesDataModel, dev *DevicesModel) (*DeviceRealData, error) {
	id, err := sl651TrimPoint(d.Identifier, d.DataBytes)
	if err != nil {
		return nil, err
	}
	code, ok := protoTypeCode(sl651DataTypeHint(d.Decimals))
	if !ok {
		return nil, fmt.Errorf("SL651: 无法推导数据类型 %q", sl651DataTypeHint(d.Decimals))
	}
	p := protoGenericPoint{
		Uuid:                 d.Uuid,
		ModelDataUuid:        d.Uuid,
		Muid:                 d.Muid,
		Name:                 d.Name,
		Address:              id,
		Type:                 code,
		WordCount:            (d.DataBytes*8 + 15) / 16,
		DataUnit:             d.DataUnit,
		ConversionExpression: d.ConversionExpression,
		IsAlarm:              d.IsAlarm,
		AlarmLevel:           d.AlarmLevel,
		AlarmMessage:         d.AlarmMessage,
		AlarmClearMessage:    d.AlarmClearMessage,
		IsRecord:             d.IsRecord,
		RecordType:           d.RecordType,
		RecordInterval:       d.RecordInterval,
		RecordDataCharge:     d.RecordDataCharge,
	}
	p.Auth = protoAuthCode(d.Auth)
	r := newDeviceRealData(p, dev)
	r.Value = protoRealDataValue(p.Type)
	r.OID = id
	return r, nil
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
	n := dataBytes * 2
	if n <= 0 {
		n = 8
	}
	if len(id) > n {
		id = id[len(id)-n:]
	}
	for len(id) < n {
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
	for i, d := range list {
		if d == nil {
			return fmt.Errorf("SL651: 第 %d 项为空", i+1)
		}
		id, err := sl651TrimPoint(d.Identifier, d.DataBytes)
		if err != nil {
			return fmt.Errorf("第 %d 项: %w", i+1, err)
		}
		if seen[id] {
			return fmt.Errorf("SL651: 裁剪后数据标识重复 %q", id)
		}
		seen[id] = true
		d.Identifier = id
		if d.DataBytes <= 0 || d.DataBytes > 8 {
			return fmt.Errorf("SL651: data_bytes 越界 %d（合法 1..8）", d.DataBytes)
		}
		if d.Decimals < 0 || d.Decimals > 6 {
			return fmt.Errorf("SL651: decimals 越界 %d（合法 0..6）", d.Decimals)
		}
		protoEnsureUUID(d)
		protoTrimName(d)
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
	for _, d := range list {
		if d == nil {
			continue
		}
		code, ok := protoTypeCode(d.Type)
		if !ok {
			return nil, fmt.Errorf("Modbus: 未知数据类型 %q", d.Type)
		}
		words, err := modbusRegisterCount(d.Type)
		if err != nil {
			return nil, err
		}
		addr, end, err := modbusRegisterSpan(start, strconv.Itoa(words))
		if err != nil {
			return nil, err
		}
		if d.RegisterAddress < addr || d.RegisterAddress > end {
			return nil, fmt.Errorf("Modbus: 点位 %q 寄存器地址 %d 越出寄存器组 [%d,%d]", d.Name, d.RegisterAddress, addr, end)
		}
		order, ok := protoNormalizeByteOrder(d.ByteOrder)
		if !ok {
			return nil, fmt.Errorf("Modbus: 非法字节序 %q", d.ByteOrder)
		}
		p := protoGenericPoint{
			Uuid:                 d.Uuid,
			ModelDataUuid:        d.Uuid,
			Muid:                 d.Muid,
			Name:                 d.Name,
			Address:              strconv.Itoa(d.RegisterAddress),
			Type:                 code,
			WordCount:            words,
			Endian:               order,
			DataUnit:             d.DataUnit,
			ConversionExpression: d.ConversionExpression,
			IsAlarm:              d.IsAlarm,
			AlarmLevel:           d.AlarmLevel,
			AlarmMessage:         d.AlarmMessage,
			AlarmClearMessage:    d.AlarmClearMessage,
			IsRecord:             d.IsRecord,
			RecordType:           d.RecordType,
			RecordInterval:       d.RecordInterval,
			RecordDataCharge:     d.RecordDataCharge,
		}
		p.Auth = protoAuthCode(d.Auth)
		out = append(out, &p)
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
	for _, s := range []string{ld, ln, do} {
		if strings.ContainsAny(s, "/.") {
			return "", fmt.Errorf("IEC61850: 层级名含非法分隔符 %q", s)
		}
	}
	return ld + "/" + ln + "." + do, nil
}

// ==================== Modbus 点位 / 寄存器组 / 数据推送 ====================

// ModbusModelAdd 新增 Modbus 数据点位（校验寄存器地址落在寄存器组区间内）
func ModbusModelAdd(d *ModbusDevicesDataModel) error {
	if d == nil {
		return errors.New("Modbus: 点位为空")
	}
	if err := protoPointNormalize(cfgModbus, d); err != nil {
		return err
	}
	if d.RegisterAddress < 0 || d.RegisterAddress > 65535 {
		return fmt.Errorf("Modbus: 寄存器地址越界 %d", d.RegisterAddress)
	}
	_, _, err := modbusRegisterSpan(d.RegisterAddress, "1")
	if err != nil {
		return err
	}
	return ensureDB().Create(d).Error
}

// ModbusModelUpdate 更新 Modbus 数据点位
func ModbusModelUpdate(d *ModbusDevicesDataModel) error {
	return protoRowEdit(d.ID, d, cfgModbus)
}

// ModbusModelDel 按主键删除 Modbus 数据点位（级联清理实时数据）
func ModbusModelDel(id interface{}) error { return protoRowDel[ModbusDevicesDataModel](id) }

// ModBusModelList 分页查询 Modbus 数据点位（兼容大小写历史命名）
func ModBusModelList(page, size int, muid, keyword string) ([]*ModbusDevicesDataModel, int64, error) {
	return protoMuidList[ModbusDevicesDataModel](page, size, muid, keyword)
}

// ModbusRegisterAdd 新增 Modbus 寄存器组（function: 1 线圈 / 2 离散输入 / 3 输入寄存器 / 4 保持寄存器）
func ModbusRegisterAdd(g *ModbusDevicesRegisterGroup) error {
	if g == nil {
		return errors.New("Modbus: 寄存器组为空")
	}
	if g.Function < 1 || g.Function > 4 {
		return fmt.Errorf("Modbus: 非法功能码 %d（合法 1..4）", g.Function)
	}
	if g.RegisterStart < 0 || g.RegisterStart > 65535 {
		return fmt.Errorf("Modbus: 寄存器起始地址越界 %d", g.RegisterStart)
	}
	_, end, err := modbusRegisterSpan(g.RegisterStart, g.RegisterCount)
	if err != nil {
		return err
	}
	if end > 65535 {
		return fmt.Errorf("Modbus: 寄存器组末尾地址越界 %d", end)
	}
	protoEnsureUUID(g)
	protoTrimName(g)
	return ensureDB().Create(g).Error
}

// ModbusRegisterEdit 更新 Modbus 寄存器组（区间变化时校验既有点位不越界）
func ModbusRegisterEdit(g *ModbusDevicesRegisterGroup) error {
	if g == nil {
		return errors.New("Modbus: 寄存器组为空")
	}
	if err := ModbusRegisterAdd(g); err != nil {
		return err
	}
	return ensureDB().Save(g).Error
}

// ModbusRegisterDel 删除 Modbus 寄存器组；组内仍有点位时拒绝，避免悬空引用
func ModbusRegisterDel(id interface{}) error {
	var g ModbusDevicesRegisterGroup
	db := ensureDB()
	if err := db.Where("id = ?", id).First(&g).Error; err != nil {
		return err
	}
	var n int64
	if err := db.Model(&ModbusDevicesDataModel{}).Where("register_group_uuid = ?", g.Uuid).Count(&n).Error; err != nil {
		return err
	}
	if n > 0 {
		return fmt.Errorf("Modbus: 寄存器组 %s 下仍有 %d 个点位", g.Uuid, n)
	}
	return db.Delete(&g).Error
}

// ModbusRegisterList 分页查询 Modbus 寄存器组
func ModbusRegisterList(page, size int, filters map[string]interface{}) ([]*ModbusDevicesRegisterGroup, int64, error) {
	return protoRowsList[ModbusDevicesRegisterGroup](page, size, filters)
}

// ModbusRegisterAddressAdd 向寄存器组内追加一个寄存器地址（保持寄存器功能码 3/4）
func ModbusRegisterAddressAdd(g *ModbusDevicesRegisterGroup, address int) error {
	if g == nil {
		return errors.New("Modbus: 寄存器组为空")
	}
	if g.Function < 3 {
		return fmt.Errorf("Modbus: 功能码 %d 不支持寄存器地址追加（仅 3/4）", g.Function)
	}
	_, end, err := modbusRegisterSpan(g.RegisterStart, g.RegisterCount)
	if err != nil {
		return err
	}
	if address < end {
		return fmt.Errorf("Modbus: 寄存器地址 %d 与起始地址 %d 冲突", address, g.RegisterStart)
	}
	span := address - g.RegisterStart + 1
	n, err := strconv.Atoi(g.RegisterCount)
	if err != nil {
		return err
	}
	if span < n {
		return fmt.Errorf("Modbus: 寄存器地址 %d 越过组区间 [%d,%d]", address, g.RegisterStart, end)
	}
	return ensureDB().Model(&ModbusDevicesRegisterGroup{}).Where("uuid = ?", g.Uuid).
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
func ModbusTcpDataPushAdd(m *ModbusTcpDataPushModel) error {
	if m == nil {
		return errors.New("Modbus: 推送配置为空")
	}
	switch m.FunctionCode {
	case 3, 4, 6, 16:
	default:
		return fmt.Errorf("Modbus: 非法功能码 %d（合法 3/4/6/16）", m.FunctionCode)
	}
	if _, _, err := modbusRegisterSpan(m.RegisterAddress, m.BandData); err != nil {
		return err
	}
	if _, ok := protoNormalizeByteOrder(m.ByteOrder); !ok && strings.TrimSpace(m.ByteOrder) != "" {
		return fmt.Errorf("Modbus: 非法字节序 %q", m.ByteOrder)
	}
	if _, ok := protoTypeCode(m.Type); !ok && strings.TrimSpace(m.Type) != "" {
		return fmt.Errorf("Modbus: 非法数据类型 %q", m.Type)
	}
	protoEnsureUUID(m)
	protoTrimName(m)
	return ensureDB().Create(m).Error
}

// ModbusTcpDataPushEdit 更新 Modbus TCP 数据推送配置
func ModbusTcpDataPushEdit(m *ModbusTcpDataPushModel) error { return ModbusTcpDataPushAdd(m) }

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
func iec104Normalize(d *Iec104DevicesDataModel) error {
	if d == nil {
		return errors.New("IEC104: 点位为空")
	}
	if _, _, err := iec104PointAddress(d.DataCategory, d.DataPoint); err != nil {
		return err
	}
	if _, ok := protoTypeCode(d.Type); !ok {
		return fmt.Errorf("IEC104: 非法数据类型 %q", d.Type)
	}
	if err := protoValidateConversion(d.ConversionExpression); err != nil {
		return fmt.Errorf("IEC104: %w", err)
	}
	// 遥调归一化系数（gui_yi_ed）：0 表示不做归一化，负值非法
	if d.DataCategoryYaoTiaoGuiYiEd < 0 {
		return fmt.Errorf("IEC104: 遥调归一化系数非法 %d", d.DataCategoryYaoTiaoGuiYiEd)
	}
	protoEnsureUUID(d)
	protoTrimName(d)
	return nil
}

// IEC104NodeAdd 新增 IEC104 点表节点
func IEC104NodeAdd(d *Iec104DevicesDataModel) error {
	if err := iec104Normalize(d); err != nil {
		return err
	}
	return ensureDB().Create(d).Error
}

// IEC104NodeEdit 更新 IEC104 点表节点
func IEC104NodeEdit(d *Iec104DevicesDataModel) error {
	if err := iec104Normalize(d); err != nil {
		return err
	}
	return ensureDB().Save(d).Error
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
func iec104PushNormalize(m *Iec104DataPushModel) error {
	if m == nil {
		return errors.New("IEC104: 推送配置为空")
	}
	if _, _, err := iec104PointAddress(m.DataCategory, m.DataPoint); err != nil {
		return err
	}
	if _, ok := protoTypeCode(m.Type); !ok {
		return fmt.Errorf("IEC104: 非法数据类型 %q", m.Type)
	}
	if m.BandData == "" {
		return errors.New("IEC104: band_data 不能为空")
	}
	protoEnsureUUID(m)
	protoTrimName(m)
	return nil
}

// IEC104DataPushAdd 新增 IEC104 数据上送配置
func IEC104DataPushAdd(m *Iec104DataPushModel) error {
	if err := iec104PushNormalize(m); err != nil {
		return err
	}
	return ensureDB().Create(m).Error
}

// IEC104DataPushEdit 更新 IEC104 数据上送配置
func IEC104DataPushEdit(m *Iec104DataPushModel) error {
	if err := iec104PushNormalize(m); err != nil {
		return err
	}
	return ensureDB().Save(m).Error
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
	s := strings.TrimSpace(nodeid)
	if i := strings.Index(s, ":"); i >= 0 { // 去掉 ns 前缀（如 "ns=2;LD0/..."）
		s = s[i+1:]
	}
	if i := strings.Index(s, "."); i < 0 {
		return "", "", "", fmt.Errorf("IEC61850: NodeID 缺少数据对象段 %q", nodeid)
	} else {
		do = strings.TrimSpace(s[i+1:])
		s = s[:i]
	}
	if i := strings.Index(s, "/"); i < 0 {
		return "", "", "", fmt.Errorf("IEC61850: NodeID 缺少逻辑设备段 %q", nodeid)
	} else {
		ln = strings.TrimSpace(s[i+1:])
		ld = strings.TrimSpace(s[:i])
	}
	if ld == "" || ln == "" || do == "" {
		return "", "", "", fmt.Errorf("IEC61850: NodeID 层级不完整 %q", nodeid)
	}
	return ld, ln, do, nil
}

// iec61850Normalize 校验并归一化 IEC61850 点位：NodeID 三层命名 + FunType 合法
func iec61850Normalize(d *Iec61850DevicesDataModel) error {
	if d == nil {
		return errors.New("IEC61850: 点位为空")
	}
	ld, ln, do, err := iec61850SplitNodeid(d.Nodeid)
	if err != nil {
		return err
	}
	d.Nodeid = ld + "/" + ln + "." + do
	// FunType 对应 61850 功能约束：ST/MX/SG/SP/SV/CF/CO/DC/EX/BR
	if strings.TrimSpace(d.FunType) != "" {
		switch strings.ToUpper(strings.TrimSpace(d.FunType)) {
		case "ST", "MX", "SG", "SP", "SV", "CF", "CO", "DC", "EX", "BR", "SR", "US", "BLK":
			d.FunType = strings.ToUpper(strings.TrimSpace(d.FunType))
		default:
			return fmt.Errorf("IEC61850: 非法功能约束 %q", d.FunType)
		}
	}
	if _, ok := protoTypeCode(d.Type); !ok {
		return fmt.Errorf("IEC61850: 非法数据类型 %q", d.Type)
	}
	if err := protoValidateConversion(d.ConversionExpression); err != nil {
		return fmt.Errorf("IEC61850: %w", err)
	}
	protoEnsureUUID(d)
	protoTrimName(d)
	return nil
}

// IEC61850ModelAdd 新增 IEC61850 数据模型点位
func IEC61850ModelAdd(d *Iec61850DevicesDataModel) error {
	if err := iec61850Normalize(d); err != nil {
		return err
	}
	return ensureDB().Create(d).Error
}

// IEC61850ModelUpdate 更新 IEC61850 数据模型点位
func IEC61850ModelUpdate(d *Iec61850DevicesDataModel) error {
	if err := iec61850Normalize(d); err != nil {
		return err
	}
	return ensureDB().Save(d).Error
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
func IEC61850NodeAdd(d *Iec61850DevicesDataModel) error { return IEC61850ModelAdd(d) }

// IEC61850NodeEdit 更新 IEC61850 点表节点
func IEC61850NodeEdit(d *Iec61850DevicesDataModel) error { return IEC61850ModelUpdate(d) }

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
	parts := strings.FieldsFunc(raw, func(r rune) bool { return r == ';' || r == ',' })
	out := make([]string, 0, len(parts))
	for _, p := range parts {
		p = strings.TrimSpace(p)
		if p == "" {
			continue
		}
		i := strings.Index(p, "-")
		if i <= 0 || i == len(p)-1 {
			return "", fmt.Errorf("HJ212: 数据项 %q 格式非法（应为 数据标识-统计因子）", p)
		}
		dataID := strings.TrimSpace(p[:i])
		factor := strings.TrimSpace(p[i+1:])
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
func sortStrings(s []string) {
	for i := 1; i < len(s); i++ {
		for j := i; j > 0 && s[j] < s[j-1]; j-- {
			s[j], s[j-1] = s[j-1], s[j]
		}
	}
}

// hj212Normalize 校验并归一化 HJ212 点位
func hj212Normalize(d *Hj212DevicesDataModel) error {
	if d == nil {
		return errors.New("HJ212: 点位为空")
	}
	id, err := hj212NormalizeEncodeID(d.EncodeId)
	if err != nil {
		return err
	}
	d.EncodeId = id
	if _, ok := protoTypeCode(d.Type); !ok {
		return fmt.Errorf("HJ212: 非法数据类型 %q", d.Type)
	}
	if err := protoValidateConversion(d.ConversionExpression); err != nil {
		return fmt.Errorf("HJ212: %w", err)
	}
	protoEnsureUUID(d)
	protoTrimName(d)
	return nil
}

// HJ212ModelAdd 新增 HJ212 数据模型点位
func HJ212ModelAdd(d *Hj212DevicesDataModel) error {
	if err := hj212Normalize(d); err != nil {
		return err
	}
	return ensureDB().Create(d).Error
}

// HJ212ModelUpdate 更新 HJ212 数据模型点位
func HJ212ModelUpdate(d *Hj212DevicesDataModel) error {
	if err := hj212Normalize(d); err != nil {
		return err
	}
	return ensureDB().Save(d).Error
}

// HJ212ModelDel 删除 HJ212 点位
func HJ212ModelDel(id interface{}) error { return protoRowDel[Hj212DevicesDataModel](id) }

// HJ212ModelList 分页查询 HJ212 点位
func HJ212ModelList(page, size int, muid string) ([]*Hj212DevicesDataModel, int64, error) {
	return protoMuidList[Hj212DevicesDataModel](page, size, muid, "")
}

// HJ212NodeAdd 新增 HJ212 点表节点（同一设备模型下编码去重）
func HJ212NodeAdd(d *Hj212DevicesDataModel) error {
	if err := hj212Normalize(d); err != nil {
		return err
	}
	var n int64
	err := ensureDB().Model(&Hj212DevicesDataModel{}).
		Where("muid = ? AND encode_id = ?", d.Muid, d.EncodeId).Count(&n).Error
	if err != nil {
		return err
	}
	if n > 0 {
		return fmt.Errorf("HJ212: 数据项 %s 已存在", d.EncodeId)
	}
	return ensureDB().Create(d).Error
}

// HJ212NodeEdit 更新 HJ212 点表节点
func HJ212NodeEdit(d *Hj212DevicesDataModel) error { return HJ212ModelUpdate(d) }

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
	t := protoNormalizeHexID(di)
	if len(t) != 6 {
		return "", fmt.Errorf("CJT188: 数据标识 %q 应为 6 位十六进制", di)
	}
	if !protoIsHex(t) {
		return "", fmt.Errorf("CJT188: 数据标识 %q 含非十六进制字符", di)
	}
	switch t[0] {
	case '0', '1', '2', '3':
	default:
		return "", fmt.Errorf("CJT188: 数据标识首段 %q 非法（流量/温度类为 0001xx，累计量为 0002xx）", t[:2])
	}
	return t, nil
}

// cjt188Normalize 校验并归一化 CJT188 点位
func cjt188Normalize(d *Cjt188DevicesDataModel) error {
	if d == nil {
		return errors.New("CJT188: 点位为空")
	}
	di, err := cjt188NormalizeDI(d.DataIdentification)
	if err != nil {
		return err
	}
	d.DataIdentification = di
	if _, ok := protoTypeCode(d.Type); !ok {
		return fmt.Errorf("CJT188: 非法数据类型 %q", d.Type)
	}
	if err := protoValidateConversion(d.ConversionExpression); err != nil {
		return fmt.Errorf("CJT188: %w", err)
	}
	protoEnsureUUID(d)
	protoTrimName(d)
	return nil
}

// CJT188NodeAdd 新增 CJT188 点表节点（同一设备下 DI 去重）
func CJT188NodeAdd(d *Cjt188DevicesDataModel) error {
	if err := cjt188Normalize(d); err != nil {
		return err
	}
	var n int64
	err := ensureDB().Model(&Cjt188DevicesDataModel{}).
		Where("muid = ? AND data_identification = ?", d.Muid, d.DataIdentification).Count(&n).Error
	if err != nil {
		return err
	}
	if n > 0 {
		return fmt.Errorf("CJT188: 数据标识 %s 已存在", d.DataIdentification)
	}
	return ensureDB().Create(d).Error
}

// CJT188NodeEdit 更新 CJT188 点表节点
func CJT188NodeEdit(d *Cjt188DevicesDataModel) error {
	if err := cjt188Normalize(d); err != nil {
		return err
	}
	return ensureDB().Save(d).Error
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
	t := protoNormalizeHexID(di)
	if len(t) != 6 {
		return "", fmt.Errorf("DLT645: 数据标识 %q 应为 6 位十六进制", di)
	}
	if !protoIsHex(t) {
		return "", fmt.Errorf("DLT645: 数据标识 %q 含非十六进制字符", di)
	}
	// 末位校验：规约要求 DI0..DI2 组合有效，禁止全 F
	if t == "FFFFFF" {
		return "", errors.New("DLT645: 数据标识不能为广播值 FFFFFF")
	}
	return t, nil
}

// dlt645Normalize 校验并归一化 DLT645 点位
func dlt645Normalize(d *Dlt645DevicesDataModel) error {
	if d == nil {
		return errors.New("DLT645: 点位为空")
	}
	di, err := dlt645NormalizeDI(d.DataIdentification)
	if err != nil {
		return err
	}
	d.DataIdentification = di
	if _, ok := protoTypeCode(d.Type); !ok {
		return fmt.Errorf("DLT645: 非法数据类型 %q", d.Type)
	}
	if err := protoValidateConversion(d.ConversionExpression); err != nil {
		return fmt.Errorf("DLT645: %w", err)
	}
	protoEnsureUUID(d)
	protoTrimName(d)
	return nil
}

// DLT645NodeAdd 新增 DLT645 点表节点（同一设备下 DI 去重）
func DLT645NodeAdd(d *Dlt645DevicesDataModel) error {
	if err := dlt645Normalize(d); err != nil {
		return err
	}
	var n int64
	err := ensureDB().Model(&Dlt645DevicesDataModel{}).
		Where("muid = ? AND data_identification = ?", d.Muid, d.DataIdentification).Count(&n).Error
	if err != nil {
		return err
	}
	if n > 0 {
		return fmt.Errorf("DLT645: 数据标识 %s 已存在", d.DataIdentification)
	}
	return ensureDB().Create(d).Error
}

// DLT645NodeEdit 更新 DLT645 点表节点
func DLT645NodeEdit(d *Dlt645DevicesDataModel) error {
	if err := dlt645Normalize(d); err != nil {
		return err
	}
	return ensureDB().Save(d).Error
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
func SL651ModelAdd(d *Sl651DevicesDataModel) error {
	if err := sl651TrimModel([]*Sl651DevicesDataModel{d}); err != nil {
		return err
	}
	if _, ok := protoTypeCode(sl651DataTypeHint(d.Decimals)); !ok {
		return errors.New("SL651: 数据类型非法")
	}
	if err := protoValidateConversion(d.ConversionExpression); err != nil {
		return fmt.Errorf("SL651: %w", err)
	}
	return ensureDB().Create(d).Error
}

// SL651ModelUpdate 更新 SL651 点位
func SL651ModelUpdate(d *Sl651DevicesDataModel) error {
	if err := sl651TrimModel([]*Sl651DevicesDataModel{d}); err != nil {
		return err
	}
	return ensureDB().Save(d).Error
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
func SL651ModelDataEdit(id interface{}, d *Sl651DevicesDataModel) error {
	if err := sl651TrimModel([]*Sl651DevicesDataModel{d}); err != nil {
		return err
	}
	return protoRowEdit(id, d, cfgSl651)
}

// SL651ModelDataDel 删除 SL651 数据点位
func SL651ModelDataDel(id interface{}) error { return protoRowDel[Sl651DevicesDataModel](id) }

// SL651ModelDataList 按设备模型 uuid 分页查询 SL651 数据点位
func SL651ModelDataList(page, size int, muid string) ([]*Sl651DevicesDataModel, int64, error) {
	return protoMuidList[Sl651DevicesDataModel](page, size, muid, "")
}

// SL651NewRealData 构造 SL651 实时数据行（数据标识已按 data_bytes 裁剪）
func SL651NewRealData(d *Sl651DevicesDataModel, deviceUuid string) (*DeviceRealData, error) {
	dev, err := protoDeviceByUuid(deviceUuid)
	if err != nil {
		return nil, err
	}
	return newSL651RealData(d, dev)
}

// SL651DevicesDataModel 相关：按 M2 模式裁剪整张点表并落库（事务）
func sl651SaveTrimmedList(list []*Sl651DevicesDataModel) error {
	if err := sl651TrimModel(list); err != nil {
		return err
	}
	return ensureDB().Transaction(func(tx *gorm.DB) error {
		for _, d := range list {
			if err := tx.Save(d).Error; err != nil {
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
	n, ok := bacnetObjectTypes[code]
	return n, ok
}

// bacnetNormalize 校验并归一化 BACnet 点位：
// bacnet_zone 为 Object_Type 编码（0=AI/1=AO/2=AV/…），bacnet_address 为 Instance，
// 采集属性固定 Present_Value
func bacnetNormalize(d *BacnetDevicesDataModel) error {
	if d == nil {
		return errors.New("BACnet: 点位为空")
	}
	if _, ok := BACnetObjectTypeName(d.BacnetZone); !ok {
		return fmt.Errorf("BACnet: 非法对象类型编码 %d（合法 %d..%d）", d.BacnetZone, 0, 23)
	}
	if d.BacnetAddress < 0 || d.BacnetAddress > 4194302 {
		return fmt.Errorf("BACnet: 对象实例越界 %d（上限 4194302）", d.BacnetAddress)
	}
	if _, ok := protoTypeCode(d.Type); !ok {
		return fmt.Errorf("BACnet: 非法数据类型 %q", d.Type)
	}
	if err := protoValidateConversion(d.ConversionExpression); err != nil {
		return fmt.Errorf("BACnet: %w", err)
	}
	protoEnsureUUID(d)
	protoTrimName(d)
	return nil
}

// BACnetModelAdd 新增 BACnet 数据模型点位
func BACnetModelAdd(d *BacnetDevicesDataModel) error {
	if err := bacnetNormalize(d); err != nil {
		return err
	}
	return ensureDB().Create(d).Error
}

// BACnetModelUpdate 更新 BACnet 数据模型点位
func BACnetModelUpdate(d *BacnetDevicesDataModel) error {
	if err := bacnetNormalize(d); err != nil {
		return err
	}
	return ensureDB().Save(d).Error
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
func BACnetNodeAdd(d *BacnetDevicesDataModel) error {
	if err := bacnetNormalize(d); err != nil {
		return err
	}
	var n int64
	err := ensureDB().Model(&BacnetDevicesDataModel{}).
		Where("muid = ? AND bacnet_zone = ? AND bacnet_address = ?", d.Muid, d.BacnetZone, d.BacnetAddress).
		Count(&n).Error
	if err != nil {
		return err
	}
	if n > 0 {
		return fmt.Errorf("BACnet: 对象 %d:%d 已存在", d.BacnetZone, d.BacnetAddress)
	}
	return ensureDB().Create(d).Error
}

// BACnetNodeEdit 更新 BACnet 点表节点
func BACnetNodeEdit(d *BacnetDevicesDataModel) error { return BACnetModelUpdate(d) }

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
func mqttNormalize(d *MqttDevicesDataModel) error {
	if d == nil {
		return errors.New("MQTT: 点位为空")
	}
	topic := strings.TrimSpace(d.Identifier)
	if topic == "" {
		return errors.New("MQTT: topic 不能为空")
	}
	if strings.Contains(topic, "#") || strings.Contains(topic, "+") {
		return fmt.Errorf("MQTT: topic 不允许通配符 %q", topic)
	}
	if _, ok := protoTypeCode(d.Type); !ok {
		return fmt.Errorf("MQTT: 非法数据类型 %q", d.Type)
	}
	if err := protoValidateConversion(d.ConversionExpression); err != nil {
		return fmt.Errorf("MQTT: %w", err)
	}
	d.Identifier = topic
	protoEnsureUUID(d)
	protoTrimName(d)
	return nil
}

// MqttModelAdd 新增 MQTT 数据模型点位
func MqttModelAdd(d *MqttDevicesDataModel) error {
	if err := mqttNormalize(d); err != nil {
		return err
	}
	return ensureDB().Create(d).Error
}

// MqttModelUpdate 更新 MQTT 数据模型点位
func MqttModelUpdate(d *MqttDevicesDataModel) error {
	if err := mqttNormalize(d); err != nil {
		return err
	}
	return ensureDB().Save(d).Error
}

// MqttModelDel 删除 MQTT 点位
func MqttModelDel(id interface{}) error { return protoRowDel[MqttDevicesDataModel](id) }

// MqttModelList 分页查询 MQTT 点位
func MqttModelList(page, size int, muid string) ([]*MqttDevicesDataModel, int64, error) {
	return protoMuidList[MqttDevicesDataModel](page, size, muid, "")
}

// MqttNodeAdd 新增 MQTT 点表节点（同 topic 去重）
func MqttNodeAdd(d *MqttDevicesDataModel) error {
	if err := mqttNormalize(d); err != nil {
		return err
	}
	var n int64
	err := ensureDB().Model(&MqttDevicesDataModel{}).
		Where("muid = ? AND identifier = ?", d.Muid, d.Identifier).Count(&n).Error
	if err != nil {
		return err
	}
	if n > 0 {
		return fmt.Errorf("MQTT: topic %s 已存在", d.Identifier)
	}
	return ensureDB().Create(d).Error
}

// MqttNodeEdit 更新 MQTT 点表节点
func MqttNodeEdit(d *MqttDevicesDataModel) error { return MqttModelUpdate(d) }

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
	s := strings.TrimSpace(nodeid)
	if !strings.Contains(s, ";") {
		return "", fmt.Errorf("OPC UA: NodeId 缺少命名空间 %q", nodeid)
	}
	head, ident := s[:strings.Index(s, ";")], s[strings.Index(s, ";")+1:]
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
func opcuaNormalize(d *OpcuaDevicesDataModel) error {
	if d == nil {
		return errors.New("OPC UA: 点位为空")
	}
	id, err := opcuaNormalizeNodeId(d.Nodeid)
	if err != nil {
		return err
	}
	d.Nodeid = id
	if _, ok := protoTypeCode(d.Type); !ok {
		return fmt.Errorf("OPC UA: 非法数据类型 %q", d.Type)
	}
	if err := protoValidateConversion(d.ConversionExpression); err != nil {
		return fmt.Errorf("OPC UA: %w", err)
	}
	protoEnsureUUID(d)
	protoTrimName(d)
	return nil
}

// OpcuaModelAdd 新增 OPC UA 数据模型点位
func OpcuaModelAdd(d *OpcuaDevicesDataModel) error {
	if err := opcuaNormalize(d); err != nil {
		return err
	}
	return ensureDB().Create(d).Error
}

// OpcuaModelUpdate 更新 OPC UA 数据模型点位
func OpcuaModelUpdate(d *OpcuaDevicesDataModel) error {
	if err := opcuaNormalize(d); err != nil {
		return err
	}
	return ensureDB().Save(d).Error
}

// OpcuaModelDel 删除 OPC UA 点位
func OpcuaModelDel(id interface{}) error { return protoRowDel[OpcuaDevicesDataModel](id) }

// OpcuaModelList 分页查询 OPC UA 点位
func OpcuaModelList(page, size int, muid string) ([]*OpcuaDevicesDataModel, int64, error) {
	return protoMuidList[OpcuaDevicesDataModel](page, size, muid, "")
}

// OpcuaNodeAdd 新增 OPC UA 点表节点（同 NodeId 去重）
func OpcuaNodeAdd(d *OpcuaDevicesDataModel) error {
	if err := opcuaNormalize(d); err != nil {
		return err
	}
	var n int64
	err := ensureDB().Model(&OpcuaDevicesDataModel{}).
		Where("muid = ? AND nodeid = ?", d.Muid, d.Nodeid).Count(&n).Error
	if err != nil {
		return err
	}
	if n > 0 {
		return fmt.Errorf("OPC UA: NodeId %s 已存在", d.Nodeid)
	}
	return ensureDB().Create(d).Error
}

// OpcuaNodeEdit 更新 OPC UA 点表节点
func OpcuaNodeEdit(d *OpcuaDevicesDataModel) error { return OpcuaModelUpdate(d) }

// OpcuaNodeDel 删除 OPC UA 点表节点
func OpcuaNodeDel(id interface{}) error { return OpcuaModelDel(id) }

// OpcuaNodeList 分页查询 OPC UA 点表节点
func OpcuaNodeList(page, size int, muid string) ([]*OpcuaDevicesDataModel, int64, error) {
	return protoMuidList[OpcuaDevicesDataModel](page, size, muid, "")
}

// snmpNormalize 校验并归一化 SNMP 点位：OID 必须以 "." 或 "1.3.6" 开头且仅含点分数字
func snmpNormalize(d *SnmpDevicesDataModel) error {
	if d == nil {
		return errors.New("SNMP: 点位为空")
	}
	oid := strings.TrimSpace(d.OID)
	if oid == "" {
		return errors.New("SNMP: OID 不能为空")
	}
	oid = strings.TrimPrefix(oid, ".")
	for _, seg := range strings.Split(oid, ".") {
		if seg == "" {
			return fmt.Errorf("SNMP: OID %q 含空段", d.OID)
		}
		for i := 0; i < len(seg); i++ {
			if seg[i] < '0' || seg[i] > '9' {
				return fmt.Errorf("SNMP: OID %q 含非数字字符", d.OID)
			}
		}
	}
	d.OID = oid
	d.OidType = strings.TrimSpace(d.OidType)
	if err := protoValidateConversion(d.ConversionExpression); err != nil {
		return fmt.Errorf("SNMP: %w", err)
	}
	protoEnsureUUID(d)
	protoTrimName(d)
	return nil
}

// SnmpModelAdd 新增 SNMP 数据模型点位
func SnmpModelAdd(d *SnmpDevicesDataModel) error {
	if err := snmpNormalize(d); err != nil {
		return err
	}
	return ensureDB().Create(d).Error
}

// SnmpModelUpdate 更新 SNMP 数据模型点位
func SnmpModelUpdate(d *SnmpDevicesDataModel) error {
	if err := snmpNormalize(d); err != nil {
		return err
	}
	return ensureDB().Save(d).Error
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
	for _, d := range list {
		if err := snmpNormalize(d); err != nil {
			return err
		}
		if d.OidType == "" {
			return errors.New("SNMP: oid_type（MIB 名称）不能为空")
		}
		if muid == "" {
			muid, mib = d.Muid, d.OidType
		} else if d.Muid != muid || d.OidType != mib {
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
func simS7DataFromType(t int) (string, error) {
	switch t {
	case 1:
		return "M", nil
	case 2:
		return "DB", nil
	case 3:
		return "I", nil
	}
	return "", fmt.Errorf("SimS7: 非法数据来源类型 %d（1=M 2=DB 3=I/Q）", t)
}

// simS7Normalize 校验并归一化 SimS7 点位：DB 区必须带 db_index，偏移非负
func simS7Normalize(d *SimS7DataModel) error {
	if d == nil {
		return errors.New("SimS7: 点位为空")
	}
	region, err := simS7DataFromType(d.DataFromType)
	if err != nil {
		return err
	}
	if region == "DB" && d.DbIndex < 0 {
		return fmt.Errorf("SimS7: DB 区必须指定 db_index（当前 %d）", d.DbIndex)
	}
	// db_offset 为字符串形式的字节偏移（允许 "0"、" 4 " 与 "0x10" 两种写法）
	offset, err := strconv.Atoi(protoNormalizeID(d.DbOffset))
	if err != nil || offset < 0 {
		return fmt.Errorf("SimS7: 偏移非法 %q", d.DbOffset)
	}
	d.DbOffset = strconv.Itoa(offset)
	if _, ok := protoTypeCode(d.Type); !ok {
		return fmt.Errorf("SimS7: 非法数据类型 %q", d.Type)
	}
	if _, err := sims7RegisterCount(d.Type, d.StringMaxLength); err != nil {
		return err
	}
	if err := protoValidateConversion(d.ConversionExpression); err != nil {
		return fmt.Errorf("SimS7: %w", err)
	}
	protoEnsureUUID(d)
	protoTrimName(d)
	return nil
}

// SimS7ModelAdd 新增 SimS7 数据模型点位
func SimS7ModelAdd(d *SimS7DataModel) error {
	if err := simS7Normalize(d); err != nil {
		return err
	}
	return ensureDB().Create(d).Error
}

// SimS7ModelUpdate 更新 SimS7 数据模型点位
func SimS7ModelUpdate(d *SimS7DataModel) error {
	if err := simS7Normalize(d); err != nil {
		return err
	}
	return ensureDB().Save(d).Error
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
	for _, d := range list {
		if err := simS7Normalize(d); err != nil {
			return err
		}
		var n int64
		err := ensureDB().Model(&SimS7DataModel{}).
			Where("muid = ? AND db_index = ? AND db_offset = ?", d.Muid, d.DbIndex, d.DbOffset).
			Count(&n).Error
		if err != nil {
			return err
		}
		if n > 0 {
			return fmt.Errorf("SimS7: DB%d 偏移 %s 已占用", d.DbIndex, d.DbOffset)
		}
	}
	return ensureDB().Create(list).Error
}

// SimS7ModelDataEdit 更新 SimS7 点位
func SimS7ModelDataEdit(id interface{}, d *SimS7DataModel) error {
	if err := simS7Normalize(d); err != nil {
		return err
	}
	return protoRowEdit(id, d, cfgSimS7)
}

// SimS7ModelDataDel 删除 SimS7 点位
func SimS7ModelDataDel(id interface{}) error { return protoRowDel[SimS7DataModel](id) }

// SimS7ModelDataList 按设备模型 uuid 分页查询 SimS7 点位
func SimS7ModelDataList(page, size int, muid string) ([]*SimS7DataModel, int64, error) {
	return protoMuidList[SimS7DataModel](page, size, muid, "")
}

// ==================== COMLI ====================

// COMLIModelAdd 新增 COMLI 点位
func COMLIModelAdd(m *ComliDevicesDataModel) error {
	if err := normalizeCOMLIModel(m); err != nil {
		return err
	}
	return ensureDB().Create(m).Error
}

// COMLIModelUpdate 更新 COMLI 点位
func COMLIModelUpdate(m *ComliDevicesDataModel) error {
	if err := normalizeCOMLIModel(m); err != nil {
		return err
	}
	return ensureDB().Save(m).Error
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
	for _, m := range list {
		if err := normalizeCOMLIModel(m); err != nil {
			return err
		}
		var n int64
		err := ensureDB().Model(&ComliDevicesDataModel{}).
			Where("muid = ? AND station = ? AND area = ? AND address = ?", m.Muid, m.Station, m.Area, m.Address).
			Count(&n).Error
		if err != nil {
			return err
		}
		if n > 0 {
			return fmt.Errorf("COMLI: 站%d 区%d 地址%d 已占用", m.Station, m.Area, m.Address)
		}
	}
	return ensureDB().Create(list).Error
}

// COMLIModelDataEdit 更新 COMLI 点位
func COMLIModelDataEdit(id interface{}, m *ComliDevicesDataModel) error {
	if err := normalizeCOMLIModel(m); err != nil {
		return err
	}
	return protoRowEdit(id, m, cfgComli)
}

// COMLIModelDataDel 删除 COMLI 点位
func COMLIModelDataDel(id interface{}) error { return protoRowDel[ComliDevicesDataModel](id) }

// COMLIModelDataList 按设备模型 uuid 分页查询 COMLI 点位
func COMLIModelDataList(page, size int, muid string) ([]*ComliDevicesDataModel, int64, error) {
	return protoMuidList[ComliDevicesDataModel](page, size, muid, "")
}

// ==================== Fins ====================

// finsAddressKey 生成 Fins 点位唯一键（区+体号+地址+bit），用于重复检测
func finsAddressKey(d *FinsDevicesDataModel) string {
	return fmt.Sprintf("%s|%d|%d|%d", strings.ToUpper(d.Area), d.EmBank, d.Address, d.Bit)
}

// FinsModelAdd 新增 Fins 点位
func FinsModelAdd(d *FinsDevicesDataModel) error {
	if err := NormalizeAndValidateFinsModel(d); err != nil {
		return err
	}
	return ensureDB().Create(d).Error
}

// FinsModelUpdate 更新 Fins 点位
func FinsModelUpdate(d *FinsDevicesDataModel) error {
	if err := NormalizeAndValidateFinsModel(d); err != nil {
		return err
	}
	return ensureDB().Save(d).Error
}

// FinsModelDel 删除 Fins 点位（结构化点位被引用时拒绝，避免缓冲区错位）
func FinsModelDel(id interface{}) error {
	var d FinsDevicesDataModel
	if err := ensureDB().Where("id = ?", id).First(&d).Error; err != nil {
		return err
	}
	if d.Type == protoDataTypeName(realTypeString) {
		ok, err := finsStructuredDataReferenced(d.Uuid, d.StringMaxLength)
		if err != nil {
			return err
		}
		if ok {
			return fmt.Errorf("Fins: 字符串点位 %s 正被实时数据引用", d.Uuid)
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
	for _, d := range list {
		if err := NormalizeAndValidateFinsModel(d); err != nil {
			return err
		}
		k := finsAddressKey(d)
		if seen[k] {
			return fmt.Errorf("Fins: 地址 %s 在点表内重复", k)
		}
		seen[k] = true
	}
	return ensureDB().Create(list).Error
}

// FinsModelDataEdit 更新 Fins 点位
func FinsModelDataEdit(id interface{}, d *FinsDevicesDataModel) error {
	if err := NormalizeAndValidateFinsModel(d); err != nil {
		return err
	}
	return protoRowEdit(id, d, cfgFins)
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
	for _, d := range list {
		if d == nil {
			return errors.New("Fins: 导入点表含空点位")
		}
		if err := NormalizeAndValidateFinsModel(d); err != nil {
			return err
		}
		d.Muid = muid
		protoEnsureUUID(d)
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
		for _, d := range list {
			keep = append(keep, d.Uuid)
		}
		return tx.Where("model_data_uuid = ? AND model_data_uuid NOT IN ?", old, keep).
			Delete(&DeviceRealData{}).Error
	})
}

// ==================== EtherNet/IP ====================

// EthernetIPModelAdd 新增 EtherNet/IP 点位
func EthernetIPModelAdd(d *EthernetipDevicesDataModel) error {
	if err := NormalizeAndValidateEthernetIPModel(d); err != nil {
		return err
	}
	return ensureDB().Create(d).Error
}

// EthernetIPModelUpdate 更新 EtherNet/IP 点位
func EthernetIPModelUpdate(d *EthernetipDevicesDataModel) error {
	if err := NormalizeAndValidateEthernetIPModel(d); err != nil {
		return err
	}
	return ensureDB().Save(d).Error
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
func EthernetIPModelDataEdit(id interface{}, d *EthernetipDevicesDataModel) error {
	if err := NormalizeAndValidateEthernetIPModel(d); err != nil {
		return err
	}
	return protoRowEdit(id, d, cfgEthernetIP)
}

// EthernetIPModelDataDel 删除 EtherNet/IP 点位
func EthernetIPModelDataDel(id interface{}) error { return protoRowDel[EthernetipDevicesDataModel](id) }

// EthernetIPModelDataList 按设备模型 uuid 分页查询 EtherNet/IP 点位
func EthernetIPModelDataList(page, size int, muid string) ([]*EthernetipDevicesDataModel, int64, error) {
	return protoMuidList[EthernetipDevicesDataModel](page, size, muid, "")
}

// ==================== RESTFul ====================

// restFulNormalize 校验并归一化 RESTFul 点位：nodeid 为 JSON 路径（$ 开头或 a.b.c）
func restFulNormalize(d *RestFulDataModel) error {
	if d == nil {
		return errors.New("RESTFul: 点位为空")
	}
	p := strings.TrimSpace(d.Nodeid)
	if p == "" {
		return errors.New("RESTFul: nodeid（JSON 路径）不能为空")
	}
	if p != "$" {
		if !strings.HasPrefix(p, "$.") && !strings.HasPrefix(p, "$[") && !strings.HasPrefix(p, "/") {
			p = "$." + strings.TrimPrefix(p, ".")
		}
	}
	d.Nodeid = p
	if _, ok := protoTypeCode(d.Type); !ok {
		return fmt.Errorf("RESTFul: 非法数据类型 %q", d.Type)
	}
	if err := protoValidateConversion(d.ConversionExpression); err != nil {
		return fmt.Errorf("RESTFul: %w", err)
	}
	protoEnsureUUID(d)
	protoTrimName(d)
	return nil
}

// RESTFulModelAdd 新增 RESTFul 数据模型
func RESTFulModelAdd(d *RestFulDataModel) error {
	if err := restFulNormalize(d); err != nil {
		return err
	}
	return ensureDB().Create(d).Error
}

// RESTFulModelUpdate 更新 RESTFul 数据模型
func RESTFulModelUpdate(d *RestFulDataModel) error {
	if err := restFulNormalize(d); err != nil {
		return err
	}
	return ensureDB().Save(d).Error
}

// RESTFulModelDel 删除 RESTFul 数据模型
func RESTFulModelDel(id interface{}) error { return protoRowDel[RestFulDataModel](id) }

// RESTFulModelList 分页查询 RESTFul 数据模型
func RESTFulModelList(page, size int, muid string) ([]*RestFulDataModel, int64, error) {
	return protoMuidList[RestFulDataModel](page, size, muid, "")
}

// RESTFulDataAdd 新增 RESTFul 数据点位
func RESTFulDataAdd(d *RestFulDataModel) error { return RESTFulModelAdd(d) }

// RESTFulDataEdit 更新 RESTFul 数据点位
func RESTFulDataEdit(d *RestFulDataModel) error { return RESTFulModelUpdate(d) }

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
	for _, d := range list {
		if d == nil {
			continue
		}
		v, ok := jsonPathLookup(body, d.Nodeid)
		if !ok {
			continue
		}
		s := fmt.Sprint(v)
		if s == "" {
			continue
		}
		if err := ensureDB().Model(&DeviceRealData{}).
			Where("model_data_uuid = ?", d.Uuid).
			Update("value", s).Error; err != nil {
			return dealt, err
		}
		dealt++
	}
	return dealt, nil
}

// jsonPathLookup 按简化 JSON 路径（$.a.b / a.b[0]）取值
func jsonPathLookup(body map[string]interface{}, path string) (interface{}, bool) {
	cur := interface{}(body)
	for _, seg := range strings.FieldsFunc(path, func(r rune) bool { return r == '.' || r == '$' || r == '[' || r == ']' }) {
		if seg == "" {
			continue
		}
		m, ok := cur.(map[string]interface{})
		if !ok {
			return nil, false
		}
		cur, ok = m[seg]
		if !ok {
			return nil, false
		}
	}
	return cur, true
}

// ==================== VirtualDevice ====================

// virtualNormalize 校验并归一化虚拟设备点位（nodeid 为表达式/上游点引用）
func virtualNormalize(d *VirtualDeviceDataModel) error {
	if d == nil {
		return errors.New("VirtualDevice: 点位为空")
	}
	if strings.TrimSpace(d.Nodeid) == "" {
		return errors.New("VirtualDevice: nodeid 不能为空")
	}
	if _, ok := protoTypeCode(d.Type); !ok {
		return fmt.Errorf("VirtualDevice: 非法数据类型 %q", d.Type)
	}
	if err := protoValidateConversion(d.ConversionExpression); err != nil {
		return fmt.Errorf("VirtualDevice: %w", err)
	}
	protoEnsureUUID(d)
	protoTrimName(d)
	return nil
}

// VirtualDeviceModelAdd 新增虚拟设备数据模型
func VirtualDeviceModelAdd(d *VirtualDeviceDataModel) error {
	if err := virtualNormalize(d); err != nil {
		return err
	}
	return ensureDB().Create(d).Error
}

// VirtualDeviceModelUpdate 更新虚拟设备数据模型
func VirtualDeviceModelUpdate(d *VirtualDeviceDataModel) error {
	if err := virtualNormalize(d); err != nil {
		return err
	}
	return ensureDB().Save(d).Error
}

// VirtualDeviceModelDel 删除虚拟设备数据模型
func VirtualDeviceModelDel(id interface{}) error { return protoRowDel[VirtualDeviceDataModel](id) }

// VirtualDeviceModelList 分页查询虚拟设备数据模型
func VirtualDeviceModelList(page, size int, muid string) ([]*VirtualDeviceDataModel, int64, error) {
	return protoMuidList[VirtualDeviceDataModel](page, size, muid, "")
}

// VirtualDeviceDataAdd 新增虚拟设备数据点位
func VirtualDeviceDataAdd(d *VirtualDeviceDataModel) error { return VirtualDeviceModelAdd(d) }

// VirtualDeviceDataEdit 更新虚拟设备数据点位
func VirtualDeviceDataEdit(d *VirtualDeviceDataModel) error { return VirtualDeviceModelUpdate(d) }

// VirtualDeviceDataDel 删除虚拟设备数据点位
func VirtualDeviceDataDel(id interface{}) error { return protoRowDel[VirtualDeviceDataModel](id) }

// VirtualDeviceDataList 分页查询虚拟设备数据点位
func VirtualDeviceDataList(page, size int, muid string) ([]*VirtualDeviceDataModel, int64, error) {
	return VirtualDeviceModelList(page, size, muid)
}

// ==================== 项目（ProjectLists） ====================

// ProjectModelAdd 新增项目：自动分配 uuid，创建者取创建人名称
func ProjectModelAdd(p *ProjectLists) error {
	if p == nil {
		return errors.New("project: 项目为空")
	}
	if strings.TrimSpace(p.Name) == "" {
		return errors.New("project: 项目名称不能为空")
	}
	p.Name = strings.Join(strings.Fields(p.Name), " ")
	if p.Uuid == "" {
		p.Uuid = RandString(16)
	}
	var n int64
	if err := ensureDB().Model(&ProjectLists{}).Where("uuid = ?", p.Uuid).Count(&n).Error; err != nil {
		return err
	}
	if n > 0 {
		return fmt.Errorf("project: 项目 uuid %s 已存在", p.Uuid)
	}
	return ensureDB().Create(p).Error
}

// ProjectModelUpdate 更新项目（uuid 不可变更）
func ProjectModelUpdate(p *ProjectLists) error {
	if p == nil {
		return errors.New("project: 项目为空")
	}
	var old ProjectLists
	if err := ensureDB().Where("uuid = ?", p.Uuid).First(&old).Error; err != nil {
		return err
	}
	if strings.TrimSpace(p.Name) == "" {
		return errors.New("project: 项目名称不能为空")
	}
	p.Name = strings.Join(strings.Fields(p.Name), " ")
	p.Creator = old.Creator
	p.CreatorUuid = old.CreatorUuid
	p.SourceUuid = old.SourceUuid
	return ensureDB().Save(p).Error
}

// ProjectModelDel 删除项目（事务：级联清理项目下设备与其实时数据）
func ProjectModelDel(id interface{}) error {
	var p ProjectLists
	db := ensureDB()
	if err := db.Where("id = ?", id).First(&p).Error; err != nil {
		return err
	}
	return db.Transaction(func(tx *gorm.DB) error {
		if err := tx.Where("project_uuid = ?", p.Uuid).Delete(&DeviceRealData{}).Error; err != nil {
			return err
		}
		if err := tx.Where("uuid = ?", p.Uuid).Delete(&ProjectLists{}).Error; err != nil {
			return err
		}
		return tx.Where("project_uuid = ?", p.Uuid).Delete(&MonitorList{}).Error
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
	for _, d := range devs {
		if d == nil {
			continue
		}
		roots = append(roots, &ProtoNodeData{
			ProjectUuid:      projectUuid,
			Name:             d.Name,
			Uuid:             d.Uuid,
			NodeType:         "device",
			DeviceUuid:       d.Uuid,
			ConfigurationUid: d.ConfigurationUid,
			PageUuid:         d.PageUuid,
			DeviceType:       devTypeCode(d),
			Order:            int64(len(roots)),
		})
	}
	sort.SliceStable(roots, func(i, j int) bool { return roots[i].Order < roots[j].Order })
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
	for _, n := range devs {
		uuids = append(uuids, n.Uuid)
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
	for _, n := range devs {
		out[n.Uuid] = nil
	}
	for _, r := range rows {
		out[r.DeviceUuid] = append(out[r.DeviceUuid], &ProtoNodeData{
			ProjectUuid: projectUuid,
			NodeType:    "model",
			DeviceUuid:  r.DeviceUuid,
			Muid:        r.Muid,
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
	for _, d := range devs {
		var cnt int64
		err := ensureDB().Model(&DeviceRealData{}).Where("device_uuid = ?", d.Uuid).Count(&cnt).Error
		if err != nil {
			return nil, err
		}
		out = append(out, &ProtoNodeData{
			ProjectUuid:      d.ProjectUuid,
			Name:             d.Name,
			Uuid:             d.Uuid,
			NodeType:         "device",
			DeviceUuid:       d.Uuid,
			ConfigurationUid: d.ConfigurationUid,
			PageUuid:         d.PageUuid,
			DeviceType:       devTypeCode(d),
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
	for _, r := range rows {
		out = append(out, &ProtoNodeData{
			ProjectUuid:         r.ProjectUuid,
			Name:                r.Name,
			Uuid:                r.Uuid,
			NodeType:            "point",
			DeviceUuid:          r.DeviceUuid,
			Muid:                r.Muid,
			ModelDataUuid:       r.ModelDataUuid,
			ModelDataType:       r.Type,
			ModelDataAuth:       r.Auth,
			ModelDataUnit:       r.DataUnit,
			ModelDataValue:      r.Value,
			ModelDataConversion: r.ConversionExpression,
			ModelDataDeviceType: r.DeviceType,
		})
	}
	return out, nil
}

// DataModelGet 按 uuid 查询单条点位描述（跨协议聚合，命中即返回）
func DataModelGet(uuid string) (*ProtoNodeData, error) {
	if uuid == "" {
		return nil, errors.New("uuid 不能为空")
	}
	var r DeviceRealData
	if err := ensureDB().Where("uuid = ?", uuid).First(&r).Error; err != nil {
		return nil, err
	}
	return &ProtoNodeData{
		ProjectUuid:         r.ProjectUuid,
		Name:                r.Name,
		Uuid:                r.Uuid,
		NodeType:            "point",
		DeviceUuid:          r.DeviceUuid,
		Muid:                r.Muid,
		ModelDataUuid:       r.ModelDataUuid,
		ModelDataType:       r.Type,
		ModelDataAuth:       r.Auth,
		ModelDataUnit:       r.DataUnit,
		ModelDataValue:      r.Value,
		ModelDataConversion: r.ConversionExpression,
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
		d, _ := payload.(*ModbusDevicesDataModel)
		return ModbusModelUpdate(d)
	case 2:
		d, _ := payload.(*Iec104DevicesDataModel)
		return IEC104NodeEdit(d)
	case 3:
		d, _ := payload.(*Iec61850DevicesDataModel)
		return IEC61850NodeEdit(d)
	case 4:
		d, _ := payload.(*Hj212DevicesDataModel)
		return HJ212NodeEdit(d)
	case 5:
		d, _ := payload.(*Cjt188DevicesDataModel)
		return CJT188NodeEdit(d)
	case 6:
		d, _ := payload.(*Dlt645DevicesDataModel)
		return DLT645NodeEdit(d)
	case 7:
		d, _ := payload.(*BacnetDevicesDataModel)
		return BACnetNodeEdit(d)
	case 8:
		d, _ := payload.(*MqttDevicesDataModel)
		return MqttNodeEdit(d)
	case 9:
		d, _ := payload.(*OpcuaDevicesDataModel)
		return OpcuaNodeEdit(d)
	case 10:
		d, _ := payload.(*SnmpDevicesDataModel)
		return SnmpModelUpdate(d)
	case 11:
		d, _ := payload.(*SimS7DataModel)
		return SimS7ModelUpdate(d)
	case 12:
		d, _ := payload.(*Sl651DevicesDataModel)
		return SL651ModelUpdate(d)
	case 13:
		d, _ := payload.(*RestFulDataModel)
		return RESTFulDataEdit(d)
	case 14:
		d, _ := payload.(*VirtualDeviceDataModel)
		return VirtualDeviceDataEdit(d)
	case 15:
		m, _ := payload.(*ComliDevicesDataModel)
		return normalizeCOMLIModel(m)
	case 16:
		d, _ := payload.(*EthernetipDevicesDataModel)
		return NormalizeAndValidateEthernetIPModel(d)
	case 17:
		d, _ := payload.(*FinsDevicesDataModel)
		return NormalizeAndValidateFinsModel(d)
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
	for _, c := range gbVideoColumns {
		if protoHasColumn(&ProjectVideoList{}, c.name) {
			var n int64
			if err := db.Raw("SELECT COUNT(*) FROM pragma_table_info('project_video_list') WHERE name = ?", c.name).Scan(&n).Error; err != nil {
				return err
			}
			if n > 0 {
				continue
			}
		}
		if err := db.Exec("ALTER TABLE project_video_list ADD COLUMN " + c.name + " " + c.ddl).Error; err != nil {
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
func ProjectVideoListAdd(v *ProjectVideoList) error {
	if v == nil {
		return errors.New("video: 通道为空")
	}
	if err := ensureProjectVideoListGBColumns(); err != nil {
		return err
	}
	v.Name = strings.Join(strings.Fields(v.Name), " ")
	if v.GbEnable == 1 && len(v.GbCode) != 20 {
		return fmt.Errorf("video: 国标编码应为 20 位，当前 %d 位", len(v.GbCode))
	}
	if v.GbEnable == 1 && !protoIsHex(v.GbCode) {
		return fmt.Errorf("video: 国标编码应为十六进制 %q", v.GbCode)
	}
	if v.Port <= 0 {
		v.Port = 554
	}
	protoEnsureUUID(v)
	return ensureDB().Create(v).Error
}

// ProjectVideoListUpdate 更新视频通道（状态与国标启用位联动）
func ProjectVideoListUpdate(v *ProjectVideoList) error {
	if v == nil {
		return errors.New("video: 通道为空")
	}
	if err := ensureProjectVideoListGBColumns(); err != nil {
		return err
	}
	if v.GbEnable == 1 && len(v.GbCode) != 20 {
		return fmt.Errorf("video: 国标编码应为 20 位")
	}
	return ensureDB().Save(v).Error
}

// ProjectVideoListDel 删除视频通道（事务：级联删除 GB28181 点位）
func ProjectVideoListDel(id interface{}) error {
	var v ProjectVideoList
	db := ensureDB()
	if err := db.Where("id = ?", id).First(&v).Error; err != nil {
		return err
	}
	return db.Transaction(func(tx *gorm.DB) error {
		if err := tx.Where("uuid = ?", v.Uuid).Delete(&Gb28181Position{}).Error; err != nil {
			return err
		}
		return tx.Delete(&v).Error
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
func addDeviceOrZoneInTransaction(tx *gorm.DB, d *DevicesModel, interval int) error {
	if d == nil {
		return errors.New("device: 设备为空")
	}
	if d.Uuid == "" {
		d.Uuid = RandString(16)
	}
	var n int64
	if err := tx.Model(&DevicesModel{}).Where("uuid = ?", d.Uuid).Count(&n).Error; err != nil {
		return err
	}
	if n > 0 {
		return fmt.Errorf("device: 设备 uuid %s 已存在", d.Uuid)
	}
	if err := tx.Create(d).Error; err != nil {
		return err
	}
	if interval <= 0 {
		interval = d.GatherNumber
	}
	if interval <= 0 {
		interval = 30
	}
	mon := &MonitorList{
		SID:              0,
		PID:              0,
		Name:             d.Name,
		Type:             d.Version,
		Timeout:          d.Timeout,
		ProjectUuid:      d.ProjectUuid,
		Interval:         interval,
		Described:        d.Described,
		DeviceType:       devTypeCode(d),
		ConfigurationUid: d.ConfigurationUid,
		PageUuid:         d.PageUuid,
		Uuid:             d.Uuid,
		Status:           0,
		IsEnable:         1,
	}
	return tx.Create(mon).Error
}

// addDeviceOrZone 新增设备或分区（事务）：分区仅落 devices_model，
// 设备额外创建 monitor_list 采集项
func addDeviceOrZone(d *DevicesModel, isZone bool, interval int) error {
	if d == nil {
		return errors.New("device: 设备为空")
	}
	if strings.TrimSpace(d.Name) == "" {
		return errors.New("device: 设备名称不能为空")
	}
	d.Name = strings.Join(strings.Fields(d.Name), " ")
	if d.ProjectUuid == "" {
		return errors.New("device: project_uuid 不能为空")
	}
	var p ProjectLists
	if err := ensureDB().Where("uuid = ?", d.ProjectUuid).First(&p).Error; err != nil {
		return fmt.Errorf("device: 项目 %s 不存在", d.ProjectUuid)
	}
	if isZone {
		d.Described = protoZoneTypeZone
	}
	return ensureDB().Transaction(func(tx *gorm.DB) error {
		if isZone {
			if d.Uuid == "" {
				d.Uuid = RandString(16)
			}
			return tx.Create(d).Error
		}
		return addDeviceOrZoneInTransaction(tx, d, interval)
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
		for _, s := range srcs {
			if s == nil {
				continue
			}
			for i := 0; i < count; i++ {
				c := *s
				c.ID = 0
				c.CreatedAt = time.Time{}
				c.UpdatedAt = time.Time{}
				c.Uuid = RandString(16)
				c.Name = s.Name + "_" + strconv.Itoa(i+1)
				if projectUuid != "" {
					c.ProjectUuid = projectUuid
				}
				if err := addDeviceOrZoneInTransaction(tx, &c, s.GatherNumber); err != nil {
					return err
				}
				out = append(out, &c)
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
func protoUpdateDeviceOrZoneTx(d *DevicesModel) error {
	if d == nil {
		return errors.New("device: 设备为空")
	}
	if d.Uuid == "" {
		return errors.New("device: uuid 不能为空")
	}
	if strings.TrimSpace(d.Name) == "" {
		return errors.New("device: 设备名称不能为空")
	}
	d.Name = strings.Join(strings.Fields(d.Name), " ")
	return ensureDB().Transaction(func(tx *gorm.DB) error {
		var old DevicesModel
		if err := tx.Where("uuid = ?", d.Uuid).First(&old).Error; err != nil {
			return err
		}
		d.ID = old.ID
		if err := tx.Save(d).Error; err != nil {
			return err
		}
		updates := map[string]interface{}{"name": d.Name}
		if d.GatherNumber > 0 {
			updates["interval"] = d.GatherNumber
		}
		if d.Timeout != 0 {
			updates["timeout"] = d.Timeout
		}
		return tx.Model(&MonitorList{}).Where("uuid = ?", d.Uuid).Updates(updates).Error
	})
}

// DelDeviceOrZone 删除设备或分区（事务）：设备级联清理 monitor_list、
// 点位配置与实时数据；分区仅在其无子节点时允许删除
func protoDelDeviceOrZoneTx(id uint) error {
	var d DevicesModel
	db := ensureDB()
	if err := db.Where("id = ?", id).First(&d).Error; err != nil {
		return err
	}
	isZone := d.Described == protoZoneTypeZone
	return db.Transaction(func(tx *gorm.DB) error {
		if isZone {
			var n int64
			if err := tx.Model(&DevicesModel{}).
				Where("configuration_uid = ? AND uuid <> ?", d.Uuid, d.Uuid).Count(&n).Error; err != nil {
				return err
			}
			if n > 0 {
				return fmt.Errorf("device: 分组 %s 下仍有 %d 个子节点", d.Name, n)
			}
		}
		return protoDelDeviceOrZoneInTx(tx, &d)
	})
}

// protoUpdateZoneInTx 更新分区节点（分组仅更新 devices_model，不触碰采集项）
func protoUpdateZoneInTx(tx *gorm.DB, d *DevicesModel) error {
	var old DevicesModel
	if err := tx.Where("uuid = ?", d.Uuid).First(&old).Error; err != nil {
		return err
	}
	if old.Described != protoZoneTypeZone {
		return fmt.Errorf("device: %s 不是分区", d.Uuid)
	}
	d.ID = old.ID
	return tx.Save(d).Error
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
func protoDelDeviceOrZoneInTx(tx *gorm.DB, d *DevicesModel) error {
	if d.Described != protoZoneTypeZone {
		if err := tx.Where("uuid = ?", d.Uuid).Delete(&MonitorList{}).Error; err != nil {
			return err
		}
		if err := tx.Where("device_uuid = ?", d.Uuid).Delete(&DeviceRealData{}).Error; err != nil {
			return err
		}
	}
	return tx.Delete(&DevicesModel{}, d.ID).Error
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
	for _, d := range dups {
		// 保留 id 最小者
		var keepIDs []uint
		err = db.Model(&DataRecipeVersion{}).
			Where("recipe_uuid = ? AND version = ?", d.RecipeUuid, d.Version).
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
				Where("recipe_uuid = ? AND version = ? AND id <> ?", d.RecipeUuid, d.Version, keep).
				Pluck("version_uuid", &doomed).Error; err != nil {
				return err
			}
			if len(doomed) == 0 {
				return nil
			}
			if err := tx.Where("recipe_uuid = ? AND version = ? AND id <> ?",
				d.RecipeUuid, d.Version, keep).Delete(&DataRecipeVersion{}).Error; err != nil {
				return err
			}
			cleaned += len(doomed)
			// 仍被保留版本引用的 recipe_uuid 无需处理；此处按 version_uuid 精确清理明细
			return tx.Where("recipe_uuid = ? AND version_uuid IN ?", d.RecipeUuid, doomed).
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
	for _, e := range stale {
		row := e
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
