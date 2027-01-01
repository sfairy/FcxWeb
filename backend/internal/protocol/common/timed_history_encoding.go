// Package common —— 定时历史编码（编码/解码定时历史采样帧）。
//
// 逆向还原依据：legacy/analysis/symbols.json 的 timedHistoryStateKey /
// WriteTimedHistorySample / flushTimedHistoryStates 符号族。
// 实现位于 Historyleveldb.go，本文件提供定时历史采样的编码辅助。
package common

import (
	"encoding/binary"
	"encoding/hex"
	"strconv"
	"strings"
	"time"
)

// EncodeTimedHistorySample 编码定时历史采样为帧（键长度 + 键 + 时间戳 8 字节）
func EncodeTimedHistorySample(lookupKey string, ts int64) []byte {
	writeBuffer := make([]byte, 2+len(lookupKey)+8)
	binary.BigEndian.PutUint16(writeBuffer[:2], uint16(len(lookupKey)))
	copy(writeBuffer[2:], lookupKey)
	binary.BigEndian.PutUint64(writeBuffer[10:], uint64(ts))
	return writeBuffer
}

// DecodeTimedHistorySample 解码定时历史采样帧
func DecodeTimedHistorySample(frame []byte) (string, int64, bool) {
	if len(frame) < 10 {
		return "", 0, false
	}
	kl := int(binary.BigEndian.Uint16(frame[:2]))
	if len(frame) < 2+kl+8 {
		return "", 0, false
	}
	sampleKey := string(frame[2 : 2+kl])
	ts := int64(binary.BigEndian.Uint64(frame[10:]))
	return sampleKey, ts, true
}

// TimedHistoryStateSummary 返回定时历史状态摘要（键数 + 十六进制键列表）
func TimedHistoryStateSummary() (int, string) {
	timedStates.mu.Lock()
	defer timedStates.mu.Unlock()
	keys := make([]string, 0, len(timedStates.sessionState))
	for summaryKey := range timedStates.sessionState {
		keys = append(keys, summaryKey)
	}
	return len(keys), hex.EncodeToString([]byte(strings.Join(keys, ",")))
}

// ParseTimedHistoryKey 拆解定时历史状态键为 (设备, 点)
func ParseTimedHistoryKey(lookupKey string) (string, string) {
	if i := strings.IndexByte(lookupKey, '/'); i >= 0 {
		return lookupKey[:i], lookupKey[i+1:]
	}
	return "", lookupKey
}

// TimedHistoryStateCount 返回当前定时历史状态键数
func TimedHistoryStateCount() int {
	timedStates.mu.Lock()
	defer timedStates.mu.Unlock()
	return len(timedStates.sessionState)
}

// TimedHistoryLastTS 返回点的最近定时历史采样时间戳
func TimedHistoryLastTS(deviceUUID, pointUUID string) int64 {
	tsKey := timedHistoryStateKey(deviceUUID, pointUUID)
	timedStates.mu.Lock()
	defer timedStates.mu.Unlock()
	return timedStates.sessionState[tsKey]
}

// FormatTimedHistoryTS 格式化时间戳为本地时间字符串（日志用）
func FormatTimedHistoryTS(ts int64) string {
	if ts <= 0 {
		return "-"
	}
	return strconv.Quote(time.Unix(0, ts).Format("2006-01-02 15:04:05"))
}
