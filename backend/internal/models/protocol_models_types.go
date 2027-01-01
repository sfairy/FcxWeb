// 按业务域拆分自 ProtocolModels.go，保持全部对外符号与行为不变。
package models

import (
	"errors"
	"fcxweb/backend/internal/utils/randutil"
	"fmt"
	"reflect"
	"strconv"
	"strings"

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
	codeItem, ok := protoDataTypeAliases[protoAliasToken(text)]
	return codeItem, ok
}

// protoAuthCode 认证值（int 或 string）→ 编码
func protoAuthCode(rawFieldValue interface{}) int {
	switch codeValue := rawFieldValue.(type) {
	case nil:
		return authUnknown
	case int:
		return codeValue
	case int64:
		return int(codeValue)
	case string:
		if number, err := strconv.Atoi(strings.TrimSpace(codeValue)); err == nil {
			return number
		}
		codeItem, ok := protoAuthAliases[protoAliasToken(codeValue)]
		if ok {
			return codeItem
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
		switch conversionItem := text[i]; {
		case conversionItem >= '0' && conversionItem <= '9', conversionItem == '.', conversionItem == '%', conversionItem == '+', conversionItem == '-', conversionItem == '*', conversionItem == '/', conversionItem == ' ':
		case conversionItem == '(':
			depth++
		case conversionItem == ')':
			depth--
			if depth < 0 {
				return fmt.Errorf("conversion_expression: 括号不匹配 %q", expr)
			}
		default:
			return fmt.Errorf("conversion_expression: 含非法字符 %q（仅允许常量算式）", string(conversionItem))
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
	orderValue := protoAliasToken(text)
	orderItem, ok := protoByteOrderAliases[orderValue]
	return orderItem, ok
}

// protoWordOrderAliases Fins / COMLI 字序别名 → low/high
var protoWordOrderAliases = map[string]string{
	"low": "low", "lo": "low", "little": "low", "lower": "low", "0": "low", "normal": "low", "": "low",
	"high": "high", "hi": "high", "big": "high", "upper": "high", "1": "high", "swap": "high", "swapped": "high",
}

// protoNormalizeWordOrder 归一化字序（Fins WordOrder / BytePosition）
func protoNormalizeWordOrder(text string) (string, bool) {
	orderItem, ok := protoWordOrderAliases[protoAliasToken(text)]
	return orderItem, ok
}

// protoNormalizeID 归一化「前缀 + 十进制」标识（如 "W0001"、"0x0010"）→ 纯十进制字符串
func protoNormalizeID(text string) string {
	observedText := strings.TrimSpace(strings.ReplaceAll(text, " ", ""))
	if observedText == "" {
		return observedText
	}
	i := 0
	for i < len(observedText) && !(observedText[i] >= '0' && observedText[i] <= '9') {
		i++
	}
	prefix, digits := observedText[:i], observedText[i:]
	if digits == "" {
		return observedText
	}
	if len(prefix) == 2 && prefix[0] == '0' && (prefix[1] == 'x' || prefix[1] == 'X') {
		if number, err := strconv.ParseInt(digits, 16, 64); err == nil {
			return strconv.FormatInt(number, 10)
		}
		return observedText
	}
	if currentNumber, err := strconv.ParseInt(digits, 10, 64); err == nil {
		return strconv.FormatInt(currentNumber, 10)
	}
	return observedText
}

// protoNormalizeHexID 归一化十六进制数据标识（DLT645 DI / CJT188 数据标识）：大写去分隔符
func protoNormalizeHexID(text string) string {
	observedText := strings.ToUpper(strings.TrimSpace(text))
	observedText = strings.ReplaceAll(observedText, " ", "")
	observedText = strings.ReplaceAll(observedText, "-", "")
	observedText = strings.ReplaceAll(observedText, "_", "")
	if i := strings.Index(observedText, "0X"); i == 0 {
		observedText = observedText[2:]
	}
	return observedText
}

func protoIsHex(text string) bool {
	if text == "" {
		return false
	}
	for i := 0; i < len(text); i++ {
		hexItem := text[i]
		if (hexItem >= '0' && hexItem <= '9') || (hexItem >= 'a' && hexItem <= 'f') || (hexItem >= 'A' && hexItem <= 'F') {
			continue
		}
		return false
	}
	return true
}

// ==================== 反射工具：按 gorm 列名读写字段 ====================

// protoFieldByColumn 按 gorm column 标签定位字段
func protoFieldByColumn(rawFieldValue interface{}, column string) (reflect.Value, bool) {
	rv := reflect.ValueOf(rawFieldValue)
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
func protoColumnString(rawFieldValue interface{}, column string) (string, bool) {
	fv, ok := protoFieldByColumn(rawFieldValue, column)
	if !ok {
		return "", false
	}
	if fv.Kind() == reflect.String {
		return fv.String(), true
	}
	return "", false
}

// protoColumnInt 读取整型列
func protoColumnInt(rawFieldValue interface{}, column string) (int, bool) {
	fv, ok := protoFieldByColumn(rawFieldValue, column)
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
func protoSetColumnString(rawFieldValue interface{}, column, textContent string) bool {
	fv, ok := protoFieldByColumn(rawFieldValue, column)
	if !ok || fv.Kind() != reflect.String || !fv.CanSet() {
		return false
	}
	fv.SetString(textContent)
	return true
}

// protoSetColumnInt 写整型列
func protoSetColumnInt(rawFieldValue interface{}, column string, numberValue int) bool {
	fv, ok := protoFieldByColumn(rawFieldValue, column)
	if !ok {
		return false
	}
	switch fv.Kind() {
	case reflect.Int, reflect.Int8, reflect.Int16, reflect.Int32, reflect.Int64:
		if fv.CanSet() {
			fv.SetInt(int64(numberValue))
			return true
		}
	case reflect.Uint, reflect.Uint8, reflect.Uint16, reflect.Uint32, reflect.Uint64:
		if fv.CanSet() && numberValue >= 0 {
			fv.SetUint(uint64(numberValue))
			return true
		}
	}
	return false
}

// protoHasColumn 判断结构体是否含该列
func protoHasColumn(rawFieldValue interface{}, column string) bool {
	_, ok := protoFieldByColumn(rawFieldValue, column)
	return ok
}

// ProtoEnsureUUID 若 uuid 列为空则补齐（用于点位/分组落库前）
func ProtoEnsureUUID(rawFieldValue interface{}) {
	if uuidUUID, ok := protoColumnString(rawFieldValue, "uuid"); ok && uuidUUID == "" {
		_ = protoSetColumnString(rawFieldValue, "uuid", randutil.RandString(16))
	}
}

// ProtoTrimName 归一化 name：去首尾空白 + 折叠连续空格
func ProtoTrimName(rawFieldValue interface{}) bool {
	trimName, ok := protoColumnString(rawFieldValue, "name")
	if !ok {
		return false
	}
	fields := strings.Fields(trimName)
	return protoSetColumnString(rawFieldValue, "name", strings.Join(fields, " "))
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

func protoTypeSet(resultList ...int) map[int]bool {
	mapping := make(map[int]bool, len(resultList))
	for _, typeValue := range resultList {
		mapping[typeValue] = true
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
	CfgModbus = protoPointCfg{proto: "Modbus", types: protoRegTypes, byteOrder: protoByteOrderAliases, addrCol: "register_address"}
	cfgIec104 = protoPointCfg{proto: "IEC104", types: protoRegTypes, addrCol: "data_point"}
	cfgIec61  = protoPointCfg{proto: "IEC61850", types: protoFullTypes, addrCol: "nodeid"}
	cfgHj212  = protoPointCfg{proto: "HJ212", types: protoIntTypes, addrCol: "encode_id"}
	cfgCjt188 = protoPointCfg{proto: "CJT188", types: protoIntTypes, addrCol: "data_identification"}
	cfgDlt645 = protoPointCfg{proto: "DLT645", types: protoIntTypes, addrCol: "data_identification"}
	cfgBacnet = protoPointCfg{proto: "BACnet", types: protoRegTypes, addrCol: "bacnet_address"}
	cfgMqtt   = protoPointCfg{proto: "MQTT", types: protoFullTypes, addrCol: "identifier"}
	cfgOpcua  = protoPointCfg{proto: "OPC UA", types: protoFullTypes, addrCol: "nodeid"}
	cfgSnmp   = protoPointCfg{proto: "SNMP", types: protoIntTypes, addrCol: "oid"}
	CfgSimS7  = protoPointCfg{proto: "SimS7", types: protoFinsTypes, addrCol: "db_offset"}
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
func protoPointValidate(cfg protoPointCfg, rawFieldValue interface{}) (string, error) {
	if rawFieldValue == nil {
		return "", errors.New(cfg.proto + ": 点位为空")
	}
	if textContent, ok := protoColumnString(rawFieldValue, "name"); ok {
		if strings.TrimSpace(textContent) == "" {
			return "", errors.New(cfg.proto + ": name 不能为空")
		}
	}
	if protoHasColumn(rawFieldValue, "type") {
		if observedTextValue, _ := protoColumnString(rawFieldValue, "type"); observedTextValue != "" || protoHasColumn(rawFieldValue, "oid_type") {
			code, ok := protoTypeCode(observedTextValue)
			if !ok {
				return "", fmt.Errorf("%s: 非法数据类型 %q", cfg.proto, observedTextValue)
			}
			if !cfg.types[code] {
				return "", fmt.Errorf("%s: 数据类型 %q 不适用于该协议", cfg.proto, observedTextValue)
			}
		}
	}
	if protoHasColumn(rawFieldValue, "auth") {
		if av, ok := protoFieldByColumn(rawFieldValue, "auth"); ok {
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
	if previousTextValue, ok := protoColumnString(rawFieldValue, "conversion_expression"); ok {
		if err := protoValidateConversion(previousTextValue); err != nil {
			return "", fmt.Errorf("%s: %w", cfg.proto, err)
		}
	}
	if len(cfg.byteOrder) == 0 {
		return "", nil
	}
	col := ""
	if _, ok := protoColumnString(rawFieldValue, "byte_order"); ok {
		col = "byte_order"
	} else if _, ok := protoColumnString(rawFieldValue, "endian"); ok {
		col = "endian"
	} else if _, ok := protoColumnString(rawFieldValue, "word_order"); ok {
		col = "word_order"
	}
	if col == "" {
		return "", nil
	}
	raw, _ := protoColumnString(rawFieldValue, col)
	if raw == "" {
		return "", nil
	}
	norm, ok := cfg.byteOrder[protoAliasToken(raw)]
	if !ok {
		return "", fmt.Errorf("%s: 非法字节序/字序 %q", cfg.proto, raw)
	}
	return norm, nil
}

// ProtoPointNormalize 归一化点位字节序/字序列（就地写回）
func ProtoPointNormalize(cfg protoPointCfg, rawFieldValue interface{}) error {
	norm, err := protoPointValidate(cfg, rawFieldValue)
	if err != nil {
		return err
	}
	if norm == "" {
		return nil
	}
	for _, col := range []string{"byte_order", "endian", "word_order"} {
		if protoHasColumn(rawFieldValue, col) {
			if textContent, ok := protoColumnString(rawFieldValue, col); ok && textContent != "" {
				protoSetColumnString(rawFieldValue, col, norm)
			}
		}
	}
	_ = ProtoTrimName(rawFieldValue)
	ProtoEnsureUUID(rawFieldValue)
	return nil
}

// protoCheckBitTag 校验位号：位寻址协议 bit 必须在 0..15
func protoCheckBitTag(cfg protoPointCfg, rawFieldValue interface{}) error {
	if !cfg.bitColumn || !protoHasColumn(rawFieldValue, "bit") {
		return nil
	}
	bit, _ := protoColumnInt(rawFieldValue, "bit")
	if bit < 0 || bit > 15 {
		return fmt.Errorf("%s: bit 越界（%d，合法 0..15）", cfg.proto, bit)
	}
	return nil
}

// ==================== 泛型点位 CRUD ====================

// protoRowAdd 归一化并新增一行点表记录
func protoRowAdd[genericType any](inputValue *genericType, cfg protoPointCfg) error {
	if inputValue == nil {
		return errors.New(cfg.proto + ": 点位为空")
	}
	if err := ProtoPointNormalize(cfg, inputValue); err != nil {
		return err
	}
	if err := protoCheckBitTag(cfg, inputValue); err != nil {
		return err
	}
	return ensureDB().Create(inputValue).Error
}

// protoRowsAdd 批量新增（同一设备数据模型）
func protoRowsAdd[genericType any](tList []*genericType, cfg protoPointCfg) error {
	if len(tList) == 0 {
		return errors.New(cfg.proto + ": 数据模型无点位")
	}
	for _, protoValue := range tList {
		if protoValue == nil {
			return errors.New(cfg.proto + ": 数据模型含空点位")
		}
		if err := ProtoPointNormalize(cfg, protoValue); err != nil {
			return err
		}
		if err := protoCheckBitTag(cfg, protoValue); err != nil {
			return err
		}
	}
	return ensureDB().Create(tList).Error
}

// ProtoRowEdit 按主键更新一行点表记录（先取原值再覆盖保存）
func ProtoRowEdit[genericType any](recordID interface{}, inputValue *genericType, cfg protoPointCfg) error {
	if inputValue == nil {
		return errors.New(cfg.proto + ": 点位为空")
	}
	var old genericType
	db := ensureDB()
	if err := db.Where("id = ?", recordID).First(&old).Error; err != nil {
		return err
	}
	if err := ProtoPointNormalize(cfg, inputValue); err != nil {
		return err
	}
	if err := protoCheckBitTag(cfg, inputValue); err != nil {
		return err
	}
	// 未显式指定 uuid/muid 时沿用原值，避免破坏外部引用
	if textContent, _ := protoColumnString(inputValue, "uuid"); textContent == "" {
		if observedTextValue, ok := protoColumnString(&old, "uuid"); ok {
			protoSetColumnString(inputValue, "uuid", observedTextValue)
		}
	}
	if previousTextValue, _ := protoColumnString(inputValue, "muid"); previousTextValue == "" {
		if nextTextValue, ok := protoColumnString(&old, "muid"); ok {
			protoSetColumnString(inputValue, "muid", nextTextValue)
		}
	}
	return db.Save(inputValue).Error
}

// ProtoRowDel 按主键删除一行，并级联清理其 device_real_data（按 model_data_uuid）
func ProtoRowDel[genericType any](recordID interface{}) error {
	var delRow genericType
	db := ensureDB()
	if err := db.Where("id = ?", recordID).First(&delRow).Error; err != nil {
		return err
	}
	uuid, ok := protoColumnString(&delRow, "uuid")
	if !ok || uuid == "" {
		return db.Delete(&delRow).Error
	}
	return db.Transaction(func(tx *gorm.DB) error {
		if err := tx.Where("model_data_uuid = ?", uuid).Delete(&DeviceRealData{}).Error; err != nil {
			return err
		}
		return tx.Delete(&delRow).Error
	})
}

// ProtoRowsList 分页查询点表（filters 可含 muid/name 模糊匹配等）
func ProtoRowsList[genericType any](page, size int, filters map[string]interface{}) ([]*genericType, int64, error) {
	var tList []*genericType
	var total int64
	tx := applyFilters(ensureDB().Model(new(genericType)), filters)
	if err := listPage(tx, page, size, &tList, &total); err != nil {
		return nil, 0, err
	}
	return tList, total, nil
}

// protoDelByMuid 按设备模型 uuid（muid）批量删除点位并清理实时数据
func protoDelByMuid[genericType any](muid string) error {
	if muid == "" {
		return errors.New("muid 不能为空")
	}
	var uuids []string
	if err := ensureDB().Model(new(genericType)).Where("muid = ?", muid).Pluck("uuid", &uuids).Error; err != nil {
		return err
	}
	return ensureDB().Transaction(func(tx *gorm.DB) error {
		if len(uuids) > 0 {
			if err := tx.Where("model_data_uuid IN ?", uuids).Delete(&DeviceRealData{}).Error; err != nil {
				return err
			}
		}
		return tx.Where("muid = ?", muid).Delete(new(genericType)).Error
	})
}

// protoRowDelByColumns 按列条件删除一行点表记录，并级联清理其 device_real_data
func protoRowDelByColumns[genericType any](columns map[string]interface{}) error {
	var columnsRow genericType
	db := ensureDB()
	columnsValue := db.Model(new(genericType))
	for columnsKey, currentColumnsValue := range columns {
		columnsValue = columnsValue.Where(columnsKey+" = ?", currentColumnsValue)
	}
	if err := columnsValue.First(&columnsRow).Error; err != nil {
		return err
	}
	uuid, ok := protoColumnString(&columnsRow, "uuid")
	if !ok || uuid == "" {
		return db.Delete(&columnsRow).Error
	}
	return db.Transaction(func(tx *gorm.DB) error {
		if err := tx.Where("model_data_uuid = ?", uuid).Delete(&DeviceRealData{}).Error; err != nil {
			return err
		}
		return tx.Delete(&columnsRow).Error
	})
}

// ProtoMuidList 按 muid + 关键字分页查询点位
func ProtoMuidList[genericType any](page, size int, muid, keyword string) ([]*genericType, int64, error) {
	filters := map[string]interface{}{}
	if muid != "" {
		filters["muid"] = muid
	}
	if keyword != "" {
		filters["name"] = "~" + keyword
	}
	return ProtoRowsList[genericType](page, size, filters)
}

// ==================== 认证值 / 实时数据类型描述符 ====================

// protoAuthValue 解析并归一化认证（读写权限）：返回规范名与编码。
// 供各协议 `<Proto>AuthValue` 使用——错误信息带协议前缀，取值域各协议不同。
func protoAuthValue(cfg protoPointCfg, rawFieldValue interface{}) (string, int, error) {
	code := protoAuthCode(rawFieldValue)
	if code == authUnknown {
		return "", authUnknown, fmt.Errorf("%s: 无法识别的认证值 %v", cfg.proto, rawFieldValue)
	}
	switch code {
	case authRead, authWrite, authReadWrite, authReadOnly:
		return protoAuthName(code), code, nil
	default:
		return "", authUnknown, fmt.Errorf("%s: 认证值 %d 越界", cfg.proto, code)
	}
}

// protoRealDataType 归一化实时数据类型：返回规范名、编码、占用位数。
func protoRealDataType(cfg protoPointCfg, rawFieldValue interface{}) (string, int, int, error) {
	code, ok := protoTypeCode(fmt.Sprint(rawFieldValue))
	if !ok {
		return "", authUnknown, 0, fmt.Errorf("%s: 未知数据类型 %v", cfg.proto, rawFieldValue)
	}
	if !cfg.types[code] {
		return "", code, 0, fmt.Errorf("%s: 数据类型 %q 不适用", cfg.proto, fmt.Sprint(rawFieldValue))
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
	_, code, width, err := protoRealDataType(CfgModbus, dataType)
	if err != nil {
		return 0, err
	}
	if code == realTypeBool {
		return 1, nil
	}
	return (width + 15) / 16, nil
}

// ModbusRegisterSpan 计算寄存器组覆盖的地址区间 [start, end]，
// registerCount 为组内寄存器个数（字符串形式，兼容 "0x20"）
func ModbusRegisterSpan(registerStart int, registerCount string) (int, int, error) {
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
		countValue := stringMaxLength
		if countValue <= 0 {
			return 0, errors.New("Fins: 字符串类型必须指定 string_max_length")
		}
		return (countValue + 1) / 2, nil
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
	_, code, width, err := protoRealDataType(CfgSimS7, dataType)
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
	endianItem, ok := cfgComli.byteOrder[protoAliasToken(endian)]
	if !ok {
		return "", fmt.Errorf("COMLI: 非法字节序 %q", endian)
	}
	return endianItem, nil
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
	booleanFlag, err := validateCOMLIEndian(comliDevicesDataModel.Endian)
	if err != nil {
		return err
	}
	comliDevicesDataModel.Endian = booleanFlag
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
	ProtoEnsureUUID(comliDevicesDataModel)
	ProtoTrimName(comliDevicesDataModel)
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
	ProtoEnsureUUID(finsDevicesDataModel)
	ProtoTrimName(finsDevicesDataModel)
	return nil
}

// validateFinsConversion 校验 Fins 转换表达式
func validateFinsConversion(expr string) error {
	if err := protoValidateConversion(expr); err != nil {
		return fmt.Errorf("Fins: %w", err)
	}
	return nil
}
