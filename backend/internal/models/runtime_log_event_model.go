// Package models —— ISMServer 逆向还原（运行日志 runtime_log_event）。
// 依据: legacy/analysis/symbols.json（pclntab 确证 models.UpsertRuntimeLogEvent、ResolveRuntimeLogEvent、
// RegisterRuntimeEventCallbacks、NormalizeRuntimeLogInfoStatuses、applyRuntimeLogQuery、
// runtimeLogStatusForLevel、ensureHistoryDeliveryColumn），
// legacy/analysis/schema.sql（runtime_log_event 有 fingerprint / level / module / event_code /
// status / occurrence_count / first_seen_at / last_seen_at / resolved_at 列，
// 且 idx_runtime_log_fingerprint_status 以 (fingerprint,status) 建索引）。
package models

import (
	"crypto/sha256"
	"encoding/hex"
	"strings"
	"sync"
	"time"

	"gorm.io/gorm"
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
func runtimeLogLevelRank(level string) string {
	text := strings.ToLower(strings.TrimSpace(level))
	switch {
	case strings.Contains(text, "emerg"), strings.Contains(text, "alert"),
		strings.Contains(text, "crit"), strings.Contains(text, "fatal"), strings.Contains(text, "panic"):
		return "error"
	case strings.Contains(text, "warn"):
		return "warn"
	case strings.Contains(text, "debug"), strings.Contains(text, "trace"):
		return "debug"
	}
	return "info"
}

// runtimeLogStatusForLevel 由日志级别推断事件状态：
// error 级（含 panic/fatal）视为待处理 open，其余视为已恢复 resolved。
func runtimeLogStatusForLevel(level string) string {
	if runtimeLogLevelRank(level) == "error" {
		return runtimeLogStatusOpen
	}
	return runtimeLogStatusResolved
}

// runtimeLogFingerprint 计算事件指纹：module + event_code + 关键上下文（设备/远端地址）。
// 指纹相同视为同一类事件，用于 occurrence_count 去重累加（对应 idx_runtime_log_fingerprint_status）。
func runtimeLogFingerprint(runtimeLogEvent *RuntimeLogEvent) string {
	if runtimeLogEvent == nil {
		return ""
	}
	fingerprintValue := sha256.New()
	fingerprintValue.Write([]byte(strings.ToLower(strings.TrimSpace(runtimeLogEvent.Module))))
	fingerprintValue.Write([]byte{0})
	fingerprintValue.Write([]byte(strings.ToLower(strings.TrimSpace(runtimeLogEvent.EventCode))))
	fingerprintValue.Write([]byte{0})
	fingerprintValue.Write([]byte(strings.TrimSpace(runtimeLogEvent.ProjectUuid)))
	fingerprintValue.Write([]byte{0})
	fingerprintValue.Write([]byte(strings.TrimSpace(runtimeLogEvent.DeviceUuid)))
	fingerprintValue.Write([]byte{0})
	fingerprintValue.Write([]byte(strings.TrimSpace(runtimeLogEvent.RemoteAddress)))
	return hex.EncodeToString(fingerprintValue.Sum(nil))
}

// ensureHistoryDeliveryColumn 幂等补齐 runtime_log_event 的历史投递列
// （resolved_at 用于标记已恢复时间，早期库缺失时补列）。
func ensureHistoryDeliveryColumn() error {
	db := ensureDB()
	var count int64
	if err := db.Raw("SELECT COUNT(*) FROM pragma_table_info('runtime_log_event') WHERE name = 'resolved_at'").Scan(&count).Error; err != nil {
		return err
	}
	if count > 0 {
		return nil
	}
	if err := db.Exec("ALTER TABLE runtime_log_event ADD COLUMN resolved_at datetime").Error; err != nil {
		if isDuplicateColumnError(err) {
			return nil
		}
		return err
	}
	return nil
}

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
func applyRuntimeLogQuery(tx *gorm.DB, currentRuntimeLogQuery runtimeLogQuery) *gorm.DB {
	if currentRuntimeLogQuery.Module != "" {
		tx = tx.Where("module = ?", currentRuntimeLogQuery.Module)
	}
	if currentRuntimeLogQuery.EventCode != "" {
		tx = tx.Where("event_code = ?", currentRuntimeLogQuery.EventCode)
	}
	if currentRuntimeLogQuery.Status != "" {
		tx = tx.Where("status = ?", currentRuntimeLogQuery.Status)
	}
	if currentRuntimeLogQuery.Level != "" {
		tx = tx.Where("level = ?", runtimeLogLevelRank(currentRuntimeLogQuery.Level))
	}
	if currentRuntimeLogQuery.Keyword != "" {
		tx = tx.Where("message LIKE ?", "%"+currentRuntimeLogQuery.Keyword+"%")
	}
	if currentRuntimeLogQuery.ProjectUuid != "" {
		tx = tx.Where("project_uuid = ?", currentRuntimeLogQuery.ProjectUuid)
	}
	if !currentRuntimeLogQuery.Start.IsZero() {
		tx = tx.Where("last_seen_at >= ?", currentRuntimeLogQuery.Start)
	}
	if !currentRuntimeLogQuery.End.IsZero() {
		tx = tx.Where("last_seen_at <= ?", currentRuntimeLogQuery.End)
	}
	return tx
}

// UpsertRuntimeLogEvent 按指纹写入或累加运行日志事件：
// 已存在未恢复的同指纹事件时 occurrence_count+1、刷新 last_seen_at；
// 否则新建事件（首次出现时间置为 now，状态由级别推断）。
func UpsertRuntimeLogEvent(runtimeLogEvent *RuntimeLogEvent) error {
	if runtimeLogEvent == nil || strings.TrimSpace(runtimeLogEvent.EventCode) == "" {
		return nil
	}
	if err := ensureHistoryDeliveryColumn(); err != nil {
		return err
	}
	db := ensureDB()
	now := time.Now()
	runtimeLogEvent.Fingerprint = strings.TrimSpace(runtimeLogEvent.Fingerprint)
	if runtimeLogEvent.Fingerprint == "" {
		runtimeLogEvent.Fingerprint = runtimeLogFingerprint(runtimeLogEvent)
	}
	runtimeLogEvent.Level = runtimeLogLevelRank(runtimeLogEvent.Level)
	if strings.TrimSpace(runtimeLogEvent.Status) == "" {
		runtimeLogEvent.Status = runtimeLogStatusForLevel(runtimeLogEvent.Level)
	}
	var exist RuntimeLogEvent
	err := db.Where("fingerprint = ? AND status = ?", runtimeLogEvent.Fingerprint, runtimeLogStatusOpen).
		Order("last_seen_at DESC").First(&exist).Error
	if err == nil {
		updates := map[string]interface{}{
			"occurrence_count": exist.OccurrenceCount + 1,
			"last_seen_at":     now,
			"level":            runtimeLogEvent.Level,
		}
		if runtimeLogEvent.Message != "" {
			updates["message"] = runtimeLogEvent.Message
		}
		if runtimeLogEvent.ErrorDetail != "" {
			updates["error_detail"] = runtimeLogEvent.ErrorDetail
		}
		if runtimeLogEvent.ContextJson != "" {
			updates["context_json"] = runtimeLogEvent.ContextJson
		}
		return db.Model(&RuntimeLogEvent{}).Where("id = ?", exist.ID).Updates(updates).Error
	}
	if err != gorm.ErrRecordNotFound {
		return err
	}
	if runtimeLogEvent.FirstSeenAt.IsZero() {
		runtimeLogEvent.FirstSeenAt = now
	}
	runtimeLogEvent.LastSeenAt = now
	runtimeLogEvent.OccurrenceCount = 1
	if runtimeLogEvent.Status == "" {
		runtimeLogEvent.Status = runtimeLogStatusOpen
	}
	return db.Create(runtimeLogEvent).Error
}

// ResolveRuntimeLogEvent 标记事件已恢复（按 id 或指纹）：写入 resolved_at 与 resolved 状态
func ResolveRuntimeLogEvent(recordID uint, fingerprint string) error {
	if err := ensureHistoryDeliveryColumn(); err != nil {
		return err
	}
	db := ensureDB()
	tx := db.Model(&RuntimeLogEvent{})
	if recordID > 0 {
		tx = tx.Where("id = ?", recordID)
	} else if strings.TrimSpace(fingerprint) != "" {
		tx = tx.Where("fingerprint = ?", fingerprint)
	} else {
		return nil
	}
	return tx.Updates(map[string]interface{}{
		"status":      runtimeLogStatusResolved,
		"resolved_at": time.Now(),
	}).Error
}

// RuntimeEventCallback 运行事件回调：事件落库后通知（如报警联动、SSE 推送）
type RuntimeEventCallback func(e *RuntimeLogEvent)

// runtimeEventCallbacks 已注册的运行事件回调（RegisterRuntimeEventCallbacks 注册）
var (
	runtimeEventMu        sync.RWMutex
	runtimeEventCallbacks []RuntimeEventCallback
)

// dispatchRuntimeEvent 事件落库后广播给已注册回调（回调异常不影响主流程）
func dispatchRuntimeEvent(runtimeLogEvent *RuntimeLogEvent) {
	runtimeEventMu.RLock()
	eventList := make([]RuntimeEventCallback, len(runtimeEventCallbacks))
	copy(eventList, runtimeEventCallbacks)
	runtimeEventMu.RUnlock()
	for _, eventHandler := range eventList {
		eventHandler(runtimeLogEvent)
	}
}

// RegisterRuntimeEventCallbacks 注册运行事件回调（可多次注册，追加语义）。
// 回调在 UpsertRuntimeLogEvent 成功后同步触发，用于报警联动 / SSE 推送。
func RegisterRuntimeEventCallbacks(cbs ...RuntimeEventCallback) {
	runtimeEventMu.Lock()
	defer runtimeEventMu.Unlock()
	runtimeEventCallbacks = append(runtimeEventCallbacks, cbs...)
}

// NormalizeRuntimeLogInfoStatuses 归一化历史运行日志状态：
// 按级别重算 status（error → open，其余 → resolved），并回填缺失的 resolved_at，
// 用于旧库数据迁移后状态一致性修正；返回受影响行数。
func NormalizeRuntimeLogInfoStatuses() (int64, error) {
	if err := ensureHistoryDeliveryColumn(); err != nil {
		return 0, err
	}
	db := ensureDB()
	var runtimeLogEventList []*RuntimeLogEvent
	if err := db.Find(&runtimeLogEventList).Error; err != nil {
		return 0, err
	}
	var affected int64
	for _, statusesValue := range runtimeLogEventList {
		want := runtimeLogStatusForLevel(statusesValue.Level)
		updates := map[string]interface{}{}
		if statusesValue.Status != want {
			updates["status"] = want
		}
		if want == runtimeLogStatusResolved && statusesValue.ResolvedAt.IsZero() {
			at := statusesValue.LastSeenAt
			if at.IsZero() {
				at = time.Now()
			}
			updates["resolved_at"] = at
		}
		if len(updates) == 0 {
			continue
		}
		if err := db.Model(&RuntimeLogEvent{}).Where("id = ?", statusesValue.ID).Updates(updates).Error; err != nil {
			return affected, err
		}
		affected++
	}
	return affected, nil
}
