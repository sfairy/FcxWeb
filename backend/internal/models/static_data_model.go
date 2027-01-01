// Package models —— ISMServer 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（ism.db 完整 DDL）
package models

import (
	"time"

	"gorm.io/gorm"
)

// StaticData 对应表 static_data
type StaticData struct {
	ID                uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt         time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt         time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt         gorm.DeletedAt `gorm:"index"`
	Name              string         `gorm:"column:name;type:varchar;not null"`
	Uuid              string         `gorm:"column:uuid;type:varchar;not null"`
	DataDeviceType    int            `gorm:"column:data_device_type;type:integer;not null"`
	DataType          int            `gorm:"column:data_type;type:integer;not null"`
	DataDefaultValue  string         `gorm:"column:data_default_value;type:varchar;not null"`
	DataUnit          string         `gorm:"column:data_unit;type:varchar;not null"`
	DataDescription   string         `gorm:"column:data_description;type:varchar;not null"`
	ProjectUuid       string         `gorm:"column:project_uuid;type:varchar;not null"`
	DataAlarm         int            `gorm:"column:data_alarm;type:integer"`
	AlarmLevel        int            `gorm:"column:alarm_level;type:integer"`
	AlarmMessage      string         `gorm:"column:alarm_message;type:text"`
	AlarmClearMessage string         `gorm:"column:alarm_clear_message;type:text"`
	IsRecord          int            `gorm:"column:is_record;type:integer"`
	RecordType        int            `gorm:"column:record_type;type:integer"`
	RecordInterval    int            `gorm:"column:record_interval;type:integer"`
	RecordDataCharge  string         `gorm:"column:record_data_charge;type:varchar"`
}

// TableName 返回表名
func (StaticData) TableName() string {
	return "static_data"
}
