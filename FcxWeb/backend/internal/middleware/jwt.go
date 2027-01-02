// Package middleware —— JWT 鉴权、服务端会话校验与 Cookie/XSRF 防护。
//
// 严格安全模式：
//   - 只接受 HS256，强制 iss=FcxWeb、exp/iat/nbf，并要求 jti 对应有效 user_sessions；
//   - 浏览器登录通过 HttpOnly Cookie 下发令牌，前端不再把 JWT 写入 localStorage；
//   - 每次请求实时从数据库加载用户与角色，禁用/删除/改密/角色变更立即生效；
//   - 支持按哈希校验的 user_api_access_token（仅限设备推送等机器接口）。
package middleware

import (
	"context"
	"crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"errors"
	"net/http"
	"os"
	"strings"
	"time"

	bctx "github.com/beego/beego/v2/server/web/context"
	jwtgo "github.com/golang-jwt/jwt/v5"

	"fcxweb/backend/internal/config"
	"fcxweb/backend/internal/models"
)

const (
	// SessionCookieName 默认会话 Cookie 名（可用 FCXWEB_SESSION_COOKIE 覆盖）。
	defaultSessionCookieName = "fcxweb_session"
	// TokenIssuer JWT 强制签发者。
	TokenIssuer = "FcxWeb"
)

// MyClaims JWT 载荷。UID 为业务字段，Sid（jti）关联 user_sessions。
type MyClaims struct {
	Username    string `json:"username"`
	UUID        string `json:"uuid"`
	Role        string `json:"role"`
	ProjectUUID string `json:"project_uuid"`
	Admin       bool   `json:"admin"`
	// MustChangePassword 来自数据库实时用户记录，不写入 JWT；为 true 时仅允许改密相关接口。
	MustChangePassword bool   `json:"-"`
	IsAPIToken         bool   `json:"-"`
	TokenScopes        string `json:"-"`
	TokenUUID          string `json:"-"`
	jwtgo.RegisteredClaims
}

// SessionCookieName 返回会话 Cookie 名称。
func SessionCookieName() string {
	if name := strings.TrimSpace(config.AppString("session_cookie", "")); name != "" {
		return name
	}
	if name := strings.TrimSpace(os.Getenv("FCXWEB_SESSION_COOKIE")); name != "" {
		return name
	}
	return defaultSessionCookieName
}

func configuredJWTKey() string {
	if text := strings.TrimSpace(os.Getenv("JWT_KEY")); text != "" {
		return text
	}
	if text := strings.TrimSpace(os.Getenv("JWT_SECRET")); text != "" {
		return text
	}
	return strings.TrimSpace(config.AppString("jwtkey", ""))
}

func signingKey() ([]byte, error) {
	key := configuredJWTKey()
	if key == "" {
		return nil, errors.New("JWT 签名密钥未配置（请设置 JWT_KEY 或 conf/app.conf jwtkey）")
	}
	if len(key) < 16 || key == "4ti7ng2y0u" {
		return nil, errors.New("JWT 签名密钥过弱或仍为仓库默认值，请配置至少 16 位随机密钥")
	}
	return []byte(key), nil
}

// ValidateSigningKey 校验 JWT 签名密钥已配置且非仓库默认/弱密钥（启动时 fail-fast）。
func ValidateSigningKey() error {
	_, err := signingKey()
	return err
}

// GenerateSID 生成随机会话标识（写入 user_sessions.jti）。
func GenerateSID() (string, error) {
	buf := make([]byte, 32)
	if _, err := rand.Read(buf); err != nil {
		return "", err
	}
	return hex.EncodeToString(buf), nil
}

// TokenTTL 返回会话/JWT 有效期（分钟配置 tokenexpirestime，默认 720）。
func TokenTTL() time.Duration {
	minutes := config.AppInt("tokenexpirestime", 720)
	if minutes <= 0 {
		minutes = 720
	}
	return time.Duration(minutes) * time.Minute
}

// IssueToken 生成带 sid 的 HS256 JWT。
func IssueToken(username, uuid, role, projectUUID string, admin bool, sid string, expiresAt time.Time) (string, error) {
	if strings.TrimSpace(sid) == "" {
		return "", errors.New("missing session id")
	}
	now := time.Now()
	claims := MyClaims{
		Username:    username,
		UUID:        uuid,
		Role:        role,
		ProjectUUID: projectUUID,
		Admin:       admin,
		RegisteredClaims: jwtgo.RegisteredClaims{
			Issuer:    TokenIssuer,
			Subject:   uuid,
			ID:        sid,
			Audience:  jwtgo.ClaimStrings{"FcxWeb"},
			IssuedAt:  jwtgo.NewNumericDate(now),
			NotBefore: jwtgo.NewNumericDate(now),
			ExpiresAt: jwtgo.NewNumericDate(expiresAt),
		},
	}
	tok := jwtgo.NewWithClaims(jwtgo.SigningMethodHS256, claims)
	key, err := signingKey()
	if err != nil {
		return "", err
	}
	return tok.SignedString(key)
}

// SetToken 兼容旧调用：生成无服务端会话的 JWT（不会被 Authenticate 接受，
// 新登录流程必须通过 service.Login 创建 user_sessions 会话）。
func SetToken(username, uuid, role, projectUUID string, admin bool) (string, error) {
	sid, err := GenerateSID()
	if err != nil {
		return "", err
	}
	return IssueToken(username, uuid, role, projectUUID, admin, sid, time.Now().Add(TokenTTL()))
}

// JwtToken 从 Cookie（主）或 Authorization/token 请求头提取 JWT。
// 不再从 access_token 查询参数读取长期会话令牌，避免经由日志/Referer 泄露。
func JwtToken(ctx *bctx.Context) string {
	if ctx == nil || ctx.Request == nil {
		return ""
	}
	if cookie, err := ctx.Request.Cookie(SessionCookieName()); err == nil && cookie != nil {
		if value := strings.TrimSpace(cookie.Value); value != "" {
			return value
		}
	}
	for _, tokenKey := range []string{"authorization", "Authorization", "token"} {
		if text := strings.TrimSpace(ctx.Request.Header.Get(tokenKey)); text != "" {
			parts := strings.SplitN(text, " ", 2)
			if len(parts) == 2 && strings.EqualFold(parts[0], "Bearer") {
				return strings.TrimSpace(parts[1])
			}
			if len(parts) == 2 && strings.EqualFold(parts[0], "ApiKey") {
				continue
			}
			return text
		}
	}
	return ""
}

// RawAPIToken 提取机器 API 令牌（X-API-Token 或 Authorization: ApiKey/Bearer）。
func RawAPIToken(ctx *bctx.Context) string {
	if ctx == nil || ctx.Request == nil {
		return ""
	}
	if token := strings.TrimSpace(ctx.Request.Header.Get("X-API-Token")); token != "" {
		return token
	}
	header := strings.TrimSpace(ctx.Request.Header.Get("Authorization"))
	if header != "" {
		parts := strings.SplitN(header, " ", 2)
		if len(parts) == 2 && (strings.EqualFold(parts[0], "ApiKey") || strings.EqualFold(parts[0], "Bearer")) {
			return strings.TrimSpace(parts[1])
		}
	}
	return ""
}

type claimsKeyType struct{}

var claimsKey claimsKeyType

// Authenticate 是统一认证入口：解析 Cookie/Header JWT 并校验 user_sessions 与用户实时状态。
// 成功返回最新 claims；失败返回 nil。调用方负责写 401/403。
func Authenticate(ctx *bctx.Context) *MyClaims {
	if ctx == nil || ctx.Request == nil {
		return nil
	}
	if existing := GetClaims(ctx.Request); existing != nil {
		return existing
	}
	if tokenStr := JwtToken(ctx); tokenStr != "" {
		if claims, err := ParseToken(tokenStr); err == nil {
			if fresh, ok := validateSessionClaims(claims); ok {
				attachClaims(ctx, fresh)
				return fresh
			}
			return nil
		}
	}
	// JWT 解析失败或不存在时尝试 API 访问令牌（头部）。
	if apiToken := RawAPIToken(ctx); apiToken != "" {
		if claims, ok := validateAPIToken(apiToken); ok {
			attachClaims(ctx, claims)
			return claims
		}
	}
	return nil
}

func attachClaims(ctx *bctx.Context, claims *MyClaims) {
	if ctx == nil || ctx.Request == nil || claims == nil {
		return
	}
	ctx.Request = ctx.Request.WithContext(context.WithValue(ctx.Request.Context(), claimsKey, claims))
}

func hashTokenHex(token string) string {
	sum := sha256.Sum256([]byte(strings.TrimSpace(token)))
	return hex.EncodeToString(sum[:])
}

// validateSessionClaims 校验会话未吊销未过期，并以数据库中的最新用户/角色覆盖 claims。
func validateSessionClaims(claims *MyClaims) (*MyClaims, bool) {
	if claims == nil || strings.TrimSpace(claims.ID) == "" || strings.TrimSpace(claims.UUID) == "" {
		return nil, false
	}
	db := models.EnsureDB()
	if db == nil {
		return nil, false
	}
	var session models.UserSession
	if err := db.Where("jti = ?", claims.ID).First(&session).Error; err != nil {
		return nil, false
	}
	now := time.Now()
	if session.RevokedAt != nil || !session.ExpiresAt.After(now) || session.UserUuid != claims.UUID {
		return nil, false
	}
	var user models.User
	if err := db.Where("uuid = ?", session.UserUuid).First(&user).Error; err != nil {
		return nil, false
	}
	if user.Disabled {
		return nil, false
	}
	// 节流更新 last_seen_at（最多每分钟一次）。
	if now.Sub(session.LastSeenAt) > time.Minute {
		_ = db.Model(&models.UserSession{}).Where("id = ?", session.ID).Update("last_seen_at", now).Error
	}
	admin := strings.EqualFold(strings.TrimSpace(user.Role), "admin")
	fresh := &MyClaims{
		Username:           user.Username,
		UUID:               user.Uuid,
		Role:               user.Role,
		ProjectUUID:        claims.ProjectUUID,
		Admin:              admin,
		MustChangePassword: user.MustChangePassword,
		RegisteredClaims: jwtgo.RegisteredClaims{
			Issuer:    TokenIssuer,
			Subject:   user.Uuid,
			ID:        session.Jti,
			ExpiresAt: claims.ExpiresAt,
		},
	}
	return fresh, true
}

// validateAPIToken 按 SHA-256 哈希查询 API 访问令牌，实时校验用户启用状态与过期/吊销。
func validateAPIToken(raw string) (*MyClaims, bool) {
	raw = strings.TrimSpace(raw)
	if raw == "" {
		return nil, false
	}
	db := models.EnsureDB()
	if db == nil {
		return nil, false
	}
	hash := hashTokenHex(raw)
	var token models.UserApiAccessToken
	if err := db.Where("token_hash = ?", hash).First(&token).Error; err != nil {
		return nil, false
	}
	now := time.Now()
	if token.RevokedAt != nil || (token.ExpiresAt != nil && !token.ExpiresAt.After(now)) {
		return nil, false
	}
	ownerUUID := strings.TrimSpace(token.AdminUuid)
	if ownerUUID == "" {
		return nil, false
	}
	var user models.User
	if err := db.Where("uuid = ?", ownerUUID).First(&user).Error; err != nil || user.Disabled {
		return nil, false
	}
	_ = db.Model(&models.UserApiAccessToken{}).Where("id = ?", token.ID).Update("last_used_at", now).Error
	return &MyClaims{
		Username:    user.Username,
		UUID:        user.Uuid,
		Role:        user.Role,
		Admin:       strings.EqualFold(strings.TrimSpace(user.Role), "admin"),
		IsAPIToken:  true,
		TokenScopes: token.Scopes,
		TokenUUID:   token.Uuid,
		RegisteredClaims: jwtgo.RegisteredClaims{
			Issuer:  TokenIssuer,
			Subject: user.Uuid,
			ID:      "apitoken:" + token.Uuid,
		},
	}, true
}

// HashAPIToken 计算 API 访问令牌的存储哈希。
func HashAPIToken(raw string) string { return hashTokenHex(raw) }

// CheckToken 校验 JWT 并挂接声明；失败写 401 JSON（不再 302）。
func CheckToken(ctx *bctx.Context) {
	if Authenticate(ctx) != nil {
		return
	}
	ctx.Output.SetStatus(http.StatusUnauthorized)
	_ = ctx.Output.JSON(map[string]interface{}{"status": 401, "msg": "未登录或访问令牌无效或已过期"}, false, false)
}

// GetClaims 从请求上下文取出声明（可能为 nil）。
func GetClaims(request *http.Request) *MyClaims {
	if request == nil {
		return nil
	}
	if claimsValue := request.Context().Value(claimsKey); claimsValue != nil {
		if myClaims, ok := claimsValue.(*MyClaims); ok {
			return myClaims
		}
	}
	return nil
}

// ParseToken 严格解析并校验 JWT：仅 HS256、issuer=FcxWeb、必须含 exp/iat/nbf。
func ParseToken(tokenStr string) (*MyClaims, error) {
	tokenStr = strings.TrimSpace(tokenStr)
	if tokenStr == "" {
		return nil, errors.New("empty token")
	}
	key, err := signingKey()
	if err != nil {
		return nil, err
	}
	parser := jwtgo.NewParser(
		jwtgo.WithValidMethods([]string{jwtgo.SigningMethodHS256.Alg()}),
		jwtgo.WithIssuer(TokenIssuer),
		jwtgo.WithExpirationRequired(),
		jwtgo.WithIssuedAt(),
		jwtgo.WithLeeway(30*time.Second),
	)
	token, err := parser.ParseWithClaims(tokenStr, &MyClaims{}, func(currentToken *jwtgo.Token) (interface{}, error) {
		method, ok := currentToken.Method.(*jwtgo.SigningMethodHMAC)
		if !ok || method.Alg() != jwtgo.SigningMethodHS256.Alg() {
			return nil, errors.New("unexpected signing method")
		}
		return key, nil
	})
	if err != nil {
		return nil, err
	}
	claims, ok := token.Claims.(*MyClaims)
	if !ok || !token.Valid || claims.Issuer != TokenIssuer {
		return nil, errors.New("invalid token claims")
	}
	if claims.ID == "" || claims.UUID == "" || claims.ExpiresAt == nil || claims.IssuedAt == nil || claims.NotBefore == nil {
		return nil, errors.New("token missing required claims")
	}
	return claims, nil
}

// ---- MyClaims 校验方法（兼容旧调用）----

// Valid 逐项校验签发者/过期/签发时间/生效时间。
func (myClaims *MyClaims) Valid() error {
	now := time.Now()
	if err := myClaims.VerifyIssuer(now); err != nil {
		return err
	}
	if err := myClaims.VerifyExpiresAt(now); err != nil {
		return err
	}
	if err := myClaims.VerifyIssuedAt(now); err != nil {
		return err
	}
	return myClaims.VerifyNotBefore(now)
}

// VerifyIssuer 强制签发者为 FcxWeb。
func (myClaims *MyClaims) VerifyIssuer(_ time.Time) error {
	if myClaims.Issuer != TokenIssuer {
		return errors.New("invalid issuer")
	}
	return nil
}

// VerifyAudience 保留兼容；受众由签发流程固定为 FcxWeb。
func (myClaims *MyClaims) VerifyAudience(_ time.Time) error { return nil }

// VerifyExpiresAt 校验过期时间（必须存在）。
func (myClaims *MyClaims) VerifyExpiresAt(now time.Time) error {
	if myClaims.ExpiresAt == nil {
		return errors.New("token has no expiration time")
	}
	if now.After(myClaims.ExpiresAt.Time) {
		return jwtgo.ErrTokenExpired
	}
	return nil
}

// VerifyIssuedAt 校验签发时间必须存在且不能显著晚于当前时间。
func (myClaims *MyClaims) VerifyIssuedAt(now time.Time) error {
	if myClaims.IssuedAt == nil {
		return errors.New("token missing issued at")
	}
	if myClaims.IssuedAt.Time.After(now.Add(time.Minute)) {
		return errors.New("token issued at is in the future")
	}
	return nil
}

// VerifyNotBefore 校验生效时间必须存在且已生效（允许 1 分钟时钟偏移）。
func (myClaims *MyClaims) VerifyNotBefore(now time.Time) error {
	if myClaims.NotBefore == nil {
		return errors.New("token missing not before")
	}
	if now.Before(myClaims.NotBefore.Time.Add(-time.Minute)) {
		return jwtgo.ErrTokenUsedBeforeIssued
	}
	return nil
}

// SetSessionCookie 下发 HttpOnly 会话 Cookie（SameSite=Lax，生产环境 Secure）。
func SetSessionCookie(ctx *bctx.Context, token string, maxAge time.Duration) {
	if ctx == nil || strings.TrimSpace(token) == "" {
		return
	}
	seconds := int(maxAge.Seconds())
	if seconds <= 0 {
		seconds = int(TokenTTL().Seconds())
	}
	http.SetCookie(ctx.ResponseWriter, &http.Cookie{
		Name:     SessionCookieName(),
		Value:    token,
		Path:     "/",
		HttpOnly: true,
		Secure:   cookieSecure(ctx.Request),
		SameSite: http.SameSiteLaxMode,
		MaxAge:   seconds,
	})
}

// ClearSessionCookie 清除会话 Cookie。
func ClearSessionCookie(ctx *bctx.Context) {
	if ctx == nil {
		return
	}
	http.SetCookie(ctx.ResponseWriter, &http.Cookie{
		Name:     SessionCookieName(),
		Value:    "",
		Path:     "/",
		HttpOnly: true,
		Secure:   cookieSecure(ctx.Request),
		SameSite: http.SameSiteLaxMode,
		MaxAge:   -1,
	})
}

func cookieSecure(r *http.Request) bool {
	switch strings.ToLower(strings.TrimSpace(os.Getenv("FCXWEB_COOKIE_SECURE"))) {
	case "true", "1", "always", "on":
		return true
	case "false", "0", "never", "off":
		return false
	}
	if r == nil {
		return false
	}
	if r.TLS != nil {
		return true
	}
	return strings.EqualFold(strings.TrimSpace(r.Header.Get("X-Forwarded-Proto")), "https")
}

var _ = json.Marshal
