// Package models —— ISMServer 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（ism.db 完整 DDL）
package models

import (
	"time"

	"gorm.io/gorm"
)

// ModbusTcpDataPushModel 对应表 modbus_tcp_data_push_model
type ModbusTcpDataPushModel struct {
	ID              uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt       time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt       time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt       gorm.DeletedAt `gorm:"index"`
	Name            string         `gorm:"column:name;type:varchar;not null"`
	Uuid            string         `gorm:"column:uuid;type:varchar;not null"`
	RegisterAddress int            `gorm:"column:register_address;type:integer;not null"`
	FunctionCode    int            `gorm:"column:function_code;type:integer;not null"`
	Type            string         `gorm:"column:type;type:varchar;not null"`
	ByteOrder       string         `gorm:"column:byte_order;type:varchar"`
	Muid            string         `gorm:"column:muid;type:varchar;not null"`
	Description     string         `gorm:"column:description;type:text;not null"`
	BandData        string         `gorm:"column:band_data;type:varchar;not null"`
}

// TableName 返回表名
func (ModbusTcpDataPushModel) TableName() string {
	return "modbus_tcp_data_push_model"
}
