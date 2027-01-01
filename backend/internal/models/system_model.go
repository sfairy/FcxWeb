// Package models —— FcxWeb 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（fcxweb.db 完整 DDL）
package models

import (
	"time"

	"gorm.io/gorm"
)

// MonitorList 对应表 monitor_list
type MonitorList struct {
	ID                  uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt           time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt           time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt           gorm.DeletedAt `gorm:"index"`
	SID                 int            `gorm:"column:sid;type:integer;not null"`
	PID                 int            `gorm:"column:pid;type:integer;not null"`
	Name                string         `gorm:"column:name;type:varchar;not null"`
	Type                int            `gorm:"column:type;type:integer;not null"`
	Timeout             int            `gorm:"column:timeout;type:integer;not null;default:5"`
	ProjectUuid         string         `gorm:"column:project_uuid;type:varchar;not null"`
	Interval            int            `gorm:"column:interval;type:integer;not null;default:5"`
	FailedTimes         int            `gorm:"column:failed_times;type:integer;not null;default:5"`
	Described           string         `gorm:"column:described;type:varchar"`
	DeviceType          int            `gorm:"column:device_type;type:integer"`
	Muid                string         `gorm:"column:muid;type:varchar"`
	ConfigurationUid    string         `gorm:"column:configuration_uid;type:varchar"`
	PageUuid            string         `gorm:"column:page_uuid;type:varchar"`
	Uuid                string         `gorm:"column:uuid;type:varchar"`
	ExtraData           string         `gorm:"column:extra_data;type:text"`
	Status              int            `gorm:"column:status;type:integer;not null;default:0"`
	Latitude            string         `gorm:"column:latitude;type:varchar"`
	Longitude           string         `gorm:"column:longitude;type:varchar"`
	IsEnable            int            `gorm:"column:is_enable;type:integer;not null;default:1"`
	OfflineClear        int            `gorm:"column:offline_clear;type:integer;not null;default:0"`
	OfflineDefaultValue string         `gorm:"column:offline_default_value;type:varchar"`
}

// TableName 返回表名
func (MonitorList) TableName() string {
	return "monitor_list"
}

// OutConnectList 对应表 out_connect_list
type OutConnectList struct {
	ID               uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt        time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt        time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt        gorm.DeletedAt `gorm:"index"`
	Uuid             string         `gorm:"column:uuid;type:varchar"`
	OutConnectName   string         `gorm:"column:out_connect_name;type:varchar;not null"`
	IpAddress        string         `gorm:"column:ip_address;type:varchar;not null"`
	ProjectUuid      string         `gorm:"column:project_uuid;type:varchar;not null"`
	ConnectPort      int            `gorm:"column:connect_port;type:integer;not null"`
	PingOutTime      int            `gorm:"column:ping_out_time;type:integer;not null"`
	PingHeart        int            `gorm:"column:ping_heart;type:integer;not null"`
	PingOutTimeCount int            `gorm:"column:ping_out_time_count;type:integer;not null"`
	IsEnable         int            `gorm:"column:is_enable;type:integer;not null"`
	PushTime         int            `gorm:"column:push_time;type:integer;not null"`
}

// TableName 返回表名
func (OutConnectList) TableName() string {
	return "out_connect_list"
}

// RedundancyHeartbeat 对应表 redundancy_heartbeat
type RedundancyHeartbeat struct {
	ID        uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt gorm.DeletedAt `gorm:"index"`
	NodeId    string         `gorm:"column:node_id;type:varchar;not null"`
	Role      string         `gorm:"column:role;type:varchar;not null"`
	LastBeat  time.Time      `gorm:"column:last_beat;type:datetime"`
}

// TableName 返回表名
func (RedundancyHeartbeat) TableName() string {
	return "redundancy_heartbeat"
}

// RolesList 对应表 roles_list
type RolesList struct {
	ID               uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt        time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt        time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt        gorm.DeletedAt `gorm:"index"`
	RoleName         string         `gorm:"column:role_name;type:varchar;not null"`
	RoleId           string         `gorm:"column:role_id;type:varchar;not null"`
	Permission       string         `gorm:"column:permission;type:text;not null"`
	Description      string         `gorm:"column:description;type:varchar"`
	MenuPermission   string         `gorm:"column:menu_permission;type:text"`
	DevicePermission string         `gorm:"column:device_permission;type:text"`
}

// TableName 返回表名
func (RolesList) TableName() string {
	return "roles_list"
}
