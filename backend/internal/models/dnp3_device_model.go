// Package models —— ISMServer 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（ism.db 完整 DDL）
package models

import (
	"time"

	"gorm.io/gorm"
)

// Dnp3DevicesDataModel 对应表 dnp3_devices_data_model
type Dnp3DevicesDataModel struct {
	ID                   uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt            time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt            time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt            gorm.DeletedAt `gorm:"index"`
	Name                 string         `gorm:"column:name;type:varchar;not null"`
	Uuid                 string         `gorm:"column:uuid;type:varchar;not null"`
	Muid                 string         `gorm:"column:muid;type:varchar;not null"`
	ModelType            int            `gorm:"column:model_type;type:integer"`
	PointType            string         `gorm:"column:point_type;type:varchar;not null"`
	Dnp3Group            int            `gorm:"column:dnp3_group;type:integer;not null"`
	Variation            int            `gorm:"column:variation;type:integer;not null"`
	PointIndex           int            `gorm:"column:point_index;type:integer;not null"`
	Class                int            `gorm:"column:class;type:integer;not null;default:0"`
	Auth                 string         `gorm:"column:auth;type:varchar;not null"`
	Type                 string         `gorm:"column:type;type:varchar;not null"`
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
}

// TableName 返回表名
func (Dnp3DevicesDataModel) TableName() string {
	return "dnp3_devices_data_model"
}
