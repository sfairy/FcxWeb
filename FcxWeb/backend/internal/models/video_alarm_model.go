// Package models —— FcxWeb 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（fcxweb.db 完整 DDL）
package models

import (
	"time"

	"gorm.io/gorm"
)

// VideoAlarmRecords 对应表 video_alarm_records
type VideoAlarmRecords struct {
	ID            uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt     time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt     time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt     gorm.DeletedAt `gorm:"index"`
	AlarmName     string         `gorm:"column:alarm_name;type:varchar;not null"`
	DeviceUuid    string         `gorm:"column:device_uuid;type:varchar;not null"`
	ProjectUuid   string         `gorm:"column:project_uuid;type:varchar;not null"`
	DeviceName    string         `gorm:"column:device_name;type:varchar;not null"`
	DataUuid      string         `gorm:"column:data_uuid;type:varchar;not null"`
	ModelDataUuid string         `gorm:"column:model_data_uuid;type:varchar;not null"`
	HappenTime    time.Time      `gorm:"column:happen_time;type:datetime"`
	AlarmLevel    int            `gorm:"column:alarm_level;type:integer;not null"`
	AlarmMessage  string         `gorm:"column:alarm_message;type:text;not null"`
	ImagePath     string         `gorm:"column:image_path;type:varchar"`
}

// TableName 返回表名
func (VideoAlarmRecords) TableName() string {
	return "video_alarm_records"
}

// Gb28181AlarmEvent 对应表 gb28181_alarm_event
type Gb28181AlarmEvent struct {
	ID               uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt        time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt        time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt        gorm.DeletedAt `gorm:"index"`
	DeviceId         string         `gorm:"column:device_id;type:varchar;not null"`
	ChannelId        string         `gorm:"column:channel_id;type:varchar;not null"`
	AlarmPriority    int            `gorm:"column:alarm_priority;type:integer"`
	AlarmMethod      string         `gorm:"column:alarm_method;type:varchar"`
	AlarmTime        string         `gorm:"column:alarm_time;type:varchar"`
	AlarmDescription string         `gorm:"column:alarm_description;type:text"`
	AlarmType        string         `gorm:"column:alarm_type;type:varchar"`
	Longitude        string         `gorm:"column:longitude;type:varchar"`
	Latitude         string         `gorm:"column:latitude;type:varchar"`
	HappenTime       time.Time      `gorm:"column:happen_time;type:datetime"`
	ProjectUuid      string         `gorm:"column:project_uuid;type:varchar"`
	Processed        int            `gorm:"column:processed;type:integer;default:0"`
	ProcessedAt      time.Time      `gorm:"column:processed_at;type:datetime"`
	NotifyStatus     string         `gorm:"column:notify_status;type:varchar"`
}

// TableName 返回表名
func (Gb28181AlarmEvent) TableName() string {
	return "gb28181_alarm_event"
}
