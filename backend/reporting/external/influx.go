// Package external —— ISMServer 逆向还原（influx.go）。
// InfluxDB 1.x/2.x 查询适配层：InfluxQL/Flux 查询、测量/列枚举、版本探测。
package external

import (
	"errors"
	"fmt"
	"strings"
)

// influxURL 构造 Influx 查询 URL（http://addr:port/query）。
func influxURL(addr string) string {
	if strings.HasPrefix(addr, "http://") || strings.HasPrefix(addr, "https://") {
		return addr
	}
	return "http://" + addr
}

// influxFieldType Influx 字段类型归一化（float/int/bool/string → 类型名）。
func influxFieldType(v string) string {
	switch strings.ToLower(strings.TrimSpace(v)) {
	case "float", "f":
		return "float"
	case "int", "i", "integer":
		return "int"
	case "bool", "b", "boolean":
		return "bool"
	case "string", "s":
		return "string"
	default:
		return "string"
	}
}

// influxFieldTypeName 字段类型名（Influx 风格）。
func influxFieldTypeName(t string) string {
	switch influxFieldType(t) {
	case "float":
		return "float"
	case "int":
		return "integer"
	case "bool":
		return "boolean"
	default:
		return "string"
	}
}

// influxSQLIdentifier 标识符转义（双引号包裹，内部转义）。
func influxSQLIdentifier(s string) string {
	return "\"" + strings.ReplaceAll(s, "\"", "\\\"") + "\""
}

// influxSQLString 字符串值转义（单引号包裹，内部转义）。
func influxSQLString(s string) string {
	return "'" + strings.ReplaceAll(strings.ReplaceAll(s, "\\", "\\\\"), "'", "\\'") + "'"
}

// influxHistoryClient 历史库客户端占位（v1 查询执行器接口）。
func influxHistoryClient() any { return nil }

// newInfluxClient 新建 Influx 客户端（addr+token）。
func newInfluxClient(addr, token string) any { return influxURL(addr) }

// influxVersion 版本探测：解析版本串首段。
func influxVersion(v string) string {
	parts := strings.SplitN(strings.TrimSpace(v), ".", 2)
	return parts[0]
}

// RunInfluxQL 执行 InfluxQL 查询（经历史库客户端；未接入时返回错误）。
func RunInfluxQL(client any, query string) ([][]any, error) {
	if client == nil {
		return nil, errors.New("influx: 客户端未初始化")
	}
	if err := ValidateReadOnlySQL(query); err != nil {
		return nil, err
	}
	return nil, errors.New("influx: 查询执行器未接入")
}

// bindInfluxQLTokens InfluxQL 参数令牌替换：{name} → 转义值。
func bindInfluxQLTokens(query string, args map[string]string) string {
	out := query
	for name, val := range args {
		out = strings.ReplaceAll(out, "{"+name+"}", influxSQLString(val))
	}
	return out
}

// buildInfluxPreviewQuery 构造预览查询（LIMIT N 包装）。
func buildInfluxPreviewQuery(query string, limit int) string {
	upper := strings.ToUpper(query)
	if strings.Contains(upper, "LIMIT") {
		return query
	}
	return query + fmt.Sprintf(" LIMIT %d", limit)
}

// listInfluxMeasurements 测量枚举占位。
func listInfluxMeasurements(client any) ([]string, error) {
	return nil, errors.New("influx: 测量枚举未接入")
}

// listInfluxColumns 列枚举占位。
func listInfluxColumns(client any, measurement string) ([]string, error) {
	return nil, errors.New("influx: 列枚举未接入")
}

// listInfluxValues 值枚举占位。
func listInfluxValues(client any, measurement, field string) ([]string, error) {
	return nil, errors.New("influx: 值枚举未接入")
}

// previewInflux 预览占位。
func previewInflux(client any, query string, limit int) ([][]any, error) {
	return RunInfluxQL(client, buildInfluxPreviewQuery(query, limit))
}

// previewInflux3 Flux 预览占位。
func previewInflux3(client any, flux string, limit int) ([][]any, error) {
	return nil, errors.New("influx: Flux 执行器未接入")
}

// queryInflux 查询占位。
func queryInflux(client any, query string) ([][]any, error) {
	return RunInfluxQL(client, query)
}

// queryInflux3 Flux 查询占位。
func queryInflux3(client any, flux string) ([][]any, error) {
	return nil, errors.New("influx: Flux 执行器未接入")
}

// testInflux 连通性测试占位（校验配置）。
func testInflux(addr, token string) error {
	return ValidateConfig(DriverInfluxDB, addr)
}
