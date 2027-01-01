// Package models —— FcxWeb 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（fcxweb.db 完整 DDL）
package models

import (
	"time"

	"gorm.io/gorm"
)

// SqlReportTemplete 对应表 sql_report_templete
type SqlReportTemplete struct {
	ID           uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt    time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt    time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt    gorm.DeletedAt `gorm:"index"`
	Name         string         `gorm:"column:name;type:varchar"`
	Describe     string         `gorm:"column:describe;type:varchar"`
	Uuid         string         `gorm:"column:uuid;type:varchar"`
	SqlScript    string         `gorm:"column:sql_script;type:text"`
	ProjectUuid  string         `gorm:"column:project_uuid;type:varchar"`
	TempletePath string         `gorm:"column:templete_path;type:varchar"`
}

// TableName 返回表名
func (SqlReportTemplete) TableName() string {
	return "sql_report_templete"
}
