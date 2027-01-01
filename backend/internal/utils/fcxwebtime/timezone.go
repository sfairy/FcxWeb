// Package fcxwebtime —— 全局时区配置。
// 逆向还原依据：legacy/analysis/symbols.json 中 utils/fcxwebtime 只有 ConfigureLocal 与 init；
// conf/systimeconfig.conf 提供 timezone 键（默认 Asia/Shanghai）。
package fcxwebtime

import (
	"os"
	"strings"
	"sync"
	"time"
)

var (
	once sync.Once
	mu   sync.RWMutex
	loc  *time.Location
)

func init() {
	// 默认使用东八区，ConfigureLocal 依据 systimeconfig.conf 覆盖。
	once.Do(func() {
		rawFieldValue, err := time.LoadLocation("Asia/Shanghai")
		if err != nil {
			rawFieldValue = time.FixedZone("CST", 8*3600)
		}
		loc = rawFieldValue
	})
}

// ConfigureLocal 从 conf/systimeconfig.conf 读取 timezone 并设置进程默认时区。
// 读取失败时保持默认 Asia/Shanghai。
func ConfigureLocal() {
	tz := ""
	content, err := os.ReadFile("conf/systimeconfig.conf")
	if err == nil {
		for _, line := range strings.Split(string(content), "\n") {
			line = strings.TrimSpace(line)
			if strings.HasPrefix(line, "timezone=") {
				tz = strings.TrimSpace(strings.TrimPrefix(line, "timezone="))
			}
		}
	}
	if tz == "" {
		return
	}
	localValue, err := time.LoadLocation(tz)
	if err != nil {
		return
	}
	mu.Lock()
	loc = localValue
	mu.Unlock()
	time.Local = localValue
}

// Location 返回当前配置的时间位置。
func Location() *time.Location {
	mu.RLock()
	defer mu.RUnlock()
	return loc
}

// Now 返回当前时区下的时间。
func Now() time.Time { return time.Now().In(Location()) }

// In 将时间转换到当前配置时区。
func In(timestamp time.Time) time.Time { return timestamp.In(Location()) }
