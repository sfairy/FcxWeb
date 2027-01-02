// Package models —— FcxWeb 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（fcxweb.db 完整 DDL）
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
	AccessToken string         `gorm:"column:access_token;type:varchar" json:"-"`
	TokenHash   string         `gorm:"column:token_hash;type:varchar(128)" json:"-"`
	Name        string         `gorm:"column:name;type:varchar(128)" json:"name"`
	Scopes      string         `gorm:"column:scopes;type:varchar(500)" json:"scopes"`
	ExpiresAt   *time.Time     `gorm:"column:expires_at;type:datetime" json:"expires_at"`
	RevokedAt   *time.Time     `gorm:"column:revoked_at;type:datetime" json:"revoked_at"`
	LastUsedAt  *time.Time     `gorm:"column:last_used_at;type:datetime" json:"last_used_at"`
	AdminUuid   string         `gorm:"column:admin_uuid;type:varchar" json:"admin_uuid"`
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
	Username              string         `gorm:"column:username;type:varchar;not null" json:"username"`
	Password              string         `gorm:"column:password;type:varchar;not null" json:"-"`
	Name                  string         `gorm:"column:name;type:varchar" json:"name"`
	Phone                 string         `gorm:"column:phone;type:varchar" json:"phone"`
	Email                 string         `gorm:"column:email;type:varchar" json:"email"`
	Avatar                string         `gorm:"column:avatar;type:varchar" json:"avatar"`
	Job                   string         `gorm:"column:job;type:varchar" json:"job"`
	Profile               string         `gorm:"column:profile;type:varchar" json:"profile"`
	Role                  string         `gorm:"column:role;type:varchar" json:"role"`
	Uuid                  string         `gorm:"column:uuid;type:varchar" json:"uuid"`
	AdminUuid             string         `gorm:"column:admin_uuid;type:varchar" json:"admin_uuid"`
	ProjectUuid           string         `gorm:"column:project_uuid;type:varchar;not null" json:"project_uuid"`
	DeviceBindEnabled     bool           `gorm:"column:device_bind_enabled;type:numeric;not null;default:0" json:"device_bind_enabled"`
	DeviceCertFingerprint string         `gorm:"column:device_cert_fingerprint;type:varchar" json:"-"`
	DeviceCertSerial      string         `gorm:"column:device_cert_serial;type:varchar" json:"-"`
	DeviceCertExpiresAt   time.Time      `gorm:"column:device_cert_expires_at;type:datetime" json:"-"`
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
	Username              string         `gorm:"column:username;type:varchar;not null" json:"username"`
	Password              string         `gorm:"column:password;type:varchar;not null" json:"-"`
	Name                  string         `gorm:"column:name;type:varchar" json:"name"`
	Phone                 string         `gorm:"column:phone;type:varchar" json:"phone"`
	Email                 string         `gorm:"column:email;type:varchar" json:"email"`
	Avatar                string         `gorm:"column:avatar;type:varchar" json:"avatar"`
	Job                   string         `gorm:"column:job;type:varchar" json:"job"`
	Profile               string         `gorm:"column:profile;type:varchar" json:"profile"`
	Role                  string         `gorm:"column:role;type:varchar" json:"role"`
	Uuid                  string         `gorm:"column:uuid;type:varchar" json:"uuid"`
	DeviceBindEnabled     bool           `gorm:"column:device_bind_enabled;type:numeric;not null;default:0" json:"device_bind_enabled"`
	DeviceCertFingerprint string         `gorm:"column:device_cert_fingerprint;type:varchar" json:"-"`
	DeviceCertSerial      string         `gorm:"column:device_cert_serial;type:varchar" json:"-"`
	DeviceCertExpiresAt   time.Time      `gorm:"column:device_cert_expires_at;type:datetime" json:"-"`
	CredentialVersion     int            `gorm:"column:credential_version;type:integer;not null;default:1" json:"credential_version"`
	MustChangePassword    bool           `gorm:"column:must_change_password;type:numeric;not null;default:0" json:"must_change_password"`
	Disabled              bool           `gorm:"column:disabled;type:numeric;not null;default:0" json:"disabled"`
	FailedLoginCount      int            `gorm:"column:failed_login_count;type:integer;not null;default:0" json:"-"`
	LockedUntil           *time.Time     `gorm:"column:locked_until;type:datetime" json:"locked_until"`
	LastLoginAt           *time.Time     `gorm:"column:last_login_at;type:datetime" json:"last_login_at"`
}

// TableName 返回表名
func (User) TableName() string {
	return "user"
}
