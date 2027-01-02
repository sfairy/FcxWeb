// Package config 解析 FcxWeb-Store 运行配置（全部可通过环境变量覆盖）。
package config

import (
	"crypto/rand"
	"encoding/hex"
	"os"
	"path/filepath"
	"strconv"
	"strings"
)

// Config 是授权商店后端的运行配置。
// 安全默认：不再包含硬编码管理员口令、JWT 密钥或默认欢迎码。
type Config struct {
	Host              string
	Port              int
	DataDir           string
	DatabasePath      string
	FrontendDir       string
	SessionTTLHours   int
	SessionCookieName string
	CSRFCookieName    string
	CookieSecure      string // auto | true | false
	SetupToken        string
	AllowLocalSetup   bool
	LicenseKeyPath    string
	AdminUsername     string // 仅用于迁移存量库时指定提升为管理员的账号
	AllowedOrigins    string
	TrustedProxies    string
}

func env(key, fallback string) string {
	if value := strings.TrimSpace(os.Getenv(key)); value != "" {
		return value
	}
	return fallback
}

func envInt(key string, fallback int) int {
	value := strings.TrimSpace(os.Getenv(key))
	if value == "" {
		return fallback
	}
	parsed, err := strconv.Atoi(value)
	if err != nil || parsed <= 0 {
		return fallback
	}
	return parsed
}

func envBool(key string, fallback bool) bool {
	value := strings.ToLower(strings.TrimSpace(os.Getenv(key)))
	switch value {
	case "1", "true", "yes", "on":
		return true
	case "0", "false", "no", "off":
		return false
	}
	return fallback
}

func randomToken() string {
	buf := make([]byte, 24)
	if _, err := rand.Read(buf); err != nil {
		return ""
	}
	return hex.EncodeToString(buf)
}

// Load 读取环境变量并返回不可变配置快照。
// STORE_SETUP_TOKEN 未配置时会生成一次性随机令牌并由启动日志打印；
// 不允许使用任何默认口令/密钥。
func Load() Config {
	dataDir := env("STORE_DATA_DIR", "./data")
	databasePath := env("STORE_DB_PATH", filepath.Join(dataDir, "fcxweb-store.db"))
	setupToken := strings.TrimSpace(os.Getenv("STORE_SETUP_TOKEN"))
	if setupToken == "" {
		setupToken = randomToken()
	}
	licenseKeyPath := env("STORE_LICENSE_PRIVATE_KEY", filepath.Join(dataDir, "keys", "license-private.pem"))
	cfg := Config{
		Host:              env("STORE_HOST", "0.0.0.0"),
		Port:              envInt("STORE_PORT", 5566),
		DataDir:           dataDir,
		DatabasePath:      databasePath,
		FrontendDir:       resolveFrontendDir(env("STORE_FRONTEND_DIR", "")),
		SessionTTLHours:   envInt("STORE_SESSION_TTL_HOURS", 24*7),
		SessionCookieName: env("STORE_SESSION_COOKIE", "store_session"),
		CSRFCookieName:    env("STORE_CSRF_COOKIE", "store_csrf"),
		CookieSecure:      strings.ToLower(env("STORE_COOKIE_SECURE", "auto")),
		SetupToken:        setupToken,
		AllowLocalSetup:   envBool("STORE_ALLOW_LOCAL_SETUP", false),
		LicenseKeyPath:    licenseKeyPath,
		AdminUsername:     strings.TrimSpace(os.Getenv("STORE_ADMIN_USERNAME")),
		AllowedOrigins:    strings.TrimSpace(os.Getenv("STORE_ALLOWED_ORIGINS")),
		TrustedProxies:    strings.TrimSpace(env("STORE_TRUSTED_PROXIES", "")),
	}
	return cfg
}

func resolveFrontendDir(configured string) string {
	if configured != "" {
		if abs, err := filepath.Abs(configured); err == nil {
			return abs
		}
		return configured
	}
	// 仅自动探测构建产物目录；不要探测 ../frontend 这类 Vite 源码目录，
	// 否则开发模式下会把带 /src/main.ts 的源 index.html 当静态产物托管。
	candidates := []string{
		"/app/dist",
		"/app/frontend/dist",
		"dist",
		"frontend/dist",
		"../frontend/dist",
		"../../frontend/dist",
	}
	for _, candidate := range candidates {
		indexPath := filepath.Join(candidate, "index.html")
		if info, err := os.Stat(indexPath); err == nil && !info.IsDir() {
			if isViteSourceIndex(indexPath) {
				continue
			}
			if abs, err := filepath.Abs(candidate); err == nil {
				return abs
			}
			return candidate
		}
	}
	return ""
}

// isViteSourceIndex 判断 index.html 是否为 Vite 开发源码入口（引用 /src/main.ts 或 /@vite/client）。
func isViteSourceIndex(indexPath string) bool {
	data, err := os.ReadFile(indexPath)
	if err != nil {
		return false
	}
	content := string(data)
	return strings.Contains(content, "/src/main.ts") || strings.Contains(content, "/@vite/client")
}
