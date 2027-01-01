// Package models —— ISMServer 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（ism.db 完整 DDL）
package models

import (
	"time"

	"gorm.io/gorm"
)

// IsmScript 对应表 ism_script
type IsmScript struct {
	ID            uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt     time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt     time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt     gorm.DeletedAt `gorm:"index"`
	ScriptUuid    string         `gorm:"column:script_uuid;type:varchar;not null"`
	ProjectUuid   string         `gorm:"column:project_uuid;type:varchar;not null"`
	ScriptName    string         `gorm:"column:script_name;type:varchar;not null"`
	ScriptContent string         `gorm:"column:script_content;type:longtext;not null"`
	Description   string         `gorm:"column:description;type:varchar;not null"`
	Delay         int            `gorm:"column:delay;type:integer"`
	IsDisable     int            `gorm:"column:is_disable;type:integer"`
	ScriptType    int            `gorm:"column:script_type;type:integer"`
}

// TableName 返回表名
func (IsmScript) TableName() string {
	return "ism_script"
}
