// Package models —— ISMServer 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（ism.db 完整 DDL）
package models

import (
	"time"

	"gorm.io/gorm"
)

// SimS7DataModel 对应表 sim_s7_data_model
type SimS7DataModel struct {
	ID                   uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt            time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt            time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt            gorm.DeletedAt `gorm:"index"`
	Name                 string         `gorm:"column:name;type:varchar;not null"`
	DataFromType         int            `gorm:"column:data_from_type;type:integer;not null"`
	DbIndex              int            `gorm:"column:db_index;type:integer;not null"`
	DbOffset             string         `gorm:"column:db_offset;type:varchar;not null"`
	Uuid                 string         `gorm:"column:uuid;type:varchar;not null"`
	Auth                 string         `gorm:"column:auth;type:varchar;not null"`
	Type                 string         `gorm:"column:type;type:varchar;not null"`
	Muid                 string         `gorm:"column:muid;type:varchar;not null"`
	ModelType            int            `gorm:"column:model_type;type:integer"`
	StringMaxLength      int            `gorm:"column:string_max_length;type:integer"`
	IsHaveUnsigned       int            `gorm:"column:is_have_unsigned;type:integer"`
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
	Description          string         `gorm:"column:description;type:text"`
	FloatAccuracy        string         `gorm:"column:float_accuracy;type:varchar"`
}

// TableName 返回表名
func (SimS7DataModel) TableName() string {
	return "sim_s7_data_model"
}
