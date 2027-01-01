// Package models —— FcxWeb 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（fcxweb.db 完整 DDL）
package models

import (
	"time"

	"gorm.io/gorm"
)

// MaintenancePlan 对应表 maintenance_plan
type MaintenancePlan struct {
	ID                   uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt            time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt            time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt            gorm.DeletedAt `gorm:"index"`
	Uuid                 string         `gorm:"column:uuid;type:varchar;not null"`
	ProjectUuid          string         `gorm:"column:project_uuid;type:varchar;not null"`
	DeviceUuid           string         `gorm:"column:device_uuid;type:varchar"`
	DeviceName           string         `gorm:"column:device_name;type:varchar"`
	DeviceUuids          string         `gorm:"column:device_uuids;type:text"`
	DeviceNames          string         `gorm:"column:device_names;type:text"`
	TargetType           string         `gorm:"column:target_type;type:varchar;default:device_list"`
	TargetUuid           string         `gorm:"column:target_uuid;type:varchar"`
	TargetName           string         `gorm:"column:target_name;type:varchar"`
	ArchiveUuid          string         `gorm:"column:archive_uuid;type:varchar"`
	ArchiveName          string         `gorm:"column:archive_name;type:varchar"`
	Title                string         `gorm:"column:title;type:varchar;not null"`
	WarrantyValue        int            `gorm:"column:warranty_value;type:integer;default:0"`
	WarrantyUnit         string         `gorm:"column:warranty_unit;type:varchar;default:day"`
	CycleValue           int            `gorm:"column:cycle_value;type:integer;default:0"`
	CycleUnit            string         `gorm:"column:cycle_unit;type:varchar;default:day"`
	CycleType            string         `gorm:"column:cycle_type;type:varchar"`
	StartDate            string         `gorm:"column:start_date;type:varchar"`
	NextDate             string         `gorm:"column:next_date;type:varchar"`
	LastReminderDate     string         `gorm:"column:last_reminder_date;type:varchar"`
	StopOnExpire         bool           `gorm:"column:stop_on_expire;type:numeric;default:1"`
	DispatchAdvanceValue int            `gorm:"column:dispatch_advance_value;type:integer;default:1"`
	DispatchAdvanceUnit  string         `gorm:"column:dispatch_advance_unit;type:varchar;default:day"`
	Remark               string         `gorm:"column:remark;type:text"`
	Status               string         `gorm:"column:status;type:varchar;default:active"`
}

// TableName 返回表名
func (MaintenancePlan) TableName() string {
	return "maintenance_plan"
}

// MaintenanceWorkOrder 对应表 maintenance_work_order
type MaintenanceWorkOrder struct {
	ID             uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt      time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt      time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt      gorm.DeletedAt `gorm:"index"`
	Uuid           string         `gorm:"column:uuid;type:varchar;not null"`
	ProjectUuid    string         `gorm:"column:project_uuid;type:varchar;not null"`
	RepairUuid     string         `gorm:"column:repair_uuid;type:varchar"`
	PlanUuid       string         `gorm:"column:plan_uuid;type:varchar"`
	ScheduledDate  string         `gorm:"column:scheduled_date;type:varchar"`
	Source         string         `gorm:"column:source;type:varchar;default:repair"`
	DeviceUuid     string         `gorm:"column:device_uuid;type:varchar"`
	DeviceName     string         `gorm:"column:device_name;type:varchar"`
	Title          string         `gorm:"column:title;type:varchar;not null"`
	Description    string         `gorm:"column:description;type:text"`
	DispatcherUuid string         `gorm:"column:dispatcher_uuid;type:varchar"`
	DispatcherName string         `gorm:"column:dispatcher_name;type:varchar"`
	AssigneeUuid   string         `gorm:"column:assignee_uuid;type:varchar"`
	AssigneeName   string         `gorm:"column:assignee_name;type:varchar"`
	Status         string         `gorm:"column:status;type:varchar;default:assigned"`
	Remark         string         `gorm:"column:remark;type:text"`
}

// TableName 返回表名
func (MaintenanceWorkOrder) TableName() string {
	return "maintenance_work_order"
}

// MaintenanceDispatchRecord 对应表 maintenance_dispatch_record
type MaintenanceDispatchRecord struct {
	ID            uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt     time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt     time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt     gorm.DeletedAt `gorm:"index"`
	Uuid          string         `gorm:"column:uuid;type:varchar;not null"`
	DispatchKey   string         `gorm:"column:dispatch_key;type:varchar;not null"`
	ProjectUuid   string         `gorm:"column:project_uuid;type:varchar;not null"`
	PlanUuid      string         `gorm:"column:plan_uuid;type:varchar;not null"`
	ScheduledDate string         `gorm:"column:scheduled_date;type:varchar;not null"`
	DeviceUuid    string         `gorm:"column:device_uuid;type:varchar"`
	OrderUuid     string         `gorm:"column:order_uuid;type:varchar"`
}

// TableName 返回表名
func (MaintenanceDispatchRecord) TableName() string {
	return "maintenance_dispatch_record"
}

// MaintenanceDeviceArchive 对应表 maintenance_device_archive
type MaintenanceDeviceArchive struct {
	ID           uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt    time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt    time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt    gorm.DeletedAt `gorm:"index"`
	Uuid         string         `gorm:"column:uuid;type:varchar;not null"`
	ProjectUuid  string         `gorm:"column:project_uuid;type:varchar;not null"`
	DeviceUuid   string         `gorm:"column:device_uuid;type:varchar"`
	DeviceName   string         `gorm:"column:device_name;type:varchar;not null"`
	Manufacturer string         `gorm:"column:manufacturer;type:varchar"`
	ModelName    string         `gorm:"column:model_name;type:varchar"`
	SerialNumber string         `gorm:"column:serial_number;type:varchar"`
	InstallDate  string         `gorm:"column:install_date;type:varchar"`
	ExpireDate   string         `gorm:"column:expire_date;type:varchar"`
	Remark       string         `gorm:"column:remark;type:text"`
	Status       string         `gorm:"column:status;type:varchar;default:active"`
}

// TableName 返回表名
func (MaintenanceDeviceArchive) TableName() string {
	return "maintenance_device_archive"
}

// MaintenanceWorkOrderAlarm 对应表 maintenance_work_order_alarm
type MaintenanceWorkOrderAlarm struct {
	ID            uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt     time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt     time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt     gorm.DeletedAt `gorm:"index"`
	Uuid          string         `gorm:"column:uuid;type:varchar;not null"`
	ProjectUuid   string         `gorm:"column:project_uuid;type:varchar;not null"`
	WorkOrderUuid string         `gorm:"column:work_order_uuid;type:varchar;not null"`
	AlarmId       int            `gorm:"column:alarm_id;type:integer;not null"`
	AlarmName     string         `gorm:"column:alarm_name;type:varchar"`
	AlarmMessage  string         `gorm:"column:alarm_message;type:text"`
	AlarmLevel    int            `gorm:"column:alarm_level;type:integer"`
	HappenTime    time.Time      `gorm:"column:happen_time;type:datetime"`
}

// TableName 返回表名
func (MaintenanceWorkOrderAlarm) TableName() string {
	return "maintenance_work_order_alarm"
}

// MaintenanceRepairRequest 对应表 maintenance_repair_request
type MaintenanceRepairRequest struct {
	ID            uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt     time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt     time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt     gorm.DeletedAt `gorm:"index"`
	Uuid          string         `gorm:"column:uuid;type:varchar;not null"`
	ProjectUuid   string         `gorm:"column:project_uuid;type:varchar;not null"`
	TargetType    string         `gorm:"column:target_type;type:varchar;default:device_list"`
	TargetUuid    string         `gorm:"column:target_uuid;type:varchar"`
	TargetName    string         `gorm:"column:target_name;type:varchar"`
	ArchiveUuid   string         `gorm:"column:archive_uuid;type:varchar"`
	ArchiveName   string         `gorm:"column:archive_name;type:varchar"`
	DeviceUuid    string         `gorm:"column:device_uuid;type:varchar"`
	DeviceName    string         `gorm:"column:device_name;type:varchar"`
	DeviceUuids   string         `gorm:"column:device_uuids;type:text"`
	DeviceNames   string         `gorm:"column:device_names;type:text"`
	Title         string         `gorm:"column:title;type:varchar;not null"`
	Description   string         `gorm:"column:description;type:text"`
	Images        string         `gorm:"column:images;type:longtext"`
	Priority      string         `gorm:"column:priority;type:varchar"`
	Status        string         `gorm:"column:status;type:varchar;default:pending"`
	ReporterUuid  string         `gorm:"column:reporter_uuid;type:varchar"`
	ReporterName  string         `gorm:"column:reporter_name;type:varchar"`
	WorkOrderUuid string         `gorm:"column:work_order_uuid;type:varchar"`
	AlarmId       int            `gorm:"column:alarm_id;type:integer"`
}

// TableName 返回表名
func (MaintenanceRepairRequest) TableName() string {
	return "maintenance_repair_request"
}
