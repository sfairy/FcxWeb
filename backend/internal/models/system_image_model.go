// Package models —— ISMServer 逆向还原。
// 依据: legacy/analysis/symbols.json、legacy/analysis/schema.sql（ism.db 完整 DDL）
package models

import (
	"time"

	"gorm.io/gorm"
)

// SystemImge 对应表 system_imge
type SystemImge struct {
	ID        uint           `gorm:"primaryKey;column:id;type:integer"`
	CreatedAt time.Time      `gorm:"column:created_at;type:datetime"`
	UpdatedAt time.Time      `gorm:"column:updated_at;type:datetime"`
	DeletedAt gorm.DeletedAt `gorm:"index"`
	Name      string         `gorm:"column:name;type:varchar;not null"`
	Path      string         `gorm:"column:path;type:varchar;not null"`
	ImgType   int            `gorm:"column:img_type;type:integer;not null;default:1"`
}

// TableName 返回表名
func (SystemImge) TableName() string {
	return "system_imge"
}
