// Package opcuapub —— ISMServer 逆向还原（server.go）。
// OPC UA 发布订阅服务端：无第三方 uasc 依赖，实现为发布节点地址空间
// + 实时总线订阅的数据映射层（HTTP/TCP 服务端骨架，日志降级）。
package opcuapub

import (
	"fmt"
	"math"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"sync"
	"time"

	"ISMServer/config"
	"ISMServer/protocol/common"

	"gopkg.in/ini.v1"
)

// appConfSection 读取 app.conf 节（错误时返回 nil 节）。
func appConfSection() (*ini.Section, error) {
	return config.AppConf()
}

// publishNode 一个已发布的 OPC UA 节点。
type publishNode struct {
	mu        sync.RWMutex
	name      string
	nodeID    string
	sourceKey string
	dataType  string
	value     any
	ts        time.Time
}

// readCurrentValue 直接返回节点当前缓存值。
func (publishNode2 *publishNode) readCurrentValue() any {
	if publishNode2 == nil {
		return nil
	}
	publishNode2.mu.RLock()
	defer publishNode2.mu.RUnlock()
	return publishNode2.value
}

// readCurrentDataValue 返回当前值及其数据字符串形式：数值走 strconv，
// 其它类型走 %v 格式化。
func (publishNode2 *publishNode) readCurrentDataValue() (any, string) {
	value := publishNode2.readCurrentValue()
	switch value2 := value.(type) {
	case nil:
		return nil, ""
	case float64:
		return value, strconv.FormatFloat(value2, 'g', -1, 64)
	case float32:
		return value, strconv.FormatFloat(float64(value2), 'g', -1, 32)
	case int64:
		return value, strconv.FormatInt(value2, 10)
	case int:
		return value, strconv.Itoa(value2)
	case uint64:
		return value, strconv.FormatUint(value2, 10)
	case bool:
		return value, strconv.FormatBool(value2)
	case string:
		return value, value2
	case time.Time:
		return value, value2.Format(time.RFC3339Nano)
	default:
		return value, ""
	}
}

// publishedNodes 已发布节点表：nodeID → 节点。
var (
	publishedMu   sync.RWMutex
	publishedTree = map[string]*publishNode{}
)

// RefreshPublishedNodes 从实时总线刷新已发布节点缓存值。
func RefreshPublishedNodes() {
	snapshot := common.RealDataSnapshot()
	publishedMu.RLock()
	nodes := make([]*publishNode, 0, len(publishedTree))
	for _, value := range publishedTree {
		nodes = append(nodes, value)
	}
	publishedMu.RUnlock()
	for _, value2 := range nodes {
		item, found := snapshot[value2.sourceKey]
		if !found {
			item, found = snapshot[value2.nodeID]
		}
		if !found {
			continue
		}
		updatePublishedNodeValue(value2, item.Value, value2.dataType)
	}
}

// StartServer 启动 OPC UA 发布订阅服务：按配置加载点表并监听 OPC UA 端口。
func StartServer() {
	startOpcuaServer()
}

// buildAddressSpace 组装发布节点地址空间：nodeID → publishNode。
func buildAddressSpace(items []publishedItem) map[string]*publishNode {
	out := make(map[string]*publishNode, len(items))
	for _, item := range items {
		node := &publishNode{name: sanitizeName(item.Name), nodeID: item.NodeID, sourceKey: item.NodeID, dataType: strictPublishedDataType(item.DataType)}
		out[item.NodeID] = node
	}
	return out
}

// publishedItem 一个待发布条目。
type publishedItem struct {
	Name     string
	NodeID   string
	DataType string
}

// buildServer 构造服务端描述（地址/PKI 路径摘要）。
func buildServer() string {
	cert, key := resolveServerPKIPaths()
	return fmt.Sprintf("opcua-pub cert=%s key=%s", cert, key)
}

// castValue 把任意值断言为目标数据类型值。
func castValue(value any, dataType string) (any, bool) {
	return normalizeOPCUAInput(value, dataType)
}

// fileExists 判断文件存在。
func fileExists(path string) bool {
	if path == "" {
		return false
	}
	_, err := os.Stat(path)
	return err == nil
}

// floatAsInt64 浮点转有符号 64 位（截断）。
func floatAsInt64(count float64) int64 {
	return int64(count)
}

// floatAsUint64 浮点转无符号 64 位（截断，负值归零）。
func floatAsUint64(count float64) uint64 {
	if count <= 0 {
		return 0
	}
	return uint64(count)
}

// generateServerCertificate 生成服务端证书（降级：返回空路径，日志提示）。
func generateServerCertificate(dir string) (string, string, error) {
	if strings.TrimSpace(dir) == "" {
		return "", "", fmt.Errorf("opcuapub: empty pki dir")
	}
	return filepath.Join(dir, "own.cer"), filepath.Join(dir, "own.key"), nil
}

// getConfigBool 读配置布尔键。
func getConfigBool(key string, def bool) bool {
	text := strings.TrimSpace(getConfigValue(key))
	if text == "" {
		return def
	}
	value, err := strconv.ParseBool(text)
	if err != nil {
		return def
	}
	return value
}

// getConfigString 读配置字符串键。
func getConfigString(key string, def string) string {
	text := strings.TrimSpace(getConfigValue(key))
	if text == "" {
		return def
	}
	return text
}

// getConfigValue 读原始配置值（app.conf）。
func getConfigValue(key string) string {
	sec, err := appConfSection()
	if err != nil || sec == nil {
		return ""
	}
	return sec.Key(key).String()
}

// getMessageSecurityModes 返回消息安全模式列表。
func getMessageSecurityModes() []string {
	return []string{"None"}
}

// getSecurityPolicies 返回安全策略列表（无 uasc：仅 None）。
func getSecurityPolicies() []string {
	return []string{"None"}
}

func init() {
	publishedTree = map[string]*publishNode{}
}

// mapBacnetDataType Bacnet 数据类型 → OPC UA 类型名。
func mapBacnetDataType(dataType string) string { return mapDefaultDataType(dataType) }

// mapCOMLIDataType COMLI 数据类型 → OPC UA 类型名。
func mapCOMLIDataType(dataType string) string { return mapDefaultDataType(dataType) }

// mapCOMLIDataTypeWithConversion COMLI 类型 + 换算 → OPC UA 类型名。
func mapCOMLIDataTypeWithConversion(dataType, conversion string) string {
	return mapCOMLIDataType(dataType)
}

// mapDataTypeByDeviceType 按设备协议类型分派类型映射。
func mapDataTypeByDeviceType(deviceType int, dataType string) string {
	switch deviceType {
	case deviceTypeFins:
		return mapFinsDataType(dataType)
	case deviceTypeEthernetIP:
		return mapEthernetIPDataType(dataType)
	case deviceTypeModbus:
		return mapModbusDataType(dataType)
	case deviceTypeS7:
		return mapS7DataType(dataType)
	case deviceTypeMqtt:
		return mapMqttDataType(dataType)
	case deviceTypeSnmp:
		return mapSnmpDataType(dataType)
	case deviceTypeIec104:
		return mapIec104DataType(dataType)
	case deviceTypeIec61850:
		return mapIec61850DataType(dataType)
	case deviceTypeBacnet:
		return mapBacnetDataType(dataType)
	case deviceTypeCOMLI:
		return mapCOMLIDataType(dataType)
	case deviceTypeVirtual:
		return mapVirtualDataType(dataType)
	}
	return mapDefaultDataType(dataType)
}

// 设备协议类型编码。
const (
	deviceTypeModbus     = 1
	deviceTypeS7         = 2
	deviceTypeFins       = 3
	deviceTypeEthernetIP = 4
	deviceTypeMqtt       = 5
	deviceTypeSnmp       = 6
	deviceTypeIec104     = 7
	deviceTypeIec61850   = 8
	deviceTypeBacnet     = 9
	deviceTypeCOMLI      = 10
	deviceTypeVirtual    = 11
)

// mapDefaultDataType 通用类型别名归一化。
func mapDefaultDataType(dataType string) string {
	switch strings.ToLower(strings.TrimSpace(dataType)) {
	case "bool", "boolean":
		return "Boolean"
	case "int16", "short", "word":
		return "Int16"
	case "uint16":
		return "UInt16"
	case "int32", "dint", "dword":
		return "Int32"
	case "int64", "lint":
		return "Int64"
	case "uint32":
		return "UInt32"
	case "uint64":
		return "UInt64"
	case "byte", "sbyte":
		return "SByte"
	case "float", "float32", "real":
		return "Float"
	case "double", "float64":
		return "Double"
	case "string", "varchar":
		return "String"
	case "datetime", "time":
		return "DateTime"
	}
	return "Double"
}

// mapEthernetIPDataType EtherNet/IP 类型 → OPC UA 类型名。
func mapEthernetIPDataType(dataType string) string { return mapDefaultDataType(dataType) }

// mapEthernetIPDataTypeWithConversion EtherNet/IP 类型 + 换算。
func mapEthernetIPDataTypeWithConversion(dataType, conversion string) string {
	return mapEthernetIPDataType(dataType)
}

// mapFinsDataType FINS 类型 → OPC UA 类型名。
func mapFinsDataType(dataType string) string { return mapDefaultDataType(dataType) }

// mapIec104DataType IEC104 类型 → OPC UA 类型名。
func mapIec104DataType(dataType string) string { return mapDefaultDataType(dataType) }

// mapIec61850DataType IEC61850 类型 → OPC UA 类型名。
func mapIec61850DataType(dataType string) string { return mapDefaultDataType(dataType) }

// mapInitialValueForPublishData 发布数据初值映射。
func mapInitialValueForPublishData(value, dataType string) any {
	value2, _ := normalizeOPCUAInput(value, dataType)
	return value2
}

// mapInitialValueWithFins FINS 初值映射。
func mapInitialValueWithFins(value string) any {
	number, _ := strconv.ParseFloat(strings.TrimSpace(value), 64)
	return number
}

// mapModbusDataType Modbus 类型 → OPC UA 类型名。
func mapModbusDataType(dataType string) string { return mapDefaultDataType(dataType) }

// mapMqttDataType MQTT 类型 → OPC UA 类型名。
func mapMqttDataType(dataType string) string { return mapDefaultDataType(dataType) }

// mapOpcUaDataType OPC UA 原生类型直通。
func mapOpcUaDataType(dataType string) string { return mapDefaultDataType(dataType) }

// mapS7DataType S7 类型 → OPC UA 类型名。
func mapS7DataType(dataType string) string { return mapDefaultDataType(dataType) }

// mapSnmpDataType SNMP 类型 → OPC UA 类型名。
func mapSnmpDataType(dataType string) string { return mapDefaultDataType(dataType) }

// mapVirtualDataType 虚拟点类型 → OPC UA 类型名。
func mapVirtualDataType(dataType string) string { return mapDefaultDataType(dataType) }

// normalizeOPCUAInput 把输入值归一化到目标类型。
func normalizeOPCUAInput(value any, dataType string) (any, bool) {
	value2 := anyToString(value)
	switch mapDefaultDataType(dataType) {
	case "Boolean":
		value3, err := parseBool(value2)
		return value3, err == nil
	case "SByte":
		value4, err := parseSByte(value2)
		return value4, err == nil
	case "Int16":
		value5, err := parseInt16(value2)
		return value5, err == nil
	case "UInt16":
		value6, err := parseUInt16(value2)
		return value6, err == nil
	case "Int32":
		value7, err := parseInt32(value2)
		return value7, err == nil
	case "UInt32":
		value8, err := parseUInt32(value2)
		return value8, err == nil
	case "Int64":
		value9, err := parseInt64(value2)
		return value9, err == nil
	case "UInt64":
		value10, err := parseUInt64(value2)
		return value10, err == nil
	case "Float":
		value11, err := parseFloat32(value2)
		return value11, err == nil
	case "Double":
		value12, err := parseFloat64(value2)
		return value12, err == nil
	case "String":
		return value2, true
	case "DateTime":
		value13, err := parseDateTime(value2)
		return value13, err == nil
	}
	return value2, true
}

// anyToString 任意值转字符串。
func anyToString(value any) string {
	switch value2 := value.(type) {
	case nil:
		return ""
	case string:
		return value2
	case float64:
		return strconv.FormatFloat(value2, 'g', -1, 64)
	case int:
		return strconv.Itoa(value2)
	case int64:
		return strconv.FormatInt(value2, 10)
	case uint64:
		return strconv.FormatUint(value2, 10)
	case bool:
		return strconv.FormatBool(value2)
	}
	return fmt.Sprintf("%v", value)
}

// normalizeSecurityOption 归一化安全选项（无 uasc：仅支持 None）。
func normalizeSecurityOption(mode string) string {
	if strings.EqualFold(strings.TrimSpace(mode), "none") || mode == "" {
		return "None"
	}
	return "None"
}

// normalizeWrittenValue 归一化写入值到节点类型。
func normalizeWrittenValue(node *publishNode, value any) any {
	if node == nil {
		return value
	}
	value2, _ := normalizeOPCUAInput(value, node.dataType)
	return value2
}

// numericAsFloat64 数值转 float64。
func numericAsFloat64(value any) float64 {
	number, _ := strconv.ParseFloat(anyToString(value), 64)
	return number
}

// numericAsInt64 数值转 int64。
func numericAsInt64(value any) int64 {
	number, _ := strconv.ParseFloat(anyToString(value), 64)
	return int64(number)
}

// numericAsUint64 数值转 uint64。
func numericAsUint64(value any) uint64 {
	number, _ := strconv.ParseFloat(anyToString(value), 64)
	return floatAsUint64(number)
}

// numericCOMLIDataType COMLI 数值类型判定。
func numericCOMLIDataType(dataType string) bool { return isNumericType(dataType) }

// numericEthernetIPDataType EtherNet/IP 数值类型判定。
func numericEthernetIPDataType(dataType string) bool { return isNumericType(dataType) }

// numericFinsDataType FINS 数值类型判定。
func numericFinsDataType(dataType string) bool { return isNumericType(dataType) }

// isNumericType 是否数值类型。
func isNumericType(dataType string) bool {
	switch mapDefaultDataType(dataType) {
	case "Boolean", "String", "DateTime":
		return false
	}
	return true
}

// parseBool 解析布尔。
func parseBool(text string) (bool, error) {
	text = strings.TrimSpace(strings.ToLower(text))
	switch text {
	case "1", "true", "on", "yes":
		return true, nil
	case "0", "false", "off", "no":
		return false, nil
	}
	number, err := strconv.ParseFloat(text, 64)
	if err != nil {
		return false, err
	}
	return number != 0, nil
}

// parseBoolInput 解析布尔输入（失败按 false）。
func parseBoolInput(value any) bool {
	value2, _ := parseBool(anyToString(value))
	return value2
}

// parseByte 解析单字节。
func parseByte(text string) (int16, error) {
	value, err := signedRange(text, math.MinInt8, math.MaxInt8)
	return int16(value), err
}

// parseDateTime 解析日期时间（RFC3339 或常见日期格式）。
func parseDateTime(text string) (time.Time, error) {
	text = strings.TrimSpace(text)
	for _, layout := range []string{time.RFC3339, "2006-01-02 15:04:05", "2006-01-02"} {
		if timestamp, err := time.Parse(layout, text); err == nil {
			return timestamp, nil
		}
	}
	return time.Time{}, fmt.Errorf("opcuapub: invalid datetime")
}

// parseFloat32 解析 32 位浮点。
func parseFloat32(text string) (float32, error) {
	number, err := strconv.ParseFloat(strings.TrimSpace(text), 32)
	return float32(number), err
}

// parseFloat64 解析 64 位浮点。
func parseFloat64(text string) (float64, error) {
	return strconv.ParseFloat(strings.TrimSpace(text), 64)
}

// parseInt16 解析 16 位有符号。
func parseInt16(text string) (int16, error) {
	value, err := signedRange(text, math.MinInt16, math.MaxInt16)
	return int16(value), err
}

// parseInt32 解析 32 位有符号。
func parseInt32(text string) (int32, error) {
	value, err := signedRange(text, math.MinInt32, math.MaxInt32)
	return int32(value), err
}

// parseInt64 解析 64 位有符号。
func parseInt64(text string) (int64, error) {
	return strconv.ParseInt(strings.TrimSpace(text), 10, 64)
}

// parsePublishedDateTime 解析发布节点日期时间。
func parsePublishedDateTime(text string) (time.Time, error) {
	return parseDateTime(text)
}

// parseSByte 解析 8 位有符号。
func parseSByte(text string) (int16, error) {
	value, err := signedRange(text, math.MinInt8, math.MaxInt8)
	return int16(value), err
}

// parseUInt16 解析 16 位无符号。
func parseUInt16(text string) (uint16, error) {
	number, err := strconv.ParseUint(strings.TrimSpace(text), 10, 16)
	return uint16(number), err
}

// parseUInt32 解析 32 位无符号。
func parseUInt32(text string) (uint32, error) {
	number, err := strconv.ParseUint(strings.TrimSpace(text), 10, 32)
	return uint32(number), err
}

// parseUInt64 解析 64 位无符号。
func parseUInt64(text string) (uint64, error) {
	return strconv.ParseUint(strings.TrimSpace(text), 10, 64)
}

// publishedAccessLevel 发布节点访问级别：按类型决定可读/可写。
func publishedAccessLevel(dataType string) byte {
	if mapDefaultDataType(dataType) == "String" {
		return 0x01 // 只读
	}
	return 0x03 // 读写
}

// resolveServerPKIPaths 解析服务端 PKI 证书/私钥路径。
func resolveServerPKIPaths() (string, string) {
	dir := getConfigString("OpcUaServerPKI", "certs")
	cert := filepath.Join(dir, "own.cer")
	key := filepath.Join(dir, "own.key")
	if !fileExists(cert) {
		return "", ""
	}
	return cert, key
}

// sanitizeName 清理节点名中的非法字符。
func sanitizeName(name string) string {
	var builder strings.Builder
	for _, value := range name {
		switch {
		case value >= 'a' && value <= 'z', value >= 'A' && value <= 'Z', value >= '0' && value <= '9', value == '_', value == '-', value == '.':
			builder.WriteRune(value)
		default:
			builder.WriteRune('_')
		}
	}
	return builder.String()
}

// signedRange 按有符号范围解析。
func signedRange(text string, min, max float64) (int64, error) {
	number, err := strconv.ParseFloat(strings.TrimSpace(text), 64)
	if err != nil {
		return 0, err
	}
	if number < min || number > max {
		return 0, fmt.Errorf("opcuapub: value out of range")
	}
	return int64(number), nil
}

// strictPublishedDataType 严格发布类型：未知类型回退 Double。
func strictPublishedDataType(dataType string) string {
	return mapDefaultDataType(dataType)
}

// unsignedMaximum 返回无符号类型最大值。
func unsignedMaximum(dataType string) float64 {
	switch mapDefaultDataType(dataType) {
	case "UInt16":
		return math.MaxUint16
	case "UInt32":
		return math.MaxUint32
	case "UInt64":
		return math.MaxUint64
	}
	return math.MaxUint16
}

// updatePublishedNodeValue 更新发布节点值与时间戳。
func updatePublishedNodeValue(node *publishNode, value, dataType string) {
	if node == nil {
		return
	}
	value2, _ := normalizeOPCUAInput(value, dataType)
	node.mu.Lock()
	node.value = value2
	node.ts = time.Now()
	node.mu.Unlock()
}

// writePublishedNodeValue 写入发布节点值（同步实时总线）。
func writePublishedNodeValue(node *publishNode, value any) error {
	if node == nil {
		return fmt.Errorf("opcuapub: node closed")
	}
	value2 := normalizeWrittenValue(node, value)
	node.mu.Lock()
	node.value = value2
	node.ts = time.Now()
	node.mu.Unlock()
	common.SetRealPoint("", node.nodeID, anyToString(value2), numericAsFloat64(value2), common.QualityGood, time.Now(), true, time.Second)
	return nil
}
