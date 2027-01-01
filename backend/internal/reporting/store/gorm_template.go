// Package store —— ISMServer 逆向还原（gorm_Template.go）。
package store

import (
	"context"
	"errors"
	"fmt"
	"strings"
	"time"

	"gorm.io/gorm"

	"fcxweb/backend/internal/models"
)

type GormTemplateRepository struct {
	// db GORM 句柄（为空时回退全局 models.DB）
	db *gorm.DB
}

// NewGormTemplateRepository 创建使用全局 models.DB 的模板仓储。
func NewGormTemplateRepository(db *gorm.DB) *GormTemplateRepository {
	return &GormTemplateRepository{db: db}
}

// toApplicationTemplate 将 GORM 模板模型转换为应用层视图（返回副本避免污染实体）。
func toApplicationTemplate(customReportTemplate *models.CustomReportTemplate) models.CustomReportTemplate {
	if customReportTemplate == nil {
		return models.CustomReportTemplate{}
	}
	return *customReportTemplate
}

// toApplicationVersion 将 GORM 版本模型转换为应用层视图（返回副本）。
func toApplicationVersion(customReportTemplateVersion *models.CustomReportTemplateVersion) models.CustomReportTemplateVersion {
	if customReportTemplateVersion == nil {
		return models.CustomReportTemplateVersion{}
	}
	return *customReportTemplateVersion
}

// db 返回可用 GORM 句柄：优先实例句柄，否则回退全局 models.DB。
func (gormTemplateRepository *GormTemplateRepository) dbHandle() *gorm.DB {
	if gormTemplateRepository != nil && gormTemplateRepository.db != nil {
		return gormTemplateRepository.db
	}
	return models.DB
}

// GetPublishedVersion 取模板当前已发布版本：
// 先读 custom_report_template.published_version，为 0 表示未发布返回 (nil, nil)；
// 否则按 template_uuid + version 读 custom_report_template_version 记录。
func (gormTemplateRepository *GormTemplateRepository) GetPublishedVersion(templateUUID string) (*models.CustomReportTemplateVersion, error) {
	db := gormTemplateRepository.dbHandle()
	if db == nil || templateUUID == "" {
		return nil, errors.New("store: db not initialized")
	}
	var tpl models.CustomReportTemplate
	if err := db.Where("uuid = ?", templateUUID).First(&tpl).Error; err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, nil
		}
		return nil, err
	}
	if tpl.PublishedVersion <= 0 {
		return nil, nil
	}
	var ver models.CustomReportTemplateVersion
	if err := db.Where("template_uuid = ? AND version = ?", templateUUID, tpl.PublishedVersion).
		First(&ver).Error; err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, nil
		}
		return nil, err
	}
	return &ver, nil
}

// ListVersions 列模板的版本历史（按版本号升序）。
func (gormTemplateRepository *GormTemplateRepository) ListVersions(templateUUID string) ([]models.CustomReportTemplateVersion, error) {
	db := gormTemplateRepository.dbHandle()
	if db == nil || templateUUID == "" {
		return nil, errors.New("store: db not initialized")
	}
	var versions []models.CustomReportTemplateVersion
	err := db.Where("template_uuid = ?", templateUUID).
		Order("version ASC").
		Find(&versions).Error
	if err != nil {
		return nil, err
	}
	return versions, nil
}

// Create 新增报表模板记录。
func (gormTemplateRepository *GormTemplateRepository) Create(ctx context.Context, template *models.CustomReportTemplate) (*models.CustomReportTemplate, error) {
	db := gormTemplateRepository.dbHandle()
	if db == nil {
		return nil, errors.New("store: db not initialized")
	}
	if template == nil {
		return nil, errors.New("store: template is nil")
	}
	if ctx == nil {
		ctx = context.Background()
	}
	if err := db.WithContext(ctx).Create(template).Error; err != nil {
		return nil, err
	}
	return template, nil
}

// Update 更新报表模板记录（校验存在性）。
func (gormTemplateRepository *GormTemplateRepository) Update(ctx context.Context, template *models.CustomReportTemplate) (*models.CustomReportTemplate, error) {
	db := gormTemplateRepository.dbHandle()
	if db == nil {
		return nil, errors.New("store: db not initialized")
	}
	if template == nil || strings.TrimSpace(template.Uuid) == "" {
		return nil, errors.New("store: template uuid required")
	}
	if ctx == nil {
		ctx = context.Background()
	}
	tx := db.WithContext(ctx)
	if err := tx.Where("uuid = ?", template.Uuid).First(&models.CustomReportTemplate{}).Error; err != nil {
		return nil, err
	}
	if err := tx.Omit("id", "created_at", "deleted_at").Save(template).Error; err != nil {
		return nil, err
	}
	return template, nil
}

// Delete 软删除指定模板。
func (gormTemplateRepository *GormTemplateRepository) Delete(ctx context.Context, uuid string) error {
	db := gormTemplateRepository.dbHandle()
	if db == nil {
		return errors.New("store: db not initialized")
	}
	if ctx == nil {
		ctx = context.Background()
	}
	return db.WithContext(ctx).Where("uuid = ?", uuid).Delete(&models.CustomReportTemplate{}).Error
}

// Get 按 uuid 读取模板。
func (gormTemplateRepository *GormTemplateRepository) Get(ctx context.Context, uuid string) (*models.CustomReportTemplate, error) {
	db := gormTemplateRepository.dbHandle()
	if db == nil {
		return nil, errors.New("store: db not initialized")
	}
	if strings.TrimSpace(uuid) == "" {
		return nil, errors.New("store: template uuid required")
	}
	if ctx == nil {
		ctx = context.Background()
	}
	var template models.CustomReportTemplate
	if err := db.WithContext(ctx).Where("uuid = ?", uuid).First(&template).Error; err != nil {
		return nil, err
	}
	return &template, nil
}

// List 列出模板；projectUUID 非空时按项目过滤。
func (gormTemplateRepository *GormTemplateRepository) List(ctx context.Context, projectUUID string) ([]models.CustomReportTemplate, error) {
	db := gormTemplateRepository.dbHandle()
	if db == nil {
		return nil, errors.New("store: db not initialized")
	}
	if ctx == nil {
		ctx = context.Background()
	}
	var templates []models.CustomReportTemplate
	tx := db.WithContext(ctx).Order("updated_at DESC")
	if projectUUID = strings.TrimSpace(projectUUID); projectUUID != "" {
		tx = tx.Where("project_uuid = ?", projectUUID)
	}
	if err := tx.Find(&templates).Error; err != nil {
		return nil, err
	}
	return templates, nil
}

// GetVersion 读取模板指定版本记录；未找到返回 (nil, nil)。
func (gormTemplateRepository *GormTemplateRepository) GetVersion(ctx context.Context, templateUUID string, version int) (*models.CustomReportTemplateVersion, error) {
	db := gormTemplateRepository.dbHandle()
	if db == nil {
		return nil, errors.New("store: db not initialized")
	}
	if ctx == nil {
		ctx = context.Background()
	}
	var customReportTemplateVersion models.CustomReportTemplateVersion
	err := db.WithContext(ctx).
		Where("template_uuid = ? AND version = ?", templateUUID, version).
		First(&customReportTemplateVersion).Error
	if errors.Is(err, gorm.ErrRecordNotFound) {
		return nil, nil
	}
	if err != nil {
		return nil, err
	}
	return &customReportTemplateVersion, nil
}

// Publish 发布模板当前 schema：版本号递增、写入版本快照并更新模板已发布版本。
func (gormTemplateRepository *GormTemplateRepository) Publish(ctx context.Context, templateUUID, publishedBy string) (*models.CustomReportTemplateVersion, error) {
	db := gormTemplateRepository.dbHandle()
	if db == nil {
		return nil, errors.New("store: db not initialized")
	}
	if strings.TrimSpace(templateUUID) == "" {
		return nil, errors.New("store: template uuid required")
	}
	if ctx == nil {
		ctx = context.Background()
	}
	tx := db.WithContext(ctx)
	var template models.CustomReportTemplate
	if err := tx.Where("uuid = ?", templateUUID).First(&template).Error; err != nil {
		return nil, err
	}
	nextVersion := 1
	var latest models.CustomReportTemplateVersion
	err := tx.Where("template_uuid = ?", templateUUID).Order("version DESC").First(&latest).Error
	if err == nil {
		nextVersion = latest.Version + 1
	} else if !errors.Is(err, gorm.ErrRecordNotFound) {
		return nil, err
	}
	now := time.Now().UTC()
	version := &models.CustomReportTemplateVersion{
		Uuid:         fmt.Sprintf("pub-%d-%09d", now.Unix(), now.Nanosecond()),
		TemplateUuid: template.Uuid,
		ProjectUuid:  template.ProjectUuid,
		Version:      nextVersion,
		Schema:       template.Schema,
		PublishedBy:  strings.TrimSpace(publishedBy),
		PublishedAt:  now,
	}
	err = tx.Transaction(func(currentTx *gorm.DB) error {
		if err := currentTx.Create(version).Error; err != nil {
			return err
		}
		return currentTx.Model(&models.CustomReportTemplate{}).
			Where("uuid = ?", template.Uuid).
			Updates(map[string]any{
				"published_version": nextVersion,
				"version":           nextVersion,
				"status":            "published",
			}).Error
	})
	if err != nil {
		return nil, err
	}
	return version, nil
}
