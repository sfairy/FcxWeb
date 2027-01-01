// Package models —— ISMServer 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（ism.db 完整 DDL）
package models

import (
	"time"

	"gorm.io/gorm"
)

// CustomData 对应表 custom_data
type CustomData struct {
	ID                   uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt            time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt            time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt            gorm.DeletedAt `gorm:"index"`
	Name                 string         `gorm:"column:name;type:varchar;not null"`
	Uuid                 string         `gorm:"column:uuid;type:varchar;not null"`
	DataType             int            `gorm:"column:data_type;type:integer;not null"`
	DataDefaultValue     string         `gorm:"column:data_default_value;type:varchar;not null"`
	DataDescription      string         `gorm:"column:data_description;type:varchar;not null"`
	ProjectUuid          string         `gorm:"column:project_uuid;type:varchar;not null"`
	DeviceSn             string         `gorm:"column:device_sn;type:varchar"`
	IsDevice             int            `gorm:"column:is_device;type:integer"`
	DataFromName         string         `gorm:"column:data_from_name;type:varchar"`
	DataUuid             string         `gorm:"column:data_uuid;type:varchar"`
	DataUnit             string         `gorm:"column:data_unit;type:varchar"`
	ConversionExpression string         `gorm:"column:conversion_expression;type:varchar"`
	DataAlarm            int            `gorm:"column:data_alarm;type:integer"`
	AlarmLevel           int            `gorm:"column:alarm_level;type:integer"`
	AlarmMessage         string         `gorm:"column:alarm_message;type:text"`
	AlarmClearMessage    string         `gorm:"column:alarm_clear_message;type:text"`
	IsRecord             int            `gorm:"column:is_record;type:integer"`
	RecordType           int            `gorm:"column:record_type;type:integer"`
	RecordInterval       int            `gorm:"column:record_interval;type:integer"`
	RecordDataCharge     string         `gorm:"column:record_data_charge;type:varchar"`
	DeviceType           int            `gorm:"column:device_type;type:integer"`
	SelectDataModelUUid  string         `gorm:"column:select_data_model_u_uid;type:varchar"`
}

// TableName 返回表名
func (CustomData) TableName() string {
	return "custom_data"
}
