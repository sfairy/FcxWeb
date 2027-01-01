// Package models —— ISMServer 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（ism.db 完整 DDL）
package models

import (
	"time"

	"gorm.io/gorm"
)

// DataRecipeRuntime 对应表 data_recipe_runtime
type DataRecipeRuntime struct {
	ID           uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt    time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt    time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt    gorm.DeletedAt `gorm:"index"`
	ProjectUuid  string         `gorm:"column:project_uuid;type:varchar;not null"`
	RecipeUuids  string         `gorm:"column:recipe_uuids;type:longtext"`
	RecipeNames  string         `gorm:"column:recipe_names;type:longtext"`
	BatchNo      string         `gorm:"column:batch_no;type:varchar"`
	DispatchedAt time.Time      `gorm:"column:dispatched_at;type:datetime"`
}

// TableName 返回表名
func (DataRecipeRuntime) TableName() string {
	return "data_recipe_runtime"
}
