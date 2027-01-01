// Package models —— FcxWeb 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（fcxweb.db 完整 DDL）
package models

import (
	"time"

	"gorm.io/gorm"
)

// ReportQueryScheme 对应表 report_query_scheme
type ReportQueryScheme struct {
	ID          uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt   time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt   time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt   gorm.DeletedAt `gorm:"index"`
	Uuid        string         `gorm:"column:uuid;type:varchar;not null"`
	ProjectUuid string         `gorm:"column:project_uuid;type:varchar;not null"`
	UserUuid    string         `gorm:"column:user_uuid;type:varchar"`
	Name        string         `gorm:"column:name;type:varchar;not null"`
	ReportType  string         `gorm:"column:report_type;type:varchar;not null"`
	DeviceList  string         `gorm:"column:device_list;type:text"`
	DataList    string         `gorm:"column:data_list;type:text"`
	DateType    string         `gorm:"column:date_type;type:varchar"`
}

// TableName 返回表名
func (ReportQueryScheme) TableName() string {
	return "report_query_scheme"
}
