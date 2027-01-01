// Package models —— ISMServer 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（ism.db 完整 DDL）
package models

import (
	"time"

	"gorm.io/gorm"
)

// AlarmTrigger 对应表 alarm_trigger
type AlarmTrigger struct {
	ID                            uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt                     time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt                     time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt                     gorm.DeletedAt `gorm:"index"`
	Uuid                          string         `gorm:"column:uuid;type:varchar;not null"`
	TriggerName                   string         `gorm:"column:trigger_name;type:varchar;not null"`
	ProjectUuid                   string         `gorm:"column:project_uuid;type:varchar;not null"`
	TriggerDeviceUuid             string         `gorm:"column:trigger_device_uuid;type:varchar"`
	TriggerDeviceName             string         `gorm:"column:trigger_device_name;type:varchar"`
	TriggerDataUuid               string         `gorm:"column:trigger_data_uuid;type:varchar"`
	TriggerDeviceType             int            `gorm:"column:trigger_device_type;type:integer"`
	TriggerDeviceModelUuid        string         `gorm:"column:trigger_device_model_uuid;type:varchar"`
	TriggerModelDataUuid          string         `gorm:"column:trigger_model_data_uuid;type:varchar"`
	TriggerAlarmHideText          string         `gorm:"column:trigger_alarm_hide_text;type:text;not null"`
	TriggerAlarmShowText          string         `gorm:"column:trigger_alarm_show_text;type:text;not null"`
	TriggerCondition              string         `gorm:"column:trigger_condition;type:varchar;not null"`
	TriggerXValue                 string         `gorm:"column:trigger_x_value;type:varchar;not null"`
	TriggerYValue                 string         `gorm:"column:trigger_y_value;type:varchar"`
	TriggerAlarmLevel             int            `gorm:"column:trigger_alarm_level;type:integer;not null"`
	TriggerKeepTime               int            `gorm:"column:trigger_keep_time;type:integer"`
	TriggerLinkDeviceType         int            `gorm:"column:trigger_link_device_type;type:integer"`
	TriggerLinkdeviceModelUuid    string         `gorm:"column:trigger_linkdevice_model_uuid;type:varchar"`
	TriggerLinkModelDataUuid      string         `gorm:"column:trigger_link_model_data_uuid;type:varchar"`
	TriggerLinkageAlarmValue      string         `gorm:"column:trigger_linkage_alarm_value;type:varchar"`
	TriggerLinkageAlarmClearValue string         `gorm:"column:trigger_linkage_alarm_clear_value;type:varchar"`
	TriggerType                   int            `gorm:"column:trigger_type;type:integer"`
}

// TableName 返回表名
func (AlarmTrigger) TableName() string {
	return "alarm_trigger"
}

// DevicesAlarmList 对应表 devices_alarm_list
type DevicesAlarmList struct {
	ID                uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt         time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt         time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt         gorm.DeletedAt `gorm:"index"`
	AlarmName         string         `gorm:"column:alarm_name;type:varchar;not null"`
	DeviceUuid        string         `gorm:"column:device_uuid;type:varchar;not null"`
	ProjectUuid       string         `gorm:"column:project_uuid;type:varchar;not null"`
	DeviceName        string         `gorm:"column:device_name;type:varchar;not null"`
	DataUuid          string         `gorm:"column:data_uuid;type:varchar;not null"`
	ModelDataUuid     string         `gorm:"column:model_data_uuid;type:varchar;not null"`
	HappenTime        time.Time      `gorm:"column:happen_time;type:datetime"`
	ClearTime         time.Time      `gorm:"column:clear_time;type:datetime"`
	KeepTime          float64        `gorm:"column:keep_time;type:double"`
	AlarmMessage      string         `gorm:"column:alarm_message;type:text"`
	AlarmClearMessage string         `gorm:"column:alarm_clear_message;type:text"`
	AlarmLevel        int            `gorm:"column:alarm_level;type:integer"`
}

// TableName 返回表名
func (DevicesAlarmList) TableName() string {
	return "devices_alarm_list"
}
