// Package models —— ISMServer 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（ism.db 完整 DDL）
package models

import (
	"time"

	"gorm.io/gorm"
)

// SystemDataInterface 对应表 system_data_interface
type SystemDataInterface struct {
	ID                uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt         time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt         time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt         gorm.DeletedAt `gorm:"index"`
	InterfaceName     string         `gorm:"column:interface_name;type:varchar;not null"`
	ProjectUuid       string         `gorm:"column:project_uuid;type:varchar;not null"`
	InterfaceUuid     string         `gorm:"column:interface_uuid;type:varchar;not null"`
	InterfaceType     int            `gorm:"column:interface_type;type:integer"`
	InterfaceDataUuid string         `gorm:"column:interface_data_uuid;type:longtext"`
	InterfaceStatus   int            `gorm:"column:interface_status;type:integer"`
	InterfaceContent  string         `gorm:"column:interface_content;type:longtext"`
}

// TableName 返回表名
func (SystemDataInterface) TableName() string {
	return "system_data_interface"
}
