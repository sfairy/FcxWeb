// Package models —— ISMServer 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（ism.db 完整 DDL）
package models

import (
	"time"

	"gorm.io/gorm"
)

// CustomReportDataSource 对应表 custom_report_data_source
type CustomReportDataSource struct {
	ID          uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt   time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt   time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt   gorm.DeletedAt `gorm:"index"`
	Uuid        string         `gorm:"column:uuid;type:varchar;not null"`
	ProjectUuid string         `gorm:"column:project_uuid;type:varchar;not null"`
	Name        string         `gorm:"column:name;type:varchar;not null"`
	Driver      string         `gorm:"column:driver;type:varchar;not null"`
	Host        string         `gorm:"column:host;type:varchar"`
	Port        string         `gorm:"column:port;type:varchar"`
	Database    string         `gorm:"column:database;type:varchar"`
	Schema      string         `gorm:"column:schema;type:varchar"`
	Username    string         `gorm:"column:username;type:varchar"`
	Password    string         `gorm:"column:password;type:text"`
	FilePath    string         `gorm:"column:file_path;type:varchar"`
	Enabled     bool           `gorm:"column:enabled;type:numeric;not null;default:1"`
	Version     string         `gorm:"column:version;type:varchar"`
}

// TableName 返回表名
func (CustomReportDataSource) TableName() string {
	return "custom_report_data_source"
}

// CustomReportGroup 对应表 custom_report_group
type CustomReportGroup struct {
	ID          uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt   time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt   time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt   gorm.DeletedAt `gorm:"index"`
	Uuid        string         `gorm:"column:uuid;type:varchar;not null"`
	ProjectUuid string         `gorm:"column:project_uuid;type:varchar;not null"`
	ParentUuid  string         `gorm:"column:parent_uuid;type:varchar"`
	Name        string         `gorm:"column:name;type:varchar;not null"`
	SortOrder   int            `gorm:"column:sort_order;type:integer;not null;default:0"`
	IsRoot      bool           `gorm:"column:is_root;type:numeric;not null;default:0"`
}

// TableName 返回表名
func (CustomReportGroup) TableName() string {
	return "custom_report_group"
}

// CustomReportEvent 对应表 custom_report_event
type CustomReportEvent struct {
	ID               uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt        time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt        time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt        gorm.DeletedAt `gorm:"index"`
	Uuid             string         `gorm:"column:uuid;type:varchar;not null"`
	ProjectUuid      string         `gorm:"column:project_uuid;type:varchar;not null"`
	OwnerUuid        string         `gorm:"column:owner_uuid;type:varchar"`
	TemplateUuid     string         `gorm:"column:template_uuid;type:varchar;not null"`
	Name             string         `gorm:"column:name;type:varchar;not null"`
	EventType        string         `gorm:"column:event_type;type:varchar;not null"`
	CronExpression   string         `gorm:"column:cron_expression;type:varchar"`
	TimeZone         string         `gorm:"column:time_zone;type:varchar"`
	IntervalSeconds  int            `gorm:"column:interval_seconds;type:integer;not null;default:0"`
	Enabled          bool           `gorm:"column:enabled;type:numeric;not null;default:1"`
	PublishedVersion int            `gorm:"column:published_version;type:integer;not null;default:0"`
	OutputFormats    string         `gorm:"column:output_formats;type:text"`
	Recipients       string         `gorm:"column:recipients;type:text"`
	Config           string         `gorm:"column:config;type:text"`
	LastRunAt        time.Time      `gorm:"column:last_run_at;type:datetime"`
}

// TableName 返回表名
func (CustomReportEvent) TableName() string {
	return "custom_report_event"
}

// CustomReportRun 对应表 custom_report_run
type CustomReportRun struct {
	ID               uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt        time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt        time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt        gorm.DeletedAt `gorm:"index"`
	Uuid             string         `gorm:"column:uuid;type:varchar;not null"`
	ProjectUuid      string         `gorm:"column:project_uuid;type:varchar;not null"`
	TemplateUuid     string         `gorm:"column:template_uuid;type:varchar;not null"`
	EventUuid        string         `gorm:"column:event_uuid;type:varchar"`
	OwnerUuid        string         `gorm:"column:owner_uuid;type:varchar"`
	PublishedVersion int            `gorm:"column:published_version;type:integer;not null;default:0"`
	Status           string         `gorm:"column:status;type:varchar;not null"`
	StartedAt        time.Time      `gorm:"column:started_at;type:datetime"`
	FinishedAt       time.Time      `gorm:"column:finished_at;type:datetime"`
	DurationMs       int            `gorm:"column:duration_ms;type:integer"`
	Rows             int            `gorm:"column:rows;type:integer"`
	OutputFormat     string         `gorm:"column:output_format;type:varchar"`
	OutputPath       string         `gorm:"column:output_path;type:varchar"`
	OutputArchived   bool           `gorm:"column:output_archived;type:numeric;not null;default:0"`
	Parameters       string         `gorm:"column:parameters;type:text"`
	Error            string         `gorm:"column:error;type:text"`
}

// TableName 返回表名
func (CustomReportRun) TableName() string {
	return "custom_report_run"
}

// CustomReportRetention 对应表 custom_report_retention
type CustomReportRetention struct {
	ID             uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt      time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt      time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt      gorm.DeletedAt `gorm:"index"`
	ProjectUuid    string         `gorm:"column:project_uuid;type:varchar;not null"`
	OutputDays     int            `gorm:"column:output_days;type:integer;not null;default:30"`
	RunDays        int            `gorm:"column:run_days;type:integer;not null;default:90"`
	FillDays       int            `gorm:"column:fill_days;type:integer;not null;default:90"`
	ArchiveEnabled bool           `gorm:"column:archive_enabled;type:numeric;not null;default:0"`
	ArchivePath    string         `gorm:"column:archive_path;type:varchar"`
}

// TableName 返回表名
func (CustomReportRetention) TableName() string {
	return "custom_report_retention"
}

// CustomReportFillRecord 对应表 custom_report_fill_record
type CustomReportFillRecord struct {
	ID           uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt    time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt    time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt    gorm.DeletedAt `gorm:"index"`
	Uuid         string         `gorm:"column:uuid;type:varchar;not null"`
	ProjectUuid  string         `gorm:"column:project_uuid;type:varchar;not null"`
	EventUuid    string         `gorm:"column:event_uuid;type:varchar;not null"`
	RecordKey    string         `gorm:"column:record_key;type:varchar;not null"`
	TemplateUuid string         `gorm:"column:template_uuid;type:varchar;not null"`
	RunUuid      string         `gorm:"column:run_uuid;type:varchar;not null"`
	FilledAt     time.Time      `gorm:"column:filled_at;type:datetime"`
	RecordTime   time.Time      `gorm:"column:record_time;type:datetime"`
	DeviceUuid   string         `gorm:"column:device_uuid;type:varchar"`
	DataUuid     string         `gorm:"column:data_uuid;type:varchar"`
	RowIndex     int            `gorm:"column:row_index;type:integer;not null;default:0"`
	Payload      string         `gorm:"column:payload;type:text;not null"`
}

// TableName 返回表名
func (CustomReportFillRecord) TableName() string {
	return "custom_report_fill_record"
}

// CustomReportTemplate 对应表 custom_report_template
type CustomReportTemplate struct {
	ID               uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt        time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt        time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt        gorm.DeletedAt `gorm:"index"`
	Uuid             string         `gorm:"column:uuid;type:varchar;not null"`
	ProjectUuid      string         `gorm:"column:project_uuid;type:varchar;not null"`
	OwnerUuid        string         `gorm:"column:owner_uuid;type:varchar"`
	Name             string         `gorm:"column:name;type:varchar;not null"`
	Description      string         `gorm:"column:description;type:varchar"`
	Status           string         `gorm:"column:status;type:varchar;not null;default:draft"`
	Version          int            `gorm:"column:version;type:integer;not null;default:1"`
	Schema           string         `gorm:"column:schema;type:mediumtext;not null"`
	GroupUuid        string         `gorm:"column:group_uuid;type:varchar"`
	PublishedVersion int            `gorm:"column:published_version;type:integer;not null;default:0"`
}

// TableName 返回表名
func (CustomReportTemplate) TableName() string {
	return "custom_report_template"
}

// CustomReportTemplateVersion 对应表 custom_report_template_version
type CustomReportTemplateVersion struct {
	ID           uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt    time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt    time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt    gorm.DeletedAt `gorm:"index"`
	Uuid         string         `gorm:"column:uuid;type:varchar;not null"`
	TemplateUuid string         `gorm:"column:template_uuid;type:varchar;not null"`
	ProjectUuid  string         `gorm:"column:project_uuid;type:varchar;not null"`
	Version      int            `gorm:"column:version;type:integer;not null"`
	Schema       string         `gorm:"column:schema;type:mediumtext;not null"`
	PublishedBy  string         `gorm:"column:published_by;type:varchar"`
	PublishedAt  time.Time      `gorm:"column:published_at;type:datetime"`
}

// TableName 返回表名
func (CustomReportTemplateVersion) TableName() string {
	return "custom_report_template_version"
}
