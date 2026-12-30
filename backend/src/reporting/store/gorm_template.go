// Package store —— ISMServer 逆向还原（gorm_template.go）。
package store

import (
	"errors"

	"gorm.io/gorm"

	"ISMServer/models"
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
