// Package config 解析 FcxWeb-Store 运行配置（全部可通过环境变量覆盖）。
package config

import (
	"os"
	"path/filepath"
	"strconv"
	"strings"
)

// Config 是授权商店后端的运行配置。
type Config struct {
	Host            string
	Port            int
	DataDir         string
	DatabasePath    string
	FrontendDir     string
	JWTSecret       string
	TokenTTLHours   int
	AdminUsername   string
	AdminPassword   string
	AdminEmail      string
	WelcomeCode     string
	StaticLicenseOK bool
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

// Load 读取环境变量并返回不可变配置快照。
func Load() Config {
	dataDir := env("STORE_DATA_DIR", "./data")
	databasePath := env("STORE_DB_PATH", filepath.Join(dataDir, "fcxweb-store.db"))
	cfg := Config{
		Host:          env("STORE_HOST", "0.0.0.0"),
		Port:          envInt("STORE_PORT", 5566),
		DataDir:       dataDir,
		DatabasePath:  databasePath,
		FrontendDir:   resolveFrontendDir(env("STORE_FRONTEND_DIR", "")),
		JWTSecret:     env("STORE_JWT_SECRET", "fcxweb-store-jwt-secret-change-in-production"),
		TokenTTLHours: envInt("STORE_TOKEN_TTL_HOURS", 24*7),
		AdminUsername: env("STORE_ADMIN_USERNAME", "sfairy"),
		AdminPassword: env("STORE_ADMIN_PASSWORD", "fcx6041246"),
		AdminEmail:    env("STORE_ADMIN_EMAIL", "sfairy@fcxweb.local"),
		WelcomeCode:   env("STORE_WELCOME_CODE", "fcxweb"),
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
	candidates := []string{
		"/app/dist",
		"/app/frontend/dist",
		"dist",
		"frontend/dist",
		"../frontend/dist",
		"../frontend",
		"../../frontend",
		"../../frontend/dist",
	}
	for _, candidate := range candidates {
		if info, err := os.Stat(filepath.Join(candidate, "index.html")); err == nil && !info.IsDir() {
			if abs, err := filepath.Abs(candidate); err == nil {
				return abs
			}
			return candidate
		}
	}
	return ""
}
