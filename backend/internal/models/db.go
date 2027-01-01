// Package models —— ISMServer 逆向还原。
// 依据: legacy/analysis/symbols.json（pclntab 符号）、legacy/analysis/schema.sql（ism.db）
package models

import (
	"path/filepath"
	"sync"

	xorm "github.com/xormplus/xorm"
	"gorm.io/driver/sqlite"
	"gorm.io/gorm"
)

// DB 为全局 GORM 句柄（SQLite / ism.db）
var DB *gorm.DB

// XORM 为历史数据/报表兼容层保留的 xormplus 引擎句柄（与 GORM 共用同一 ism.db）。
var XORM *xorm.Engine

// OpenXorm 使用 xormplus/xorm 打开指定数据库文件（供历史库/报表兼容查询复用）。
func OpenXorm(path string) (*xorm.Engine, error) {
	if path == "" {
		path = DefaultDBPath()
	}
	return xorm.NewEngine("sqlite3", path)
}

var dbOnce sync.Once

// DefaultDBPath 默认数据库文件路径（相对服务端运行目录）
var DefaultDBPath = func() string {
	return filepath.Join("data", "db", "ism.db")
}

// InitDB 初始化 SQLite 数据库连接（幂等，重复调用只初始化一次）
func InitDB(path string) (*gorm.DB, error) {
	var initErr error
	dbOnce.Do(func() {
		db, err := gorm.Open(sqlite.Open(path), &gorm.Config{})
		if err != nil {
			initErr = err
			return
		}
		DB = db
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
