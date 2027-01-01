// Package models —— ISMServer 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（ism.db 完整 DDL）
package models

import (
	"time"

	"gorm.io/gorm"
)

// DisplayModelLayer 对应表 display_model_layer
type DisplayModelLayer struct {
	ID         uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt  time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt  time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt  gorm.DeletedAt `gorm:"index"`
	ModelId    string         `gorm:"column:model_id;type:varchar;not null"`
	PageName   string         `gorm:"column:page_name;type:varchar;not null"`
	PageId     string         `gorm:"column:page_id;type:varchar;not null"`
	IsHome     int            `gorm:"column:is_home;type:integer;not null"`
	PageType   int            `gorm:"column:page_type;type:integer;not null"`
	Layer      string         `gorm:"column:layer;type:longtext;not null"`
	Components string         `gorm:"column:components;type:longtext;not null"`
	IsLogin    int            `gorm:"column:is_login;type:integer"`
	SortOrder  int            `gorm:"column:sort_order;type:integer;not null;default:0"`
}

// TableName 返回表名
func (DisplayModelLayer) TableName() string {
	return "display_model_layer"
}

// DisplayModels 对应表 display_models
type DisplayModels struct {
	ID              uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt       time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt       time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt       gorm.DeletedAt `gorm:"index"`
	Name            string         `gorm:"column:name;type:varchar;not null"`
	ProjectUuid     string         `gorm:"column:project_uuid;type:varchar;not null"`
	Description     string         `gorm:"column:description;type:varchar;not null"`
	DisplayModelUid string         `gorm:"column:display_model_uid;type:varchar;not null"`
	DisplayImage    string         `gorm:"column:display_image;type:varchar"`
	DisplayUserList string         `gorm:"column:display_user_list;type:longtext"`
	DisplayType     int            `gorm:"column:display_type;type:integer"`
}

// TableName 返回表名
func (DisplayModels) TableName() string {
	return "display_models"
}

// DisplayModelsUserList 对应表 display_models_user_list
type DisplayModelsUserList struct {
	ID              uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt       time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt       time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt       gorm.DeletedAt `gorm:"index"`
	ProjectUuid     string         `gorm:"column:project_uuid;type:varchar;not null"`
	UserUuid        string         `gorm:"column:user_uuid;type:varchar;not null"`
	User            string         `gorm:"column:user;type:varchar;not null"`
	UserName        string         `gorm:"column:user_name;type:varchar;not null"`
	DisplayModelUid string         `gorm:"column:display_model_uid;type:varchar;not null"`
}

// TableName 返回表名
func (DisplayModelsUserList) TableName() string {
	return "display_models_user_list"
}
