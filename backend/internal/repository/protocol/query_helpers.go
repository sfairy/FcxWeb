package protocol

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

func listPage(tx *gorm.DB, page, size int, dest interface{}, count *int64) error {
	if err := tx.Count(count).Error; err != nil {
		return err
	}
	if page > 0 && size > 0 {
		tx = tx.Offset((page - 1) * size).Limit(size)
	}
	return tx.Find(dest).Error
}

func applyFilters(tx *gorm.DB, filters map[string]interface{}) *gorm.DB {
	for filtersKey, filtersValue := range filters {
		if filtersValue == nil {
			continue
		}
		if text, ok := filtersValue.(string); ok && len(text) > 1 && text[0] == '~' {
			tx = tx.Where(filtersKey+" LIKE ?", "%"+text[1:]+"%")
			continue
		}
		tx = tx.Where(filtersKey+" = ?", filtersValue)
	}
	return tx
}
