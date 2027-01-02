// Package models 定义 FcxWeb-Store 的 GORM 数据模型（用户后台 / 管理员后台双区共享）。
package models

import "time"

// User 对应 users 表：is_admin 为管理员标记，is_active 为启用状态。
type User struct {
	Uuid               string     `gorm:"primaryKey;size:36" json:"uuid"`
	Name               string     `gorm:"size:128;not null" json:"name"`
	Email              string     `gorm:"size:255" json:"email"`
	PasswordHash       string     `gorm:"size:255;not null" json:"-"`
	IsAdmin            bool       `gorm:"not null;default:false" json:"isAdmin"`
	IsActive           bool       `gorm:"not null;default:true" json:"isActive"`
	IsAdminSession     bool       `gorm:"-" json:"isAdminSession"`
	MustChangePassword bool       `gorm:"not null;default:false" json:"mustChangePassword"`
	FailedLoginCount   int        `gorm:"not null;default:0" json:"-"`
	LockedUntil        *time.Time `json:"-"`
	LastLoginAt        *time.Time `json:"lastLoginAt,omitempty"`
	CodeCount          int        `gorm:"not null;default:0" json:"codeCount"`
	LicenseCount       int        `gorm:"not null;default:0" json:"licenseCount"`
	CreatedAt          time.Time  `json:"createdAt"`
	UpdatedAt          time.Time  `json:"updatedAt"`
}

// TableName 指定 users 表名。
func (User) TableName() string { return "users" }

// UserSession 对应 user_sessions 表：数据库仅保存随机 Cookie 令牌的 SHA-256 哈希。
type UserSession struct {
	IDHash         string    `gorm:"primaryKey;size:64" json:"-"`
	UserUUID       string    `gorm:"index;size:36;not null" json:"-"`
	IsAdminSession bool      `gorm:"not null;default:false" json:"isAdminSession"`
	ExpiresAt      time.Time `gorm:"index" json:"-"`
	LastSeenAt     time.Time `json:"-"`
	IP             string    `gorm:"size:64" json:"-"`
	UserAgent      string    `gorm:"size:512" json:"-"`
	CreatedAt      time.Time `json:"-"`
}

// TableName 指定 user_sessions 表名。
func (UserSession) TableName() string { return "user_sessions" }

// SystemAuthCode 对应 system_auth_codes 表。
type SystemAuthCode struct {
	ID                uint      `gorm:"primaryKey" json:"id"`
	UserUuid          string    `gorm:"index;size:36;not null" json:"userUuid"`
	Code              string    `gorm:"size:128;index;not null" json:"code"`
	Project           string    `gorm:"size:255" json:"project"`
	AuthCode          string    `gorm:"type:text;not null" json:"authCode"`
	IsAuthLimit       int       `gorm:"not null;default:0" json:"isAuthLimit"`
	AuthorizationDays int       `gorm:"not null;default:0" json:"authorizationDays"`
	CreatedAt         time.Time `json:"createTime"`
	UpdatedAt         time.Time `json:"updateTime"`
}

// TableName 指定 system_auth_codes 表名。
func (SystemAuthCode) TableName() string { return "system_auth_codes" }

// CompanyLicense 对应 company_licenses 表（每个用户一行 OEM 品牌与授权 JSON）。
type CompanyLicense struct {
	ID                uint      `gorm:"primaryKey" json:"id"`
	UserUUID          string    `gorm:"uniqueIndex;size:36;not null" json:"userUuid"`
	AuthSecretContent string    `gorm:"type:text" json:"authSecretContent"`
	AuthSecretKey     string    `gorm:"type:text" json:"authSecretKey"`
	AuthCode          string    `gorm:"type:text" json:"authCode"`
	SystemName        string    `gorm:"size:255" json:"systemName"`
	SystemUrl         string    `gorm:"size:512" json:"systemUrl"`
	SystemDynamicUrl  string    `gorm:"size:512" json:"systemDynamicUrl"`
	SystemAPPName     string    `gorm:"size:255" json:"systemAPPName"`
	SystemCompany     string    `gorm:"size:255" json:"systemCompany"`
	Copyright         string    `gorm:"type:text" json:"copyright"`
	SystemLogo        string    `gorm:"type:text" json:"systemLogo"`
	SystemLoginBg     string    `gorm:"type:text" json:"systemLoginBg"`
	SystemBg          string    `gorm:"type:text" json:"systemBg"`
	CreatedAt         time.Time `json:"CreatedAt"`
	UpdatedAt         time.Time `json:"UpdatedAt"`
}

// TableName 指定 company_licenses 表名。
func (CompanyLicense) TableName() string { return "company_licenses" }

// AuditLog 审计日志。
type AuditLog struct {
	ID         uint      `gorm:"primaryKey" json:"ID"`
	ActorUUID  string    `gorm:"index;size:36" json:"actorUuid"`
	Action     string    `gorm:"index;size:128;not null" json:"action"`
	TargetUUID string    `gorm:"index;size:36" json:"targetUuid"`
	Detail     string    `gorm:"type:text" json:"detail"`
	IP         string    `gorm:"size:64" json:"ip"`
	CreatedAt  time.Time `gorm:"index" json:"created_at"`
}

// TableName 指定 audit_logs 表名。
func (AuditLog) TableName() string { return "audit_logs" }

// StoreSetting 商店全局设置（如注册开关与欢迎码）。
type StoreSetting struct {
	Key       string    `gorm:"primaryKey;size:128" json:"key"`
	Value     string    `gorm:"type:text" json:"value"`
	UpdatedAt time.Time `json:"updatedAt"`
}

// TableName 指定 store_settings 表名。
func (StoreSetting) TableName() string { return "store_settings" }
