// Package repository 封装 FcxWeb-Store 的 SQLite/GORM 持久化访问。
package repository

import (
	"errors"
	"os"
	"path/filepath"

	"gorm.io/driver/sqlite"
	"gorm.io/gorm"
	"gorm.io/gorm/logger"

	"fcxweb/store/internal/models"
)

// Repository 是存储层入口。
type Repository struct {
	DB *gorm.DB
}

// Open 打开 SQLite 数据库并执行自动迁移。
func Open(databasePath string) (*Repository, error) {
	if databasePath != ":memory:" {
		if err := os.MkdirAll(filepath.Dir(databasePath), 0o755); err != nil {
			return nil, err
		}
	}
	db, err := gorm.Open(sqlite.Open(databasePath), &gorm.Config{
		Logger: logger.Default.LogMode(logger.Warn),
	})
	if err != nil {
		return nil, err
	}
	sqlDB, err := db.DB()
	if err == nil {
		sqlDB.SetMaxOpenConns(1)
	}
	if err := db.AutoMigrate(&models.User{}, &models.SystemAuthCode{}, &models.CompanyLicense{}); err != nil {
		return nil, err
	}
	return &Repository{DB: db}, nil
}

func (r *Repository) FindUserByName(name string) (*models.User, error) {
	var user models.User
	err := r.DB.Where("name = ?", name).First(&user).Error
	if errors.Is(err, gorm.ErrRecordNotFound) {
		return nil, nil
	}
	if err != nil {
		return nil, err
	}
	return &user, nil
}

func (r *Repository) FindUserByEmail(email string) (*models.User, error) {
	var user models.User
	err := r.DB.Where("email = ?", email).First(&user).Error
	if errors.Is(err, gorm.ErrRecordNotFound) {
		return nil, nil
	}
	if err != nil {
		return nil, err
	}
	return &user, nil
}

func (r *Repository) FindUserByUUID(uuid string) (*models.User, error) {
	var user models.User
	err := r.DB.Where("uuid = ?", uuid).First(&user).Error
	if errors.Is(err, gorm.ErrRecordNotFound) {
		return nil, nil
	}
	if err != nil {
		return nil, err
	}
	return &user, nil
}

func (r *Repository) CountUsers() (int64, error) {
	var count int64
	err := r.DB.Model(&models.User{}).Count(&count).Error
	return count, err
}

func (r *Repository) CreateUser(user *models.User) error {
	return r.DB.Create(user).Error
}

func (r *Repository) ListAuthCodes(userUUID string) ([]models.SystemAuthCode, error) {
	var records []models.SystemAuthCode
	err := r.DB.Where("user_uuid = ?", userUUID).Order("id DESC").Find(&records).Error
	return records, err
}

func (r *Repository) CountAuthCodes(userUUID string) (int64, error) {
	var count int64
	err := r.DB.Model(&models.SystemAuthCode{}).Where("user_uuid = ?", userUUID).Count(&count).Error
	return count, err
}

func (r *Repository) FindAuthCode(userUUID string, id uint) (*models.SystemAuthCode, error) {
	var record models.SystemAuthCode
	err := r.DB.Where("id = ? AND user_uuid = ?", id, userUUID).First(&record).Error
	if errors.Is(err, gorm.ErrRecordNotFound) {
		return nil, nil
	}
	if err != nil {
		return nil, err
	}
	return &record, nil
}

func (r *Repository) FindCompanyLicense() (*models.CompanyLicense, error) {
	var record models.CompanyLicense
	err := r.DB.Order("id ASC").First(&record).Error
	if errors.Is(err, gorm.ErrRecordNotFound) {
		return nil, nil
	}
	if err != nil {
		return nil, err
	}
	return &record, nil
}

func (r *Repository) SaveCompanyLicense(record *models.CompanyLicense) error {
	if record.ID == 0 {
		return r.DB.Create(record).Error
	}
	return r.DB.Save(record).Error
}

func (r *Repository) Transaction(fn func(tx *gorm.DB) error) error {
	return r.DB.Transaction(fn)
}
