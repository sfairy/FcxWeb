// Package models —— ISMServer 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（ism.db 完整 DDL）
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
