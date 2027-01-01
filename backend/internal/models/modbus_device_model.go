// Package models —— ISMServer 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（ism.db 完整 DDL）
package models

import (
	"time"

	"gorm.io/gorm"
)

// ModbusDevicesDataModel 对应表 modbus_devices_data_model
type ModbusDevicesDataModel struct {
	ID                   uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt            time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt            time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt            gorm.DeletedAt `gorm:"index"`
	Name                 string         `gorm:"column:name;type:varchar;not null"`
	RegisterAddress      int            `gorm:"column:register_address;type:integer;not null"`
	RegisterGroupUuid    string         `gorm:"column:register_group_uuid;type:varchar;not null"`
	Uuid                 string         `gorm:"column:uuid;type:varchar;not null"`
	Auth                 string         `gorm:"column:auth;type:varchar;not null"`
	Type                 string         `gorm:"column:type;type:varchar;not null"`
	ByteOrder            string         `gorm:"column:byte_order;type:varchar"`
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
	RecordDataTimely     string         `gorm:"column:record_data_timely;type:varchar"`
}

// TableName 返回表名
func (ModbusDevicesDataModel) TableName() string {
	return "modbus_devices_data_model"
}

// ModbusDevicesRegisterGroup 对应表 modbus_devices_register_group
type ModbusDevicesRegisterGroup struct {
	ID            uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt     time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt     time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt     gorm.DeletedAt `gorm:"index"`
	Name          string         `gorm:"column:name;type:varchar;not null"`
	Muid          string         `gorm:"column:muid;type:varchar;not null"`
	Uuid          string         `gorm:"column:uuid;type:varchar;not null"`
	Function      int            `gorm:"column:function;type:integer;not null"`
	RegisterStart int            `gorm:"column:register_start;type:integer;not null"`
	RegisterCount string         `gorm:"column:register_count;type:varchar;not null"`
}

// TableName 返回表名
func (ModbusDevicesRegisterGroup) TableName() string {
	return "modbus_devices_register_group"
}
