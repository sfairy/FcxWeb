// Package models —— FcxWeb 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（fcxweb.db 完整 DDL）
package models

import (
	"time"

	"gorm.io/gorm"
)

// SystemJournal 对应表 system_journal
type SystemJournal struct {
	ID           uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt    time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt    time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt    gorm.DeletedAt `gorm:"index"`
	Content      string         `gorm:"column:content;type:text;not null"`
	Time         time.Time      `gorm:"column:time;type:datetime"`
	JournalType  int            `gorm:"column:journal_type;type:integer;not null"`
	JournalLevel int            `gorm:"column:journal_level;type:integer;not null"`
	Operator     string         `gorm:"column:operator;type:varchar;not null"`
	ProjectUuid  string         `gorm:"column:project_uuid;type:varchar"`
	UserName     string         `gorm:"column:user_name;type:varchar"`
	ClientInfo   string         `gorm:"column:client_info;type:varchar"`
}

// TableName 返回表名
func (SystemJournal) TableName() string {
	return "system_journal"
}
