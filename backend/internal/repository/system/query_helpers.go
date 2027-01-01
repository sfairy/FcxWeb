package system

import (
	"fcxweb/backend/internal/models"
	"gorm.io/gorm"
)

func ensureDB() *gorm.DB {
	if db := models.EnsureDB(); db != nil {
		return db
	}
	return nil
}
