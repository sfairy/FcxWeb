// Package models —— FcxWeb 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（fcxweb.db 完整 DDL）
package models

import (
	"time"

	"gorm.io/gorm"
)

// FinsDevicesDataModel 对应表 fins_devices_data_model
type FinsDevicesDataModel struct {
	ID                   uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt            time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt            time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt            gorm.DeletedAt `gorm:"index"`
	Name                 string         `gorm:"column:name;type:varchar;not null"`
	Area                 string         `gorm:"column:area;type:varchar;not null"`
	EmBank               int            `gorm:"column:em_bank;type:integer;default:0"`
	Address              int            `gorm:"column:address;type:integer;not null"`
	Bit                  int            `gorm:"column:bit;type:integer;default:0"`
	WordCount            int            `gorm:"column:word_count;type:integer;default:1"`
	WordOrder            string         `gorm:"column:word_order;type:varchar;default:low"`
	BytePosition         string         `gorm:"column:byte_position;type:varchar;default:low"`
	Uuid                 string         `gorm:"column:uuid;type:varchar;not null"`
	Auth                 string         `gorm:"column:auth;type:varchar;not null"`
	Type                 string         `gorm:"column:type;type:varchar;not null"`
	Muid                 string         `gorm:"column:muid;type:varchar;not null"`
	ModelType            int            `gorm:"column:model_type;type:integer"`
	StringMaxLength      int            `gorm:"column:string_max_length;type:integer;default:0"`
	IsHaveUnsigned       int            `gorm:"column:is_have_unsigned;type:integer;default:0"`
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
func (FinsDevicesDataModel) TableName() string {
	return "fins_devices_data_model"
}
