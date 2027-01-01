// Package models —— ISMServer 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（ism.db 完整 DDL）
package models

import (
	"time"

	"gorm.io/gorm"
)

// UserApiAccessToken 对应表 user_api_access_token
type UserApiAccessToken struct {
	ID          uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt   time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt   time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt   gorm.DeletedAt `gorm:"index"`
	Uuid        string         `gorm:"column:uuid;type:varchar"`
	AccessToken string         `gorm:"column:access_token;type:varchar"`
	AdminUuid   string         `gorm:"column:admin_uuid;type:varchar"`
}

// TableName 返回表名
func (UserApiAccessToken) TableName() string {
	return "user_api_access_token"
}

// ProjectUser 对应表 project_user
type ProjectUser struct {
	ID                    uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt             time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt             time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt             gorm.DeletedAt `gorm:"index"`
	Username              string         `gorm:"column:username;type:varchar;not null"`
	Password              string         `gorm:"column:password;type:varchar;not null"`
	Name                  string         `gorm:"column:name;type:varchar"`
	Phone                 string         `gorm:"column:phone;type:varchar"`
	Email                 string         `gorm:"column:email;type:varchar"`
	Avatar                string         `gorm:"column:avatar;type:varchar"`
	Job                   string         `gorm:"column:job;type:varchar"`
	Profile               string         `gorm:"column:profile;type:varchar"`
	Role                  string         `gorm:"column:role;type:varchar"`
	Uuid                  string         `gorm:"column:uuid;type:varchar"`
	AdminUuid             string         `gorm:"column:admin_uuid;type:varchar"`
	ProjectUuid           string         `gorm:"column:project_uuid;type:varchar;not null"`
	DeviceBindEnabled     bool           `gorm:"column:device_bind_enabled;type:numeric;not null;default:0"`
	DeviceCertFingerprint string         `gorm:"column:device_cert_fingerprint;type:varchar"`
	DeviceCertSerial      string         `gorm:"column:device_cert_serial;type:varchar"`
	DeviceCertExpiresAt   time.Time      `gorm:"column:device_cert_expires_at;type:datetime"`
}

// TableName 返回表名
func (ProjectUser) TableName() string {
	return "project_user"
}

// User 对应表 user
type User struct {
	ID                    uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt             time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt             time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt             gorm.DeletedAt `gorm:"index"`
	Username              string         `gorm:"column:username;type:varchar;not null"`
	Password              string         `gorm:"column:password;type:varchar;not null"`
	Name                  string         `gorm:"column:name;type:varchar"`
	Phone                 string         `gorm:"column:phone;type:varchar"`
	Email                 string         `gorm:"column:email;type:varchar"`
	Avatar                string         `gorm:"column:avatar;type:varchar"`
	Job                   string         `gorm:"column:job;type:varchar"`
	Profile               string         `gorm:"column:profile;type:varchar"`
	Role                  string         `gorm:"column:role;type:varchar"`
	Uuid                  string         `gorm:"column:uuid;type:varchar"`
	DeviceBindEnabled     bool           `gorm:"column:device_bind_enabled;type:numeric;not null;default:0"`
	DeviceCertFingerprint string         `gorm:"column:device_cert_fingerprint;type:varchar"`
	DeviceCertSerial      string         `gorm:"column:device_cert_serial;type:varchar"`
	DeviceCertExpiresAt   time.Time      `gorm:"column:device_cert_expires_at;type:datetime"`
}

// TableName 返回表名
func (User) TableName() string {
	return "user"
}
