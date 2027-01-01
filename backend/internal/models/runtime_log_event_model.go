// Package models —— ISMServer 逆向还原（运行日志 runtime_log_event）。
// 依据: legacy/analysis/symbols.json（pclntab 确证 models.UpsertRuntimeLogEvent、ResolveRuntimeLogEvent、
// RegisterRuntimeEventCallbacks、NormalizeRuntimeLogInfoStatuses、applyRuntimeLogQuery、
// runtimeLogStatusForLevel、ensureHistoryDeliveryColumn），
// legacy/analysis/schema.sql（runtime_log_event 有 fingerprint / level / module / event_code /
// status / occurrence_count / first_seen_at / last_seen_at / resolved_at 列，
// 且 idx_runtime_log_fingerprint_status 以 (fingerprint,status) 建索引）。
package models

import (
	"sync"
	"time"
)

// 运行日志状态取值：open 未恢复 / resolved 已恢复
const (
	runtimeLogStatusOpen     = "open"
	runtimeLogStatusResolved = "resolved"
	runtimeLogStatusInfo     = "info"
)

// runtimeLogLevelOrder 日志级别排序（数值越小越严重）
var runtimeLogLevelOrder = map[string]int{
	"emergency": 0, "alert": 1, "critical": 2, "error": 3,
	"warn": 4, "warning": 4, "notice": 5, "info": 6, "debug": 7, "trace": 8,
}

// runtimeLogLevelRank 归一化级别为规范名（error/warn/info/debug），未知按 info

// runtimeLogStatusForLevel 由日志级别推断事件状态：
// error 级（含 panic/fatal）视为待处理 open，其余视为已恢复 resolved。

// runtimeLogFingerprint 计算事件指纹：module + event_code + 关键上下文（设备/远端地址）。
// 指纹相同视为同一类事件，用于 occurrence_count 去重累加（对应 idx_runtime_log_fingerprint_status）。

// ensureHistoryDeliveryColumn 幂等补齐 runtime_log_event 的历史投递列
// （resolved_at 用于标记已恢复时间，早期库缺失时补列）。

// runtimeLogQuery 运行日志查询条件（applyRuntimeLogQuery 的输入）
type runtimeLogQuery struct {
	Module      string    // 模块过滤（空表示不限）
	EventCode   string    // 事件编码过滤
	Status      string    // 状态过滤：open/resolved
	Keyword     string    // message 模糊匹配
	ProjectUuid string    // 项目过滤
	Level       string    // 级别过滤
	Start       time.Time // last_seen_at 下界
	End         time.Time // last_seen_at 上界
}

// applyRuntimeLogQuery 将查询条件应用到 GORM 语句（关键字用 LIKE 模糊匹配，其余等值）

// UpsertRuntimeLogEvent 按指纹写入或累加运行日志事件：
// 已存在未恢复的同指纹事件时 occurrence_count+1、刷新 last_seen_at；
// 否则新建事件（首次出现时间置为 now，状态由级别推断）。

// ResolveRuntimeLogEvent 标记事件已恢复（按 id 或指纹）：写入 resolved_at 与 resolved 状态

// RuntimeEventCallback 运行事件回调：事件落库后通知（如报警联动、SSE 推送）
type RuntimeEventCallback func(e *RuntimeLogEvent)

// runtimeEventCallbacks 已注册的运行事件回调（RegisterRuntimeEventCallbacks 注册）
var (
	runtimeEventMu        sync.RWMutex
	runtimeEventCallbacks []RuntimeEventCallback
)

// dispatchRuntimeEvent 事件落库后广播给已注册回调（回调异常不影响主流程）

// RegisterRuntimeEventCallbacks 注册运行事件回调（可多次注册，追加语义）。
// 回调在 UpsertRuntimeLogEvent 成功后同步触发，用于报警联动 / SSE 推送。

// NormalizeRuntimeLogInfoStatuses 归一化历史运行日志状态：
// 按级别重算 status（error → open，其余 → resolved），并回填缺失的 resolved_at，
// 用于旧库数据迁移后状态一致性修正；返回受影响行数。
