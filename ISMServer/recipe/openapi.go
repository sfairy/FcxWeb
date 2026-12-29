// Package recipe —— ISMServer 逆向还原（openapi.go）。
// 数据配方模块 OpenAPI 文档生成。
package recipe

import (
	"encoding/json"
	"strings"
)

// openAPISpec 顶层文档结构（用于声明输出契约）。
type openAPISpec struct {
	OpenAPI string                                `json:"openapi"`
	Info    openAPIInfo                           `json:"info"`
	Paths   map[string]map[string]json.RawMessage `json:"paths"`
}

type openAPIInfo struct {
	Title   string `json:"title"`
	Version string `json:"version"`
}

// operationJSON 构造 operation 的 JSON 文本。
func operationJSON(summary, tag, params, body string) string {
	parts := []string{
		`"summary":` + jsonString(summary),
		`"tags":[` + jsonString(tag) + `]`,
	}
	if params != "" {
		parts = append(parts, `"parameters":[`+params+`]`)
	}
	if body != "" {
		parts = append(parts, `"requestBody":`+body)
	}
	parts = append(parts, `"responses":{"200":{"description":"OK"}}`)
	return "{" + strings.Join(parts, ",") + "}"
}

// jsonString 安全转义 JSON 字符串。
func jsonString(s string) string {
	b, err := json.Marshal(s)
	if err != nil {
		return `""`
	}
	return string(b)
}

// OpenAPIDocument 生成数据配方模块的 OpenAPI 3.0 文档（JSON 文本）。
func OpenAPIDocument() string {
	jsonBody := `{"content":{"application/json":{"schema":{"type":"object"}}}}`
	listParams := `{"name":"project_uuid","in":"query","schema":{"type":"string"}}`
	noParam := `{"name":"recipe_no","in":"query","schema":{"type":"string"}}`
	uuidParam := `{"name":"recipe_uuid","in":"path","required":true,"schema":{"type":"string"}}`

	// 按固定顺序拼装，保证输出稳定可复现
	entries := []struct {
		path    string
		method  string
		summary string
		params  string
		body    string
	}{
		{"/api/dataRecipe/list", "get", "配方列表", listParams, ""},
		{"/api/dataRecipe/create", "post", "新建配方", "", jsonBody},
		{"/api/dataRecipe/saveDraft", "post", "保存草稿", "", jsonBody},
		{"/api/dataRecipe/get", "get", "配方详情", uuidParam, ""},
		{"/api/dataRecipe/getByNo", "get", "按编号查询", noParam, ""},
		{"/api/dataRecipe/delete", "post", "删除配方", uuidParam, ""},
		{"/api/dataRecipe/versions", "get", "版本列表", uuidParam, ""},
		{"/api/dataRecipe/publish", "post", "发布版本", "", jsonBody},
		{"/api/dataRecipe/rollback", "post", "回滚版本", "", jsonBody},
		{"/api/dataRecipe/approve", "post", "提交审批", "", jsonBody},
		{"/api/dataRecipe/schedules", "get", "调度计划列表", listParams, ""},
		{"/api/dataRecipe/execute", "post", "下发执行", "", jsonBody},
		{"/api/dataRecipe/executions", "get", "执行记录", uuidParam, ""},
		{"/api/dataRecipe/auditChain", "get", "审计链校验", uuidParam, ""},
	}
	var b strings.Builder
	b.WriteString(`{"openapi":"3.0.0","info":{"title":"ISMServer 数据配方","version":"1.0.0"},"paths":{`)
	for i, e := range entries {
		if i > 0 {
			b.WriteByte(',')
		}
		b.WriteString(jsonString(e.path))
		b.WriteString(`:{`)
		b.WriteString(e.method)
		b.WriteByte(':')
		b.WriteString(operationJSON(e.summary, "dataRecipe", e.params, e.body))
		b.WriteByte('}')
	}
	b.WriteString(`}}`)
	// 输出前做一次 JSON 合法性自检
	var spec openAPISpec
	if err := json.Unmarshal([]byte(b.String()), &spec); err != nil {
		return ""
	}
	return b.String()
}
