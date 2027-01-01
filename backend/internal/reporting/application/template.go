// Package application —— ISMServer 逆向还原（Template.go）。
package application

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"strings"
	"time"

	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/reporting/store"
)

// TemplateRepository 报表模板仓储接口（由 store.GormTemplateRepository 实现）。
type TemplateRepository interface {
	Create(ctx context.Context, template *models.CustomReportTemplate) (*models.CustomReportTemplate, error)
	Update(ctx context.Context, template *models.CustomReportTemplate) (*models.CustomReportTemplate, error)
	Delete(ctx context.Context, uuid string) error
	Get(ctx context.Context, uuid string) (*models.CustomReportTemplate, error)
	List(ctx context.Context, projectUUID string) ([]models.CustomReportTemplate, error)
}

type TemplateService struct {
	repo TemplateRepository
}

// NewTemplateService 创建报表模板应用服务。
func NewTemplateService() *TemplateService {
	return &TemplateService{repo: store.NewGormTemplateRepository(nil)}
}

// NewTemplateServiceWithRepository 创建使用指定仓储的模板服务（便于测试注入）。
func NewTemplateServiceWithRepository(repo TemplateRepository) *TemplateService {
	return &TemplateService{repo: repo}
}

func (templateService *TemplateService) repository() (TemplateRepository, error) {
	if templateService == nil || templateService.repo == nil {
		if models.DB == nil {
			return nil, errors.New("reporting: template repository not configured")
		}
		return store.NewGormTemplateRepository(nil), nil
	}
	return templateService.repo, nil
}

// Create 创建报表模板：校验名称与 schema 后写入仓储。
func (templateService *TemplateService) Create(ctx context.Context, template *models.CustomReportTemplate) (*models.CustomReportTemplate, error) {
	if template == nil {
		return nil, errors.New("reporting: template is nil")
	}
	serviceName := templateService.NormalizeTemplateName(template.Name)
	if serviceName == "" {
		return nil, errors.New("reporting: template name required")
	}
	if err := templateService.validateSchema(template.Schema); err != nil {
		return nil, err
	}
	template.Name = serviceName
	if strings.TrimSpace(template.Uuid) == "" {
		template.Uuid = newTemplateUUID("tpl")
	}
	if strings.TrimSpace(template.Status) == "" {
		template.Status = "draft"
	}
	if template.Version <= 0 {
		template.Version = 1
	}
	repo, err := templateService.repository()
	if err != nil {
		return nil, err
	}
	if ctx == nil {
		ctx = context.Background()
	}
	return repo.Create(ctx, template)
}

// Update 更新报表模板：校验存在性、名称与 schema 后写入仓储。
func (templateService *TemplateService) Update(ctx context.Context, template *models.CustomReportTemplate) (*models.CustomReportTemplate, error) {
	if template == nil || strings.TrimSpace(template.Uuid) == "" {
		return nil, errors.New("reporting: template uuid required")
	}
	serviceName := templateService.NormalizeTemplateName(template.Name)
	if serviceName == "" {
		return nil, errors.New("reporting: template name required")
	}
	if err := templateService.validateSchema(template.Schema); err != nil {
		return nil, err
	}
	repo, err := templateService.repository()
	if err != nil {
		return nil, err
	}
	if ctx == nil {
		ctx = context.Background()
	}
	if _, err := repo.Get(ctx, template.Uuid); err != nil {
		return nil, err
	}
	template.Name = serviceName
	return repo.Update(ctx, template)
}

// Delete 删除报表模板（软删除）。
func (templateService *TemplateService) Delete(ctx context.Context, uuid string) error {
	uuid = strings.TrimSpace(uuid)
	if uuid == "" {
		return errors.New("reporting: template uuid required")
	}
	repo, err := templateService.repository()
	if err != nil {
		return err
	}
	if ctx == nil {
		ctx = context.Background()
	}
	return repo.Delete(ctx, uuid)
}

// Get 按 uuid 读取报表模板。
func (templateService *TemplateService) Get(ctx context.Context, uuid string) (*models.CustomReportTemplate, error) {
	uuid = strings.TrimSpace(uuid)
	if uuid == "" {
		return nil, errors.New("reporting: template uuid required")
	}
	repo, err := templateService.repository()
	if err != nil {
		return nil, err
	}
	if ctx == nil {
		ctx = context.Background()
	}
	return repo.Get(ctx, uuid)
}

// List 按项目列出报表模板；projectUUID 为空时列出全部。
func (templateService *TemplateService) List(ctx context.Context, projectUUID string) ([]models.CustomReportTemplate, error) {
	repo, err := templateService.repository()
	if err != nil {
		return nil, err
	}
	if ctx == nil {
		ctx = context.Background()
	}
	return repo.List(ctx, strings.TrimSpace(projectUUID))
}

// newTemplateUUID 生成报表对象 uuid（时间戳 + 纳秒序列，避免额外依赖）。
func newTemplateUUID(prefix string) string {
	now := time.Now().UTC()
	return fmt.Sprintf("%s-%d-%09d", prefix, now.Unix(), now.Nanosecond())
}

// NormalizeTemplateName 归一化模板名称（去首尾空白并压缩空白）。
func (templateService *TemplateService) NormalizeTemplateName(itemName string) string {
	return strings.Join(strings.Fields(strings.TrimSpace(itemName)), " ")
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
	for i, schemaValue := range doc.Fields {
		schemaName := strings.TrimSpace(schemaValue.Name)
		if schemaName == "" {
			return fmt.Errorf("reporting: field #%d name is empty", i)
		}
		if seen[schemaName] {
			return fmt.Errorf("reporting: duplicate field name %q", schemaName)
		}
		seen[schemaName] = true
		if schemaValue.Type != "" && !templateSchemaFieldTypes[strings.ToLower(schemaValue.Type)] {
			return fmt.Errorf("reporting: field %q has unsupported type %q", schemaName, schemaValue.Type)
		}
	}
	return nil
}
