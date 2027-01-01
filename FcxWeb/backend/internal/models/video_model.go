// Package models —— FcxWeb 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（fcxweb.db 完整 DDL）
package models

import (
	"time"

	"gorm.io/gorm"
)

// ProjectVideoList 对应表 project_video_list
type ProjectVideoList struct {
	ID             uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt      time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt      time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt      gorm.DeletedAt `gorm:"index"`
	Name           string         `gorm:"column:name;type:varchar;not null"`
	Key            string         `gorm:"column:key;type:varchar;not null"`
	Uuid           string         `gorm:"column:uuid;type:varchar;not null"`
	StreamUrl      string         `gorm:"column:stream_url;type:varchar;not null"`
	IP             string         `gorm:"column:ip;type:varchar;not null"`
	User           string         `gorm:"column:user;type:varchar;not null"`
	Password       string         `gorm:"column:password;type:varchar;not null"`
	Port           int            `gorm:"column:port;type:integer;not null"`
	Status         int            `gorm:"column:status;type:integer;not null"`
	ProjectUuid    string         `gorm:"column:project_uuid;type:varchar;not null"`
	IsUsed         int            `gorm:"column:is_used;type:integer;not null"`
	IsRecord       int            `gorm:"column:is_record;type:integer"`
	RecordInter    int            `gorm:"column:record_inter;type:integer"`
	AnalysisModels string         `gorm:"column:analysis_models;type:text"`
	GbCode         string         `gorm:"column:gb_code;type:varchar;not null;default:"`
	GbEnable       int            `gorm:"column:gb_enable;type:integer;not null;default:0"`
	GbCodec        string         `gorm:"column:gb_codec;type:varchar;not null;default:h264"`
}

// TableName 返回表名
func (ProjectVideoList) TableName() string {
	return "project_video_list"
}

// Gb28181Position 对应表 gb28181_position
type Gb28181Position struct {
	ID           uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt    time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt    time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt    gorm.DeletedAt `gorm:"index"`
	DeviceId     string         `gorm:"column:device_id;type:varchar;not null"`
	ChannelId    string         `gorm:"column:channel_id;type:varchar"`
	PositionTime string         `gorm:"column:position_time;type:varchar"`
	Longitude    string         `gorm:"column:longitude;type:varchar"`
	Latitude     string         `gorm:"column:latitude;type:varchar"`
	Speed        string         `gorm:"column:speed;type:varchar"`
	Bearing      string         `gorm:"column:bearing;type:varchar"`
	Altitude     string         `gorm:"column:altitude;type:varchar"`
	HappenTime   time.Time      `gorm:"column:happen_time;type:datetime"`
	ProjectUuid  string         `gorm:"column:project_uuid;type:varchar"`
}

// TableName 返回表名
func (Gb28181Position) TableName() string {
	return "gb28181_position"
}

// Gb28181PtzPosition 对应表 gb28181_ptz_position
type Gb28181PtzPosition struct {
	ID            uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt     time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt     time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt     gorm.DeletedAt `gorm:"index"`
	DeviceId      string         `gorm:"column:device_id;type:varchar;not null"`
	ChannelId     string         `gorm:"column:channel_id;type:varchar"`
	PanAngle      string         `gorm:"column:pan_angle;type:varchar"`
	TiltAngle     string         `gorm:"column:tilt_angle;type:varchar"`
	ZoomMultiple  string         `gorm:"column:zoom_multiple;type:varchar"`
	HorizontalFov string         `gorm:"column:horizontal_fov;type:varchar"`
	VerticalFov   string         `gorm:"column:vertical_fov;type:varchar"`
	ViewDistance  string         `gorm:"column:view_distance;type:varchar"`
	PositionTime  string         `gorm:"column:position_time;type:varchar"`
	Result        string         `gorm:"column:result;type:varchar"`
	Raw           string         `gorm:"column:raw;type:text"`
	HappenTime    time.Time      `gorm:"column:happen_time;type:datetime"`
	ProjectUuid   string         `gorm:"column:project_uuid;type:varchar"`
}

// TableName 返回表名
func (Gb28181PtzPosition) TableName() string {
	return "gb28181_ptz_position"
}
