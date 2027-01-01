// Package models —— FcxWeb 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（fcxweb.db 完整 DDL）
package models

import (
	"time"

	"gorm.io/gorm"
)

// SystemDataTemplete 对应表 system_data_templete
type SystemDataTemplete struct {
	ID              uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt       time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt       time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt       gorm.DeletedAt `gorm:"index"`
	TempleteName    string         `gorm:"column:templete_name;type:varchar;not null"`
	TempleteDes     string         `gorm:"column:templete_des;type:text"`
	ProjectUuid     string         `gorm:"column:project_uuid;type:varchar;not null"`
	TempleteUuid    string         `gorm:"column:templete_uuid;type:varchar;not null"`
	TempleteContent string         `gorm:"column:templete_content;type:longtext"`
	TempleteType    int            `gorm:"column:templete_type;type:integer;not null"`
}

// TableName 返回表名
func (SystemDataTemplete) TableName() string {
	return "system_data_templete"
}
