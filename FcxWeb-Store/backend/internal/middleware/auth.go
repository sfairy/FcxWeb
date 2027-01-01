// Package middleware 提供授权商店的 JWT 解析与请求令牌提取。
package middleware

import (
	"errors"
	"net/http"
	"strings"
	"time"

	"github.com/golang-jwt/jwt/v5"
)

// Claims 是商店 JWT 的载荷。
type Claims struct {
	UserUUID string `json:"uuid"`
	Name     string `json:"name"`
	jwt.RegisteredClaims
}

// ErrUnauthorized 表示缺少或无效的登录令牌。
var ErrUnauthorized = errors.New("未登录或登录已过期")

// ExtractToken 按 Authorization Bearer、token 自定义头、Cookie 顺序提取登录令牌。
func ExtractToken(r *http.Request) string {
	if r == nil {
		return ""
	}
	if raw := strings.TrimSpace(r.Header.Get("Authorization")); raw != "" {
		if idx := strings.Index(strings.ToLower(raw), "bearer "); idx == 0 {
			token := strings.TrimSpace(raw[len("bearer "):])
			if token != "" {
				return token
			}
		}
	}
	for _, header := range []string{"token", "X-Token", "X-Access-Token"} {
		if token := strings.TrimSpace(r.Header.Get(header)); token != "" {
			return strings.TrimPrefix(token, "Bearer ")
		}
	}
	for _, cookieName := range []string{"token", "fcxweb-store-token", "access_token"} {
		if cookie, err := r.Cookie(cookieName); err == nil && cookie != nil {
			if token := strings.TrimSpace(cookie.Value); token != "" {
				return strings.TrimPrefix(token, "Bearer ")
			}
		}
	}
	return ""
}

// SignToken 为指定用户签发 HS256 JWT。
func SignToken(secret, userUUID, userName string, ttl time.Duration) (string, error) {
	now := time.Now()
	claims := Claims{
		UserUUID: userUUID,
		Name:     userName,
		RegisteredClaims: jwt.RegisteredClaims{
			Subject:   userUUID,
			Issuer:    "fcxweb-store",
			IssuedAt:  jwt.NewNumericDate(now),
			NotBefore: jwt.NewNumericDate(now),
			ExpiresAt: jwt.NewNumericDate(now.Add(ttl)),
		},
	}
	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
	return token.SignedString([]byte(secret))
}

// ParseToken 校验令牌签名与有效期，返回用户 UUID。
func ParseToken(secret, tokenText string) (*Claims, error) {
	tokenText = strings.TrimSpace(tokenText)
	if tokenText == "" {
		return nil, ErrUnauthorized
	}
	claims := &Claims{}
	parsed, err := jwt.ParseWithClaims(tokenText, claims, func(token *jwt.Token) (interface{}, error) {
		if _, ok := token.Method.(*jwt.SigningMethodHMAC); !ok {
			return nil, ErrUnauthorized
		}
		return []byte(secret), nil
	})
	if err != nil || parsed == nil || !parsed.Valid || claims.UserUUID == "" {
		return nil, ErrUnauthorized
	}
	return claims, nil
}
