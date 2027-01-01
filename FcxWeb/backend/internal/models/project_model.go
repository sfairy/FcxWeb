// Package models —— FcxWeb 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（fcxweb.db 完整 DDL）
package models

import (
	"time"

	"gorm.io/gorm"
)

// ProjectLists 对应表 project_lists
type ProjectLists struct {
	ID          uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt   time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt   time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt   gorm.DeletedAt `gorm:"index"`
	Name        string         `gorm:"column:name;type:varchar;not null"`
	Description string         `gorm:"column:description;type:varchar;not null"`
	Industry    int            `gorm:"column:industry;type:integer;not null"`
	Uuid        string         `gorm:"column:uuid;type:varchar;not null"`
	Creator     string         `gorm:"column:creator;type:varchar;not null"`
	CreatorUuid string         `gorm:"column:creator_uuid;type:varchar;not null"`
	SourceUuid  string         `gorm:"column:source_uuid;type:varchar"`
}

// TableName 返回表名
func (ProjectLists) TableName() string {
	return "project_lists"
}
