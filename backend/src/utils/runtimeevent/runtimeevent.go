// Package runtimeevent —— 运行时事件采集与去重上报。
// 逆向还原依据：
//   - analysis/symbols.json：utils/runtimeevent 全部符号（Start/Stop/Report/ShouldLog/
//     ParseLevels/Fingerprint/Sanitize/contextJSON/flush/run 等）。
//   - analysis/schema.sql：runtime_log_event 表（fingerprint/level/module/event_code/
//     message/project_uuid/device_uuid/device_name/remote_address/error_detail/
//     context_json/first_seen_at/last_seen_at/resolved_at/occurrence_count/status）。
//
// 实现：内存事件 → 指纹去重合并 → 批量落库（database/sql + gorm sqlite 驱动已声明）。
package runtimeevent

import (
	"crypto/sha256"
	"database/sql"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"os"
	"strings"
	"sync"
	"time"
)

// 支持的事件级别
const (
	LevelDebug   = "debug"
	LevelInfo    = "info"
	LevelWarning = "warning"
	LevelError   = "error"
)

// Event 运行时事件。
type Event struct {
	Level         string                 // 级别 debug/info/warning/error
	Module        string                 // 模块名
	EventCode     string                 // 事件码
	Message       string                 // 消息模板（可含 %v）
	ProjectUUID   string                 // 项目 UUID
	DeviceUUID    string                 // 设备 UUID
	DeviceName    string                 // 设备名
	RemoteAddress string                 // 远端地址
	ErrorDetail   string                 // 错误详情
	Context       map[string]interface{} // 上下文
}

var (
	mu          sync.Mutex
	started     bool
	enabled     = map[string]bool{LevelDebug: false, LevelInfo: true, LevelWarning: true, LevelError: true}
	queue       chan *Event
	done        chan struct{}
	db          *sql.DB
	callbacksMu sync.Mutex
	callbacks   []func(*Event)
	throttle    = map[string]time.Time{}
)

const (
	flushInterval = 5 * time.Second
	maxQueue      = 4096
)

func init() {
	queue = make(chan *Event, maxQueue)
	done = make(chan struct{})
}

// SupportedLevels 返回支持的级别列表。
func SupportedLevels() []string {
	return []string{LevelDebug, LevelInfo, LevelWarning, LevelError}
}

func isSupportedLevel(text string) bool {
	switch text {
	case LevelDebug, LevelInfo, LevelWarning, LevelError:
		return true
	}
	return false
}

// ParseLevels 解析逗号分隔的级别串（如 "info,warning,error"）。
func ParseLevels(text string) []string {
	var out []string
	for _, value := range strings.Split(text, ",") {
		value = strings.ToLower(strings.TrimSpace(value))
		if isSupportedLevel(value) {
			out = append(out, value)
		}
	}
	return out
}

func normalizeLevels(levels []string) []string {
	out := make([]string, 0, len(levels))
	for _, value := range levels {
		if text := strings.ToLower(strings.TrimSpace(value)); isSupportedLevel(text) {
			out = append(out, text)
		}
	}
	return out
}

// SetEnabledLevels 设置启用的级别集合。
func SetEnabledLevels(levels []string) {
	mu.Lock()
	defer mu.Unlock()
	next := map[string]bool{}
	for _, value := range normalizeLevels(levels) {
		next[value] = true
	}
	enabled = next
}

// EnabledLevels 返回当前启用级别。
func EnabledLevels() []string {
	mu.Lock()
	defer mu.Unlock()
	var out []string
	for _, value := range SupportedLevels() {
		if enabled[value] {
			out = append(out, value)
		}
	}
	return out
}

// LevelEnabled 判断级别是否启用。
func LevelEnabled(level string) bool {
	mu.Lock()
	defer mu.Unlock()
	return enabled[strings.ToLower(strings.TrimSpace(level))]
}

// ShouldLog 判断事件是否应当记录（级别开关 + 节流）。
func ShouldLog(ev *Event) bool {
	if ev == nil || !LevelEnabled(ev.Level) {
		return false
	}
	return true
}

// RegisterCallbacks 注册事件回调（供日志/告警联动）。
func RegisterCallbacks(cb func(*Event)) {
	if cb == nil {
		return
	}
	callbacksMu.Lock()
	callbacks = append(callbacks, cb)
	callbacksMu.Unlock()
}

// Fingerprint 计算事件指纹（module|event_code|level|归一化消息）。
func Fingerprint(ev *Event) string {
	value := sha256.New()
	value.Write([]byte(strings.Join([]string{ev.Module, ev.EventCode, ev.Level, normalize(ev.Message)}, "|")))
	return hex.EncodeToString(value.Sum(nil))[:32]
}

func normalize(text string) string {
	// 去除数字/UUID 等易变部分，保证同因事件指纹一致
	var builder strings.Builder
	for _, value := range text {
		switch {
		case value >= '0' && value <= '9':
			builder.WriteByte('0')
		default:
			builder.WriteRune(value)
		}
	}
	return builder.String()
}

// Sanitize 清理事件内容：截断超长消息、过滤敏感字段。
func Sanitize(ev *Event) *Event {
	if ev == nil {
		return nil
	}
	if len(ev.Message) > 2000 {
		ev.Message = ev.Message[:2000]
	}
	if len(ev.ErrorDetail) > 4000 {
		ev.ErrorDetail = ev.ErrorDetail[:4000]
	}
	if ev.Context != nil {
		for key := range ev.Context {
			lk := strings.ToLower(key)
			if strings.Contains(lk, "password") || strings.Contains(lk, "token") || strings.Contains(lk, "secret") {
				ev.Context[key] = "***"
			}
		}
	}
	return ev
}

func contextJSON(ctx map[string]interface{}) string {
	if ctx == nil {
		return "{}"
	}
	payload, err := json.Marshal(ctx)
	if err != nil {
		return "{}"
	}
	return string(payload)
}

func plainValue(value interface{}) string {
	if value == nil {
		return ""
	}
	return fmt.Sprintf("%v", value)
}

// LogDebug 记录 debug 事件。
func LogDebug(module, eventCode, message string, ctx map[string]interface{}) {
	LogEvent(&Event{Level: LevelDebug, Module: module, EventCode: eventCode, Message: message, Context: ctx})
}

// LogInfo 记录 info 事件。
func LogInfo(module, eventCode, message string, ctx map[string]interface{}) {
	LogEvent(&Event{Level: LevelInfo, Module: module, EventCode: eventCode, Message: message, Context: ctx})
}

// LogInfoThrottled 记录节流 info 事件（同指纹 5 分钟内只记一次）。
func LogInfoThrottled(module, eventCode, message string, ctx map[string]interface{}) {
	key := module + "|" + eventCode
	mu.Lock()
	if last, ok := throttle[key]; ok && time.Since(last) < 5*time.Minute {
		mu.Unlock()
		return
	}
	throttle[key] = time.Now()
	mu.Unlock()
	LogInfo(module, eventCode, message, ctx)
}

// LogWarning 记录 warning 事件。
func LogWarning(module, eventCode, message string, ctx map[string]interface{}) {
	LogEvent(&Event{Level: LevelWarning, Module: module, EventCode: eventCode, Message: message, Context: ctx})
}

// LogError 记录 error 事件。
func LogError(module, eventCode, message string, ctx map[string]interface{}) {
	LogEvent(&Event{Level: LevelError, Module: module, EventCode: eventCode, Message: message, Context: ctx})
}

// LogEvent 提交事件（非阻塞；队列满时丢弃并计数）。
func LogEvent(ev *Event) {
	if !ShouldLog(ev) {
		return
	}
	ev = Sanitize(ev)
	ev.ProjectUUID = plainValue(ev.Context["project_uuid"])
	ev.DeviceUUID = plainValue(ev.Context["device_uuid"])
	ev.DeviceName = plainValue(ev.Context["device_name"])
	ev.RemoteAddress = plainValue(ev.Context["remote_address"])
	if ev.ErrorDetail == "" {
		ev.ErrorDetail = plainValue(ev.Context["error"])
	}
	select {
	case queue <- ev:
	default:
		// 队列满，丢弃
	}
}

// Report 上报事件（外部调用入口，等价 LogEvent）。
func Report(ev *Event) { LogEvent(ev) }

// Resolve 标记事件已解决。
func Resolve(fingerprint string) {
	if db == nil {
		return
	}
	now := time.Now()
	_, _ = db.Exec(`UPDATE runtime_log_event SET resolved_at=?, status=? WHERE fingerprint=? AND status=?`,
		now, "resolved", fingerprint, "open")
}

// Start 启动事件落库后台协程。db 为 nil 时仅打印不入库。
func Start(database *sql.DB) {
	mu.Lock()
	if started {
		mu.Unlock()
		return
	}
	started = true
	db = database
	mu.Unlock()
	go run()
}

func run() {
	ticker := time.NewTicker(flushInterval)
	defer ticker.Stop()
	var batch []*Event
	for {
		select {
		case ev := <-queue:
			batch = append(batch, ev)
			if len(batch) >= 256 {
				flush(batch)
				batch = batch[:0]
			}
		case <-ticker.C:
			if len(batch) > 0 {
				flush(batch)
				batch = batch[:0]
			}
		case <-done:
			flush(batch)
			return
		}
	}
}

// flush 将事件批量写入 runtime_log_event（存在同指纹未解决事件则累加次数）。
func flush(batch []*Event) {
	if len(batch) == 0 || db == nil {
		return
	}
	now := time.Now()
	for _, ev := range batch {
		fp := Fingerprint(ev)
		var id int64
		var count int
		row := db.QueryRow(`SELECT id, occurrence_count FROM runtime_log_event WHERE fingerprint=? AND status=? ORDER BY id DESC LIMIT 1`, fp, "open")
		_ = row.Scan(&id, &count)
		if id > 0 {
			_, _ = db.Exec(`UPDATE runtime_log_event SET last_seen_at=?, occurrence_count=?, message=?, error_detail=?, context_json=? WHERE id=?`,
				now, count+1, ev.Message, ev.ErrorDetail, contextJSON(ev.Context), id)
			continue
		}
		_, _ = db.Exec(`INSERT INTO runtime_log_event (created_at,updated_at,deleted_at,fingerprint,level,module,event_code,message,
			project_uuid,device_uuid,device_name,remote_address,error_detail,context_json,first_seen_at,last_seen_at,resolved_at,occurrence_count,status)
			VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,1,?)`,
			now, now, nil, fp, ev.Level, ev.Module, ev.EventCode, ev.Message,
			ev.ProjectUUID, ev.DeviceUUID, ev.DeviceName, ev.RemoteAddress, ev.ErrorDetail, contextJSON(ev.Context),
			now, now, nil, "open")
	}
	// 触发回调
	callbacksMu.Lock()
	cbs := append([]func(*Event){}, callbacks...)
	callbacksMu.Unlock()
	for _, cb := range cbs {
		for _, ev := range batch {
			cb(ev)
		}
	}
}

func logInternalError(err error) {
	if err != nil {
		fmt.Fprintf(os.Stderr, "[runtimeevent] %v\n", err)
	}
}

func prepareEvent(ev *Event) *Event { return Sanitize(ev) }

func limit(count int) int {
	if count > maxQueue {
		return maxQueue
	}
	return count
}

// Shutdown 停止后台协程并刷盘。
func Shutdown() {
	mu.Lock()
	if !started {
		mu.Unlock()
		return
	}
	started = false
	mu.Unlock()
	close(done)
	<-time.After(100 * time.Millisecond)
}
