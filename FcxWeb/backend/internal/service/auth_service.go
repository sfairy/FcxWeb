package service

import (
	"errors"
	"strings"
	"sync"
	"time"

	"gorm.io/gorm"

	"fcxweb/backend/internal/middleware"
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/utils/passwordutil"
)

// InvalidateRoleCacheHook 由 routers 在初始化时注入，角色权限变更后立即清缓存。
var InvalidateRoleCacheHook = func(role string) {}

var (
	ErrInvalidCredentials = errors.New("用户名或密码错误")
	ErrAuthUserDisabled   = errors.New("账号已禁用")
	ErrWeakPassword       = passwordutil.ErrWeakPassword
	ErrOldPasswordWrong   = errors.New("原密码错误")
	ErrSamePassword       = errors.New("新密码不能与原密码相同")
	ErrForbidden          = errors.New("无权限执行该操作")
	ErrTargetNotFound     = errors.New("目标不存在")
)

const (
	loginLockThreshold = 5
	loginLockDuration  = 15 * time.Minute
	loginRateWindow    = 5 * time.Minute
	loginRateIPMax     = 60
	loginRateUserMax   = 20
)

var (
	loginAttemptMu    sync.Mutex
	loginAttempts     = map[string][]time.Time{}
	dummyHashOnce     sync.Once
	dummyPasswordHash string
)

func dummyHash() string {
	dummyHashOnce.Do(func() {
		hash, _ := passwordutil.HashPassword("DummyPassword123")
		dummyPasswordHash = hash
	})
	return dummyPasswordHash
}

func attemptAllowed(key string, limit int, now time.Time) bool {
	if key == "" {
		return true
	}
	cutoff := now.Add(-loginRateWindow)
	items := loginAttempts[key]
	kept := items[:0]
	for _, ts := range items {
		if ts.After(cutoff) {
			kept = append(kept, ts)
		}
	}
	loginAttempts[key] = kept
	return len(kept) < limit
}

func recordAttempt(key string, now time.Time) {
	if key == "" {
		return
	}
	items := append(loginAttempts[key], now)
	if len(items) > 200 {
		items = items[len(items)-200:]
	}
	loginAttempts[key] = items
}

func resetAttempt(key string) {
	if key == "" {
		return
	}
	delete(loginAttempts, key)
}

// WriteAuthAudit 写入认证审计日志；失败不影响主流程。
func WriteAuthAudit(actorUUID, action, targetUUID, detail, ip string) {
	db := models.EnsureDB()
	if db == nil {
		return
	}
	entry := &models.AuthAuditLog{
		ActorUuid:  truncateText(actorUUID, 128),
		Action:     truncateText(action, 128),
		TargetUuid: truncateText(targetUUID, 128),
		Detail:     truncateText(detail, 1000),
		IP:         truncateText(ip, 128),
		CreatedAt:  time.Now(),
	}
	if err := db.Create(entry).Error; err != nil {
		_ = err
	}
}

func truncateText(text string, max int) string {
	if len(text) <= max {
		return text
	}
	return text[:max]
}

// LoginResult 登录成功返回的会话信息（令牌只写入 Cookie，不在响应体暴露）。
type LoginResult struct {
	User      *models.User
	Token     string
	ExpiresAt time.Time
	Role      *models.RolesList
	Admin     bool
	IP        string
	UserAgent string
}

// Login 校验口令、执行 v1 在线迁移、限流锁定并创建服务端会话。
func Login(username, password, ip, userAgent string) (*LoginResult, error) {
	username = strings.TrimSpace(username)
	if username == "" || password == "" {
		return nil, ErrInvalidCredentials
	}
	db := models.EnsureDB()
	if db == nil {
		return nil, errors.New("数据库未初始化")
	}
	now := time.Now()
	userKey := strings.ToLower(username)
	loginAttemptMu.Lock()
	allowed := attemptAllowed("ip:"+ip, loginRateIPMax, now) && attemptAllowed("user:"+ip+"|"+userKey, loginRateUserMax, now)
	if !allowed {
		loginAttemptMu.Unlock()
		WriteAuthAudit("", "auth.login.rate_limited", "", "username="+userKey, ip)
		return nil, ErrInvalidCredentials
	}
	loginAttemptMu.Unlock()

	var user models.User
	err := db.Where("LOWER(username) = LOWER(?)", username).First(&user).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			_ = passwordutil.ComparePasswords(dummyHash(), password)
			loginAttemptMu.Lock()
			recordAttempt("ip:"+ip, now)
			recordAttempt("user:"+ip+"|"+userKey, now)
			loginAttemptMu.Unlock()
			WriteAuthAudit("", "auth.login.failure", "", "username="+userKey+" reason=unknown_user", ip)
			return nil, ErrInvalidCredentials
		}
		return nil, err
	}
	if user.LockedUntil != nil && user.LockedUntil.After(now) {
		WriteAuthAudit(user.Uuid, "auth.login.locked", user.Uuid, "username="+userKey, ip)
		return nil, ErrInvalidCredentials
	}
	if user.Disabled {
		WriteAuthAudit(user.Uuid, "auth.login.failure", user.Uuid, "username="+userKey+" reason=disabled", ip)
		return nil, ErrInvalidCredentials
	}

	matched := false
	legacy := false
	if passwordutil.ComparePasswords(user.Password, password) {
		matched = true
	} else if !passwordutil.IsV2Hash(user.Password) || user.CredentialVersion < 2 {
		if passwordutil.VerifyLegacyPassword(user.Password, password) {
			matched = true
			legacy = true
		}
	}
	if !matched {
		failures := user.FailedLoginCount + 1
		updates := map[string]interface{}{"failed_login_count": failures}
		lockedText := ""
		if failures >= loginLockThreshold {
			until := now.Add(loginLockDuration)
			updates["locked_until"] = until
			lockedText = " locked_until=" + until.Format(time.RFC3339)
		}
		_ = db.Model(&models.User{}).Where("id = ?", user.ID).Updates(updates).Error
		loginAttemptMu.Lock()
		recordAttempt("ip:"+ip, now)
		recordAttempt("user:"+ip+"|"+userKey, now)
		loginAttemptMu.Unlock()
		WriteAuthAudit(user.Uuid, "auth.login.failure", user.Uuid, "username="+userKey+" failures="+itoa(failures)+lockedText, ip)
		return nil, ErrInvalidCredentials
	}

	updates := map[string]interface{}{
		"failed_login_count": 0,
		"locked_until":       nil,
		"last_login_at":      now,
	}
	if legacy {
		hash, hashErr := passwordutil.HashPassword(password)
		if hashErr == nil {
			updates["password"] = hash
			updates["credential_version"] = 2
			user.Password = hash
			user.CredentialVersion = 2
		}
		WriteAuthAudit(user.Uuid, "auth.password.migrated", user.Uuid, "legacy_hash_upgraded_to_v2", ip)
	}
	if err := db.Model(&models.User{}).Where("id = ?", user.ID).Updates(updates).Error; err != nil {
		return nil, err
	}
	user.FailedLoginCount = 0
	user.LockedUntil = nil
	user.LastLoginAt = &now

	sid, err := middleware.GenerateSID()
	if err != nil {
		return nil, err
	}
	ttl := middleware.TokenTTL()
	expiresAt := now.Add(ttl)
	session := &models.UserSession{
		Jti:        sid,
		UserUuid:   user.Uuid,
		ExpiresAt:  expiresAt,
		IP:         truncateText(ip, 128),
		UserAgent:  truncateText(userAgent, 500),
		LastSeenAt: now,
		CreatedAt:  now,
	}
	if err := db.Create(session).Error; err != nil {
		return nil, err
	}
	admin := strings.EqualFold(strings.TrimSpace(user.Role), "admin")
	token, err := middleware.IssueToken(user.Username, user.Uuid, user.Role, "", admin, sid, expiresAt)
	if err != nil {
		_ = db.Delete(session).Error
		return nil, err
	}
	loginAttemptMu.Lock()
	resetAttempt("user:" + ip + "|" + userKey)
	loginAttemptMu.Unlock()
	role, _ := FindRoleByName(user.Role)
	WriteAuthAudit(user.Uuid, "auth.login.success", user.Uuid, "sid="+shortSID(sid), ip)
	return &LoginResult{User: &user, Token: token, ExpiresAt: expiresAt, Role: role, Admin: admin, IP: ip, UserAgent: userAgent}, nil
}

func itoa(n int) string {
	if n == 0 {
		return "0"
	}
	neg := n < 0
	if neg {
		n = -n
	}
	buf := [20]byte{}
	i := len(buf)
	for n > 0 {
		i--
		buf[i] = byte('0' + n%10)
		n /= 10
	}
	if neg {
		i--
		buf[i] = '-'
	}
	return string(buf[i:])
}

// Logout 吊销当前会话。
func Logout(claims *middleware.MyClaims, ip string) error {
	if claims == nil {
		return nil
	}
	db := models.EnsureDB()
	if db == nil {
		return errors.New("数据库未初始化")
	}
	now := time.Now()
	if err := db.Model(&models.UserSession{}).
		Where("jti = ? AND revoked_at IS NULL", claims.ID).
		Update("revoked_at", &now).Error; err != nil {
		return err
	}
	WriteAuthAudit(claims.UUID, "auth.logout", claims.UUID, "sid="+shortSID(claims.ID), ip)
	return nil
}

func shortSID(sid string) string {
	if len(sid) > 12 {
		return sid[:12]
	}
	return sid
}

// RevokeUserSessions 吊销指定用户全部未撤销会话（改密/禁用/删除/角色变更）。
func RevokeUserSessions(userUUID, reason, ip string) error {
	userUUID = strings.TrimSpace(userUUID)
	if userUUID == "" {
		return nil
	}
	db := models.EnsureDB()
	if db == nil {
		return errors.New("数据库未初始化")
	}
	now := time.Now()
	if err := db.Model(&models.UserSession{}).
		Where("user_uuid = ? AND revoked_at IS NULL", userUUID).
		Update("revoked_at", &now).Error; err != nil {
		return err
	}
	WriteAuthAudit(userUUID, "auth.sessions.revoke", userUUID, "reason="+reason, ip)
	return nil
}
