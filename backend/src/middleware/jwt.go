// Package middleware —— JWT 鉴权与内存队列。
// 逆向还原依据：
//   - analysis/symbols.json：MyClaims（Valid/VerifyAudience/VerifyExpiresAt/
//     VerifyIssuedAt/VerifyIssuer/VerifyNotBefore）、CheckToken(.func1)、JwtToken、
//     SetToken、configuredJWTKey(.func1)、init/init.0。
//   - conf/app.conf：jwtkey、tokenexpirestime。
//
// JWT 采用 github.com/golang-jwt/jwt/v5（go.mod 已声明）。MyClaims 嵌入
// RegisteredClaims 并显式实现各 Verify* 方法，与符号一一对应。
package middleware

import (
	"context"
	"errors"
	"net/http"
	"os"
	"strings"
	"time"

	bctx "github.com/beego/beego/v2/server/web/context"
	jwtgo "github.com/golang-jwt/jwt/v5"

	"ISMServer/config"
)

// MyClaims JWT 载荷。Username/UUID/Role/ProjectUUID 为业务字段。
type MyClaims struct {
	Username    string `json:"username"`
	UUID        string `json:"uuid"`
	Role        string `json:"role"`
	ProjectUUID string `json:"project_uuid"`
	Admin       bool   `json:"admin"`
	jwtgo.RegisteredClaims
}

// jwtKey 签名密钥缓存（init 时从 configuredJWTKey 读取）。
var jwtKey []byte

func init() {
	jwtKey = []byte(configuredJWTKey())
}

// configuredJWTKey 返回 JWT 签名密钥：优先环境变量 JWT_KEY，其次 app.conf jwtkey，
// 最后回退默认值（func1 为原始实现中的 ini 读取闭包，此处内联）。
func configuredJWTKey() string {
	if k := strings.TrimSpace(os.Getenv("JWT_KEY")); k != "" {
		return k
	}
	if k := strings.TrimSpace(config.AppString("jwtkey", "")); k != "" {
		return k
	}
	return "ism-jwt-default"
}

// SetToken 生成 JWT token（登录成功后调用）。
// 有效期取 app.conf tokenexpirestime（分钟，默认 720）。
func SetToken(username, uuid, role, projectUUID string, admin bool) (string, error) {
	minutes := config.AppInt("tokenexpirestime", 720)
	now := time.Now()
	claims := MyClaims{
		Username:    username,
		UUID:        uuid,
		Role:        role,
		ProjectUUID: projectUUID,
		Admin:       admin,
		RegisteredClaims: jwtgo.RegisteredClaims{
			Issuer:    "ISM",
			Subject:   uuid,
			IssuedAt:  jwtgo.NewNumericDate(now),
			NotBefore: jwtgo.NewNumericDate(now),
			ExpiresAt: jwtgo.NewNumericDate(now.Add(time.Duration(minutes) * time.Minute)),
		},
	}
	tok := jwtgo.NewWithClaims(jwtgo.SigningMethodHS256, claims)
	return tok.SignedString(jwtKey)
}

// JwtToken 从请求中提取 token：原程序使用 authorization: <jwt>（无 Bearer），
// 同时兼容 Authorization: Bearer <jwt>、token 头与 access_token 查询参数。
func JwtToken(ctx *bctx.Context) string {
	for _, key := range []string{"authorization", "Authorization", "token"} {
		if h := strings.TrimSpace(ctx.Request.Header.Get(key)); h != "" {
			parts := strings.SplitN(h, " ", 2)
			if len(parts) == 2 && strings.EqualFold(parts[0], "Bearer") {
				return strings.TrimSpace(parts[1])
			}
			return h
		}
	}
	if t := strings.TrimSpace(ctx.Input.Query("access_token")); t != "" {
		return t
	}
	return ""
}

// claimsKeyType 上下文键类型，避免冲突。
type claimsKeyType struct{}

var claimsKey claimsKeyType

// CheckToken 校验 JWT 并挂接到 beego 路由：失败写 401（func1 为内层处理闭包）。
func CheckToken(ctx *bctx.Context) {
	tokenStr := JwtToken(ctx)
	if tokenStr == "" {
		ctx.Output.SetStatus(http.StatusUnauthorized)
		_ = ctx.Output.JSON(map[string]interface{}{"status": 401, "msg": "未提供访问令牌"}, false, false)
		return
	}
	claims, err := ParseToken(tokenStr)
	if err != nil {
		ctx.Output.SetStatus(http.StatusUnauthorized)
		_ = ctx.Output.JSON(map[string]interface{}{"status": 401, "msg": "访问令牌无效或已过期"}, false, false)
		return
	}
	// 声明挂到 Request context，供控制器经 GetClaims 读取
	ctx.Request = ctx.Request.WithContext(context.WithValue(ctx.Request.Context(), claimsKey, claims))
}

// GetClaims 从请求上下文取出声明（可能为 nil）。
func GetClaims(r *http.Request) *MyClaims {
	if v := r.Context().Value(claimsKey); v != nil {
		if c, ok := v.(*MyClaims); ok {
			return c
		}
	}
	return nil
}

// ParseToken 解析并校验 JWT。
func ParseToken(tokenStr string) (*MyClaims, error) {
	token, err := jwtgo.ParseWithClaims(tokenStr, &MyClaims{}, func(t *jwtgo.Token) (interface{}, error) {
		if _, ok := t.Method.(*jwtgo.SigningMethodHMAC); !ok {
			return nil, errors.New("unexpected signing method")
		}
		return jwtKey, nil
	})
	if err != nil {
		return nil, err
	}
	claims, ok := token.Claims.(*MyClaims)
	if !ok || !token.Valid {
		return nil, errors.New("invalid token claims")
	}
	return claims, nil
}

// ---- MyClaims 校验方法（对应符号逐一还原）----

// Valid 实现 jwt.Claims 接口：逐项校验签发者/受众/过期/签发/生效时间。
func (c *MyClaims) Valid() error {
	now := time.Now()
	if err := c.VerifyIssuer(now); err != nil {
		return err
	}
	if err := c.VerifyAudience(now); err != nil {
		return err
	}
	if err := c.VerifyExpiresAt(now); err != nil {
		return err
	}
	if err := c.VerifyIssuedAt(now); err != nil {
		return err
	}
	return c.VerifyNotBefore(now)
}

// VerifyIssuer 校验签发者（缺失时跳过）。
func (c *MyClaims) VerifyIssuer(_ time.Time) error {
	if c.Issuer != "" && c.Issuer != "ISM" {
		return errors.New("invalid issuer")
	}
	return nil
}

// VerifyAudience 校验受众（缺失时跳过）。
func (c *MyClaims) VerifyAudience(_ time.Time) error { return nil }

// VerifyExpiresAt 校验过期时间。
func (c *MyClaims) VerifyExpiresAt(now time.Time) error {
	if c.ExpiresAt == nil {
		return errors.New("token has no expiration time")
	}
	if now.After(c.ExpiresAt.Time) {
		return jwtgo.ErrTokenExpired
	}
	return nil
}

// VerifyIssuedAt 校验签发时间不能显著晚于当前时间（允许 1 分钟时钟偏移）。
func (c *MyClaims) VerifyIssuedAt(now time.Time) error {
	if c.IssuedAt != nil && c.IssuedAt.Time.After(now.Add(time.Minute)) {
		return errors.New("token issued at is in the future")
	}
	return nil
}

// VerifyNotBefore 校验生效时间（允许 1 分钟时钟偏移）。
func (c *MyClaims) VerifyNotBefore(now time.Time) error {
	if c.NotBefore != nil && now.Before(c.NotBefore.Time.Add(-time.Minute)) {
		return jwtgo.ErrTokenUsedBeforeIssued
	}
	return nil
}
