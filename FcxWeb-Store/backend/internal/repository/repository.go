// Package repository 封装 FcxWeb-Store 的 SQLite/GORM 持久化访问。
package repository

import (
	"errors"
	"os"
	"path/filepath"
	"strings"
	"time"

	"gorm.io/driver/sqlite"
	"gorm.io/gorm"
	"gorm.io/gorm/logger"

	"fcxweb/store/internal/models"
)

// Repository 是存储层入口。
type Repository struct {
	DB *gorm.DB
}

// Open 打开 SQLite 数据库并执行自动迁移（不创建任何默认管理员）。
func Open(databasePath string) (*Repository, error) {
	if databasePath != ":memory:" {
		if err := os.MkdirAll(filepath.Dir(databasePath), 0o700); err != nil {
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
	if err := migrateLegacyCompanyLicenseSchema(db); err != nil {
		return nil, err
	}
	if err := db.AutoMigrate(
		&models.User{},
		&models.UserSession{},
		&models.SystemAuthCode{},
		&models.CompanyLicense{},
		&models.AuditLog{},
		&models.StoreSetting{},
	); err != nil {
		return nil, err
	}
	repo := &Repository{DB: db}
	if err := repo.ensureIndexes(); err != nil {
		return nil, err
	}
	return repo, nil
}

// migrateLegacyCompanyLicenseSchema 兼容旧版单租户库：
// 旧 company_licenses 是全局单行且没有 user_uuid，SQLite 不支持直接追加无默认值的
// NOT NULL 列，先以空字符串默认值补齐，再由 RunMigrations 将旧全局记录归属管理员。
func migrateLegacyCompanyLicenseSchema(db *gorm.DB) error {
	if !db.Migrator().HasTable(&models.CompanyLicense{}) {
		return nil
	}
	if db.Migrator().HasColumn(&models.CompanyLicense{}, "user_uuid") {
		return nil
	}
	return db.Exec("ALTER TABLE `company_licenses` ADD COLUMN `user_uuid` text NOT NULL DEFAULT ''").Error
}

func (r *Repository) ensureIndexes() error {
	// 先处理历史大小写重复的用户名，再建立大小写不敏感唯一索引。
	var users []models.User
	if err := r.DB.Order("created_at ASC, uuid ASC").Find(&users).Error; err != nil {
		return err
	}
	seenNames := map[string]bool{}
	seenEmails := map[string]bool{}
	for i := range users {
		user := &users[i]
		lowerName := strings.ToLower(strings.TrimSpace(user.Name))
		if seenNames[lowerName] {
			suffix := user.Uuid
			if len(suffix) > 6 {
				suffix = suffix[:6]
			}
			newName := strings.TrimSpace(user.Name) + "-" + suffix
			user.Name = newName
			_ = r.DB.Model(&models.User{}).Where("uuid = ?", user.Uuid).Update("name", newName).Error
			lowerName = strings.ToLower(newName)
		}
		seenNames[lowerName] = true
		lowerEmail := strings.ToLower(strings.TrimSpace(user.Email))
		if lowerEmail != "" {
			if seenEmails[lowerEmail] {
				_ = r.DB.Model(&models.User{}).Where("uuid = ?", user.Uuid).Update("email", "").Error
				user.Email = ""
			} else {
				seenEmails[lowerEmail] = true
			}
		}
	}
	statements := []string{
		`CREATE UNIQUE INDEX IF NOT EXISTS idx_users_name_lower ON users(LOWER(name))`,
		`CREATE UNIQUE INDEX IF NOT EXISTS idx_users_email_lower ON users(LOWER(email)) WHERE email <> ''`,
		`CREATE UNIQUE INDEX IF NOT EXISTS idx_company_licenses_user_uuid ON company_licenses(user_uuid)`,
	}
	for _, statement := range statements {
		if err := r.DB.Exec(statement).Error; err != nil {
			return err
		}
	}
	return nil
}

// RunMigrations 执行存量数据迁移：
//   - 确保默认设置存在（默认关闭注册）；
//   - 若已有用户但没有任何管理员，提升最早账号或 STORE_ADMIN_USERNAME 命中账号；
//   - 将旧全局 OEM 配置归属到管理员账号。
func (r *Repository) RunMigrations(adminUsername string) error {
	now := time.Now()
	for key, value := range map[string]string{"registration_open": "false", "welcome_code": ""} {
		var count int64
		if err := r.DB.Model(&models.StoreSetting{}).Where("key = ?", key).Count(&count).Error; err != nil {
			return err
		}
		if count == 0 {
			if err := r.DB.Create(&models.StoreSetting{Key: key, Value: value, UpdatedAt: now}).Error; err != nil {
				return err
			}
		}
	}

	var users []models.User
	if err := r.DB.Order("created_at ASC, uuid ASC").Find(&users).Error; err != nil {
		return err
	}
	if len(users) > 0 {
		adminCount, err := r.CountAdmins()
		if err != nil {
			return err
		}
		if adminCount == 0 {
			chosen := &users[0]
			if strings.TrimSpace(adminUsername) != "" {
				for i := range users {
					if strings.EqualFold(users[i].Name, strings.TrimSpace(adminUsername)) {
						chosen = &users[i]
						break
					}
				}
			}
			if err := r.DB.Model(&models.User{}).Where("uuid = ?", chosen.Uuid).
				Updates(map[string]interface{}{"is_admin": true, "is_active": true}).Error; err != nil {
				return err
			}
			chosen.IsAdmin = true
			chosen.IsActive = true
		}
	}
	// 旧库 company_licenses 为全局单行（user_uuid 为空），归属首个管理员。
	var legacy models.CompanyLicense
	err := r.DB.Where("user_uuid = '' OR user_uuid IS NULL").Order("id ASC").First(&legacy).Error
	if err == nil {
		var admin models.User
		if findErr := r.DB.Where("is_admin = ?", true).Order("created_at ASC").First(&admin).Error; findErr == nil {
			_ = r.ClaimLegacyLicense(admin.Uuid)
		}
	}
	return nil
}

// ClaimLegacyLicense 将旧全局 OEM 记录归属给指定的首个管理员。
func (r *Repository) ClaimLegacyLicense(adminUUID string) error {
	var existing int64
	if err := r.DB.Model(&models.CompanyLicense{}).Where("user_uuid = ?", adminUUID).Count(&existing).Error; err != nil {
		return err
	}
	if existing > 0 {
		return nil
	}
	return r.DB.Model(&models.CompanyLicense{}).
		Where("user_uuid = '' OR user_uuid IS NULL").
		Update("user_uuid", adminUUID).Error
}

func (r *Repository) FindUserByName(name string) (*models.User, error) {
	var user models.User
	err := r.DB.Where("LOWER(name) = LOWER(?)", strings.TrimSpace(name)).First(&user).Error
	if errors.Is(err, gorm.ErrRecordNotFound) {
		return nil, nil
	}
	if err != nil {
		return nil, err
	}
	return &user, nil
}

func (r *Repository) FindUserByEmail(email string) (*models.User, error) {
	email = strings.TrimSpace(email)
	if email == "" {
		return nil, nil
	}
	var user models.User
	err := r.DB.Where("LOWER(email) = LOWER(?)", email).First(&user).Error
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

// SumLicenseCount 汇总所有用户的 OEM 授权签发/保存次数（管理员概览统计）。
func (r *Repository) SumLicenseCount() (int64, error) {
	var total int64
	err := r.DB.Model(&models.User{}).Select("COALESCE(SUM(license_count), 0)").Scan(&total).Error
	return total, err
}

func (r *Repository) CountAdmins() (int64, error) {
	var count int64
	err := r.DB.Model(&models.User{}).Where("is_admin = ?", true).Count(&count).Error
	return count, err
}

func (r *Repository) CountActiveAdmins() (int64, error) {
	var count int64
	err := r.DB.Model(&models.User{}).Where("is_admin = ? AND is_active = ?", true, true).Count(&count).Error
	return count, err
}

func (r *Repository) CountActiveUsers() (int64, error) {
	var count int64
	err := r.DB.Model(&models.User{}).Where("is_active = ?", true).Count(&count).Error
	return count, err
}

func (r *Repository) CreateUser(user *models.User) error {
	return r.DB.Create(user).Error
}

func (r *Repository) SaveUser(user *models.User) error {
	return r.DB.Save(user).Error
}

func (r *Repository) UpdateUser(uuid string, fields map[string]interface{}) error {
	if len(fields) == 0 {
		return nil
	}
	fields["updated_at"] = time.Now()
	return r.DB.Model(&models.User{}).Where("uuid = ?", uuid).Updates(fields).Error
}

// ListUsers 管理员后台账号列表：支持关键词/角色/状态筛选与简单分页。
func (r *Repository) ListUsers(search, role, status string, page, size int) ([]models.User, int64, error) {
	tx := r.DB.Model(&models.User{})
	if search = strings.TrimSpace(search); search != "" {
		like := "%" + search + "%"
		tx = tx.Where("name LIKE ? OR email LIKE ?", like, like)
	}
	switch strings.ToLower(strings.TrimSpace(role)) {
	case "admin":
		tx = tx.Where("is_admin = ?", true)
	case "user", "member":
		tx = tx.Where("is_admin = ?", false)
	}
	switch strings.ToLower(strings.TrimSpace(status)) {
	case "active", "enabled":
		tx = tx.Where("is_active = ?", true)
	case "disabled", "inactive":
		tx = tx.Where("is_active = ?", false)
	}
	var total int64
	if err := tx.Count(&total).Error; err != nil {
		return nil, 0, err
	}
	if page < 1 {
		page = 1
	}
	if size <= 0 || size > 200 {
		size = 20
	}
	var users []models.User
	err := tx.Order("created_at DESC").Offset((page - 1) * size).Limit(size).Find(&users).Error
	return users, total, err
}

// ListAllUsers 返回全部用户（不带分页，供管理员 OEM 汇总等内部场景使用）。
func (r *Repository) ListAllUsers() ([]models.User, error) {
	var users []models.User
	err := r.DB.Order("created_at ASC, uuid ASC").Find(&users).Error
	return users, err
}

func (r *Repository) DeleteUser(uuid string) error {
	return r.DB.Where("uuid = ?", uuid).Delete(&models.User{}).Error
}

// ---- 会话 ----

func (r *Repository) CreateSession(session *models.UserSession) error {
	return r.DB.Create(session).Error
}

func (r *Repository) FindSession(idHash string) (*models.UserSession, error) {
	var session models.UserSession
	err := r.DB.Where("id_hash = ?", idHash).First(&session).Error
	if errors.Is(err, gorm.ErrRecordNotFound) {
		return nil, nil
	}
	if err != nil {
		return nil, err
	}
	return &session, nil
}

func (r *Repository) TouchSession(idHash string, now time.Time) error {
	return r.DB.Model(&models.UserSession{}).Where("id_hash = ?", idHash).
		Update("last_seen_at", now).Error
}

func (r *Repository) DeleteSession(idHash string) error {
	return r.DB.Where("id_hash = ?", idHash).Delete(&models.UserSession{}).Error
}

func (r *Repository) DropAccountSessions(userUUID string) error {
	return r.DB.Where("user_uuid = ?", userUUID).Delete(&models.UserSession{}).Error
}

func (r *Repository) DropOtherSessions(userUUID, keepIDHash string) error {
	return r.DB.Where("user_uuid = ? AND id_hash <> ?", userUUID, keepIDHash).
		Delete(&models.UserSession{}).Error
}

func (r *Repository) MarkAdminSessions(userUUID string) error {
	return r.DB.Model(&models.UserSession{}).
		Where("user_uuid = ? AND expires_at > ?", userUUID, time.Now()).
		Update("is_admin_session", true).Error
}

func (r *Repository) PurgeExpiredSessions(now time.Time) error {
	return r.DB.Where("expires_at <= ?", now).Delete(&models.UserSession{}).Error
}

// ---- 授权码 ----

func (r *Repository) ListAuthCodes(userUUID string) ([]models.SystemAuthCode, error) {
	var records []models.SystemAuthCode
	err := r.DB.Where("user_uuid = ?", userUUID).Order("id DESC").Find(&records).Error
	return records, err
}

func (r *Repository) ListAllAuthCodes(userUUID string) ([]models.SystemAuthCode, error) {
	var records []models.SystemAuthCode
	tx := r.DB.Model(&models.SystemAuthCode{})
	if strings.TrimSpace(userUUID) != "" {
		tx = tx.Where("user_uuid = ?", userUUID)
	}
	err := tx.Order("id DESC").Find(&records).Error
	return records, err
}

func (r *Repository) CountAuthCodes(userUUID string) (int64, error) {
	var count int64
	tx := r.DB.Model(&models.SystemAuthCode{})
	if userUUID != "" {
		tx = tx.Where("user_uuid = ?", userUUID)
	}
	err := tx.Count(&count).Error
	return count, err
}

func (r *Repository) FindAuthCode(userUUID string, id uint) (*models.SystemAuthCode, error) {
	var record models.SystemAuthCode
	tx := r.DB.Where("id = ?", id)
	if userUUID != "" {
		tx = tx.Where("user_uuid = ?", userUUID)
	}
	err := tx.First(&record).Error
	if errors.Is(err, gorm.ErrRecordNotFound) {
		return nil, nil
	}
	if err != nil {
		return nil, err
	}
	return &record, nil
}

// ---- OEM 授权 ----

func (r *Repository) FindCompanyLicense(userUUID string) (*models.CompanyLicense, error) {
	var record models.CompanyLicense
	err := r.DB.Where("user_uuid = ?", userUUID).First(&record).Error
	if errors.Is(err, gorm.ErrRecordNotFound) {
		return nil, nil
	}
	if err != nil {
		return nil, err
	}
	return &record, nil
}

func (r *Repository) ListCompanyLicenses() ([]models.CompanyLicense, error) {
	var records []models.CompanyLicense
	err := r.DB.Order("id ASC").Find(&records).Error
	return records, err
}

// LatestCompanyLicense 返回最近一次保存/更新的 OEM 配置（用于静态 license.lic 兜底生成）。
func (r *Repository) LatestCompanyLicense() (*models.CompanyLicense, error) {
	var record models.CompanyLicense
	err := r.DB.Order("updated_at DESC, id DESC").First(&record).Error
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

func (r *Repository) DeleteCompanyLicense(userUUID string) error {
	return r.DB.Where("user_uuid = ?", userUUID).Delete(&models.CompanyLicense{}).Error
}

// ---- 审计 ----

func (r *Repository) CreateAudit(log *models.AuditLog) error {
	return r.DB.Create(log).Error
}

func (r *Repository) ListAudits(action, actor, target string, page, size int) ([]models.AuditLog, int64, error) {
	tx := r.DB.Model(&models.AuditLog{})
	if action = strings.TrimSpace(action); action != "" {
		tx = tx.Where("action LIKE ?", "%"+action+"%")
	}
	if actor = strings.TrimSpace(actor); actor != "" {
		tx = tx.Where("actor_uuid = ?", actor)
	}
	if target = strings.TrimSpace(target); target != "" {
		tx = tx.Where("target_uuid = ?", target)
	}
	var total int64
	if err := tx.Count(&total).Error; err != nil {
		return nil, 0, err
	}
	if page < 1 {
		page = 1
	}
	if size <= 0 || size > 200 {
		size = 20
	}
	var logs []models.AuditLog
	err := tx.Order("id DESC").Offset((page - 1) * size).Limit(size).Find(&logs).Error
	return logs, total, err
}

// ---- 设置 ----

func (r *Repository) GetSetting(key, fallback string) (string, error) {
	var setting models.StoreSetting
	err := r.DB.Where("key = ?", key).First(&setting).Error
	if errors.Is(err, gorm.ErrRecordNotFound) {
		return fallback, nil
	}
	if err != nil {
		return fallback, err
	}
	return setting.Value, nil
}

func (r *Repository) SetSetting(key, value string) error {
	setting := models.StoreSetting{Key: key, Value: value, UpdatedAt: time.Now()}
	return r.DB.Save(&setting).Error
}

func (r *Repository) GetAllSettings() (map[string]string, error) {
	var settings []models.StoreSetting
	if err := r.DB.Find(&settings).Error; err != nil {
		return nil, err
	}
	out := map[string]string{"registration_open": "false", "welcome_code": ""}
	for _, setting := range settings {
		out[setting.Key] = setting.Value
	}
	return out, nil
}

func (r *Repository) Transaction(fn func(tx *gorm.DB) error) error {
	return r.DB.Transaction(fn)
}
