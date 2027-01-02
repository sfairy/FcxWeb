// Package models —— FcxWeb 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（fcxweb.db 完整 DDL）
package models

import (
	"time"

	"gorm.io/gorm"
)

// DataRecipeExecution 对应表 data_recipe_execution
type DataRecipeExecution struct {
	ID            uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt     time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt     time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt     gorm.DeletedAt `gorm:"index"`
	ExecutionUuid string         `gorm:"column:execution_uuid;type:varchar;not null"`
	RecipeUuid    string         `gorm:"column:recipe_uuid;type:varchar;not null"`
	VersionUuid   string         `gorm:"column:version_uuid;type:varchar;not null"`
	ProjectUuid   string         `gorm:"column:project_uuid;type:varchar;not null"`
	Status        int            `gorm:"column:status;type:integer;not null"`
	Total         int            `gorm:"column:total;type:integer;not null"`
	Succeeded     int            `gorm:"column:succeeded;type:integer;not null"`
	Failed        int            `gorm:"column:failed;type:integer;not null"`
	ErrorMessage  string         `gorm:"column:error_message;type:varchar"`
	StartedAt     time.Time      `gorm:"column:started_at;type:datetime"`
	FinishedAt    time.Time      `gorm:"column:finished_at;type:datetime"`
	TriggeredBy   string         `gorm:"column:triggered_by;type:varchar"`
	BatchNo       string         `gorm:"column:batch_no;type:varchar"`
	PrevHash      string         `gorm:"column:prev_hash;type:varchar"`
	Hash          string         `gorm:"column:hash;type:varchar"`
}

// TableName 返回表名
func (DataRecipeExecution) TableName() string {
	return "data_recipe_execution"
}

// DataRecipeExecutionItem 对应表 data_recipe_execution_item
type DataRecipeExecutionItem struct {
	ID            uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt     time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt     time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt     gorm.DeletedAt `gorm:"index"`
	ExecutionUuid string         `gorm:"column:execution_uuid;type:varchar;not null"`
	ItemIndex     int            `gorm:"column:item_index;type:integer;not null"`
	DeviceKey     string         `gorm:"column:device_key;type:varchar;not null"`
	PointKey      string         `gorm:"column:point_key;type:varchar;not null"`
	DeviceName    string         `gorm:"column:device_name;type:varchar"`
	DataName      string         `gorm:"column:data_name;type:varchar"`
	Value         string         `gorm:"column:value;type:text"`
	ActualValue   string         `gorm:"column:actual_value;type:text"`
	Verified      bool           `gorm:"column:verified;type:numeric;not null;default:0"`
	Success       bool           `gorm:"column:success;type:numeric;not null"`
	Attempts      int            `gorm:"column:attempts;type:integer;not null"`
	ErrorMessage  string         `gorm:"column:error_message;type:varchar"`
}

// TableName 返回表名
func (DataRecipeExecutionItem) TableName() string {
	return "data_recipe_execution_item"
}

// DataRecipeApproval 对应表 data_recipe_approval
type DataRecipeApproval struct {
	ID           uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt    time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt    time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt    gorm.DeletedAt `gorm:"index"`
	ApprovalUuid string         `gorm:"column:approval_uuid;type:varchar;not null"`
	RecipeUuid   string         `gorm:"column:recipe_uuid;type:varchar;not null"`
	VersionUuid  string         `gorm:"column:version_uuid;type:varchar;not null"`
	ProjectUuid  string         `gorm:"column:project_uuid;type:varchar;not null"`
	Decision     int            `gorm:"column:decision;type:integer;not null"`
	ApprovedBy   string         `gorm:"column:approved_by;type:varchar"`
	Comment      string         `gorm:"column:comment;type:varchar"`
	ContentHash  string         `gorm:"column:content_hash;type:varchar"`
	DecidedAt    time.Time      `gorm:"column:decided_at;type:datetime"`
}

// TableName 返回表名
func (DataRecipeApproval) TableName() string {
	return "data_recipe_approval"
}

// DataRecipeSchedule 对应表 data_recipe_schedule
type DataRecipeSchedule struct {
	ID             uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt      time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt      time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt      gorm.DeletedAt `gorm:"index"`
	ScheduleUuid   string         `gorm:"column:schedule_uuid;type:varchar;not null"`
	RecipeUuid     string         `gorm:"column:recipe_uuid;type:varchar;not null"`
	ProjectUuid    string         `gorm:"column:project_uuid;type:varchar;not null"`
	Name           string         `gorm:"column:name;type:varchar"`
	CronExpression string         `gorm:"column:cron_expression;type:varchar;not null"`
	BatchNo        string         `gorm:"column:batch_no;type:varchar"`
	Enabled        bool           `gorm:"column:enabled;type:numeric;not null;default:1"`
	LastRunAt      time.Time      `gorm:"column:last_run_at;type:datetime"`
	CreatedBy      string         `gorm:"column:created_by;type:varchar"`
}

// TableName 返回表名
func (DataRecipeSchedule) TableName() string {
	return "data_recipe_schedule"
}

// DataRecipe 对应表 data_recipe
type DataRecipe struct {
	ID                   uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt            time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt            time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt            gorm.DeletedAt `gorm:"index"`
	RecipeUuid           string         `gorm:"column:recipe_uuid;type:varchar;not null"`
	ProjectUuid          string         `gorm:"column:project_uuid;type:varchar;not null"`
	Name                 string         `gorm:"column:name;type:varchar;not null"`
	Description          string         `gorm:"column:description;type:varchar"`
	Status               int            `gorm:"column:status;type:integer;not null;default:0"`
	PublishedVersion     string         `gorm:"column:published_version;type:varchar;not null;default:''"`
	PublishedVersionUuid string         `gorm:"column:published_version_uuid;type:varchar"`
	DraftJson            string         `gorm:"column:draft_json;type:longtext;not null"`
	RequireApproval      bool           `gorm:"column:require_approval;type:numeric;not null;default:0"`
	ApprovalStatus       int            `gorm:"column:approval_status;type:integer;not null;default:0"`
	RecipeNo             string         `gorm:"column:recipe_no;type:varchar;not null;default:''"`
}

// TableName 返回表名
func (DataRecipe) TableName() string {
	return "data_recipe"
}

// DataRecipeVersion 对应表 data_recipe_version
type DataRecipeVersion struct {
	ID          uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt   time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt   time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt   gorm.DeletedAt `gorm:"index"`
	VersionUuid string         `gorm:"column:version_uuid;type:varchar;not null"`
	RecipeUuid  string         `gorm:"column:recipe_uuid;type:varchar;not null"`
	ProjectUuid string         `gorm:"column:project_uuid;type:varchar;not null"`
	Version     string         `gorm:"column:version;type:varchar;not null"`
	StopOnError bool           `gorm:"column:stop_on_error;type:numeric;not null;default:1"`
	ItemsJson   string         `gorm:"column:items_json;type:longtext;not null"`
	PublishedBy string         `gorm:"column:published_by;type:varchar"`
	PublishedAt time.Time      `gorm:"column:published_at;type:datetime"`
}

// TableName 返回表名
func (DataRecipeVersion) TableName() string {
	return "data_recipe_version"
}
