// Package common —— 历史 LevelDB 容量守护与定时历史状态刷盘。
//
// 逆向还原依据：legacy/analysis/symbols.json 的 *HistoryLevelDB* / *TimedHistoryState* 符号族。
//
// 语义：容量水位（字节）超限时候慢写入方；定时历史状态按点键去重后周期刷盘。
// 容量阈值来自 conf/app.conf（缺省 64MiB），目录为 data/historyData。
package common

import (
	"crypto/rand"
	"encoding/hex"
	"encoding/json"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"sync"
	"sync/atomic"
	"time"

	"fcxweb/backend/internal/config"
)

const (
	defaultLevelDBCapacity    = 64 << 20 // 64MiB
	levelDBCheckInterval      = 30 * time.Second
	timedHistoryFlushInterval = 5 * time.Second
)

var (
	levelDBDir       = filepath.Join("data", "historyData")
	levelDBCapacity  = int64(defaultLevelDBCapacity)
	levelDBUsed      int64
	levelDBWaiters   int32
	levelDBStop      chan struct{}
	levelDBStopOnce  sync.Once
	levelDBCfgOnce   sync.Once
	levelDBMonitorOn bool
)

// timedStates 定时历史写状态会话（全局单例）
var timedStates = &timedHistoryWriteSession{}

// timedStatesStop 定时状态刷盘协程停止信号
var (
	timedStatesStop     chan struct{}
	timedStatesStopOnce sync.Once
)

// configureHistoryLevelDBCapacity 读取容量阈值配置（幂等）
func configureHistoryLevelDBCapacity() {
	levelDBCfgOnce.Do(func() {
		if numberValue := appIntDefault("historyLevelDBCapacity", defaultLevelDBCapacity); numberValue > 0 {
			levelDBCapacity = numberValue
		}
	})
}

// appIntDefault 从 app.conf 读整型（缺省值兜底）；配置不可用时返回缺省
func appIntDefault(lookupKey string, def int64) int64 {
	sec, err := config.AppConf()
	if err != nil || sec == nil {
		return def
	}
	text := strings.TrimSpace(sec.Key(lookupKey).String())
	if text == "" {
		return def
	}
	number, err := strconv.ParseInt(text, 10, 64)
	if err != nil {
		return def
	}
	return number
}

// startHistoryLevelDBCapacityMonitor 启动容量巡检协程（幂等）
func startHistoryLevelDBCapacityMonitor() {
	levelDBMu.Lock()
	defer levelDBMu.Unlock()
	if levelDBMonitorOn {
		return
	}
	levelDBMonitorOn = true
	levelDBStop = make(chan struct{})
	go func() {
		ticker := time.NewTicker(levelDBCheckInterval)
		defer ticker.Stop()
		for {
			select {
			case <-levelDBStop:
				return
			case <-ticker.C:
				checkHistoryLevelDBCapacity()
			}
		}
	}()
}

// levelDBMu 保护 levelDBMonitorOn / levelDBStop
var levelDBMu sync.Mutex

// checkHistoryLevelDBCapacity 检查目录用量；超限时更新水位并唤醒等待者
func checkHistoryLevelDBCapacity() {
	size := historyLevelDBDirectorySize()
	atomic.StoreInt64(&levelDBUsed, size)
	if size > levelDBCapacity {
		// 超限时广播唤醒：写入方会重试等待（waitForHistoryLevelDBCapacity）
		for i := int32(0); i < atomic.LoadInt32(&levelDBWaiters); i++ {
			WakeRealDataRead()
		}
	}
}

// waitForHistoryLevelDBCapacity 容量超限时候阻塞等待，超时返回 false
func waitForHistoryLevelDBCapacity(timeout time.Duration) bool {
	deadline := time.Now().Add(timeout)
	atomic.AddInt32(&levelDBWaiters, 1)
	defer atomic.AddInt32(&levelDBWaiters, -1)
	for atomic.LoadInt64(&levelDBUsed) > levelDBCapacity {
		if time.Now().After(deadline) {
			return false
		}
		if !WaitRealDataRead(timeout / 4) {
			continue
		}
	}
	return true
}

// historyLevelDBCapacityState 返回 (当前用量, 阈值)
func historyLevelDBCapacityState() (int64, int64) {
	return atomic.LoadInt64(&levelDBUsed), levelDBCapacity
}

// historyLevelDBDirectorySize 统计数据目录大小（字节）；目录不存在时为 0
func historyLevelDBDirectorySize() int64 {
	var total int64
	_ = filepath.Walk(levelDBDir, func(path string, fileInfo os.FileInfo, err error) error {
		if err != nil {
			return nil
		}
		if !fileInfo.IsDir() {
			total += fileInfo.Size()
		}
		return nil
	})
	return total
}

// closeSaveHistoryDataLevelDB 停止容量巡检与后台协程（幂等）
func closeSaveHistoryDataLevelDB() {
	levelDBStopOnce.Do(func() {
		if levelDBStop != nil {
			close(levelDBStop)
		}
	})
	stopHistoryBuffer()
	timedStatesStopOnce.Do(func() {
		if timedStatesStop != nil {
			close(timedStatesStop)
		}
	})
}

// WithSaveHistoryDataLevelDB 在容量保护下执行 fn；容量超限且等待超时返回 false
func WithSaveHistoryDataLevelDB(timeout time.Duration, callbackFunc func() error) bool {
	if !waitForHistoryLevelDBCapacity(timeout) {
		return false
	}
	if callbackFunc == nil {
		return true
	}
	return callbackFunc() == nil
}

// TryWithSaveHistoryDataLevelDB 非阻塞版本：容量超限立即返回 false
func TryWithSaveHistoryDataLevelDB(callbackFunc func() error) bool {
	if atomic.LoadInt64(&levelDBUsed) > levelDBCapacity {
		return false
	}
	if callbackFunc == nil {
		return true
	}
	return callbackFunc() == nil
}

// newHistoryLevelDBKeyNonce 生成 16 位随机十六进制串（键去重后缀）
func newHistoryLevelDBKeyNonce() string {
	var nonceList [8]byte
	if _, err := rand.Read(nonceList[:]); err != nil {
		return "0000000000000000"
	}
	return hex.EncodeToString(nonceList[:])
}

// newHistoryLevelDBKey 组装 LevelDB 键：前缀 + 时间戳 + 随机后缀
func newHistoryLevelDBKey(prefix string, ts int64) string {
	return prefix + ":" + itoa(ts) + ":" + newHistoryLevelDBKeyNonce()
}

// itoa 十进制转字符串（避免引入 strconv 的格式化开销路径）
func itoa(count int64) string {
	if count == 0 {
		return "0"
	}
	neg := count < 0
	if neg {
		count = -count
	}
	var payloadBuffer [20]byte
	i := len(payloadBuffer)
	for count > 0 {
		i--
		payloadBuffer[i] = byte('0' + count%10)
		count /= 10
	}
	if neg {
		i--
		payloadBuffer[i] = '-'
	}
	return string(payloadBuffer[i:])
}

// ---------------- 定时历史状态 ----------------

// timedHistoryStateKey 定时历史状态键（设备 + 点）
func timedHistoryStateKey(deviceUUID, pointUUID string) string {
	return realDataPointKey(deviceUUID, pointUUID)
}

// timedHistoryStateFile 定时历史状态持久化文件路径。
func timedHistoryStateFile() string {
	return filepath.Join(levelDBDir, "timed_state.json")
}

// loadTimedHistoryState 从数据目录加载持久化的定时历史状态。
func loadTimedHistoryState() {
	historyState := map[string]int64{}
	if content, err := os.ReadFile(timedHistoryStateFile()); err == nil && len(content) > 0 {
		_ = json.Unmarshal(content, &historyState)
	}
	if len(historyState) == 0 {
		timedStates.mu.Lock()
		if timedStates.sessionState == nil {
			timedStates.sessionState = make(map[string]int64)
		}
		timedStates.mu.Unlock()
		return
	}
	timedStates.setState(historyState)
}

// saveTimedHistoryState 将内存中的定时历史状态原子写入数据目录。
func saveTimedHistoryState(currentState map[string]int64) {
	if len(currentState) == 0 {
		return
	}
	if err := os.MkdirAll(levelDBDir, 0o750); err != nil {
		return
	}
	payload, err := json.Marshal(currentState)
	if err != nil {
		return
	}
	path := timedHistoryStateFile()
	scratchValue := path + ".tmp"
	if err := os.WriteFile(scratchValue, payload, 0o640); err != nil {
		return
	}
	_ = os.Rename(scratchValue, path)
}

// startTimedHistoryStateFlush 启动定时历史状态刷盘协程（幂等）
func startTimedHistoryStateFlush() {
	timedStatesStopOnce.Do(func() {
		timedStatesStop = make(chan struct{})
		go func() {
			ticker := time.NewTicker(timedHistoryFlushInterval)
			defer ticker.Stop()
			for {
				select {
				case <-timedStatesStop:
					return
				case <-ticker.C:
					flushTimedHistoryStates()
				}
			}
		}()
	})
}

// flushTimedHistoryStates 刷盘定时历史状态（提交会话并返回提交条数）
func flushTimedHistoryStates() int {
	return timedStates.commit()
}

// WriteTimedHistorySample 记录一次定时历史采样：同键旧时间戳被拒绝
func WriteTimedHistorySample(deviceUUID, pointUUID string, ts int64) bool {
	return timedStates.add(timedHistoryStateKey(deviceUUID, pointUUID), ts)
}
