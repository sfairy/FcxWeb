// Package controllers —— ISMServer 逆向还原（AiReportCtl.go）。
//
// 依据 legacy/analysis/symbols.json：AI 报表生成入口 CallAiReportGenerateAPI
// 与自定义报表（customReport*）辅助函数。报表生成走 conf/skill/AiReportPrompt.md
// 提示词 + OpenAI 兼容接口；customReport* 为报表方案/数据源/权限的纯辅助逻辑。
package controllers

import (
	"encoding/json"
	"fmt"
	"strings"
)

// CallAiReportGenerateAPI AI 报表生成：读取 AiReportPrompt.md 系统提示词，
// 调模型生成报表配置 JSON，抽取后返回。
func CallAiReportGenerateAPI(prompt string, fields []map[string]interface{}) (map[string]interface{}, error) {
	if strings.TrimSpace(prompt) == "" {
		return nil, fmt.Errorf("需求描述为空")
	}
	if _, err := resolveAIEndpoint(); err != nil {
		return nil, err
	}
	system := loadSkillPrompt("AiReportPrompt.md")
	user := prompt
	if len(fields) > 0 {
		payload, _ := json.Marshal(fields)
		user += "\n\n可用字段清单:\n" + string(payload)
	}
	body, err := callAIJSONService(system, user)
	if err != nil {
		return nil, err
	}
	if plan, ok := body["plan"].(map[string]interface{}); ok {
		return plan, nil
	}
	return body, nil
}

// extractReportPlanJSON 从模型响应文本中抽取报表 plan JSON。
func extractReportPlanJSON(text string) map[string]interface{} {
	targetObject := extractAIJSONText(text)
	if targetObject == nil {
		return nil
	}
	if plan, ok := targetObject["plan"].(map[string]interface{}); ok {
		return plan
	}
	return targetObject
}

// customReportAuth 报表访问权限描述。
type customReportAuth struct {
	// canView 可查看
	canView bool
	// canEdit 可编辑
	canEdit bool
	// isAdmin 管理员
	isAdmin bool
}

// customReportDataSourceModel 数据源模型描述（表名/字段清单）。
func customReportDataSourceModel(mapping map[string]interface{}) map[string]interface{} {
	out := map[string]interface{}{}
	if text, ok := mapping["table"].(string); ok {
		out["table"] = text
	}
	if modelItem, ok := mapping["fields"]; ok {
		out["fields"] = modelItem
	}
	return out
}

// customReportDataSourceViewOf 取数据源视图定义（viewOf 字段）。
func customReportDataSourceViewOf(mapping map[string]interface{}) string {
	if text, ok := mapping["viewOf"].(string); ok {
		return text
	}
	return ""
}

// customReportPublicationService 报表发布服务描述（名称/版本）。
func customReportPublicationService(mapping map[string]interface{}) map[string]interface{} {
	return map[string]interface{}{
		"name":    mapping["name"],
		"version": mapping["version"],
	}
}

// customReportResponse 组装报表接口响应体。
func customReportResponse(code int, messageText string, payloadData interface{}) map[string]interface{} {
	return map[string]interface{}{"code": code, "msg": messageText, "data": payloadData}
}

// customReportRunView 运行视图字段（runId/status/startedAt）。
func customReportRunView(mapping map[string]interface{}) map[string]interface{} {
	return map[string]interface{}{
		"runId":     mapping["runId"],
		"status":    mapping["status"],
		"startedAt": mapping["startedAt"],
	}
}

// customReportSchemeType 报表方案类型（rows/matrix/panel 默认 rows）。
func customReportSchemeType(mapping map[string]interface{}) string {
	if text, ok := mapping["layout"].(string); ok && text != "" {
		return text
	}
	return "rows"
}

// newCustomReportRepository 创建报表仓储句柄（当前返回通用 DB 包装）。
func newCustomReportRepository() map[string]interface{} {
	return map[string]interface{}{"db": "ism"}
}

// intersectCustomReportDevices 设备 ID 列表求交集（保持左表顺序）。
func intersectCustomReportDevices(itemList, currentItemList []string) []string {
	set := make(map[string]bool, len(currentItemList))
	for _, devicesValue := range currentItemList {
		set[devicesValue] = true
	}
	out := make([]string, 0, len(itemList))
	for _, currentDevicesValue := range itemList {
		if set[currentDevicesValue] {
			out = append(out, currentDevicesValue)
		}
	}
	return out
}

// stringifyReportQuerySchemeList 方案列表序列化为 JSON 字符串。
func stringifyReportQuerySchemeList(resultList []map[string]interface{}) string {
	payload, err := json.Marshal(resultList)
	if err != nil {
		return "[]"
	}
	return string(payload)
}
