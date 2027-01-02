// Package models —— FcxWeb 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（fcxweb.db 完整 DDL）
package models

import (
	"time"

	"gorm.io/gorm"
)

// TaskPlanList 对应表 task_plan_list
type TaskPlanList struct {
	ID                    uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt             time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt             time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt             gorm.DeletedAt `gorm:"index"`
	TaskUuid              string         `gorm:"column:task_uuid;type:varchar;not null"`
	ProjectUuid           string         `gorm:"column:project_uuid;type:varchar;not null"`
	TaskName              string         `gorm:"column:task_name;type:varchar;not null"`
	TaskContent           int            `gorm:"column:task_content;type:integer;not null"`
	Description           string         `gorm:"column:description;type:varchar;not null"`
	CronExpression        string         `gorm:"column:cron_expression;type:varchar;not null"`
	Status                int            `gorm:"column:status;type:integer;not null"`
	IsNotify              int            `gorm:"column:is_notify;type:integer;not null"`
	ExecuteTimes          int            `gorm:"column:execute_times;type:integer"`
	KeepHistoryDay        int            `gorm:"column:keep_history_day;type:integer"`
	SetDeviceList         string         `gorm:"column:set_device_list;type:text"`
	ReportTempleteList    string         `gorm:"column:report_templete_list;type:text"`
	PrevTime              time.Time      `gorm:"column:prev_time;type:datetime"`
	ScriptList            string         `gorm:"column:script_list;type:text"`
	MaxDirSize            int            `gorm:"column:max_dir_size;type:integer"`
	MinFileAge            int            `gorm:"column:min_file_age;type:integer"`
	SqlReportTempleteList string         `gorm:"column:sql_report_templete_list;type:text"`
	TaskType              int            `gorm:"column:task_type;type:integer"`
}

// TableName 返回表名
func (TaskPlanList) TableName() string {
	return "task_plan_list"
}

// TaskPlanRun 任务计划执行记录表 task_plan_run：
// 记录每次调度/手动执行的触发方式、执行者、状态、耗时与错误。
type TaskPlanRun struct {
	ID          uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt   time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt   time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt   gorm.DeletedAt `gorm:"index"`
	RunUuid     string         `gorm:"column:run_uuid;type:varchar;not null"`
	TaskUuid    string         `gorm:"column:task_uuid;type:varchar;not null"`
	ProjectUuid string         `gorm:"column:project_uuid;type:varchar"`
	TaskName    string         `gorm:"column:task_name;type:varchar"`
	TriggerType string         `gorm:"column:trigger_type;type:varchar"`
	ActorUuid   string         `gorm:"column:actor_uuid;type:varchar"`
	Status      string         `gorm:"column:status;type:varchar;not null"`
	Error       string         `gorm:"column:error;type:text"`
	StartedAt   time.Time      `gorm:"column:started_at;type:datetime"`
	FinishedAt  time.Time      `gorm:"column:finished_at;type:datetime"`
	DurationMs  int64          `gorm:"column:duration_ms;type:integer"`
}

// TableName 返回表名
func (TaskPlanRun) TableName() string {
	return "task_plan_run"
}

// TaskPlanLease 任务计划多实例执行租约锁表 task_plan_lease。
type TaskPlanLease struct {
	ID          uint      `gorm:"primaryKey;column:id;type:integer"`
	TaskUuid    string    `gorm:"column:task_uuid;type:varchar;uniqueIndex;not null"`
	Owner       string    `gorm:"column:owner;type:varchar"`
	LockedUntil time.Time `gorm:"column:locked_until;type:datetime"`
	UpdatedAt   time.Time `gorm:"column:updated_at;type:datetime"`
}

// TableName 返回表名
func (TaskPlanLease) TableName() string {
	return "task_plan_lease"
}
