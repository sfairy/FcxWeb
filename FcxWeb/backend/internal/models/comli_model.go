// Package models —— FcxWeb 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（fcxweb.db 完整 DDL）
package models

import (
	"time"

	"gorm.io/gorm"
)

// ComliDevicesDataModel 对应表 comli_devices_data_model
type ComliDevicesDataModel struct {
	ID                   uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt            time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt            time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt            gorm.DeletedAt `gorm:"index"`
	Name                 string         `gorm:"column:name;type:varchar;not null"`
	Station              int            `gorm:"column:station;type:integer;not null"`
	Area                 int            `gorm:"column:area;type:integer;not null"`
	Address              int            `gorm:"column:address;type:integer;not null"`
	Bit                  int            `gorm:"column:bit;type:integer;default:0"`
	Type                 string         `gorm:"column:type;type:varchar;not null"`
	Endian               string         `gorm:"column:endian;type:varchar"`
	StringLength         int            `gorm:"column:string_length;type:integer;default:0"`
	StringMode           string         `gorm:"column:string_mode;type:varchar"`
	Uuid                 string         `gorm:"column:uuid;type:varchar;not null"`
	Auth                 string         `gorm:"column:auth;type:varchar;not null"`
	Muid                 string         `gorm:"column:muid;type:varchar;not null"`
	ModelType            int            `gorm:"column:model_type;type:integer"`
	DataUnit             string         `gorm:"column:data_unit;type:varchar"`
	ConversionExpression string         `gorm:"column:conversion_expression;type:varchar"`
	IsAlarm              int            `gorm:"column:is_alarm;type:integer;default:0"`
	AlarmLevel           int            `gorm:"column:alarm_level;type:integer;default:0"`
	AlarmMessage         string         `gorm:"column:alarm_message;type:text"`
	AlarmClearMessage    string         `gorm:"column:alarm_clear_message;type:text"`
	IsRecord             int            `gorm:"column:is_record;type:integer;default:0"`
	RecordType           int            `gorm:"column:record_type;type:integer;default:0"`
	RecordInterval       int            `gorm:"column:record_interval;type:integer;default:0"`
	RecordDataCharge     string         `gorm:"column:record_data_charge;type:varchar"`
	Description          string         `gorm:"column:description;type:text"`
}

// TableName 返回表名
func (ComliDevicesDataModel) TableName() string {
	return "comli_devices_data_model"
}
