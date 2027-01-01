// Package models —— FcxWeb 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（fcxweb.db 完整 DDL）
package models

import (
	"time"
)

// Gb28181ChannelAnalysis 对应表 gb28181_channel_analysis
type Gb28181ChannelAnalysis struct {
	ID          uint      `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt   time.Time `gorm:"column:created_at;type:datetime"`
	UpdatedAt   time.Time `gorm:"column:updated_at;type:datetime"`
	ChannelId   string    `gorm:"column:channel_id;type:varchar;not null"`
	DeviceId    string    `gorm:"column:device_id;type:varchar"`
	ChannelName string    `gorm:"column:channel_name;type:varchar"`
	ProjectUuid string    `gorm:"column:project_uuid;type:varchar"`
	Models      string    `gorm:"column:models;type:text"`
	Enabled     bool      `gorm:"column:enabled;type:numeric;not null;default:0"`
}

// TableName 返回表名
func (Gb28181ChannelAnalysis) TableName() string {
	return "gb28181_channel_analysis"
}
