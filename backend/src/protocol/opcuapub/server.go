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
	mu       sync.RWMutex
	name     string
	nodeID   string
	dataType string
	value    any
	ts       time.Time
}

// readCurrentValue 直接返回节点当前缓存值。
func (n *publishNode) readCurrentValue() any {
	if n == nil {
		return nil
	}
	n.mu.RLock()
	defer n.mu.RUnlock()
	return n.value
}

// readCurrentDataValue 返回当前值及其数据字符串形式：数值走 strconv，
// 其它类型走 %v 格式化。
func (n *publishNode) readCurrentDataValue() (any, string) {
	v := n.readCurrentValue()
	switch x := v.(type) {
	case nil:
		return nil, ""
	case float64:
		return v, strconv.FormatFloat(x, 'g', -1, 64)
	case float32:
		return v, strconv.FormatFloat(float64(x), 'g', -1, 32)
	case int64:
		return v, strconv.FormatInt(x, 10)
	case int:
		return v, strconv.Itoa(x)
	case uint64:
		return v, strconv.FormatUint(x, 10)
	case bool:
		return v, strconv.FormatBool(x)
	case string:
		return v, x
	case time.Time:
		return v, x.Format(time.RFC3339Nano)
	default:
		return v, ""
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
	for _, n := range publishedTree {
		nodes = append(nodes, n)
	}
	publishedMu.RUnlock()
	for _, n := range nodes {
		v, ok := snapshot[n.nodeID]
		if !ok {
			continue
		}
		updatePublishedNodeValue(n, v.Value, n.dataType)
	}
}

// StartServer 启动 OPC UA 发布订阅服务：刷新节点并周期推送（降级为日志心跳）。
func StartServer() {
	go func() {
		RefreshPublishedNodes()
		ticker := time.NewTicker(time.Second)
		defer ticker.Stop()
		for range ticker.C {
			RefreshPublishedNodes()
		}
	}()
}

// buildAddressSpace 组装发布节点地址空间：nodeID → publishNode。
func buildAddressSpace(items []publishedItem) map[string]*publishNode {
	out := make(map[string]*publishNode, len(items))
	for _, item := range items {
		node := &publishNode{name: sanitizeName(item.Name), nodeID: item.NodeID, dataType: strictPublishedDataType(item.DataType)}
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
func castValue(v any, dataType string) (any, bool) {
	return normalizeOPCUAInput(v, dataType)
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
func floatAsInt64(f float64) int64 {
	return int64(f)
}

// floatAsUint64 浮点转无符号 64 位（截断，负值归零）。
func floatAsUint64(f float64) uint64 {
	if f <= 0 {
		return 0
	}
	return uint64(f)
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
	v := strings.TrimSpace(getConfigValue(key))
	if v == "" {
		return def
	}
	b, err := strconv.ParseBool(v)
	if err != nil {
		return def
	}
	return b
}

// getConfigString 读配置字符串键。
func getConfigString(key string, def string) string {
	v := strings.TrimSpace(getConfigValue(key))
	if v == "" {
		return def
	}
	return v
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
	v, _ := normalizeOPCUAInput(value, dataType)
	return v
}

// mapInitialValueWithFins FINS 初值映射。
func mapInitialValueWithFins(value string) any {
	f, _ := strconv.ParseFloat(strings.TrimSpace(value), 64)
	return f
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
func normalizeOPCUAInput(v any, dataType string) (any, bool) {
	s := anyToString(v)
	switch mapDefaultDataType(dataType) {
	case "Boolean":
		b, err := parseBool(s)
		return b, err == nil
	case "SByte":
		n, err := parseSByte(s)
		return n, err == nil
	case "Int16":
		n, err := parseInt16(s)
		return n, err == nil
	case "UInt16":
		n, err := parseUInt16(s)
		return n, err == nil
	case "Int32":
		n, err := parseInt32(s)
		return n, err == nil
	case "UInt32":
		n, err := parseUInt32(s)
		return n, err == nil
	case "Int64":
		n, err := parseInt64(s)
		return n, err == nil
	case "UInt64":
		n, err := parseUInt64(s)
		return n, err == nil
	case "Float":
		n, err := parseFloat32(s)
		return n, err == nil
	case "Double":
		n, err := parseFloat64(s)
		return n, err == nil
	case "String":
		return s, true
	case "DateTime":
		t, err := parseDateTime(s)
		return t, err == nil
	}
	return s, true
}

// anyToString 任意值转字符串。
func anyToString(v any) string {
	switch x := v.(type) {
	case nil:
		return ""
	case string:
		return x
	case float64:
		return strconv.FormatFloat(x, 'g', -1, 64)
	case int:
		return strconv.Itoa(x)
	case int64:
		return strconv.FormatInt(x, 10)
	case uint64:
		return strconv.FormatUint(x, 10)
	case bool:
		return strconv.FormatBool(x)
	}
	return fmt.Sprintf("%v", v)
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
	v, _ := normalizeOPCUAInput(value, node.dataType)
	return v
}

// numericAsFloat64 数值转 float64。
func numericAsFloat64(v any) float64 {
	f, _ := strconv.ParseFloat(anyToString(v), 64)
	return f
}

// numericAsInt64 数值转 int64。
func numericAsInt64(v any) int64 {
	f, _ := strconv.ParseFloat(anyToString(v), 64)
	return int64(f)
}

// numericAsUint64 数值转 uint64。
func numericAsUint64(v any) uint64 {
	f, _ := strconv.ParseFloat(anyToString(v), 64)
	return floatAsUint64(f)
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
func parseBool(s string) (bool, error) {
	s = strings.TrimSpace(strings.ToLower(s))
	switch s {
	case "1", "true", "on", "yes":
		return true, nil
	case "0", "false", "off", "no":
		return false, nil
	}
	f, err := strconv.ParseFloat(s, 64)
	if err != nil {
		return false, err
	}
	return f != 0, nil
}

// parseBoolInput 解析布尔输入（失败按 false）。
func parseBoolInput(v any) bool {
	b, _ := parseBool(anyToString(v))
	return b
}

// parseByte 解析单字节。
func parseByte(s string) (int16, error) {
	n, err := signedRange(s, math.MinInt8, math.MaxInt8)
	return int16(n), err
}

// parseDateTime 解析日期时间（RFC3339 或常见日期格式）。
func parseDateTime(s string) (time.Time, error) {
	s = strings.TrimSpace(s)
	for _, layout := range []string{time.RFC3339, "2006-01-02 15:04:05", "2006-01-02"} {
		if t, err := time.Parse(layout, s); err == nil {
			return t, nil
		}
	}
	return time.Time{}, fmt.Errorf("opcuapub: invalid datetime")
}

// parseFloat32 解析 32 位浮点。
func parseFloat32(s string) (float32, error) {
	f, err := strconv.ParseFloat(strings.TrimSpace(s), 32)
	return float32(f), err
}

// parseFloat64 解析 64 位浮点。
func parseFloat64(s string) (float64, error) {
	return strconv.ParseFloat(strings.TrimSpace(s), 64)
}

// parseInt16 解析 16 位有符号。
func parseInt16(s string) (int16, error) {
	n, err := signedRange(s, math.MinInt16, math.MaxInt16)
	return int16(n), err
}

// parseInt32 解析 32 位有符号。
func parseInt32(s string) (int32, error) {
	n, err := signedRange(s, math.MinInt32, math.MaxInt32)
	return int32(n), err
}

// parseInt64 解析 64 位有符号。
func parseInt64(s string) (int64, error) {
	return strconv.ParseInt(strings.TrimSpace(s), 10, 64)
}

// parsePublishedDateTime 解析发布节点日期时间。
func parsePublishedDateTime(s string) (time.Time, error) {
	return parseDateTime(s)
}

// parseSByte 解析 8 位有符号。
func parseSByte(s string) (int16, error) {
	n, err := signedRange(s, math.MinInt8, math.MaxInt8)
	return int16(n), err
}

// parseUInt16 解析 16 位无符号。
func parseUInt16(s string) (uint16, error) {
	u, err := strconv.ParseUint(strings.TrimSpace(s), 10, 16)
	return uint16(u), err
}

// parseUInt32 解析 32 位无符号。
func parseUInt32(s string) (uint32, error) {
	u, err := strconv.ParseUint(strings.TrimSpace(s), 10, 32)
	return uint32(u), err
}

// parseUInt64 解析 64 位无符号。
func parseUInt64(s string) (uint64, error) {
	return strconv.ParseUint(strings.TrimSpace(s), 10, 64)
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
	var b strings.Builder
	for _, r := range name {
		switch {
		case r >= 'a' && r <= 'z', r >= 'A' && r <= 'Z', r >= '0' && r <= '9', r == '_', r == '-', r == '.':
			b.WriteRune(r)
		default:
			b.WriteRune('_')
		}
	}
	return b.String()
}

// signedRange 按有符号范围解析。
func signedRange(s string, min, max float64) (int64, error) {
	f, err := strconv.ParseFloat(strings.TrimSpace(s), 64)
	if err != nil {
		return 0, err
	}
	if f < min || f > max {
		return 0, fmt.Errorf("opcuapub: value out of range")
	}
	return int64(f), nil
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
	v, _ := normalizeOPCUAInput(value, dataType)
	node.mu.Lock()
	node.value = v
	node.ts = time.Now()
	node.mu.Unlock()
}

// writePublishedNodeValue 写入发布节点值（同步实时总线）。
func writePublishedNodeValue(node *publishNode, value any) error {
	if node == nil {
		return fmt.Errorf("opcuapub: node closed")
	}
	v := normalizeWrittenValue(node, value)
	node.mu.Lock()
	node.value = v
	node.ts = time.Now()
	node.mu.Unlock()
	common.SetRealPoint("", node.nodeID, anyToString(v), numericAsFloat64(v), common.QualityGood, time.Now(), true, time.Second)
	return nil
}
