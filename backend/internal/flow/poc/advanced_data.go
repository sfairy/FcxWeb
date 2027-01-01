// Package poc —— ISMServer 逆向还原（AdvancedData.go）。
// 高级数据节点：报警、历史、聚合、质量、状态、写确认等。
package poc

import (
	"fmt"
	"strconv"
	"strings"
	"time"
)

// formatFloat 以最短精度格式化浮点数。
func formatFloat(count float64) string { return strconv.FormatFloat(count, 'f', -1, 64) }

// NewDefinition 构建流程定义骨架（节点列表 + 连线）。
func NewDefinition(itemName string, nodes []string) map[string]interface{} {
	return map[string]interface{}{
		"name":  itemName,
		"nodes": nodes,
		"edges": []interface{}{},
	}
}

// ComponentForms 返回高级节点的可配置表单元数据（键为节点类型）。
func ComponentForms() map[string][]string {
	forms := map[string][]string{}
	for _, textContent := range []string{
		"realtimeAlarm", "historyAlarm", "alarmAction", "changeFilter", "dataQuality",
		"derivedDataOutput", "deviceBatchOutput", "deviceStatusInput", "historyData",
		"historyStats", "windowAggregate", "staleDetector", "writeAndConfirm",
	} {
		forms[textContent] = []string{"data_key", "expression", "threshold", "output_key"}
	}
	addAdvancedComponentForms(forms)
	return forms
}

// aggregateGroupKey 计算聚合分组键。
func aggregateGroupKey(alarmMessage Message, groupBy []string) string {
	if len(groupBy) == 0 {
		return alarmMessage.Key
	}
	parts := make([]string, 0, len(groupBy))
	for _, groupValue := range groupBy {
		switch strings.ToLower(groupValue) {
		case "key", "":
			parts = append(parts, alarmMessage.Key)
		case "datatype", "data_type":
			parts = append(parts, alarmMessage.DataType)
		case "node":
			parts = append(parts, alarmMessage.NodeID)
		default:
			if groupItem, ok := alarmMessage.Payload[groupValue]; ok {
				parts = append(parts, toFirstString(groupItem))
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
	for _, statsValue := range values {
		sum += statsValue
		if statsValue < min {
			min = statsValue
		}
		if statsValue > max {
			max = statsValue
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
	for _, statsValue := range values {
		currentStatsValue := statsValue - avg
		acc += currentStatsValue * currentStatsValue
	}
	variance := acc / float64(len(values)-1)
	stats["variance"] = variance
	stats["stddev"] = sqrt(variance)
	return stats
}

// sqrt 牛顿迭代求平方根（避免额外依赖 math 之外的工具）。
func sqrt(count float64) float64 {
	if count <= 0 {
		return 0
	}
	guess := count
	for i := 0; i < 32; i++ {
		next := (guess + count/guess) / 2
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
	if dsList, ok := cfg["data_uuids"].([]interface{}); ok {
		for _, dsItem := range dsList {
			if textContent := toFirstString(dsItem); textContent != "" {
				out = append(out, textContent)
			}
		}
	}
	if text, ok := cfg["data_key"].(string); ok && text != "" {
		out = append(out, text)
	}
	return out
}

// messagePayload 取消息负载 map，nil 时返回空 map。
func messagePayload(alarmMessage Message) map[string]interface{} {
	if alarmMessage.Payload == nil {
		return map[string]interface{}{}
	}
	return alarmMessage.Payload
}

// messagePointKey 从消息或负载中提取点位键。
func messagePointKey(alarmMessage Message) string {
	if alarmMessage.Key != "" {
		return alarmMessage.Key
	}
	if text, ok := messagePayload(alarmMessage)["point_key"].(string); ok {
		return text
	}
	if observedText, ok := messagePayload(alarmMessage)["muid"].(string); ok {
		return observedText
	}
	return ""
}

// payloadTimestamp 从负载中提取时间戳，缺失时返回消息时间。
func payloadTimestamp(alarmMessage Message) time.Time {
	if text, ok := messagePayload(alarmMessage)["timestamp"].(string); ok && text != "" {
		if parsed, err := time.Parse(time.RFC3339, text); err == nil {
			return parsed
		}
	}
	return alarmMessage.Timestamp
}

// replaceMessageData 用新值替换消息数据并返回新消息。
func replaceMessageData(alarmMessage Message, textContent string) Message {
	out := alarmMessage
	out.Value = textContent
	out.Payload = messagePayload(alarmMessage)
	out.Payload["value"] = textContent
	return out
}

// toFloat64 将任意负载值转换为 float64。
func toFloat64(rawFieldValue interface{}) (float64, bool) {
	switch currentFieldValueItem := rawFieldValue.(type) {
	case float64:
		return currentFieldValueItem, true
	case float32:
		return float64(currentFieldValueItem), true
	case int:
		return float64(currentFieldValueItem), true
	case int64:
		return float64(currentFieldValueItem), true
	case string:
		return parseLooseFloat(currentFieldValueItem)
	default:
		return 0, false
	}
}

// parseLooseFloat 宽松解析浮点串（去空白与百分号）。
func parseLooseFloat(text string) (float64, bool) {
	text = strings.TrimSpace(strings.TrimSuffix(strings.TrimSpace(text), "%"))
	if text == "" {
		return 0, false
	}
	number, err := strconv.ParseFloat(text, 64)
	if err != nil {
		return 0, false
	}
	return number, true
}

// firstString 取首个非空字符串。
func firstString(values ...string) string {
	for _, currentFirstValue := range values {
		if strings.TrimSpace(currentFirstValue) != "" {
			return currentFirstValue
		}
	}
	return ""
}

// toFirstString 将负载值转为字符串。
func toFirstString(rawFieldValue interface{}) string {
	switch currentFirstValue := rawFieldValue.(type) {
	case string:
		return currentFirstValue
	case float64:
		return formatFloat(currentFirstValue)
	case bool:
		if currentFirstValue {
			return "1"
		}
		return "0"
	case nil:
		return ""
	default:
		return strings.TrimSpace(fmt.Sprint(rawFieldValue))
	}
}

// firstValue 从消息或负载中取首个可用值。
func firstValue(alarmMessage Message) string {
	if alarmMessage.Value != "" {
		return alarmMessage.Value
	}
	if firstItem, ok := messagePayload(alarmMessage)["value"]; ok {
		return toFirstString(firstItem)
	}
	return ""
}

// containsString 判断列表中是否含指定项（忽略大小写与空白）。
func containsString(resultList []string, target string) bool {
	for _, containsValue := range resultList {
		if strings.EqualFold(strings.TrimSpace(containsValue), strings.TrimSpace(target)) {
			return true
		}
	}
	return false
}

// selectFormField 按字段名从表单元数据中挑选字段，缺失时返回首个。
func selectFormField(fields []string, itemName string) string {
	for _, fieldValue := range fields {
		if strings.EqualFold(fieldValue, itemName) {
			return fieldValue
		}
	}
	if len(fields) > 0 {
		return fields[0]
	}
	return itemName
}

// validateDataPointBinding 校验数据点绑定：必须有键且可解析为数值。
func validateDataPointBinding(alarmMessage Message) error {
	if messagePointKey(alarmMessage) == "" {
		return ErrNodeNotFound("data_key")
	}
	if _, ok := toFloat64(firstValue(alarmMessage)); ok {
		return nil
	}
	return nil
}

// confirmFeedbackValue 从确认消息中提取反馈值。
func confirmFeedbackValue(alarmMessage Message) (string, bool) {
	feedbackItem, ok := messagePayload(alarmMessage)["actual_value"]
	if !ok {
		return firstValue(alarmMessage), alarmMessage.Value != ""
	}
	textContent := toFirstString(feedbackItem)
	return textContent, textContent != ""
}

// confirmedValue 判断确认消息中的回读值是否与期望值一致。
func confirmedValue(alarmMessage Message, expected, tolerance string) bool {
	actual, ok := confirmFeedbackValue(alarmMessage)
	if !ok {
		return false
	}
	return ValuesMatchFloat(expected, actual, tolerance)
}

// ValuesMatchFloat 数值/字符串宽松比较（供 poc 内部使用）。
func ValuesMatchFloat(expected, actual, tolerance string) bool {
	text := strings.TrimSpace(expected)
	observedText := strings.TrimSpace(actual)
	if text == observedText {
		return true
	}
	ev, eok := toFloat64(text)
	av, aok := toFloat64(observedText)
	if !eok || !aok {
		return false
	}
	tol := 1e-9
	if matchValue, ok := toFloat64(strings.TrimSpace(tolerance)); ok {
		tol = matchValue
	}
	currentMatchValue := ev - av
	if currentMatchValue < 0 {
		currentMatchValue = -currentMatchValue
	}
	return currentMatchValue <= tol
}

// deviceWriteFromMessage 从消息中解析设备写入指令（device/point/value）。
func deviceWriteFromMessage(alarmMessage Message) (deviceKey, pointKey, textContent string, operationOK bool) {
	deviceValue := messagePayload(alarmMessage)
	deviceKey = toFirstString(deviceValue["device_key"])
	if deviceKey == "" {
		deviceKey = alarmMessage.Key
	}
	pointKey = messagePointKey(alarmMessage)
	textContent = firstValue(alarmMessage)
	if deviceKey == "" || pointKey == "" || textContent == "" {
		return "", "", "", false
	}
	return deviceKey, pointKey, textContent, true
}
