// Package models —— ISMServer 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（ism.db 完整 DDL）
package models

import (
	"time"

	"gorm.io/gorm"
)

// ProjectMenuConfig 对应表 project_menu_config
type ProjectMenuConfig struct {
	ID          uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt   time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt   time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt   gorm.DeletedAt `gorm:"index"`
	ProjectUuid string         `gorm:"column:project_uuid;type:varchar;not null"`
	Menus       string         `gorm:"column:menus;type:longtext"`
	Enabled     bool           `gorm:"column:enabled;type:numeric;default:1"`
	UpdateUser  string         `gorm:"column:update_user;type:varchar"`
}

// TableName 返回表名
func (ProjectMenuConfig) TableName() string {
	return "project_menu_config"
}
