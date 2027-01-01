// Package models —— ISMServer 逆向还原（结构化配置解析与标识符引用判定）。
// 依据:
//   - legacy/analysis/symbols.json（pclntab 确证 models.decodeStructuredJSON、
//     models.valueReferencesIdentifier、models.structuredValueReferencesIdentifier、
//     models.structuredJSONReferencesIdentifier 四个包级符号）；
//   - legacy/analysis/schema.sql 中的结构化配置列：alarm_trigger.trigger_condition /
//     trigger_linkage_alarm_value（报警联动条件）、flow_definition.draft_json /
//     published_json（流程节点，longtext）、data_recipe.draft_json、
//     data_recipe_version.items_json、custom_report_template.schema、
//     project_video_list.analysis_models —— 均为「嵌套 map/slice」形态的 JSON 文本；
//   - recipe/doMain.go（DeviceKey = device_uuid、PointKey = model_data_uuid）：
//     说明业务上需要在结构化配置里按 uuid 反查引用关系。
//
// 实现推断：这类判定用于「删除点位/设备前检查是否被引用」与「配置导入校验」。
// 字符串按 token 匹配（大小写/分隔符不敏感），结构化值递归遍历全部字符串叶子。
package models

import (
	"encoding/json"
	"strconv"
	"strings"
)

// structuredJSONNestLimit 结构化递归的最大深度：防御畸形/自引用深度过大的 JSON
// 造成栈压力（前端配置远达不到该深度）。
const structuredJSONNestLimit = 64

// decodeStructuredJSON 解析结构化 JSON 配置文本（报警联动条件、流程节点、
// 配方草稿、报表 schema 等），返回通用形态 map[string]interface{} / []interface{}。
// 容错策略（配置由前端提交，历史库中常见非规范文本）：
//   - 空串 → nil；
//   - 非 '{'/'[' 开头 → 视为标量原文，包装为 map{"value": 原文}；
//   - JSON 解析失败 → 同样回退为 {"value": 原文}，保证调用方总能拿到可遍历结构。
func decodeStructuredJSON(raw string) (interface{}, bool) {
	text := strings.TrimSpace(raw)
	if text == "" {
		return nil, false
	}
	if !strings.HasPrefix(text, "{") && !strings.HasPrefix(text, "[") {
		return map[string]interface{}{"value": text}, true
	}
	var jsonValue interface{}
	if err := json.Unmarshal([]byte(text), &jsonValue); err != nil {
		return map[string]interface{}{"value": text}, true
	}
	if jsonValue == nil {
		return nil, false
	}
	return jsonValue, true
}

// valueReferencesIdentifier 判定一个值（标量字符串）是否引用了指定标识符。
// 匹配为「token 匹配」：把值与标识符都归一化（去空白、转小写、去掉 _ - 空格等分隔符，
// 复用 protoAliasToken）后做子串包含，从而兼容 uuid 嵌在表达式、路径、逗号串中的写法。
// 非字符串标量（数字/布尔）按等值字符串形态比对。
func valueReferencesIdentifier(rawFieldValue, identifier interface{}) bool {
	recordID := normalizeStructuredIdentifier(identifier)
	if recordID == "" {
		return false
	}
	token := normalizeStructuredToken(rawFieldValue)
	if token == "" {
		return false
	}
	return strings.Contains(token, recordID)
}

// structuredValueReferencesIdentifier 判定一个「结构化值」是否引用了指定标识符：
// 字符串叶子直接走 valueReferencesIdentifier；map 同时检查键与值；slice 逐项递归；
// 数字/布尔等标量按其文本形态比对。depth 超限即停止下钻（防御性）。
func structuredValueReferencesIdentifier(rawFieldValue interface{}, identifier interface{}, depth int) bool {
	if depth > structuredJSONNestLimit {
		return false
	}
	recordID := normalizeStructuredIdentifier(identifier)
	if recordID == "" {
		return false
	}
	switch identifierValue := rawFieldValue.(type) {
	case nil:
		return false
	case string:
		return valueReferencesIdentifier(identifierValue, identifier)
	case map[string]interface{}:
		for identifierKey, currentIdentifierValue := range identifierValue {
			if normalizeStructuredToken(identifierKey) != "" && strings.Contains(normalizeStructuredToken(identifierKey), recordID) {
				return true
			}
			if structuredValueReferencesIdentifier(currentIdentifierValue, identifier, depth+1) {
				return true
			}
		}
		return false
	case []interface{}:
		for _, identifierItem := range identifierValue {
			if structuredValueReferencesIdentifier(identifierItem, identifier, depth+1) {
				return true
			}
		}
		return false
	case []string:
		for _, currentIdentifierItem := range identifierValue {
			if valueReferencesIdentifier(currentIdentifierItem, identifier) {
				return true
			}
		}
		return false
	default:
		// 数字 / bool / 其他标量：转文本后同样做 token 匹配
		return valueReferencesIdentifier(tokenizeStructuredScalar(identifierValue), identifier)
	}
}

// structuredJSONReferencesIdentifier 判定一段结构化 JSON 配置文本是否引用了指定标识符。
// 解析失败/为空时返回 false（无法判定即视为未引用，避免阻塞删除操作）。
func structuredJSONReferencesIdentifier(raw string, identifier interface{}) bool {
	identifierValue, ok := decodeStructuredJSON(raw)
	if !ok {
		return false
	}
	return structuredValueReferencesIdentifier(identifierValue, identifier, 0)
}

// normalizeStructuredIdentifier 归一化标识符（点位 uuid / 设备 uuid）：
// 复用 protoAliasToken 折叠大小写与分隔符差异。
func normalizeStructuredIdentifier(identifier interface{}) string {
	switch identifierValue := identifier.(type) {
	case nil:
		return ""
	case string:
		return protoAliasToken(identifierValue)
	default:
		return protoAliasToken(tokenizeStructuredScalar(identifierValue))
	}
}

// normalizeStructuredToken 归一化待匹配文本
func normalizeStructuredToken(rawFieldValue interface{}) string {
	switch tokenValue := rawFieldValue.(type) {
	case nil:
		return ""
	case string:
		return protoAliasToken(tokenValue)
	default:
		return protoAliasToken(tokenizeStructuredScalar(tokenValue))
	}
}

// tokenizeStructuredScalar 标量 → 文本（json.Number / float64 / int 系列 / bool）
func tokenizeStructuredScalar(rawFieldValue interface{}) string {
	switch scalarValue := rawFieldValue.(type) {
	case json.Number:
		return scalarValue.String()
	case string:
		return scalarValue
	case bool:
		if scalarValue {
			return "true"
		}
		return "false"
	case float64:
		return formatStructuredNumber(scalarValue)
	case float32:
		return formatStructuredNumber(float64(scalarValue))
	case int:
		return formatStructuredInt(int64(scalarValue))
	case int64:
		return formatStructuredInt(scalarValue)
	default:
		return ""
	}
}

// formatStructuredNumber 浮点 → 文本（去掉多余的 .0 尾巴，便于 token 匹配）
func formatStructuredNumber(count float64) string {
	text := strconv.FormatFloat(count, 'f', -1, 64)
	return text
}

// formatStructuredInt 整型 → 文本
func formatStructuredInt(i int64) string {
	return strconv.FormatInt(i, 10)
}
