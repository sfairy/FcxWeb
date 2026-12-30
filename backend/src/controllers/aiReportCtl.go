// Package controllers —— ISMServer 逆向还原（aiReportCtl.go）。
//
// 依据 analysis/symbols.json：AI 报表生成入口 CallAiReportGenerateAPI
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
		b, _ := json.Marshal(fields)
		user += "\n\n可用字段清单:\n" + string(b)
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
	obj := extractAIJSONText(text)
	if obj == nil {
		return nil
	}
	if plan, ok := obj["plan"].(map[string]interface{}); ok {
		return plan
	}
	return obj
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
func customReportDataSourceModel(m map[string]interface{}) map[string]interface{} {
	out := map[string]interface{}{}
	if t, ok := m["table"].(string); ok {
		out["table"] = t
	}
	if f, ok := m["fields"]; ok {
		out["fields"] = f
	}
	return out
}

// customReportDataSourceViewOf 取数据源视图定义（viewOf 字段）。
func customReportDataSourceViewOf(m map[string]interface{}) string {
	if v, ok := m["viewOf"].(string); ok {
		return v
	}
	return ""
}

// customReportPublicationService 报表发布服务描述（名称/版本）。
func customReportPublicationService(m map[string]interface{}) map[string]interface{} {
	return map[string]interface{}{
		"name":    m["name"],
		"version": m["version"],
	}
}

// customReportResponse 组装报表接口响应体。
func customReportResponse(code int, msg string, data interface{}) map[string]interface{} {
	return map[string]interface{}{"code": code, "msg": msg, "data": data}
}

// customReportRunView 运行视图字段（runId/status/startedAt）。
func customReportRunView(m map[string]interface{}) map[string]interface{} {
	return map[string]interface{}{
		"runId":     m["runId"],
		"status":    m["status"],
		"startedAt": m["startedAt"],
	}
}

// customReportSchemeType 报表方案类型（rows/matrix/panel 默认 rows）。
func customReportSchemeType(m map[string]interface{}) string {
	if t, ok := m["layout"].(string); ok && t != "" {
		return t
	}
	return "rows"
}

// newCustomReportRepository 创建报表仓储句柄（当前返回通用 DB 包装）。
func newCustomReportRepository() map[string]interface{} {
	return map[string]interface{}{"db": "ism"}
}

// intersectCustomReportDevices 设备 ID 列表求交集（保持左表顺序）。
func intersectCustomReportDevices(a, b []string) []string {
	set := make(map[string]bool, len(b))
	for _, v := range b {
		set[v] = true
	}
	out := make([]string, 0, len(a))
	for _, v := range a {
		if set[v] {
			out = append(out, v)
		}
	}
	return out
}

// stringifyReportQuerySchemeList 方案列表序列化为 JSON 字符串。
func stringifyReportQuerySchemeList(list []map[string]interface{}) string {
	b, err := json.Marshal(list)
	if err != nil {
		return "[]"
	}
	return string(b)
}
