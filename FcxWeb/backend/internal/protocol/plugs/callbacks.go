package plugs

import "strings"

// plug_go_log Go 侧日志回调（cgo 边界）：透传桥接日志。
func plug_go_log(level int32, format string, args ...any) {
	bridgeLogf(strings.TrimSpace(format), args...)
}

// plug_go_query Go 侧查询回调（cgo 边界）：从实时总线取值。
func plug_go_query(lookupKey string) float64 {
	return bridgeQuery(lookupKey)
}

// plug_go_query_str Go 侧字符串查询回调（cgo 边界）。
func plug_go_query_str(lookupKey string) string {
	return bridgeQueryStr(lookupKey)
}

// plug_go_set_value Go 侧写值回调（cgo 边界）。
func plug_go_set_value(lookupKey string, numericValue float64) bool {
	return bridgeSetValue(lookupKey, numericValue)
}

// plug_go_set_value_str Go 侧字符串写值回调（cgo 边界）。
func plug_go_set_value_str(lookupKey, textContent string) bool {
	return bridgeSetValueStr(lookupKey, textContent)
}
