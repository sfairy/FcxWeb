// Package models —— ISMServer 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（ism.db 完整 DDL）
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
