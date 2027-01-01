// Package models —— FcxWeb 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（fcxweb.db 完整 DDL）
package models

import (
	"time"

	"gorm.io/gorm"
)

// DeviceRealData 对应表 device_real_data
type DeviceRealData struct {
	ID                   uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt            time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt            time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt            gorm.DeletedAt `gorm:"index"`
	Name                 string         `gorm:"column:name;type:varchar;not null"`
	DeviceName           string         `gorm:"column:device_name;type:varchar;not null"`
	OID                  string         `gorm:"column:oid;type:varchar"`
	Uuid                 string         `gorm:"column:uuid;type:varchar;not null"`
	ProjectUuid          string         `gorm:"column:project_uuid;type:varchar;not null"`
	Auth                 int            `gorm:"column:auth;type:integer;not null"`
	Type                 int            `gorm:"column:type;type:integer;not null"`
	Value                string         `gorm:"column:value;type:varchar;not null"`
	Muid                 string         `gorm:"column:muid;type:varchar;not null"`
	ModelDataUuid        string         `gorm:"column:model_data_uuid;type:varchar;not null"`
	ConversionExpression string         `gorm:"column:conversion_expression;type:varchar"`
	DeviceUuid           string         `gorm:"column:device_uuid;type:varchar;not null"`
	DeviceType           int            `gorm:"column:device_type;type:integer;not null"`
	DataUnit             string         `gorm:"column:data_unit;type:varchar"`
	IsAlarm              int            `gorm:"column:is_alarm;type:integer"`
	AlarmLevel           int            `gorm:"column:alarm_level;type:integer"`
	AlarmMessage         string         `gorm:"column:alarm_message;type:text"`
	AlarmClearMessage    string         `gorm:"column:alarm_clear_message;type:text"`
	IsRecord             int            `gorm:"column:is_record;type:integer"`
	RecordType           int            `gorm:"column:record_type;type:integer"`
	RecordInterval       int            `gorm:"column:record_interval;type:integer"`
	RecordDataCharge     string         `gorm:"column:record_data_charge;type:varchar"`
	AlarmShield          int            `gorm:"column:alarm_shield;type:integer"`
}

// TableName 返回表名
func (DeviceRealData) TableName() string {
	return "device_real_data"
}

// SystemDataModel 对应表 system_data_model
type SystemDataModel struct {
	ID                   uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt            time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt            time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt            gorm.DeletedAt `gorm:"index"`
	Name                 string         `gorm:"column:name;type:varchar;not null"`
	Uuid                 string         `gorm:"column:uuid;type:varchar;not null"`
	Auth                 string         `gorm:"column:auth;type:varchar;not null"`
	Type                 int            `gorm:"column:type;type:integer;not null"`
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
	Value                string         `gorm:"column:value;type:varchar"`
	ProjectUuid          string         `gorm:"column:project_uuid;type:varchar"`
}

// TableName 返回表名
func (SystemDataModel) TableName() string {
	return "system_data_model"
}
