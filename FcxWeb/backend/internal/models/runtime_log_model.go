// Package models —— FcxWeb 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（fcxweb.db 完整 DDL）
package models

import (
	"time"

	"gorm.io/gorm"
)

// RuntimeLogEvent 对应表 runtime_log_event
type RuntimeLogEvent struct {
	ID              uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt       time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt       time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt       gorm.DeletedAt `gorm:"index"`
	Fingerprint     string         `gorm:"column:fingerprint;type:text;not null"`
	Level           string         `gorm:"column:level;type:text;not null"`
	Module          string         `gorm:"column:module;type:text;not null"`
	EventCode       string         `gorm:"column:event_code;type:text;not null"`
	Message         string         `gorm:"column:message;type:text;not null"`
	ProjectUuid     string         `gorm:"column:project_uuid;type:text"`
	DeviceUuid      string         `gorm:"column:device_uuid;type:text"`
	DeviceName      string         `gorm:"column:device_name;type:text"`
	RemoteAddress   string         `gorm:"column:remote_address;type:text"`
	ErrorDetail     string         `gorm:"column:error_detail;type:text"`
	ContextJson     string         `gorm:"column:context_json;type:text"`
	FirstSeenAt     time.Time      `gorm:"column:first_seen_at;type:datetime"`
	LastSeenAt      time.Time      `gorm:"column:last_seen_at;type:datetime"`
	ResolvedAt      time.Time      `gorm:"column:resolved_at;type:datetime"`
	OccurrenceCount int            `gorm:"column:occurrence_count;type:integer;not null;default:1"`
	Status          string         `gorm:"column:status;type:text;not null"`
}

// TableName 返回表名
func (RuntimeLogEvent) TableName() string {
	return "runtime_log_event"
}
