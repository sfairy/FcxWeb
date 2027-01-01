// Package models —— ISMServer 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（ism.db 完整 DDL）
package models

import (
	"time"

	"gorm.io/gorm"
)

// Iec104DataPushModel 对应表 iec104_data_push_model
type Iec104DataPushModel struct {
	ID                         uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt                  time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt                  time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt                  gorm.DeletedAt `gorm:"index"`
	Name                       string         `gorm:"column:name;type:varchar;not null"`
	DataCategory               int            `gorm:"column:data_category;type:integer;not null"`
	DataCategoryYaoKongType    int            `gorm:"column:data_category_yao_kong_type;type:integer;not null"`
	DataCategoryYaoTiaoType    int            `gorm:"column:data_category_yao_tiao_type;type:integer;not null"`
	DataCategoryYaoTiaoGuiYiEd int            `gorm:"column:data_category_yao_tiao_gui_yi_ed;type:integer;not null"`
	DataPoint                  int            `gorm:"column:data_point;type:integer;not null"`
	Uuid                       string         `gorm:"column:uuid;type:varchar;not null"`
	Type                       string         `gorm:"column:type;type:varchar;not null"`
	BandData                   string         `gorm:"column:band_data;type:varchar;not null"`
	Muid                       string         `gorm:"column:muid;type:varchar;not null"`
	Description                string         `gorm:"column:description;type:text;not null"`
}

// TableName 返回表名
func (Iec104DataPushModel) TableName() string {
	return "iec104_data_push_model"
}
