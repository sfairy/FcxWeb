// Package models —— FcxWeb 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（fcxweb.db 完整 DDL）
package models

import (
	"time"

	"gorm.io/gorm"
)

// Iec61850DevicesDataModel 对应表 iec61850_devices_data_model
type Iec61850DevicesDataModel struct {
	ID                   uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt            time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt            time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt            gorm.DeletedAt `gorm:"index"`
	Name                 string         `gorm:"column:name;type:varchar;not null"`
	Nodeid               string         `gorm:"column:nodeid;type:varchar;not null"`
	Uuid                 string         `gorm:"column:uuid;type:varchar;not null"`
	Auth                 string         `gorm:"column:auth;type:varchar;not null"`
	Type                 string         `gorm:"column:type;type:varchar;not null"`
	FunType              string         `gorm:"column:fun_type;type:varchar;not null"`
	Muid                 string         `gorm:"column:muid;type:varchar;not null"`
	ModelType            int            `gorm:"column:model_type;type:integer"`
	DataUnit             string         `gorm:"column:data_unit;type:varchar"`
	ConversionExpression string         `gorm:"column:conversion_expression;type:varchar"`
	IsAlarm              int            `gorm:"column:is_alarm;type:integer"`
	AlarmLevel           int            `gorm:"column:alarm_level;type:integer"`
	AlarmMessage         string         `gorm:"column:alarm_message;type:text"`
	AlarmClearMessage    string         `gorm:"column:alarm_clear_message;type:text"`
	IsRecord             int            `gorm:"column:is_record;type:integer"`
	RecordType           int            `gorm:"column:record_type;type:integer"`
	RecordInterval       int            `gorm:"column:record_interval;type:integer"`
	RecordDataCharge     string         `gorm:"column:record_data_charge;type:varchar"`
	FloatAccuracy        string         `gorm:"column:float_accuracy;type:varchar"`
	Description          string         `gorm:"column:description;type:text"`
}

// TableName 返回表名
func (Iec61850DevicesDataModel) TableName() string {
	return "iec61850_devices_data_model"
}
