// Package models —— FcxWeb 逆向还原。
// 依据: legacy/analysis/symbols.json（pclntab 符号）、legacy/analysis/schema.sql（fcxweb.db）
package models

import (
	"os"
	"path/filepath"
	"sync"
	"time"

	"fcxweb/backend/internal/config"

	xorm "github.com/xormplus/xorm"
	"gorm.io/driver/sqlite"
	"gorm.io/gorm"
)

// DB 为全局 GORM 句柄（SQLite / fcxweb.db）
var DB *gorm.DB

// XORM 为历史数据/报表兼容层保留的 xormplus 引擎句柄（与 GORM 共用同一 fcxweb.db）。
var XORM *xorm.Engine

// OpenXorm 使用 xormplus/xorm 打开指定数据库文件（供历史库/报表兼容查询复用）。
func OpenXorm(path string) (*xorm.Engine, error) {
	if path == "" {
		path = DefaultDBPath()
	}
	return xorm.NewEngine("sqlite3", path)
}

var dbOnce sync.Once

// DefaultDBPath 默认数据库文件路径（统一解析，支持 FCXWEB_DB_PATH）。
var DefaultDBPath = config.DBPath

// InitDB 初始化 SQLite 数据库连接（幂等，重复调用只初始化一次）。
// 统一使用 config.SQLiteDSN 的 busy timeout/WAL 参数并配置连接池。
func InitDB(path string) (*gorm.DB, error) {
	var initErr error
	dbOnce.Do(func() {
		if path == "" {
			path = DefaultDBPath()
		}
		if dir := filepath.Dir(path); dir != "." && dir != "" {
			if err := os.MkdirAll(dir, 0o755); err != nil {
				initErr = err
				return
			}
		}
		db, err := gorm.Open(sqlite.Open(config.SQLiteDSN(path)), &gorm.Config{})
		if err != nil {
			initErr = err
			return
		}
		if sqlDB, err := db.DB(); err == nil {
			sqlDB.SetMaxOpenConns(4)
			sqlDB.SetMaxIdleConns(4)
			sqlDB.SetConnMaxLifetime(time.Hour)
		}
		DB = db
		if err := EnsureAuthSchema(db); err != nil {
			initErr = err
			return
		}
		_ = EnsureOperationalSchema(db)
		if dbValue, xerr := OpenXorm(path); xerr == nil {
			XORM = dbValue
		}
	})
	return DB, initErr
}

// ensureDB 返回可用的全局 DB；未显式初始化时按默认路径打开
func ensureDB() *gorm.DB {
	if DB != nil {
		return DB
	}
	_, _ = InitDB(DefaultDBPath())
	return DB
}

// EnsureDB 导出 ensureDB 供协议/任务层获取全局 DB
func EnsureDB() *gorm.DB { return ensureDB() }

// CloseDB 关闭全局数据库连接并重置初始化标记（优雅关闭/测试隔离用）。
func CloseDB() {
	if DB != nil {
		if sqlDB, err := DB.DB(); err == nil {
			_ = sqlDB.Close()
		}
		DB = nil
	}
	if XORM != nil {
		_ = XORM.Close()
		XORM = nil
	}
	dbOnce = sync.Once{}
}
