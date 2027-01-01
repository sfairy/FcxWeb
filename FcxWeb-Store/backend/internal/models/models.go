// Package models 定义 FcxWeb-Store 的 GORM 数据模型。
package models

import "time"

// User 对应 users 表。
type User struct {
	Uuid         string    `gorm:"primaryKey;size:36" json:"Uuid"`
	Name         string    `gorm:"uniqueIndex;size:128;not null" json:"name"`
	Email        string    `gorm:"size:255" json:"email"`
	PasswordHash string    `gorm:"size:255;not null" json:"-"`
	CodeCount    int       `gorm:"not null;default:0" json:"CodeCount"`
	LicenseCount int       `gorm:"not null;default:0" json:"LicenseCount"`
	CreatedAt    time.Time `json:"CreatedAt"`
}

// TableName 指定 users 表名。
func (User) TableName() string { return "users" }

// SystemAuthCode 对应 system_auth_codes 表。
type SystemAuthCode struct {
	ID                uint      `gorm:"primaryKey" json:"ID"`
	UserUuid          string    `gorm:"index;size:36;not null" json:"-"`
	Code              string    `gorm:"size:128;index;not null" json:"Code"`
	Project           string    `gorm:"size:255" json:"Project"`
	AuthCode          string    `gorm:"type:text;not null" json:"AuthCode"`
	IsAuthLimit       int       `gorm:"not null;default:0" json:"IsAuthLimit"`
	AuthorizationDays int       `gorm:"not null;default:0" json:"AuthorizationDays"`
	CreatedAt         time.Time `json:"CreatedAt"`
	UpdatedAt         time.Time `json:"UpdatedAt"`
}

// TableName 指定 system_auth_codes 表名。
func (SystemAuthCode) TableName() string { return "system_auth_codes" }

// CompanyLicense 对应 company_licenses 表（OEM 品牌与授权 JSON）。
type CompanyLicense struct {
	ID                uint      `gorm:"primaryKey" json:"ID"`
	AuthSecretContent string    `gorm:"type:text" json:"AuthSecretContent"`
	AuthSecretKey     string    `gorm:"type:text" json:"AuthSecretKey"`
	AuthCode          string    `gorm:"type:text" json:"AuthCode"`
	SystemName        string    `gorm:"size:255" json:"systemName"`
	SystemUrl         string    `gorm:"size:512" json:"systemUrl"`
	SystemDynamicUrl  string    `gorm:"size:512" json:"SystemDynamicUrl"`
	SystemAPPName     string    `gorm:"size:255" json:"SystemAPPName"`
	SystemCompany     string    `gorm:"size:255" json:"systemCompany"`
	Copyright         string    `gorm:"type:text" json:"copyright"`
	SystemLogo        string    `gorm:"type:text" json:"SystemLogo"`
	SystemLoginBg     string    `gorm:"type:text" json:"systemLoginBg"`
	SystemBg          string    `gorm:"type:text" json:"systemBg"`
	CreatedAt         time.Time `json:"CreatedAt"`
	UpdatedAt         time.Time `json:"UpdatedAt"`
}

// TableName 指定 company_licenses 表名。
func (CompanyLicense) TableName() string { return "company_licenses" }
