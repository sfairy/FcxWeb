// Package service 实现 FcxWeb-Store 业务逻辑：账号、授权码与 OEM 授权。
package service

import (
	"crypto/rand"
	"encoding/hex"
	"errors"
	"fmt"
	"strings"
	"time"

	"golang.org/x/crypto/bcrypt"
	"gorm.io/gorm"

	shared "fcxweb/license"
	"fcxweb/store/internal/config"
	"fcxweb/store/internal/middleware"
	"fcxweb/store/internal/models"
	"fcxweb/store/internal/repository"
)

var (
	// ErrInvalidCredentials 表示用户名或密码错误。
	ErrInvalidCredentials = errors.New("用户名或密码错误")
	// ErrInvalidWelcomeCode 表示欢迎码无效。
	ErrInvalidWelcomeCode = errors.New("欢迎码无效")
	// ErrUserExists 表示用户名或邮箱已被注册。
	ErrUserExists = errors.New("用户名或邮箱已存在")
	// ErrInvalidInput 表示请求参数缺失或不合法。
	ErrInvalidInput = errors.New("请求参数不合法")
	// ErrNotFound 表示目标记录不存在或不属于当前用户。
	ErrNotFound = errors.New("记录不存在")
	// ErrUnauthorized 表示未登录或令牌失效。
	ErrUnauthorized = errors.New("未登录或登录已过期")
)

// UpdateAuthCodeInput 表示编辑授权码时允许更新的字段（nil 表示未传，保持原值）。
type UpdateAuthCodeInput struct {
	Code              *string
	Project           *string
	IsAuthLimit       *int
	AuthorizationDays *int
	AuthCode          *string
}

// Service 聚合配置、存储与共享授权协议。
type Service struct {
	Config config.Config
	Repo   *repository.Repository
}

// New 创建服务并执行首次启动种子初始化。
func New(cfg config.Config, repo *repository.Repository) (*Service, error) {
	svc := &Service{Config: cfg, Repo: repo}
	if err := svc.seed(); err != nil {
		return nil, err
	}
	return svc, nil
}

func (s *Service) seed() error {
	userCount, err := s.Repo.CountUsers()
	if err != nil {
		return err
	}
	if userCount == 0 {
		hash, err := bcrypt.GenerateFromPassword([]byte(s.Config.AdminPassword), bcrypt.DefaultCost)
		if err != nil {
			return err
		}
		admin := &models.User{
			Uuid:         newUUID(),
			Name:         s.Config.AdminUsername,
			Email:        s.Config.AdminEmail,
			PasswordHash: string(hash),
			CodeCount:    0,
			LicenseCount: 0,
			CreatedAt:    time.Now(),
		}
		if err := s.Repo.CreateUser(admin); err != nil {
			return err
		}
	}
	existing, err := s.Repo.FindCompanyLicense()
	if err != nil {
		return err
	}
	if existing == nil {
		defaultOEM := defaultOEMLicense()
		record := companyLicenseModel(defaultOEM)
		if err := s.Repo.SaveCompanyLicense(&record); err != nil {
			return err
		}
	}
	return nil
}

func defaultOEMLicense() shared.OEMLicense {
	return shared.OEMLicense{
		AuthSecretContent: "FcxWeb-Store 默认 OEM 授权",
		AuthSecretKey:     "fcxweb-store-default-oem",
		AuthCode:          "FCXWEB-STORE-DEFAULT",
		SystemName:        "FcxWeb 组态监控软件",
		SystemUrl:         "http://localhost:8081",
		SystemDynamicUrl:  "",
		SystemAPPName:     "FcxWeb",
		SystemCompany:     "阜阳宏连科技有限公司",
		Copyright:         "版本:V3.01.RC08 Operated by 阜阳宏连科技有限公司 Copyright2021 All rights reserved",
		SystemLogo:        "",
		SystemLoginBg:     "",
		SystemBg:          "",
	}
}

func newUUID() string {
	var raw [16]byte
	if _, err := rand.Read(raw[:]); err != nil {
		return fmt.Sprintf("%d", time.Now().UnixNano())
	}
	raw[6] = (raw[6] & 0x0f) | 0x40
	raw[8] = (raw[8] & 0x3f) | 0x80
	encoded := hex.EncodeToString(raw[:])
	return encoded[0:8] + "-" + encoded[8:12] + "-" + encoded[12:16] + "-" + encoded[16:20] + "-" + encoded[20:32]
}

// Login 校验账号密码并签发 JWT。
func (s *Service) Login(name, password string) (*models.User, string, error) {
	name = strings.TrimSpace(name)
	password = strings.TrimSpace(password)
	if name == "" || password == "" {
		return nil, "", ErrInvalidCredentials
	}
	user, err := s.Repo.FindUserByName(name)
	if err != nil {
		return nil, "", err
	}
	if user == nil {
		user, err = s.Repo.FindUserByEmail(name)
		if err != nil {
			return nil, "", err
		}
	}
	if user == nil {
		return nil, "", ErrInvalidCredentials
	}
	if err := bcrypt.CompareHashAndPassword([]byte(user.PasswordHash), []byte(password)); err != nil {
		return nil, "", ErrInvalidCredentials
	}
	ttl := time.Duration(s.Config.TokenTTLHours) * time.Hour
	if ttl <= 0 {
		ttl = 7 * 24 * time.Hour
	}
	token, err := middleware.SignToken(s.Config.JWTSecret, user.Uuid, user.Name, ttl)
	if err != nil {
		return nil, "", err
	}
	return user, token, nil
}

// ParseToken 解析登录令牌并返回对应用户。
func (s *Service) ParseToken(token string) (*models.User, error) {
	claims, err := middleware.ParseToken(s.Config.JWTSecret, token)
	if err != nil {
		return nil, ErrUnauthorized
	}
	user, err := s.Repo.FindUserByUUID(claims.UserUUID)
	if err != nil {
		return nil, err
	}
	if user == nil {
		return nil, ErrUnauthorized
	}
	return user, nil
}

// Register 校验欢迎码并创建新用户。
func (s *Service) Register(username, password, email, welcomeCode string) (*models.User, error) {
	username = strings.TrimSpace(username)
	password = strings.TrimSpace(password)
	email = strings.TrimSpace(email)
	welcomeCode = strings.TrimSpace(welcomeCode)
	if username == "" || password == "" {
		return nil, ErrInvalidInput
	}
	if strings.TrimSpace(s.Config.WelcomeCode) != "" && !strings.EqualFold(welcomeCode, strings.TrimSpace(s.Config.WelcomeCode)) {
		return nil, ErrInvalidWelcomeCode
	}
	existing, err := s.Repo.FindUserByName(username)
	if err != nil {
		return nil, err
	}
	if existing != nil {
		return nil, ErrUserExists
	}
	if email != "" {
		existingEmail, err := s.Repo.FindUserByEmail(email)
		if err != nil {
			return nil, err
		}
		if existingEmail != nil {
			return nil, ErrUserExists
		}
	}
	hash, err := bcrypt.GenerateFromPassword([]byte(password), bcrypt.DefaultCost)
	if err != nil {
		return nil, err
	}
	user := &models.User{
		Uuid:         newUUID(),
		Name:         username,
		Email:        email,
		PasswordHash: string(hash),
		CodeCount:    0,
		LicenseCount: 0,
		CreatedAt:    time.Now(),
	}
	if err := s.Repo.CreateUser(user); err != nil {
		return nil, err
	}
	return user, nil
}

// ListAuthCodes 返回当前用户的授权码列表。
func (s *Service) ListAuthCodes(userUUID string) ([]models.SystemAuthCode, error) {
	return s.Repo.ListAuthCodes(userUUID)
}

func normalizeLimit(value int) int {
	if value != 0 {
		return 1
	}
	return 0
}

func normalizeDays(value int) int {
	if value < 0 {
		return 0
	}
	return value
}

func generateActiveCode(machineCode, project string, isAuthLimit, authorizationDays int, createDate string) (string, error) {
	_ = project
	if createDate == "" {
		createDate = time.Now().Format(shared.CreateDateLayout)
	}
	return shared.EncryptActiveCode(shared.ActiveLicense{
		ISMProtectedID:    strings.TrimSpace(machineCode),
		CreateDate:        createDate,
		IsBatch:           0,
		AuthorizationDays: normalizeDays(authorizationDays),
		IsAuthLimit:       normalizeLimit(isAuthLimit),
	})
}

// CreateAuthCode 生成授权码记录并写入数据库。
func (s *Service) CreateAuthCode(userUUID, machineCode, project string, isAuthLimit, authorizationDays int) (*models.SystemAuthCode, error) {
	machineCode = strings.TrimSpace(machineCode)
	project = strings.TrimSpace(project)
	if machineCode == "" {
		return nil, errors.New("机器码不能为空")
	}
	if project == "" {
		project = "FcxWeb"
	}
	limit := normalizeLimit(isAuthLimit)
	days := normalizeDays(authorizationDays)
	authCode, err := generateActiveCode(machineCode, project, limit, days, "")
	if err != nil {
		return nil, err
	}
	now := time.Now()
	record := &models.SystemAuthCode{
		UserUuid:          userUUID,
		Code:              machineCode,
		Project:           project,
		AuthCode:          authCode,
		IsAuthLimit:       limit,
		AuthorizationDays: days,
		CreatedAt:         now,
		UpdatedAt:         now,
	}
	err = s.Repo.Transaction(func(tx *gorm.DB) error {
		if err := tx.Create(record).Error; err != nil {
			return err
		}
		var count int64
		if err := tx.Model(&models.SystemAuthCode{}).Where("user_uuid = ?", userUUID).Count(&count).Error; err != nil {
			return err
		}
		return tx.Model(&models.User{}).Where("uuid = ?", userUUID).Update("code_count", count).Error
	})
	if err != nil {
		return nil, err
	}
	return record, nil
}

// EditAuthCode 更新授权码记录；机器码/限制/天数变化时重新生成加密授权串。
func (s *Service) EditAuthCode(userUUID string, id uint, input UpdateAuthCodeInput) (*models.SystemAuthCode, error) {
	var updated models.SystemAuthCode
	err := s.Repo.Transaction(func(tx *gorm.DB) error {
		var record models.SystemAuthCode
		if err := tx.Where("id = ? AND user_uuid = ?", id, userUUID).First(&record).Error; err != nil {
			if errors.Is(err, gorm.ErrRecordNotFound) {
				return ErrNotFound
			}
			return err
		}
		machineCode := record.Code
		if input.Code != nil {
			trimmed := strings.TrimSpace(*input.Code)
			if trimmed == "" {
				return errors.New("机器码不能为空")
			}
			machineCode = trimmed
		}
		project := record.Project
		if input.Project != nil {
			project = strings.TrimSpace(*input.Project)
		}
		limit := record.IsAuthLimit
		if input.IsAuthLimit != nil {
			limit = normalizeLimit(*input.IsAuthLimit)
		}
		days := record.AuthorizationDays
		if input.AuthorizationDays != nil {
			days = normalizeDays(*input.AuthorizationDays)
		}
		createDate := ""
		if existing, err := shared.DecryptActiveCode(record.AuthCode); err == nil {
			createDate = existing.CreateDate
		}
		authCode := ""
		useProvided := false
		if input.AuthCode != nil {
			provided := strings.TrimSpace(*input.AuthCode)
			if provided != "" {
				if parsed, err := shared.DecryptActiveCode(provided); err == nil &&
					strings.EqualFold(strings.TrimSpace(parsed.ISMProtectedID), machineCode) &&
					normalizeLimit(parsed.IsAuthLimit) == limit &&
					normalizeDays(parsed.AuthorizationDays) == days {
					authCode = provided
					useProvided = true
				}
			}
		}
		if !useProvided {
			generated, err := generateActiveCode(machineCode, project, limit, days, createDate)
			if err != nil {
				return err
			}
			authCode = generated
		}
		record.Code = machineCode
		record.Project = project
		record.IsAuthLimit = limit
		record.AuthorizationDays = days
		record.AuthCode = authCode
		record.UpdatedAt = time.Now()
		if err := tx.Save(&record).Error; err != nil {
			return err
		}
		updated = record
		return nil
	})
	if err != nil {
		return nil, err
	}
	return &updated, nil
}

// DeleteAuthCode 删除当前用户的指定授权码并更新计数。
func (s *Service) DeleteAuthCode(userUUID string, id uint) error {
	return s.Repo.Transaction(func(tx *gorm.DB) error {
		result := tx.Where("id = ? AND user_uuid = ?", id, userUUID).Delete(&models.SystemAuthCode{})
		if result.Error != nil {
			return result.Error
		}
		if result.RowsAffected == 0 {
			return ErrNotFound
		}
		var count int64
		if err := tx.Model(&models.SystemAuthCode{}).Where("user_uuid = ?", userUUID).Count(&count).Error; err != nil {
			return err
		}
		return tx.Model(&models.User{}).Where("uuid = ?", userUUID).Update("code_count", count).Error
	})
}

func companyLicenseModel(oem shared.OEMLicense) models.CompanyLicense {
	return models.CompanyLicense{
		AuthSecretContent: oem.AuthSecretContent,
		AuthSecretKey:     oem.AuthSecretKey,
		AuthCode:          oem.AuthCode,
		SystemName:        oem.SystemName,
		SystemUrl:         oem.SystemUrl,
		SystemDynamicUrl:  oem.SystemDynamicUrl,
		SystemAPPName:     oem.SystemAPPName,
		SystemCompany:     oem.SystemCompany,
		Copyright:         oem.Copyright,
		SystemLogo:        oem.SystemLogo,
		SystemLoginBg:     oem.SystemLoginBg,
		SystemBg:          oem.SystemBg,
	}
}

func companyLicenseFromModel(record models.CompanyLicense) shared.OEMLicense {
	return shared.OEMLicense{
		AuthSecretContent: record.AuthSecretContent,
		AuthSecretKey:     record.AuthSecretKey,
		AuthCode:          record.AuthCode,
		SystemName:        record.SystemName,
		SystemUrl:         record.SystemUrl,
		SystemDynamicUrl:  record.SystemDynamicUrl,
		SystemAPPName:     record.SystemAPPName,
		SystemCompany:     record.SystemCompany,
		Copyright:         record.Copyright,
		SystemLogo:        record.SystemLogo,
		SystemLoginBg:     record.SystemLoginBg,
		SystemBg:          record.SystemBg,
	}
}

// GetCompanyLicense 返回当前 OEM 品牌/授权配置。
func (s *Service) GetCompanyLicense() (shared.OEMLicense, error) {
	record, err := s.Repo.FindCompanyLicense()
	if err != nil {
		return shared.OEMLicense{}, err
	}
	if record == nil {
		oem := defaultOEMLicense()
		created := companyLicenseModel(oem)
		if err := s.Repo.SaveCompanyLicense(&created); err != nil {
			return shared.OEMLicense{}, err
		}
		return oem, nil
	}
	return companyLicenseFromModel(*record), nil
}

// SaveCompanyLicense 保存 OEM 品牌/授权配置（更新已有记录，保留创建时间）。
func (s *Service) SaveCompanyLicense(userUUID string, oem shared.OEMLicense) error {
	if err := oem.Validate(); err != nil {
		return err
	}
	return s.Repo.Transaction(func(tx *gorm.DB) error {
		var record models.CompanyLicense
		err := tx.Order("id ASC").First(&record).Error
		if err != nil && !errors.Is(err, gorm.ErrRecordNotFound) {
			return err
		}
		now := time.Now()
		record.AuthSecretContent = oem.AuthSecretContent
		record.AuthSecretKey = oem.AuthSecretKey
		record.AuthCode = oem.AuthCode
		record.SystemName = oem.SystemName
		record.SystemUrl = oem.SystemUrl
		record.SystemDynamicUrl = oem.SystemDynamicUrl
		record.SystemAPPName = oem.SystemAPPName
		record.SystemCompany = oem.SystemCompany
		record.Copyright = oem.Copyright
		record.SystemLogo = oem.SystemLogo
		record.SystemLoginBg = oem.SystemLoginBg
		record.SystemBg = oem.SystemBg
		record.UpdatedAt = now
		if record.ID == 0 {
			record.CreatedAt = now
			if err := tx.Create(&record).Error; err != nil {
				return err
			}
		} else if err := tx.Save(&record).Error; err != nil {
			return err
		}
		if userUUID != "" {
			return tx.Model(&models.User{}).Where("uuid = ?", userUUID).
				Update("license_count", gorm.Expr("license_count + 1")).Error
		}
		return nil
	})
}

// UploadCompanyLicense 解密上传的 license.lic 并保存其中的 OEM 字段。
func (s *Service) UploadCompanyLicense(userUUID string, data []byte) (shared.OEMLicense, error) {
	oem, err := shared.DecryptOEMLicenseBytes(data)
	if err != nil {
		return shared.OEMLicense{}, err
	}
	if err := oem.Validate(); err != nil {
		return shared.OEMLicense{}, err
	}
	if err := s.SaveCompanyLicense(userUUID, oem); err != nil {
		return shared.OEMLicense{}, err
	}
	return oem, nil
}

// LicenseFile 生成当前 /static/company/license.lic 内容。
func (s *Service) LicenseFile() ([]byte, shared.OEMLicense, error) {
	oem, err := s.GetCompanyLicense()
	if err != nil {
		return nil, shared.OEMLicense{}, err
	}
	text, err := shared.EncryptOEMLicense(oem)
	if err != nil {
		return nil, shared.OEMLicense{}, err
	}
	return []byte(text), oem, nil
}
