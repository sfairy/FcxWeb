// Package models —— FcxWeb 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（fcxweb.db 完整 DDL）
package models

import (
	"time"

	"gorm.io/gorm"
)

// AlarmNotice 对应表 alarm_notice
type AlarmNotice struct {
	ID                uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt         time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt         time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt         gorm.DeletedAt `gorm:"index"`
	Uuid              string         `gorm:"column:uuid;type:varchar;not null"`
	AlarmNoticeType   string         `gorm:"column:alarm_notice_type;type:varchar;not null"`
	AlarmNoticeParams string         `gorm:"column:alarm_notice_params;type:text;not null"`
	ProjectUuid       string         `gorm:"column:project_uuid;type:varchar;not null"`
}

// TableName 返回表名
func (AlarmNotice) TableName() string {
	return "alarm_notice"
}

// AlarmNotifyOutbox 报警通知 outbox 队列：每条待发送通知记录通道、目标、
// 渲染模板、重试次数、最后错误与状态，发送失败按指数退避重试。
type AlarmNotifyOutbox struct {
	ID           uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt    time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt    time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt    gorm.DeletedAt `gorm:"index"`
	Uuid         string         `gorm:"column:uuid;type:varchar;not null"`
	ProjectUuid  string         `gorm:"column:project_uuid;type:varchar;not null"`
	AlarmUuid    string         `gorm:"column:alarm_uuid;type:varchar"`
	Channel      string         `gorm:"column:channel;type:varchar;not null"`
	Target       string         `gorm:"column:target;type:varchar"`
	Template     string         `gorm:"column:template;type:text"`
	Payload      string         `gorm:"column:payload;type:text"`
	RetryCount   int            `gorm:"column:retry_count;type:integer;default:0"`
	MaxRetry     int            `gorm:"column:max_retry;type:integer;default:3"`
	LastError    string         `gorm:"column:last_error;type:text"`
	Status       string         `gorm:"column:status;type:varchar;not null"`
	NextRetryAt  time.Time      `gorm:"column:next_retry_at;type:datetime"`
	SentAt       time.Time      `gorm:"column:sent_at;type:datetime"`
	Cleared      bool           `gorm:"column:cleared;type:integer"`
	AtMobiles    string         `gorm:"column:at_mobiles;type:varchar"`
	ScriptName   string         `gorm:"column:script_name;type:varchar"`
	AlarmMessage string         `gorm:"column:alarm_message;type:text"`
	TemplateVars string         `gorm:"column:template_vars;type:text"`
}

// TableName 返回表名
func (AlarmNotifyOutbox) TableName() string {
	return "alarm_notify_outbox"
}
