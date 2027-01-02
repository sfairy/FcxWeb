package models

import (
	"time"

	"gorm.io/gorm"
)

// ScriptRun FcxWebScript 执行记录表 script_run。
type ScriptRun struct {
	ID          uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt   time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt   time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt   gorm.DeletedAt `gorm:"index"`
	RunUuid     string         `gorm:"column:run_uuid;type:varchar;not null"`
	ScriptUuid  string         `gorm:"column:script_uuid;type:varchar"`
	ProjectUuid string         `gorm:"column:project_uuid;type:varchar"`
	ScriptName  string         `gorm:"column:script_name;type:varchar"`
	ScriptType  int            `gorm:"column:script_type;type:integer"`
	TriggerType string         `gorm:"column:trigger_type;type:varchar"`
	ActorUuid   string         `gorm:"column:actor_uuid;type:varchar"`
	Status      string         `gorm:"column:status;type:varchar;not null"`
	Params      string         `gorm:"column:params;type:text"`
	Result      string         `gorm:"column:result;type:text"`
	Logs        string         `gorm:"column:logs;type:text"`
	Error       string         `gorm:"column:error;type:text"`
	StartedAt   time.Time      `gorm:"column:started_at;type:datetime"`
	FinishedAt  time.Time      `gorm:"column:finished_at;type:datetime"`
	DurationMs  int64          `gorm:"column:duration_ms;type:integer"`
}

// TableName 返回表名
func (ScriptRun) TableName() string {
	return "script_run"
}
