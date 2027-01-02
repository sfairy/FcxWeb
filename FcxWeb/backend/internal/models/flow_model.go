// Package models —— FcxWeb 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（fcxweb.db 完整 DDL）
package models

import (
	"time"

	"gorm.io/gorm"
)

// DevicesHistoryDataList 对应表 devices_history_data_list
type DevicesHistoryDataList struct {
	ID               uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt        time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt        time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt        gorm.DeletedAt `gorm:"index"`
	DataName         string         `gorm:"column:data_name;type:varchar;not null"`
	DeviceUuid       string         `gorm:"column:device_uuid;type:varchar;not null"`
	ProjectUuid      string         `gorm:"column:project_uuid;type:varchar;not null"`
	DeviceName       string         `gorm:"column:device_name;type:varchar;not null"`
	DataUuid         string         `gorm:"column:data_uuid;type:varchar;not null"`
	ModelDataUuid    string         `gorm:"column:model_data_uuid;type:varchar;not null"`
	RecordTime       time.Time      `gorm:"column:record_time;type:datetime"`
	DataUnit         string         `gorm:"column:data_unit;type:varchar"`
	DataValue        string         `gorm:"column:data_value;type:varchar;not null"`
	RecordInterval   int            `gorm:"column:record_interval;type:integer"`
	RecordType       int            `gorm:"column:record_type;type:integer"`
	RecordDataCharge string         `gorm:"column:record_data_charge;type:varchar"`
	DeliveryId       string         `gorm:"column:delivery_id;type:char(32);uniqueIndex:idx_devices_history_data_list_delivery_id"`
	RecordDataTimely string         `gorm:"column:record_data_timely;type:varchar"`
}

// TableName 返回表名
func (DevicesHistoryDataList) TableName() string {
	return "devices_history_data_list"
}

// FlowDefinition 对应表 flow_definition
type FlowDefinition struct {
	ID            uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt     time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt     time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt     gorm.DeletedAt `gorm:"index"`
	FlowUuid      string         `gorm:"column:flow_uuid;type:varchar;not null"`
	ProjectUuid   string         `gorm:"column:project_uuid;type:varchar;not null"`
	Name          string         `gorm:"column:name;type:varchar;not null"`
	Description   string         `gorm:"column:description;type:varchar"`
	Status        int            `gorm:"column:status;type:integer;not null;default:0"`
	Version       int            `gorm:"column:version;type:integer;not null;default:0"`
	DraftJson     string         `gorm:"column:draft_json;type:longtext;not null"`
	PublishedJson string         `gorm:"column:published_json;type:longtext"`
	PublishedAt   time.Time      `gorm:"column:published_at;type:datetime"`
}

// TableName 返回表名
func (FlowDefinition) TableName() string {
	return "flow_definition"
}
