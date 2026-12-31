// Package controllers —— ISMServer 逆向还原（ProjectRuntime.go）。
package controllers

import (
	"sync"
	"time"
)

// projectRuntimeState 记录已导入项目的运行时刷新时间与版本戳。
var (
	projectRuntimeMu    sync.Mutex
	projectRuntimeCache = map[string]projectRuntimeEntry{}
)

type projectRuntimeEntry struct {
	Version   int64
	UpdatedAt time.Time
}

// refreshImportedProjectRuntime 刷新已导入项目的运行时状态：
// 按 projectUUID 递增版本号并记录刷新时间，供设备调度与分析任务读取最新配置。
func refreshImportedProjectRuntime(projectUUID string) int64 {
	if projectUUID == "" {
		return 0
	}
	projectRuntimeMu.Lock()
	defer projectRuntimeMu.Unlock()
	runtimeItem := projectRuntimeCache[projectUUID]
	runtimeItem.Version++
	runtimeItem.UpdatedAt = time.Now()
	projectRuntimeCache[projectUUID] = runtimeItem
	return runtimeItem.Version
}
