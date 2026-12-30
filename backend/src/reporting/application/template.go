// Package application —— ISMServer 逆向还原（template.go）。
package application

import (
	"encoding/json"
	"errors"
	"fmt"
	"strings"
)

type TemplateService struct{}

// NewTemplateService 创建报表模板应用服务。
func NewTemplateService() *TemplateService { return &TemplateService{} }

// NormalizeTemplateName 归一化模板名称（去首尾空白并压缩空白）。
func (templateService *TemplateService) NormalizeTemplateName(name string) string {
	return strings.Join(strings.Fields(strings.TrimSpace(name)), " ")
}

// 报表模板 schema 允许的字段类型。
var templateSchemaFieldTypes = map[string]bool{
	"string":   true,
	"number":   true,
	"boolean":  true,
	"date":     true,
	"time":     true,
	"datetime": true,
	"json":     true,
}

// validateSchema 校验报表模板 schema：
// 必须是 JSON 对象且含 fields 数组；每个字段须有非空 name 与合法 type，
// name 不允许重复；非法时返回描述性错误。
func (templateService *TemplateService) validateSchema(schema string) error {
	if strings.TrimSpace(schema) == "" {
		return errors.New("reporting: schema is empty")
	}
	var doc struct {
		Fields []struct {
			Name     string          `json:"name"`
			Type     string          `json:"type"`
			Required bool            `json:"required"`
			Default  json.RawMessage `json:"default"`
		} `json:"fields"`
	}
	if err := json.Unmarshal([]byte(schema), &doc); err != nil {
		return fmt.Errorf("reporting: schema json invalid: %w", err)
	}
	if len(doc.Fields) == 0 {
		return errors.New("reporting: schema has no fields")
	}
	seen := make(map[string]bool, len(doc.Fields))
	for i, value := range doc.Fields {
		name := strings.TrimSpace(value.Name)
		if name == "" {
			return fmt.Errorf("reporting: field #%d name is empty", i)
		}
		if seen[name] {
			return fmt.Errorf("reporting: duplicate field name %q", name)
		}
		seen[name] = true
		if value.Type != "" && !templateSchemaFieldTypes[strings.ToLower(value.Type)] {
			return fmt.Errorf("reporting: field %q has unsupported type %q", name, value.Type)
		}
	}
	return nil
}
