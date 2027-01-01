package config

import (
	"os"
	"path/filepath"
	"strings"
)

// DefaultSQLitePath 默认 SQLite 数据库路径（相对服务运行目录）。
const DefaultSQLitePath = "data/db/fcxweb.db"

// DBPath 统一解析 SQLite 数据库路径：优先环境变量 FCXWEB_DB_PATH，否则默认路径。
func DBPath() string {
	if pathValue := strings.TrimSpace(os.Getenv("FCXWEB_DB_PATH")); pathValue != "" {
		return pathValue
	}
	return filepath.Join("data", "db", "fcxweb.db")
}

// SQLiteDSN 构造 SQLite DSN（统一 busy timeout / WAL / cache 配置）。
func SQLiteDSN(path string) string {
	if path == ":memory:" || strings.HasPrefix(path, "file:") {
		if strings.Contains(path, "_busy_timeout=") || path == ":memory:" {
			return path
		}
		if strings.Contains(path, "?") {
			return path + "&_busy_timeout=5000&_journal_mode=WAL"
		}
		return path + "?_busy_timeout=5000&_journal_mode=WAL"
	}
	return "file:" + path + "?cache=shared&_busy_timeout=5000&_journal_mode=WAL"
}
