// Package taskstatus 后台任务运行态注册表：记录名称、间隔、最近成功/失败时间、
// 错误、panic 次数与停止状态，供管理员运行态查询与运维排障。
package taskstatus

import (
	"sync"
	"time"
)

// Status 单个后台任务运行态快照。
type Status struct {
	Name        string    `json:"name"`
	Interval    string    `json:"interval"`
	IntervalMs  int64     `json:"interval_ms"`
	Running     bool      `json:"running"`
	Stopped     bool      `json:"stopped"`
	StartedAt   time.Time `json:"started_at,omitempty"`
	StoppedAt   time.Time `json:"stopped_at,omitempty"`
	LastSuccess time.Time `json:"last_success,omitempty"`
	LastFailure time.Time `json:"last_failure,omitempty"`
	LastError   string    `json:"last_error,omitempty"`
	Panics      int       `json:"panics"`
	Restarts    int       `json:"restarts"`
}

type taskEntry struct {
	Status
	interval time.Duration
}

var registry = struct {
	sync.RWMutex
	order []string
	items map[string]*taskEntry
}{items: map[string]*taskEntry{}}

// Register 注册后台任务（重复调用保留已有运行统计并更新间隔）。
func Register(name string, interval time.Duration) {
	if name == "" {
		return
	}
	registry.Lock()
	defer registry.Unlock()
	entry, exists := registry.items[name]
	if !exists {
		entry = &taskEntry{Status: Status{Name: name}}
		registry.items[name] = entry
		registry.order = append(registry.order, name)
	}
	entry.interval = interval
	entry.IntervalMs = interval.Milliseconds()
	entry.Interval = interval.String()
	if interval <= 0 {
		entry.Interval = "once"
	}
}

func withEntry(name string, mutate func(entry *taskEntry)) {
	if name == "" {
		return
	}
	registry.Lock()
	defer registry.Unlock()
	entry, ok := registry.items[name]
	if !ok {
		entry = &taskEntry{Status: Status{Name: name, Interval: "once"}}
		registry.items[name] = entry
		registry.order = append(registry.order, name)
	}
	mutate(entry)
}

// MarkStart 标记任务启动/重启。
func MarkStart(name string) {
	now := time.Now()
	withEntry(name, func(entry *taskEntry) {
		if entry.StartedAt.IsZero() {
			entry.StartedAt = now
		} else {
			entry.Restarts++
			entry.StartedAt = now
		}
		entry.Running = true
		entry.Stopped = false
		entry.StoppedAt = time.Time{}
	})
}

// MarkSuccess 记录任务最近一次成功执行时间并清除当前错误。
func MarkSuccess(name string) {
	now := time.Now()
	withEntry(name, func(entry *taskEntry) {
		entry.LastSuccess = now
		entry.Running = true
		entry.Stopped = false
		entry.LastError = ""
	})
}

// MarkFailure 记录任务失败时间与错误信息。
func MarkFailure(name string, err error) {
	now := time.Now()
	message := ""
	if err != nil {
		message = err.Error()
	}
	withEntry(name, func(entry *taskEntry) {
		entry.LastFailure = now
		entry.LastError = message
	})
}

// MarkPanic 记录任务 panic 及恢复信息。
func MarkPanic(name string, recovered interface{}) {
	now := time.Now()
	withEntry(name, func(entry *taskEntry) {
		entry.Panics++
		entry.LastFailure = now
		if recovered != nil {
			entry.LastError = "panic: " + toString(recovered)
		} else {
			entry.LastError = "panic"
		}
		entry.Running = false
	})
}

// MarkStopped 标记任务已正常停止。
func MarkStopped(name string) {
	now := time.Now()
	withEntry(name, func(entry *taskEntry) {
		entry.Running = false
		entry.Stopped = true
		entry.StoppedAt = now
	})
}

func toString(value interface{}) string {
	if err, ok := value.(error); ok {
		return err.Error()
	}
	if text, ok := value.(string); ok {
		return text
	}
	if value == nil {
		return "unknown"
	}
	return typeString(value)
}

func typeString(value interface{}) string {
	switch typed := value.(type) {
	case int:
		return itoa(typed)
	case error:
		return typed.Error()
	default:
		if formatted, ok := value.(interface{ String() string }); ok {
			return formatted.String()
		}
	}
	return "runtime error"
}

func itoa(n int) string {
	if n == 0 {
		return "0"
	}
	negative := n < 0
	if negative {
		n = -n
	}
	var buf [24]byte
	i := len(buf)
	for n > 0 {
		i--
		buf[i] = byte('0' + n%10)
		n /= 10
	}
	if negative {
		i--
		buf[i] = '-'
	}
	return string(buf[i:])
}

// Snapshot 返回全部任务运行态快照（按注册顺序）。
func Snapshot() []Status {
	registry.RLock()
	defer registry.RUnlock()
	out := make([]Status, 0, len(registry.order))
	for _, name := range registry.order {
		if entry := registry.items[name]; entry != nil {
			out = append(out, entry.Status)
		}
	}
	return out
}

// Get 返回指定任务运行态。
func Get(name string) (Status, bool) {
	registry.RLock()
	defer registry.RUnlock()
	entry, ok := registry.items[name]
	if !ok {
		return Status{}, false
	}
	return entry.Status, true
}
