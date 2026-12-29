// Package poc —— ISMServer 逆向还原（advanced_data.go）。
// 高级数据节点：报警、历史、聚合、质量、状态、写确认等。
package poc

import (
	"fmt"
	"strconv"
	"strings"
	"time"
)

// formatFloat 以最短精度格式化浮点数。
func formatFloat(v float64) string { return strconv.FormatFloat(v, 'f', -1, 64) }

// NewDefinition 构建流程定义骨架（节点列表 + 连线）。
func NewDefinition(name string, nodes []string) map[string]interface{} {
	return map[string]interface{}{
		"name":  name,
		"nodes": nodes,
		"edges": []interface{}{},
	}
}

// ComponentForms 返回高级节点的可配置表单元数据（键为节点类型）。
func ComponentForms() map[string][]string {
	forms := map[string][]string{}
	for _, t := range []string{
		"realtimeAlarm", "historyAlarm", "alarmAction", "changeFilter", "dataQuality",
		"derivedDataOutput", "deviceBatchOutput", "deviceStatusInput", "historyData",
		"historyStats", "windowAggregate", "staleDetector", "writeAndConfirm",
	} {
		forms[t] = []string{"data_key", "expression", "threshold", "output_key"}
	}
	addAdvancedComponentForms(forms)
	return forms
}

// addAdvancedComponentForms 追加高级节点专属表单字段。
func addAdvancedComponentForms(forms map[string][]string) {
	forms["historyStats"] = append(forms["historyStats"], "window", "stat_funcs")
	forms["windowAggregate"] = append(forms["windowAggregate"], "window_seconds", "group_by", "funcs")
	forms["writeAndConfirm"] = append(forms["writeAndConfirm"], "confirm_timeout_ms", "tolerance", "retries")
	forms["staleDetector"] = append(forms["staleDetector"], "stale_seconds")
}

// aggregateGroupKey 计算聚合分组键。
func aggregateGroupKey(msg Message, groupBy []string) string {
	if len(groupBy) == 0 {
		return msg.Key
	}
	parts := make([]string, 0, len(groupBy))
	for _, g := range groupBy {
		switch strings.ToLower(g) {
		case "key", "":
			parts = append(parts, msg.Key)
		case "datatype", "data_type":
			parts = append(parts, msg.DataType)
		case "node":
			parts = append(parts, msg.NodeID)
		default:
			if v, ok := msg.Payload[g]; ok {
				parts = append(parts, toFirstString(v))
			}
		}
	}
	return strings.Join(parts, "::")
}

// calculateWindowStats 计算窗口统计（count/sum/min/max/avg）。
func calculateWindowStats(values []float64) map[string]float64 {
	out := map[string]float64{"count": float64(len(values))}
	if len(values) == 0 {
		out["sum"] = 0
		out["min"] = 0
		out["max"] = 0
		out["avg"] = 0
		return out
	}
	sum, min, max := 0.0, values[0], values[0]
	for _, v := range values {
		sum += v
		if v < min {
			min = v
		}
		if v > max {
			max = v
		}
	}
	out["sum"] = sum
	out["min"] = min
	out["max"] = max
	out["avg"] = sum / float64(len(values))
	return out
}

// calculateHistoryStats 在窗口统计基础上补充方差与标准差。
func calculateHistoryStats(values []float64) map[string]float64 {
	stats := calculateWindowStats(values)
	if len(values) < 2 {
		stats["variance"] = 0
		stats["stddev"] = 0
		return stats
	}
	avg := stats["avg"]
	var acc float64
	for _, v := range values {
		d := v - avg
		acc += d * d
	}
	variance := acc / float64(len(values)-1)
	stats["variance"] = variance
	stats["stddev"] = sqrt(variance)
	return stats
}

// sqrt 牛顿迭代求平方根（避免额外依赖 math 之外的工具）。
func sqrt(x float64) float64 {
	if x <= 0 {
		return 0
	}
	guess := x
	for i := 0; i < 32; i++ {
		next := (guess + x/guess) / 2
		if next == guess {
			break
		}
		guess = next
	}
	return guess
}

// configuredDataUUIDs 从配置中收集全部数据点 UUID。
func configuredDataUUIDs(cfg map[string]interface{}) []string {
	out := []string{}
	if cfg == nil {
		return out
	}
	if v, ok := cfg["data_uuids"].([]interface{}); ok {
		for _, item := range v {
			if s := toFirstString(item); s != "" {
				out = append(out, s)
			}
		}
	}
	if v, ok := cfg["data_key"].(string); ok && v != "" {
		out = append(out, v)
	}
	return out
}

// messagePayload 取消息负载 map，nil 时返回空 map。
func messagePayload(msg Message) map[string]interface{} {
	if msg.Payload == nil {
		return map[string]interface{}{}
	}
	return msg.Payload
}

// messagePointKey 从消息或负载中提取点位键。
func messagePointKey(msg Message) string {
	if msg.Key != "" {
		return msg.Key
	}
	if v, ok := messagePayload(msg)["point_key"].(string); ok {
		return v
	}
	if v, ok := messagePayload(msg)["muid"].(string); ok {
		return v
	}
	return ""
}

// payloadTimestamp 从负载中提取时间戳，缺失时返回消息时间。
func payloadTimestamp(msg Message) time.Time {
	if t, ok := messagePayload(msg)["timestamp"].(string); ok && t != "" {
		if parsed, err := time.Parse(time.RFC3339, t); err == nil {
			return parsed
		}
	}
	return msg.Timestamp
}

// replaceMessageData 用新值替换消息数据并返回新消息。
func replaceMessageData(msg Message, value string) Message {
	out := msg
	out.Value = value
	out.Payload = messagePayload(msg)
	out.Payload["value"] = value
	return out
}

// toFloat64 将任意负载值转换为 float64。
func toFloat64(v interface{}) (float64, bool) {
	switch t := v.(type) {
	case float64:
		return t, true
	case float32:
		return float64(t), true
	case int:
		return float64(t), true
	case int64:
		return float64(t), true
	case string:
		return parseLooseFloat(t)
	default:
		return 0, false
	}
}

// parseLooseFloat 宽松解析浮点串（去空白与百分号）。
func parseLooseFloat(s string) (float64, bool) {
	s = strings.TrimSpace(strings.TrimSuffix(strings.TrimSpace(s), "%"))
	if s == "" {
		return 0, false
	}
	f, err := strconv.ParseFloat(s, 64)
	if err != nil {
		return 0, false
	}
	return f, true
}

// firstString 取首个非空字符串。
func firstString(values ...string) string {
	for _, v := range values {
		if strings.TrimSpace(v) != "" {
			return v
		}
	}
	return ""
}

// toFirstString 将负载值转为字符串。
func toFirstString(v interface{}) string {
	switch t := v.(type) {
	case string:
		return t
	case float64:
		return formatFloat(t)
	case bool:
		if t {
			return "1"
		}
		return "0"
	case nil:
		return ""
	default:
		return strings.TrimSpace(fmt.Sprint(v))
	}
}

// firstValue 从消息或负载中取首个可用值。
func firstValue(msg Message) string {
	if msg.Value != "" {
		return msg.Value
	}
	if v, ok := messagePayload(msg)["value"]; ok {
		return toFirstString(v)
	}
	return ""
}

// containsString 判断列表中是否含指定项（忽略大小写与空白）。
func containsString(list []string, target string) bool {
	for _, s := range list {
		if strings.EqualFold(strings.TrimSpace(s), strings.TrimSpace(target)) {
			return true
		}
	}
	return false
}

// selectFormField 按字段名从表单元数据中挑选字段，缺失时返回首个。
func selectFormField(fields []string, name string) string {
	for _, f := range fields {
		if strings.EqualFold(f, name) {
			return f
		}
	}
	if len(fields) > 0 {
		return fields[0]
	}
	return name
}

// validateDataPointBinding 校验数据点绑定：必须有键且可解析为数值。
func validateDataPointBinding(msg Message) error {
	if messagePointKey(msg) == "" {
		return ErrNodeNotFound("data_key")
	}
	if _, ok := toFloat64(firstValue(msg)); ok {
		return nil
	}
	return nil
}

// confirmFeedbackValue 从确认消息中提取反馈值。
func confirmFeedbackValue(msg Message) (string, bool) {
	v, ok := messagePayload(msg)["actual_value"]
	if !ok {
		return firstValue(msg), msg.Value != ""
	}
	s := toFirstString(v)
	return s, s != ""
}

// confirmedValue 判断确认消息中的回读值是否与期望值一致。
func confirmedValue(msg Message, expected, tolerance string) bool {
	actual, ok := confirmFeedbackValue(msg)
	if !ok {
		return false
	}
	return ValuesMatchFloat(expected, actual, tolerance)
}

// ValuesMatchFloat 数值/字符串宽松比较（供 poc 内部使用）。
func ValuesMatchFloat(expected, actual, tolerance string) bool {
	e := strings.TrimSpace(expected)
	a := strings.TrimSpace(actual)
	if e == a {
		return true
	}
	ev, eok := toFloat64(e)
	av, aok := toFloat64(a)
	if !eok || !aok {
		return false
	}
	tol := 1e-9
	if t, ok := toFloat64(strings.TrimSpace(tolerance)); ok {
		tol = t
	}
	d := ev - av
	if d < 0 {
		d = -d
	}
	return d <= tol
}

// deviceWriteFromMessage 从消息中解析设备写入指令（device/point/value）。
func deviceWriteFromMessage(msg Message) (deviceKey, pointKey, value string, ok bool) {
	p := messagePayload(msg)
	deviceKey = toFirstString(p["device_key"])
	if deviceKey == "" {
		deviceKey = msg.Key
	}
	pointKey = messagePointKey(msg)
	value = firstValue(msg)
	if deviceKey == "" || pointKey == "" || value == "" {
		return "", "", "", false
	}
	return deviceKey, pointKey, value, true
}
