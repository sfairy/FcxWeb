// Package models —— FcxWeb 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（fcxweb.db 完整 DDL）
package models

import (
	"time"

	"gorm.io/gorm"
)

// ReportTemplete 对应表 report_templete
type ReportTemplete struct {
	ID           uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt    time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt    time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt    gorm.DeletedAt `gorm:"index"`
	Name         string         `gorm:"column:name;type:varchar"`
	Describe     string         `gorm:"column:describe;type:varchar"`
	Uuid         string         `gorm:"column:uuid;type:varchar"`
	ProjectUuid  string         `gorm:"column:project_uuid;type:varchar"`
	DeviceUuids  string         `gorm:"column:device_uuids;type:varchar"`
	TimeGe       int            `gorm:"column:time_ge;type:integer"`
	Period       int            `gorm:"column:period;type:integer"`
	TempletePath string         `gorm:"column:templete_path;type:varchar"`
}

// TableName 返回表名
func (ReportTemplete) TableName() string {
	return "report_templete"
}
