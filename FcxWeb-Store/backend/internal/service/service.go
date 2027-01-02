// Package service 实现 FcxWeb-Store 业务逻辑：用户后台、管理员后台、服务端会话、
// 多租户 OEM 授权、授权码与审计。
package service

import (
	"crypto/ed25519"
	"crypto/rand"
	"crypto/subtle"
	"crypto/x509"
	"encoding/hex"
	"encoding/pem"
	"errors"
	"fmt"
	"log"
	"os"
	"path/filepath"
	"regexp"
	"strings"
	"sync"
	"time"
	"unicode"

	"golang.org/x/crypto/bcrypt"
	"gorm.io/gorm"

	shared "fcxweb/license"
	"fcxweb/store/internal/config"
	"fcxweb/store/internal/middleware"
	"fcxweb/store/internal/models"
	"fcxweb/store/internal/repository"
)

var (
	// ErrInvalidCredentials 表示用户名或密码错误（不区分账号不存在/密码错误/已停用）。
	ErrInvalidCredentials = errors.New("用户名或密码错误")
	// ErrInvalidWelcomeCode 表示欢迎码无效。
	ErrInvalidWelcomeCode = errors.New("欢迎码无效")
	// ErrRegistrationClosed 表示管理员关闭了注册。
	ErrRegistrationClosed = errors.New("注册功能已关闭")
	// ErrUserExists 表示用户名或邮箱已被注册。
	ErrUserExists = errors.New("用户名或邮箱已存在")
	// ErrInvalidInput 表示请求参数缺失或不合法。
	ErrInvalidInput = errors.New("请求参数不合法")
	// ErrInvalidPassword 表示口令不符合安全策略。
	ErrInvalidPassword = errors.New("密码需为 8-64 位，且至少包含字母与数字，首尾不能有空白")
	// ErrOldPassword 表示原密码错误。
	ErrOldPassword = errors.New("原密码错误")
	// ErrSamePassword 表示新旧密码相同。
	ErrSamePassword = errors.New("新密码不能与原密码相同")
	// ErrNotFound 表示目标记录不存在或不属于当前用户。
	ErrNotFound = errors.New("记录不存在")
	// ErrUnauthorized 表示未登录或会话失效。
	ErrUnauthorized = errors.New("未登录或登录已过期")
	// ErrForbidden 表示无权限访问管理员接口。
	ErrForbidden = errors.New("无权限访问")
	// ErrTooManyAttempts 表示触发登录频率限制或账号临时锁定。
	ErrTooManyAttempts = errors.New("登录失败次数过多，请稍后再试")
	// ErrAlreadyInitialized 表示系统已完成首次初始化。
	ErrAlreadyInitialized = errors.New("系统已初始化，不能重复创建管理员")
	// ErrInvalidSetupToken 表示初始化令牌无效。
	ErrInvalidSetupToken = errors.New("初始化令牌无效")
	// ErrSelfOperation 表示管理员试图停用/降权/删除自己。
	ErrSelfOperation = errors.New("不能对当前登录的管理员账号执行该操作")
	// ErrLastAdmin 表示操作会导致系统失去最后一个启用的管理员。
	ErrLastAdmin = errors.New("不能停用、降权或删除最后一个启用中的管理员")
	// ErrAccountHasData 表示账号仍有授权码/OEM 数据需要显式级联删除。
	ErrAccountHasData = errors.New("账号名下仍有授权码或 OEM 数据，请使用强制级联删除")
)

// UpdateAuthCodeInput 表示编辑授权码时允许更新的字段（nil 表示未传，保持原值）。
type UpdateAuthCodeInput struct {
	Code              *string
	Project           *string
	IsAuthLimit       *int
	AuthorizationDays *int
	AuthCode          *string
}

// AccountPatch 管理员编辑账号资料的可选字段。
type AccountPatch struct {
	Name     *string
	Email    *string
	IsAdmin  *bool
	IsActive *bool
}

// Settings 管理员后台可维护的商店设置。
type Settings struct {
	RegistrationOpen bool   `json:"registrationOpen"`
	WelcomeCode      string `json:"welcomeCode"`
}

// Overview 管理员后台概览统计。
type Overview struct {
	Users          int64  `json:"users"`
	ActiveUsers    int64  `json:"activeUsers"`
	DisabledUsers  int64  `json:"disabledUsers"`
	Admins         int64  `json:"admins"`
	AuthCodes      int64  `json:"authCodes"`
	OemLicenses    int64  `json:"oemLicenses"`
	LicenseTotal   int64  `json:"licenseTotal"`
	SigningKeyID   string `json:"signingKeyId"`
	RegistrationOn bool   `json:"registrationOpen"`
}

// Service 聚合配置、存储、签名密钥与共享授权协议。
type Service struct {
	Config      config.Config
	Repo        *repository.Repository
	signingKey  ed25519.PrivateKey
	signingID   string
	publicKeys  map[string]ed25519.PublicKey
	mu          sync.Mutex
	attempts    map[string][]time.Time
	nowProvider func() time.Time
}

const (
	accountLockThreshold = 5
	accountLockDuration  = 15 * time.Minute
	rateLimitWindow      = 5 * time.Minute
	rateLimitMaxAttempts = 20
)

// loadStoreSigningKey 加载授权签名私钥（禁止内置任何生产/开发私钥）：
//  1. FCXWEB_LICENSE_PRIVATE_KEY 内联 PEM；
//  2. FCXWEB_LICENSE_KEY_PATH / STORE_LICENSE_KEY_PATH / STORE_LICENSE_PRIVATE_KEY_PATH / config.LicenseKeyPath 指向的文件；
//  3. 文件不存在时在配置路径生成新的 Ed25519 密钥对（0600），并输出对应公钥供 FcxWeb 侧配置。
func loadStoreSigningKey(cfg config.Config) (ed25519.PrivateKey, string, error) {
	if inline := strings.TrimSpace(os.Getenv("FCXWEB_LICENSE_PRIVATE_KEY")); inline != "" {
		block, _ := pem.Decode([]byte(inline))
		if block == nil {
			return nil, "", errors.New("FCXWEB_LICENSE_PRIVATE_KEY 不是合法 PEM")
		}
		parsed, err := x509.ParsePKCS8PrivateKey(block.Bytes)
		if err != nil {
			return nil, "", err
		}
		privateKey, ok := parsed.(ed25519.PrivateKey)
		if !ok {
			return nil, "", errors.New("私钥不是 Ed25519 类型")
		}
		return privateKey, shared.KeyID(privateKey.Public().(ed25519.PublicKey)), nil
	}
	keyPath := ""
	for _, envName := range []string{"FCXWEB_LICENSE_KEY_PATH", "STORE_LICENSE_PRIVATE_KEY_PATH", "STORE_LICENSE_KEY_PATH", "STORE_LICENSE_PRIVATE_KEY"} {
		if v := strings.TrimSpace(os.Getenv(envName)); v != "" {
			keyPath = v
			break
		}
	}
	if keyPath == "" {
		keyPath = strings.TrimSpace(cfg.LicenseKeyPath)
	}
	if keyPath == "" {
		keyPath = filepath.Join(cfg.DataDir, "keys", "license-private.pem")
	}
	created := false
	if _, statErr := os.Stat(keyPath); statErr == nil {
		return shared.LoadPrivateKey(keyPath)
	} else if !os.IsNotExist(statErr) {
		return nil, "", statErr
	}
	// 未找到密钥文件：运行时生成新的 Ed25519 密钥对（0600 落盘）。
	privateKey, keyID, err := shared.LoadOrCreateSigningKey(keyPath)
	if err != nil {
		return nil, "", err
	}
	created = true
	if created {
		if publicPEM, pemErr := shared.EncodePublicKeyPEM(privateKey.Public().(ed25519.PublicKey)); pemErr == nil {
			log.Printf("[store] 已生成授权签名密钥对 key_id=%s，私钥=%s；请将以下公钥配置到 FcxWeb (FCXWEB_LICENSE_PUBLIC_KEY):\n%s", keyID, keyPath, publicPEM)
		}
	}
	return privateKey, keyID, nil
}

// New 创建服务：加载/生成签名密钥、执行存量迁移；不会创建任何默认管理员。
func New(cfg config.Config, repo *repository.Repository) (*Service, error) {
	privateKey, keyID, err := loadStoreSigningKey(cfg)
	if err != nil {
		return nil, fmt.Errorf("加载授权签名私钥失败: %w", err)
	}
	publicKey := privateKey.Public().(ed25519.PublicKey)
	svc := &Service{
		Config:      cfg,
		Repo:        repo,
		signingKey:  privateKey,
		signingID:   keyID,
		publicKeys:  map[string]ed25519.PublicKey{keyID: publicKey},
		attempts:    map[string][]time.Time{},
		nowProvider: time.Now,
	}
	if err := repo.RunMigrations(cfg.AdminUsername); err != nil {
		return nil, err
	}
	svc.migrateLegacySignedAuthCodes()
	return svc, nil
}

// migrateLegacySignedAuthCodes 处理历史签名信封授权码：禁止降级为无签名格式。
// 旧签名仍可验签时使用当前密钥重新签名保存；无法验签的保持原样（不破坏既有数据）。
func (s *Service) migrateLegacySignedAuthCodes() {
	records, err := s.Repo.ListAllAuthCodes("")
	if err != nil {
		return
	}
	for _, record := range records {
		trimmed := strings.TrimSpace(record.AuthCode)
		if !strings.HasPrefix(trimmed, shared.EnvelopePrefix+".") {
			continue
		}
		if strings.Contains(trimmed, "."+s.signingID+".") {
			continue
		}
		parsed, err := shared.DecryptSignedActiveCode(trimmed, s.publicKeys)
		if err != nil {
			continue
		}
		resigned, err := shared.EncryptSignedActiveCode(parsed, s.signingKey, s.signingID)
		if err != nil {
			continue
		}
		_ = s.Repo.Transaction(func(tx *gorm.DB) error {
			return tx.Model(&models.SystemAuthCode{}).Where("id = ?", record.ID).Update("auth_code", resigned).Error
		})
	}
}

// SigningKeyID 返回当前签名密钥的 key_id。
func (s *Service) SigningKeyID() string { return s.signingID }

// TrustedPublicKeys 返回当前受信任验签公钥集合（key_id → 公钥）。
func (s *Service) TrustedPublicKeys() map[string]ed25519.PublicKey {
	out := make(map[string]ed25519.PublicKey, len(s.publicKeys))
	for k, v := range s.publicKeys {
		out[k] = v
	}
	return out
}

func (s *Service) now() time.Time {
	if s.nowProvider != nil {
		return s.nowProvider()
	}
	return time.Now()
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

// StaticLicenseURL 是商店公开发布 license.lic 的固定地址（文件存放在 static/company/ 目录）。
const StaticLicenseURL = "/store/v1/license/download"

// PublishedStaticLicenseURL 是管理员手工发布静态 license.lic 的地址（不再自动写入）。
const PublishedStaticLicenseURL = "/static/company/license.lic"

// ValidatePassword 统一口令策略：8-64 位、至少一个字母与一个数字、首尾不能为空白。
func ValidatePassword(password string) error {
	if len(password) < 8 || len(password) > 64 {
		return ErrInvalidPassword
	}
	if strings.TrimSpace(password) != password {
		return ErrInvalidPassword
	}
	hasLetter := false
	hasDigit := false
	for _, r := range password {
		if unicode.IsSpace(r) {
			return ErrInvalidPassword
		}
		if unicode.IsLetter(r) {
			hasLetter = true
		}
		if unicode.IsDigit(r) {
			hasDigit = true
		}
	}
	if !hasLetter || !hasDigit {
		return ErrInvalidPassword
	}
	return nil
}

var emailPattern = regexp.MustCompile(`^[^@\s]+@[^@\s]+\.[^@\s]+$`)

func validateEmail(email string) error {
	if email == "" {
		return nil
	}
	if len(email) > 255 || !emailPattern.MatchString(email) {
		return ErrInvalidInput
	}
	return nil
}

func validateUsername(username string) error {
	if len(username) < 2 || len(username) > 64 {
		return ErrInvalidInput
	}
	for _, r := range username {
		if unicode.IsSpace(r) || r == '/' || r == '\\' {
			return ErrInvalidInput
		}
	}
	return nil
}

func hashPassword(password string) (string, error) {
	hash, err := bcrypt.GenerateFromPassword([]byte(password), bcrypt.DefaultCost)
	if err != nil {
		return "", err
	}
	return string(hash), nil
}

// ---- 审计 ----

// Audit 写入审计日志（失败不影响主业务，但记录到日志）。
func (s *Service) Audit(actorUUID, action, targetUUID, detail, ip string) {
	entry := &models.AuditLog{
		ActorUUID:  actorUUID,
		Action:     action,
		TargetUUID: targetUUID,
		Detail:     detail,
		IP:         ip,
		CreatedAt:  s.now(),
	}
	if err := s.Repo.CreateAudit(entry); err != nil {
		// 审计失败不应导致主流程崩溃；调用方已记录状态。
		_ = err
	}
}

// ListAudits 管理员分页查询审计日志。
func (s *Service) ListAudits(action, actor, target string, page, size int) ([]models.AuditLog, int64, error) {
	return s.Repo.ListAudits(action, actor, target, page, size)
}

// ---- 会话与登录 ----

func (s *Service) sessionTTL() time.Duration {
	hours := s.Config.SessionTTLHours
	if hours <= 0 {
		hours = 24 * 7
	}
	return time.Duration(hours) * time.Hour
}

func (s *Service) createSession(user *models.User, ip, ua string) (string, *models.UserSession, error) {
	raw, hash, err := middleware.GenerateSessionToken()
	if err != nil {
		return "", nil, err
	}
	now := s.now()
	session := &models.UserSession{
		IDHash:         hash,
		UserUUID:       user.Uuid,
		IsAdminSession: user.IsAdmin,
		ExpiresAt:      now.Add(s.sessionTTL()),
		LastSeenAt:     now,
		IP:             ip,
		UserAgent:      ua,
		CreatedAt:      now,
	}
	if err := s.Repo.CreateSession(session); err != nil {
		return "", nil, err
	}
	return raw, session, nil
}

func (s *Service) rateLimitKey(ip, username string) string {
	return strings.ToLower(strings.TrimSpace(ip)) + "|" + strings.ToLower(strings.TrimSpace(username))
}

func (s *Service) checkRateLimit(ip, username string) bool {
	s.mu.Lock()
	defer s.mu.Unlock()
	now := s.now()
	key := s.rateLimitKey(ip, username)
	entries := s.attempts[key]
	cutoff := now.Add(-rateLimitWindow)
	kept := entries[:0]
	for _, t := range entries {
		if t.After(cutoff) {
			kept = append(kept, t)
		}
	}
	s.attempts[key] = kept
	return len(kept) < rateLimitMaxAttempts
}

func (s *Service) recordRateLimitFailure(ip, username string) {
	s.mu.Lock()
	defer s.mu.Unlock()
	key := s.rateLimitKey(ip, username)
	s.attempts[key] = append(s.attempts[key], s.now())
}

func (s *Service) resetRateLimit(ip, username string) {
	s.mu.Lock()
	defer s.mu.Unlock()
	delete(s.attempts, s.rateLimitKey(ip, username))
}

// Login 校验账号密码并创建服务端会话，返回原始 Cookie 令牌（不持久化明文字段）。
func (s *Service) Login(name, password, ip, userAgent string) (*models.User, string, error) {
	name = strings.TrimSpace(name)
	if name == "" || password == "" {
		return nil, "", ErrInvalidCredentials
	}
	if !s.checkRateLimit(ip, name) {
		s.Audit("", "auth.login.rate_limited", "", "name="+name, ip)
		return nil, "", ErrTooManyAttempts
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
		s.recordRateLimitFailure(ip, name)
		s.Audit("", "auth.login.failed", "", "name="+name+" reason=not_found", ip)
		return nil, "", ErrInvalidCredentials
	}
	now := s.now()
	if !user.IsActive {
		s.recordRateLimitFailure(ip, name)
		s.Audit("", "auth.login.failed", user.Uuid, "reason=inactive", ip)
		return nil, "", ErrInvalidCredentials
	}
	if user.LockedUntil != nil && now.Before(*user.LockedUntil) {
		s.Audit("", "auth.login.locked", user.Uuid, "reason=locked", ip)
		return nil, "", ErrTooManyAttempts
	}
	if err := bcrypt.CompareHashAndPassword([]byte(user.PasswordHash), []byte(password)); err != nil {
		failures := user.FailedLoginCount + 1
		fields := map[string]interface{}{"failed_login_count": failures}
		if failures >= accountLockThreshold {
			lockedUntil := now.Add(accountLockDuration)
			fields["locked_until"] = &lockedUntil
		}
		_ = s.Repo.UpdateUser(user.Uuid, fields)
		s.recordRateLimitFailure(ip, name)
		s.Audit("", "auth.login.failed", user.Uuid, fmt.Sprintf("failures=%d", failures), ip)
		return nil, "", ErrInvalidCredentials
	}
	// bcrypt 成本升级（旧低 cost 哈希登录成功后自动提升）。
	if cost, costErr := bcrypt.Cost([]byte(user.PasswordHash)); costErr == nil && cost < bcrypt.DefaultCost {
		if upgraded, err := hashPassword(password); err == nil {
			_ = s.Repo.UpdateUser(user.Uuid, map[string]interface{}{"password_hash": upgraded})
			user.PasswordHash = upgraded
		}
	}
	lastLogin := now
	_ = s.Repo.UpdateUser(user.Uuid, map[string]interface{}{
		"failed_login_count": 0,
		"locked_until":       nil,
		"last_login_at":      &lastLogin,
	})
	user.FailedLoginCount = 0
	user.LockedUntil = nil
	user.LastLoginAt = &lastLogin
	rawToken, session, err := s.createSession(user, ip, userAgent)
	if err != nil {
		return nil, "", err
	}
	user.IsAdminSession = session != nil && session.IsAdminSession
	s.resetRateLimit(ip, name)
	s.Audit(user.Uuid, "auth.login.success", user.Uuid, "role="+roleName(user.IsAdmin), ip)
	return user, rawToken, nil
}

func roleName(isAdmin bool) string {
	if isAdmin {
		return "admin"
	}
	return "user"
}

// SessionUser 根据 Cookie 原始令牌加载会话与账号，并校验过期/启用状态。
func (s *Service) SessionUser(rawToken, ip, userAgent string) (*models.User, *models.UserSession, error) {
	rawToken = strings.TrimSpace(rawToken)
	if rawToken == "" {
		return nil, nil, ErrUnauthorized
	}
	hash := middleware.HashSessionToken(rawToken)
	session, err := s.Repo.FindSession(hash)
	if err != nil {
		return nil, nil, err
	}
	if session == nil {
		return nil, nil, ErrUnauthorized
	}
	now := s.now()
	if !now.Before(session.ExpiresAt) {
		_ = s.Repo.DeleteSession(hash)
		return nil, nil, ErrUnauthorized
	}
	user, err := s.Repo.FindUserByUUID(session.UserUUID)
	if err != nil {
		return nil, nil, err
	}
	if user == nil || !user.IsActive {
		_ = s.Repo.DeleteSession(hash)
		return nil, nil, ErrUnauthorized
	}
	// 降权后旧会话即使未删除也不再具备管理员权限；额外做一致性收敛。
	if session.IsAdminSession && !user.IsAdmin {
		_ = s.Repo.DeleteSession(hash)
		return nil, nil, ErrUnauthorized
	}
	_ = s.Repo.TouchSession(hash, now)
	session.LastSeenAt = now
	if ip != "" {
		_ = ip
	}
	if userAgent != "" {
		_ = userAgent
	}
	return user, session, nil
}

// AdminSessionUser 校验管理员后台权限：账号 is_admin 且当前会话 is_admin_session。
func (s *Service) AdminSessionUser(rawToken, ip, userAgent string) (*models.User, *models.UserSession, error) {
	user, session, err := s.SessionUser(rawToken, ip, userAgent)
	if err != nil {
		return nil, nil, err
	}
	if !user.IsAdmin || !session.IsAdminSession {
		return nil, nil, ErrForbidden
	}
	return user, session, nil
}

// Logout 删除当前会话并记录审计。
func (s *Service) Logout(rawToken, ip string) error {
	rawToken = strings.TrimSpace(rawToken)
	if rawToken == "" {
		return nil
	}
	hash := middleware.HashSessionToken(rawToken)
	session, _ := s.Repo.FindSession(hash)
	if err := s.Repo.DeleteSession(hash); err != nil {
		return err
	}
	if session != nil {
		s.Audit(session.UserUUID, "auth.logout", session.UserUUID, "", ip)
	}
	return nil
}

// ChangePassword 校验旧密码、执行策略、保留当前会话（轮换令牌）并吊销其它会话。
func (s *Service) ChangePassword(userUUID, currentRawToken, oldPassword, newPassword, ip, userAgent string) (*models.User, string, error) {
	if err := ValidatePassword(newPassword); err != nil {
		return nil, "", err
	}
	if oldPassword == newPassword {
		return nil, "", ErrSamePassword
	}
	user, err := s.Repo.FindUserByUUID(userUUID)
	if err != nil {
		return nil, "", err
	}
	if user == nil {
		return nil, "", ErrUnauthorized
	}
	if err := bcrypt.CompareHashAndPassword([]byte(user.PasswordHash), []byte(oldPassword)); err != nil {
		s.Audit(user.Uuid, "auth.change_password.failed", user.Uuid, "reason=old_password", ip)
		return nil, "", ErrOldPassword
	}
	hash, err := hashPassword(newPassword)
	if err != nil {
		return nil, "", err
	}
	oldHash := middleware.HashSessionToken(currentRawToken)
	if err := s.Repo.UpdateUser(userUUID, map[string]interface{}{
		"password_hash":        hash,
		"must_change_password": false,
		"failed_login_count":   0,
		"locked_until":         nil,
	}); err != nil {
		return nil, "", err
	}
	user.PasswordHash = hash
	user.MustChangePassword = false
	if err := s.Repo.DropOtherSessions(userUUID, oldHash); err != nil {
		return nil, "", err
	}
	_ = s.Repo.DeleteSession(oldHash)
	rawToken, session, err := s.createSession(user, ip, userAgent)
	if err != nil {
		return nil, "", err
	}
	user.IsAdminSession = session != nil && session.IsAdminSession
	s.Audit(user.Uuid, "auth.change_password", user.Uuid, "", ip)
	return user, rawToken, nil
}

// UpdateProfile 用户后台仅允许修改自己的基础资料字段。
func (s *Service) UpdateProfile(userUUID, name, email, ip string) (*models.User, error) {
	user, err := s.Repo.FindUserByUUID(userUUID)
	if err != nil {
		return nil, err
	}
	if user == nil {
		return nil, ErrUnauthorized
	}
	updates := map[string]interface{}{}
	if name = strings.TrimSpace(name); name != "" && name != user.Name {
		if err := validateUsername(name); err != nil {
			return nil, err
		}
		existing, err := s.Repo.FindUserByName(name)
		if err != nil {
			return nil, err
		}
		if existing != nil && existing.Uuid != userUUID {
			return nil, ErrUserExists
		}
		updates["name"] = name
	}
	if email = strings.TrimSpace(email); email != "" && !strings.EqualFold(email, user.Email) {
		if err := validateEmail(email); err != nil {
			return nil, err
		}
		existing, err := s.Repo.FindUserByEmail(email)
		if err != nil {
			return nil, err
		}
		if existing != nil && existing.Uuid != userUUID {
			return nil, ErrUserExists
		}
		updates["email"] = email
	}
	if len(updates) > 0 {
		if err := s.Repo.UpdateUser(userUUID, updates); err != nil {
			return nil, err
		}
		s.Audit(userUUID, "auth.profile.update", userUUID, "", ip)
	}
	if name, ok := updates["name"].(string); ok {
		user.Name = name
	}
	if email, ok := updates["email"].(string); ok {
		user.Email = email
	}
	return user, nil
}

// ---- 首次初始化 setup ----

// HasAdmin 返回系统是否已有任何管理员账号。
func (s *Service) HasAdmin() (bool, error) {
	count, err := s.Repo.CountAdmins()
	return count > 0, err
}

// SetupAdmin 首次初始化首个管理员；已有管理员时拒绝重复初始化。
func (s *Service) SetupAdmin(setupToken, username, email, password, ip, userAgent string) (*models.User, string, error) {
	hasAdmin, err := s.HasAdmin()
	if err != nil {
		return nil, "", err
	}
	if hasAdmin {
		return nil, "", ErrAlreadyInitialized
	}
	expected := strings.TrimSpace(s.Config.SetupToken)
	provided := strings.TrimSpace(setupToken)
	if expected == "" || provided == "" || subtle.ConstantTimeCompare([]byte(expected), []byte(provided)) != 1 {
		s.Audit("", "setup.failed", "", "reason=invalid_token", ip)
		return nil, "", ErrInvalidSetupToken
	}
	username = strings.TrimSpace(username)
	email = strings.TrimSpace(email)
	if err := validateUsername(username); err != nil {
		return nil, "", err
	}
	if err := validateEmail(email); err != nil {
		return nil, "", err
	}
	if err := ValidatePassword(password); err != nil {
		return nil, "", err
	}
	hash, err := hashPassword(password)
	if err != nil {
		return nil, "", err
	}
	now := s.now()
	admin := &models.User{
		Uuid:         newUUID(),
		Name:         username,
		Email:        email,
		PasswordHash: hash,
		IsAdmin:      true,
		IsActive:     true,
		LastLoginAt:  &now,
		CreatedAt:    now,
		UpdatedAt:    now,
	}
	if err := s.Repo.CreateUser(admin); err != nil {
		return nil, "", err
	}
	_ = s.Repo.ClaimLegacyLicense(admin.Uuid)
	if _, err := s.ensureCompanyLicense(admin.Uuid); err != nil {
		return nil, "", err
	}
	rawToken, session, err := s.createSession(admin, ip, userAgent)
	if err != nil {
		return nil, "", err
	}
	admin.IsAdminSession = session != nil && session.IsAdminSession
	s.Audit(admin.Uuid, "setup.admin.created", admin.Uuid, "first admin initialized", ip)
	return admin, rawToken, nil
}

// ---- 注册与设置 ----

// GetSettings 读取商店设置（默认关闭注册）。
func (s *Service) GetSettings() (Settings, error) {
	raw, err := s.Repo.GetAllSettings()
	if err != nil {
		return Settings{}, err
	}
	return Settings{
		RegistrationOpen: strings.EqualFold(strings.TrimSpace(raw["registration_open"]), "true"),
		WelcomeCode:      raw["welcome_code"],
	}, nil
}

// UpdateSettings 管理员更新注册开关与欢迎码。
func (s *Service) UpdateSettings(actorUUID string, registrationOpen bool, welcomeCode, ip string) (Settings, error) {
	welcomeCode = strings.TrimSpace(welcomeCode)
	if len(welcomeCode) > 64 {
		return Settings{}, ErrInvalidInput
	}
	openValue := "false"
	if registrationOpen {
		openValue = "true"
	}
	if err := s.Repo.SetSetting("registration_open", openValue); err != nil {
		return Settings{}, err
	}
	if err := s.Repo.SetSetting("welcome_code", welcomeCode); err != nil {
		return Settings{}, err
	}
	s.Audit(actorUUID, "admin.settings.update", "", fmt.Sprintf("registration_open=%t", registrationOpen), ip)
	return Settings{RegistrationOpen: registrationOpen, WelcomeCode: welcomeCode}, nil
}

// Register 用户自助注册：默认关闭，开启后校验 store_settings 欢迎码。
func (s *Service) Register(username, password, email, welcomeCode, ip string) (*models.User, error) {
	settings, err := s.GetSettings()
	if err != nil {
		return nil, err
	}
	if !settings.RegistrationOpen {
		s.Audit("", "auth.register.closed", "", "", ip)
		return nil, ErrRegistrationClosed
	}
	username = strings.TrimSpace(username)
	email = strings.TrimSpace(email)
	welcomeCode = strings.TrimSpace(welcomeCode)
	if err := validateUsername(username); err != nil {
		return nil, err
	}
	if err := validateEmail(email); err != nil {
		return nil, err
	}
	if err := ValidatePassword(password); err != nil {
		return nil, err
	}
	if expected := strings.TrimSpace(settings.WelcomeCode); expected == "" || !strings.EqualFold(expected, welcomeCode) {
		return nil, ErrInvalidWelcomeCode
	}
	if existing, err := s.Repo.FindUserByName(username); err != nil {
		return nil, err
	} else if existing != nil {
		return nil, ErrUserExists
	}
	if email != "" {
		if existing, err := s.Repo.FindUserByEmail(email); err != nil {
			return nil, err
		} else if existing != nil {
			return nil, ErrUserExists
		}
	}
	hash, err := hashPassword(password)
	if err != nil {
		return nil, err
	}
	now := s.now()
	user := &models.User{
		Uuid:         newUUID(),
		Name:         username,
		Email:        email,
		PasswordHash: hash,
		IsAdmin:      false,
		IsActive:     true,
		CreatedAt:    now,
		UpdatedAt:    now,
	}
	if err := s.Repo.CreateUser(user); err != nil {
		return nil, err
	}
	// 新用户首次访问时按需生成自己的默认 OEM 配置，这里提前确保数据隔离。
	if _, err := s.ensureCompanyLicense(user.Uuid); err != nil {
		return nil, err
	}
	s.Audit(user.Uuid, "auth.register", user.Uuid, "", ip)
	return user, nil
}

// ---- 管理员账号管理 ----

// ListAccounts 分页列出账号（管理员后台）。
func (s *Service) ListAccounts(search, role, status string, page, size int) ([]models.User, int64, error) {
	return s.Repo.ListUsers(search, role, status, page, size)
}

// GetAccount 按 UUID 获取账号。
func (s *Service) GetAccount(uuid string) (*models.User, error) {
	user, err := s.Repo.FindUserByUUID(uuid)
	if err != nil {
		return nil, err
	}
	if user == nil {
		return nil, ErrNotFound
	}
	return user, nil
}

// CreateAccount 管理员创建账号（显式密码，不创建默认口令）。
func (s *Service) CreateAccount(actorUUID, username, email, password string, isAdmin bool, ip string) (*models.User, error) {
	username = strings.TrimSpace(username)
	email = strings.TrimSpace(email)
	if err := validateUsername(username); err != nil {
		return nil, err
	}
	if err := validateEmail(email); err != nil {
		return nil, err
	}
	if err := ValidatePassword(password); err != nil {
		return nil, err
	}
	if existing, err := s.Repo.FindUserByName(username); err != nil {
		return nil, err
	} else if existing != nil {
		return nil, ErrUserExists
	}
	if email != "" {
		if existing, err := s.Repo.FindUserByEmail(email); err != nil {
			return nil, err
		} else if existing != nil {
			return nil, ErrUserExists
		}
	}
	hash, err := hashPassword(password)
	if err != nil {
		return nil, err
	}
	now := s.now()
	user := &models.User{
		Uuid:         newUUID(),
		Name:         username,
		Email:        email,
		PasswordHash: hash,
		IsAdmin:      isAdmin,
		IsActive:     true,
		CreatedAt:    now,
		UpdatedAt:    now,
	}
	if err := s.Repo.CreateUser(user); err != nil {
		return nil, err
	}
	if _, err := s.ensureCompanyLicense(user.Uuid); err != nil {
		return nil, err
	}
	s.Audit(actorUUID, "admin.account.create", user.Uuid, "is_admin="+roleName(isAdmin), ip)
	return user, nil
}

// UpdateAccount 管理员编辑账号名称/邮箱/角色/启用状态（含自我保护与最后管理员保护）。
func (s *Service) UpdateAccount(actorUUID, targetUUID string, patch AccountPatch, ip string) (*models.User, error) {
	target, err := s.GetAccount(targetUUID)
	if err != nil {
		return nil, err
	}
	updates := map[string]interface{}{}
	auditParts := []string{}
	if patch.Name != nil {
		name := strings.TrimSpace(*patch.Name)
		if name != target.Name {
			if err := validateUsername(name); err != nil {
				return nil, err
			}
			existing, err := s.Repo.FindUserByName(name)
			if err != nil {
				return nil, err
			}
			if existing != nil && existing.Uuid != targetUUID {
				return nil, ErrUserExists
			}
			updates["name"] = name
			auditParts = append(auditParts, "name")
		}
	}
	if patch.Email != nil {
		email := strings.TrimSpace(*patch.Email)
		if !strings.EqualFold(email, target.Email) {
			if err := validateEmail(email); err != nil {
				return nil, err
			}
			if email != "" {
				existing, err := s.Repo.FindUserByEmail(email)
				if err != nil {
					return nil, err
				}
				if existing != nil && existing.Uuid != targetUUID {
					return nil, ErrUserExists
				}
			}
			updates["email"] = email
			auditParts = append(auditParts, "email")
		}
	}
	if patch.IsAdmin != nil && *patch.IsAdmin != target.IsAdmin {
		if !*patch.IsAdmin {
			if targetUUID == actorUUID {
				return nil, ErrSelfOperation
			}
			if target.IsAdmin && target.IsActive {
				activeAdmins, err := s.Repo.CountActiveAdmins()
				if err != nil {
					return nil, err
				}
				if activeAdmins <= 1 {
					return nil, ErrLastAdmin
				}
			}
		}
		updates["is_admin"] = *patch.IsAdmin
		auditParts = append(auditParts, "is_admin="+roleName(*patch.IsAdmin))
		if *patch.IsAdmin {
			if err := s.Repo.MarkAdminSessions(targetUUID); err != nil {
				return nil, err
			}
		} else if err := s.Repo.DropAccountSessions(targetUUID); err != nil {
			return nil, err
		}
	}
	if patch.IsActive != nil && *patch.IsActive != target.IsActive {
		if !*patch.IsActive {
			if targetUUID == actorUUID {
				return nil, ErrSelfOperation
			}
			if target.IsAdmin {
				activeAdmins, err := s.Repo.CountActiveAdmins()
				if err != nil {
					return nil, err
				}
				if activeAdmins <= 1 {
					return nil, ErrLastAdmin
				}
			}
		}
		updates["is_active"] = *patch.IsActive
		auditParts = append(auditParts, fmt.Sprintf("is_active=%t", *patch.IsActive))
		if !*patch.IsActive {
			if err := s.Repo.DropAccountSessions(targetUUID); err != nil {
				return nil, err
			}
		}
	}
	if len(updates) > 0 {
		if err := s.Repo.UpdateUser(targetUUID, updates); err != nil {
			return nil, err
		}
		s.Audit(actorUUID, "admin.account.update", targetUUID, strings.Join(auditParts, ","), ip)
	}
	return s.GetAccount(targetUUID)
}

// SetAccountActive 启用/停用账号（带自我保护与最后管理员保护）。
func (s *Service) SetAccountActive(actorUUID, targetUUID string, active bool, ip string) (*models.User, error) {
	value := active
	return s.UpdateAccount(actorUUID, targetUUID, AccountPatch{IsActive: &value}, ip)
}

// SetAccountAdmin 提权/降权账号（提权标记现有会话，降权立即吊销全部会话）。
func (s *Service) SetAccountAdmin(actorUUID, targetUUID string, isAdmin bool, ip string) (*models.User, error) {
	value := isAdmin
	return s.UpdateAccount(actorUUID, targetUUID, AccountPatch{IsAdmin: &value}, ip)
}

// ResetAccountPassword 管理员重置密码：强制下次改密并吊销该账号全部会话。
func (s *Service) ResetAccountPassword(actorUUID, targetUUID, newPassword, ip string) error {
	target, err := s.GetAccount(targetUUID)
	if err != nil {
		return err
	}
	if err := ValidatePassword(newPassword); err != nil {
		return err
	}
	hash, err := hashPassword(newPassword)
	if err != nil {
		return err
	}
	if err := s.Repo.UpdateUser(target.Uuid, map[string]interface{}{
		"password_hash":        hash,
		"must_change_password": true,
		"failed_login_count":   0,
		"locked_until":         nil,
	}); err != nil {
		return err
	}
	if err := s.Repo.DropAccountSessions(target.Uuid); err != nil {
		return err
	}
	s.Audit(actorUUID, "admin.account.reset_password", target.Uuid, "sessions_revoked=true must_change_password=true", ip)
	return nil
}

// DeleteAccount 删除账号：默认阻止删除仍有授权码数据的账号，force=true 时级联删除。
func (s *Service) DeleteAccount(actorUUID, targetUUID string, force bool, ip string) error {
	target, err := s.GetAccount(targetUUID)
	if err != nil {
		return err
	}
	if targetUUID == actorUUID {
		return ErrSelfOperation
	}
	if target.IsAdmin && target.IsActive {
		activeAdmins, err := s.Repo.CountActiveAdmins()
		if err != nil {
			return err
		}
		if activeAdmins <= 1 {
			return ErrLastAdmin
		}
	}
	codeCount, err := s.Repo.CountAuthCodes(targetUUID)
	if err != nil {
		return err
	}
	if codeCount > 0 && !force {
		return ErrAccountHasData
	}
	if err := s.Repo.Transaction(func(tx *gorm.DB) error {
		if force {
			if err := tx.Where("user_uuid = ?", targetUUID).Delete(&models.SystemAuthCode{}).Error; err != nil {
				return err
			}
		}
		if err := tx.Where("user_uuid = ?", targetUUID).Delete(&models.CompanyLicense{}).Error; err != nil {
			return err
		}
		if err := tx.Where("user_uuid = ?", targetUUID).Delete(&models.UserSession{}).Error; err != nil {
			return err
		}
		return tx.Where("uuid = ?", targetUUID).Delete(&models.User{}).Error
	}); err != nil {
		return err
	}
	s.Audit(actorUUID, "admin.account.delete", targetUUID, fmt.Sprintf("force=%t name=%s", force, target.Name), ip)
	return nil
}

// ---- 授权码 ----

var machineCodePattern = regexp.MustCompile(`^[A-Za-z0-9_-]{4,64}$`)

func normalizeLimit(value int) int {
	if value != 0 {
		return 1
	}
	return 0
}

const maxAuthorizationDays = 36500

func normalizeDays(value int) int {
	if value < 0 {
		return 0
	}
	return value
}

// validateAuthorizationBinding 校验限时/不限期与天数组合，避免生成语义矛盾或溢出有效期的授权码。
func validateAuthorizationBinding(isAuthLimit, authorizationDays int) error {
	if authorizationDays > maxAuthorizationDays {
		return errors.New("授权天数不能超过 36500 天")
	}
	if normalizeLimit(isAuthLimit) == 1 && normalizeDays(authorizationDays) <= 0 {
		return errors.New("限时授权的授权天数必须大于 0")
	}
	return nil
}

func validateMachineCode(machineCode string) (string, error) {
	machineCode = strings.TrimSpace(machineCode)
	if machineCode == "" {
		return "", errors.New("机器码不能为空")
	}
	if !machineCodePattern.MatchString(machineCode) {
		return "", errors.New("机器码格式非法（仅允许 4-64 位字母、数字、下划线与连字符）")
	}
	return machineCode, nil
}

func (s *Service) generateAuthCode(machineCode string, isAuthLimit, authorizationDays int, createDate string) (string, error) {
	if createDate == "" {
		createDate = s.now().Format(shared.CreateDateLayout)
	}
	// 商店生成的授权码始终使用当前签名私钥签发 Ed25519 签名信封，不再产出无签名格式。
	return shared.EncryptSignedActiveCode(shared.ActiveLicense{
		ISMProtectedID:    strings.TrimSpace(machineCode),
		CreateDate:        createDate,
		IsBatch:           0,
		AuthorizationDays: normalizeDays(authorizationDays),
		IsAuthLimit:       normalizeLimit(isAuthLimit),
	}, s.signingKey, s.signingID)
}

func (s *Service) decodeAuthCode(code string) (shared.ActiveLicense, error) {
	return shared.DecryptActiveCodePolicy(strings.TrimSpace(code), s.publicKeys)
}

// ListAuthCodes 返回当前用户的授权码列表。
func (s *Service) ListAuthCodes(userUUID string) ([]models.SystemAuthCode, error) {
	return s.Repo.ListAuthCodes(userUUID)
}

// ListAllAuthCodes 管理员查询全部或指定用户的授权码。
func (s *Service) ListAllAuthCodes(userUUID string) ([]models.SystemAuthCode, error) {
	return s.Repo.ListAllAuthCodes(userUUID)
}

// CreateAuthCode 用户后台创建授权码（强制绑定当前用户）。
func (s *Service) CreateAuthCode(userUUID, machineCode, project string, isAuthLimit, authorizationDays int) (*models.SystemAuthCode, error) {
	return s.CreateAuthCodeWithAudit(userUUID, userUUID, machineCode, project, isAuthLimit, authorizationDays, "")
}

// CreateAuthCodeWithAudit 创建授权码并写审计（管理员代建时 actor 与 target 不同）。
func (s *Service) CreateAuthCodeWithAudit(actorUUID, targetUUID, machineCode, project string, isAuthLimit, authorizationDays int, ip string) (*models.SystemAuthCode, error) {
	target, err := s.Repo.FindUserByUUID(targetUUID)
	if err != nil {
		return nil, err
	}
	if target == nil {
		return nil, ErrNotFound
	}
	machineCode, err = validateMachineCode(machineCode)
	if err != nil {
		return nil, err
	}
	project = strings.TrimSpace(project)
	if project == "" {
		project = "FcxWeb"
	}
	if len(project) > 128 {
		return nil, ErrInvalidInput
	}
	limit := normalizeLimit(isAuthLimit)
	days := normalizeDays(authorizationDays)
	if err := validateAuthorizationBinding(limit, days); err != nil {
		return nil, err
	}
	authCode, err := s.generateAuthCode(machineCode, limit, days, "")
	if err != nil {
		return nil, err
	}
	now := s.now()
	record := &models.SystemAuthCode{
		UserUuid:          targetUUID,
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
		if err := tx.Model(&models.SystemAuthCode{}).Where("user_uuid = ?", targetUUID).Count(&count).Error; err != nil {
			return err
		}
		return tx.Model(&models.User{}).Where("uuid = ?", targetUUID).Update("code_count", count).Error
	})
	if err != nil {
		return nil, err
	}
	s.Audit(actorUUID, "authcode.create", targetUUID, fmt.Sprintf("id=%d machine=%s", record.ID, machineCode), ip)
	return record, nil
}

// EditAuthCode 用户后台编辑自己的授权码。
func (s *Service) EditAuthCode(userUUID string, id uint, input UpdateAuthCodeInput) (*models.SystemAuthCode, error) {
	return s.EditAuthCodeWithAudit(userUUID, userUUID, id, input, "")
}

// EditAuthCodeWithAudit 编辑授权码：校验已有签名与字段绑定，重新签发绑定当前私钥。
func (s *Service) EditAuthCodeWithAudit(actorUUID, targetUUID string, id uint, input UpdateAuthCodeInput, ip string) (*models.SystemAuthCode, error) {
	var updated models.SystemAuthCode
	err := s.Repo.Transaction(func(tx *gorm.DB) error {
		var record models.SystemAuthCode
		query := tx.Where("id = ?", id)
		if targetUUID != "" {
			query = query.Where("user_uuid = ?", targetUUID)
		}
		if err := query.First(&record).Error; err != nil {
			if errors.Is(err, gorm.ErrRecordNotFound) {
				return ErrNotFound
			}
			return err
		}
		// 校验已有授权码签名、机器码与时长绑定关系。
		existing, err := s.decodeAuthCode(record.AuthCode)
		if err != nil {
			return errors.New("已有授权码解析失败，拒绝编辑")
		}
		if !strings.EqualFold(strings.TrimSpace(existing.ISMProtectedID), strings.TrimSpace(record.Code)) {
			return errors.New("已有授权码机器码与记录不一致，拒绝编辑")
		}
		machineCode := record.Code
		if input.Code != nil {
			trimmed, err := validateMachineCode(*input.Code)
			if err != nil {
				return err
			}
			machineCode = trimmed
		}
		project := record.Project
		if input.Project != nil {
			project = strings.TrimSpace(*input.Project)
			if project == "" {
				project = "FcxWeb"
			}
			if len(project) > 128 {
				return ErrInvalidInput
			}
		}
		limit := record.IsAuthLimit
		if input.IsAuthLimit != nil {
			limit = normalizeLimit(*input.IsAuthLimit)
		}
		days := record.AuthorizationDays
		if input.AuthorizationDays != nil {
			days = normalizeDays(*input.AuthorizationDays)
		}
		if err := validateAuthorizationBinding(limit, days); err != nil {
			return err
		}
		authCode := ""
		useProvided := false
		if input.AuthCode != nil {
			provided := strings.TrimSpace(*input.AuthCode)
			if provided != "" {
				parsed, err := s.decodeAuthCode(provided)
				if err == nil &&
					strings.EqualFold(strings.TrimSpace(parsed.ISMProtectedID), machineCode) &&
					normalizeLimit(parsed.IsAuthLimit) == limit &&
					normalizeDays(parsed.AuthorizationDays) == days &&
					parsed.CreateDate == existing.CreateDate {
					authCode = provided
					useProvided = true
				}
			}
		}
		if !useProvided {
			generated, err := s.generateAuthCode(machineCode, limit, days, existing.CreateDate)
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
		record.UpdatedAt = s.now()
		if err := tx.Save(&record).Error; err != nil {
			return err
		}
		updated = record
		return nil
	})
	if err != nil {
		return nil, err
	}
	s.Audit(actorUUID, "authcode.update", updated.UserUuid, fmt.Sprintf("id=%d", updated.ID), ip)
	return &updated, nil
}

// DeleteAuthCode 用户后台删除自己的授权码并更新计数。
func (s *Service) DeleteAuthCode(userUUID string, id uint) error {
	return s.DeleteAuthCodeWithAudit(userUUID, userUUID, id, "")
}

// DeleteAuthCodeWithAudit 删除指定用户的授权码并写审计。
func (s *Service) DeleteAuthCodeWithAudit(actorUUID, targetUUID string, id uint, ip string) error {
	err := s.Repo.Transaction(func(tx *gorm.DB) error {
		var record models.SystemAuthCode
		query := tx.Where("id = ?", id)
		if targetUUID != "" {
			query = query.Where("user_uuid = ?", targetUUID)
		}
		if err := query.First(&record).Error; err != nil {
			if errors.Is(err, gorm.ErrRecordNotFound) {
				return ErrNotFound
			}
			return err
		}
		if err := tx.Delete(&record).Error; err != nil {
			return err
		}
		var count int64
		if err := tx.Model(&models.SystemAuthCode{}).Where("user_uuid = ?", record.UserUuid).Count(&count).Error; err != nil {
			return err
		}
		return tx.Model(&models.User{}).Where("uuid = ?", record.UserUuid).
			Update("code_count", count).Error
	})
	if err != nil {
		return err
	}
	s.Audit(actorUUID, "authcode.delete", targetUUID, fmt.Sprintf("id=%d", id), ip)
	return nil
}

// FindAuthCodeByID 按 ID 查询授权码（管理员跨用户操作时定位目标用户）。
func (s *Service) FindAuthCodeByID(id uint) (*models.SystemAuthCode, error) {
	record, err := s.Repo.FindAuthCode("", id)
	if err != nil {
		return nil, err
	}
	if record == nil {
		return nil, ErrNotFound
	}
	return record, nil
}

// ---- OEM 授权（每用户隔离） ----

func defaultOEMLicense(ownerName string) shared.OEMLicense {
	systemName := "FcxWeb 组态监控软件"
	if strings.TrimSpace(ownerName) != "" {
		systemName = "FcxWeb 组态监控软件（" + strings.TrimSpace(ownerName) + "）"
	}
	return shared.OEMLicense{
		SystemName:       systemName,
		SystemUrl:        "http://localhost:8081",
		SystemDynamicUrl: "",
		SystemAPPName:    "FcxWeb",
		SystemCompany:    "阜阳宏连科技有限公司",
		Copyright:        "版本:V3.01.RC08 Operated by 阜阳宏连科技有限公司 Copyright2021 All rights reserved",
		SystemLogo:       "",
		SystemLoginBg:    "",
		SystemBg:         "",
	}
}

func companyLicenseModel(userUUID string, oem shared.OEMLicense, existing *models.CompanyLicense) models.CompanyLicense {
	record := models.CompanyLicense{}
	if existing != nil {
		record = *existing
	}
	record.UserUUID = userUUID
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
	return record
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

func (s *Service) ensureCompanyLicense(userUUID string) (*models.CompanyLicense, error) {
	record, err := s.Repo.FindCompanyLicense(userUUID)
	if err != nil {
		return nil, err
	}
	if record != nil {
		return record, nil
	}
	user, err := s.Repo.FindUserByUUID(userUUID)
	if err != nil {
		return nil, err
	}
	if user == nil {
		return nil, ErrNotFound
	}
	now := s.now()
	created := companyLicenseModel(userUUID, defaultOEMLicense(user.Name), nil)
	created.CreatedAt = now
	created.UpdatedAt = now
	if err := s.Repo.SaveCompanyLicense(&created); err != nil {
		return nil, err
	}
	return &created, nil
}

// GetCompanyLicense 返回指定用户自己的 OEM 品牌/授权配置。
func (s *Service) GetCompanyLicense(userUUID string) (shared.OEMLicense, error) {
	record, err := s.ensureCompanyLicense(userUUID)
	if err != nil {
		return shared.OEMLicense{}, err
	}
	return companyLicenseFromModel(*record), nil
}

// staticLicensePath 返回 static/company/license.lic 的落盘路径。
func (s *Service) staticLicensePath() string {
	base := strings.TrimSpace(s.Config.DataDir)
	if base == "" {
		base = "."
	}
	return filepath.Join(base, "static", "company", "license.lic")
}

// writeStaticLicense 将 license.lic 原子写入 static/company/ 目录。
func (s *Service) writeStaticLicense(data []byte) error {
	path := s.staticLicensePath()
	dir := filepath.Dir(path)
	if err := os.MkdirAll(dir, 0o755); err != nil {
		return err
	}
	tmp := filepath.Join(dir, fmt.Sprintf(".license-%d.tmp", time.Now().UnixNano()))
	if err := os.WriteFile(tmp, data, 0o644); err != nil {
		return err
	}
	if err := os.Rename(tmp, path); err != nil {
		_ = os.Remove(tmp)
		return err
	}
	return nil
}

// publishStaticLicense 按指定用户的 OEM 配置重新生成并更新 static/company/license.lic。
func (s *Service) publishStaticLicense(userUUID string) error {
	data, _, err := s.LicenseFileForUser(userUUID)
	if err != nil {
		return err
	}
	return s.writeStaticLicense(data)
}

// StaticLicenseFile 仅读取管理员手工发布的 static/company/license.lic。
// 不再按最近更新的租户 OEM 配置自动生成/覆盖静态文件，避免跨租户串号。
func (s *Service) StaticLicenseFile() ([]byte, error) {
	path := s.staticLicensePath()
	if data, err := os.ReadFile(path); err == nil && len(data) > 0 {
		return data, nil
	} else if err != nil {
		return nil, ErrNotFound
	}
	return nil, ErrNotFound
}

// SaveCompanyLicense 保存指定用户自己的 OEM 配置（只更新该用户行）。
func (s *Service) SaveCompanyLicense(userUUID string, oem shared.OEMLicense) error {
	return s.SaveCompanyLicenseWithAudit(userUUID, userUUID, oem, "")
}

// SaveCompanyLicenseWithAudit 管理员代用户保存 OEM 配置并审计。
func (s *Service) SaveCompanyLicenseWithAudit(actorUUID, targetUUID string, oem shared.OEMLicense, ip string) error {
	user, err := s.Repo.FindUserByUUID(targetUUID)
	if err != nil {
		return err
	}
	if user == nil {
		return ErrNotFound
	}
	if err := oem.Validate(); err != nil {
		return err
	}
	existing, err := s.ensureCompanyLicense(targetUUID)
	if err != nil {
		return err
	}
	if existing == nil {
		return ErrNotFound
	}
	record := companyLicenseModel(targetUUID, oem, existing)
	record.UpdatedAt = s.now()
	if err := s.Repo.SaveCompanyLicense(&record); err != nil {
		return err
	}
	if err := s.Repo.UpdateUser(targetUUID, map[string]interface{}{
		"license_count": gorm.Expr("license_count + 1"),
	}); err != nil {
		return err
	}
	s.Audit(actorUUID, "oem.save", targetUUID, "", ip)
	return nil
}

// UploadCompanyLicense 校验并保存上传的 license.lic（兼容无签名旧格式与签名信封）。
func (s *Service) UploadCompanyLicense(userUUID string, data []byte) (shared.OEMLicense, error) {
	return s.UploadCompanyLicenseWithAudit(userUUID, userUUID, data, "")
}

// UploadCompanyLicenseWithAudit 管理员代用户上传 OEM 授权文件并审计。
func (s *Service) UploadCompanyLicenseWithAudit(actorUUID, targetUUID string, data []byte, ip string) (shared.OEMLicense, error) {
	oem, err := shared.DecryptOEMLicenseBytesPolicy(data, s.publicKeys)
	if err != nil {
		return shared.OEMLicense{}, err
	}
	if err := oem.Validate(); err != nil {
		return shared.OEMLicense{}, err
	}
	if err := s.SaveCompanyLicenseWithAudit(actorUUID, targetUUID, oem, ip); err != nil {
		return shared.OEMLicense{}, err
	}
	return oem, nil
}

// LicenseFileForUser 生成该用户的 license.lic：AES 加密 OEM 内容并使用当前私钥签名。
func (s *Service) LicenseFileForUser(userUUID string) ([]byte, shared.OEMLicense, error) {
	oem, err := s.GetCompanyLicense(userUUID)
	if err != nil {
		return nil, shared.OEMLicense{}, err
	}
	text, err := shared.EncryptSignedOEMLicense(oem, s.signingKey, s.signingID)
	if err != nil {
		return nil, shared.OEMLicense{}, err
	}
	return []byte(text), oem, nil
}

// ListCompanyLicenses 管理员查看全部用户的 OEM 配置（汇总，敏感字段脱敏）。
// 对尚未初始化的用户按需补建默认 OEM 配置，确保管理员后台能看到全部账号。
func (s *Service) ListCompanyLicenses() ([]map[string]interface{}, error) {
	users, err := s.Repo.ListAllUsers()
	if err != nil {
		return nil, err
	}
	records, err := s.Repo.ListCompanyLicenses()
	if err != nil {
		return nil, err
	}
	byUser := make(map[string]models.CompanyLicense, len(records))
	for _, record := range records {
		byUser[record.UserUUID] = record
	}
	userByUUID := make(map[string]models.User, len(users))
	for _, user := range users {
		userByUUID[user.Uuid] = user
	}
	ordered := make([]models.CompanyLicense, 0, len(users)+len(records))
	seen := make(map[string]bool, len(users))
	for _, user := range users {
		record, ok := byUser[user.Uuid]
		if !ok {
			ensured, ensureErr := s.ensureCompanyLicense(user.Uuid)
			if ensureErr != nil {
				return nil, ensureErr
			}
			if ensured != nil {
				record = *ensured
			}
		}
		ordered = append(ordered, record)
		seen[user.Uuid] = true
	}
	// 兼容历史孤儿记录（用户已不存在时仍展示，便于管理员清理）。
	for _, record := range records {
		if !seen[record.UserUUID] {
			ordered = append(ordered, record)
		}
	}
	out := make([]map[string]interface{}, 0, len(ordered))
	for _, record := range ordered {
		user, exists := userByUUID[record.UserUUID]
		ownerName := ""
		ownerEmail := ""
		ownerActive := false
		ownerAdmin := false
		if exists {
			ownerName = user.Name
			ownerEmail = user.Email
			ownerActive = user.IsActive
			ownerAdmin = user.IsAdmin
		}
		secretKey := ""
		if strings.TrimSpace(record.AuthSecretKey) != "" {
			secretKey = "******"
		}
		secretContent := ""
		if strings.TrimSpace(record.AuthSecretContent) != "" {
			secretContent = "******"
		}
		url := ""
		if strings.TrimSpace(record.UserUUID) != "" {
			url = "/store-admin/v1/company-licenses/" + record.UserUUID + "/download"
		}
		out = append(out, map[string]interface{}{
			"userUuid":          record.UserUUID,
			"userName":          ownerName,
			"userEmail":         ownerEmail,
			"userIsActive":      ownerActive,
			"userIsAdmin":       ownerAdmin,
			"systemName":        record.SystemName,
			"systemCompany":     record.SystemCompany,
			"systemAPPName":     record.SystemAPPName,
			"systemUrl":         record.SystemUrl,
			"systemDynamicUrl":  record.SystemDynamicUrl,
			"authCode":          record.AuthCode,
			"authSecretKey":     secretKey,
			"authSecretContent": secretContent,
			"systemLogo":        record.SystemLogo,
			"systemLoginBg":     record.SystemLoginBg,
			"systemBg":          record.SystemBg,
			"copyright":         record.Copyright,
			"updatedAt":         record.UpdatedAt,
			"licenseUrl":        url,
		})
	}
	return out, nil
}

// ---- 概览 ----

// Overview 返回管理员后台概览统计。
func (s *Service) Overview() (Overview, error) {
	users, err := s.Repo.CountUsers()
	if err != nil {
		return Overview{}, err
	}
	activeUsers, err := s.Repo.CountActiveUsers()
	if err != nil {
		return Overview{}, err
	}
	admins, err := s.Repo.CountAdmins()
	if err != nil {
		return Overview{}, err
	}
	authCodes, err := s.Repo.CountAuthCodes("")
	if err != nil {
		return Overview{}, err
	}
	licenses, err := s.Repo.ListCompanyLicenses()
	if err != nil {
		return Overview{}, err
	}
	licenseTotal, err := s.Repo.SumLicenseCount()
	if err != nil {
		return Overview{}, err
	}
	settings, err := s.GetSettings()
	if err != nil {
		return Overview{}, err
	}
	return Overview{
		Users:          users,
		ActiveUsers:    activeUsers,
		DisabledUsers:  users - activeUsers,
		Admins:         admins,
		AuthCodes:      authCodes,
		OemLicenses:    int64(len(licenses)),
		LicenseTotal:   licenseTotal,
		SigningKeyID:   s.signingID,
		RegistrationOn: settings.RegistrationOpen,
	}, nil
}
