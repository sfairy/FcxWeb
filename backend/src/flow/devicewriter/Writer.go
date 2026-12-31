// Package devicewriter —— ISMServer 逆向还原（Writer.go）。
// 设备写入通道：写点位、回读当前值、写入后回读确认（联动反馈）。
package devicewriter

import (
	"context"
	"strconv"
	"strings"
	"sync"
	"time"
)

// SetRequest 一次设备写请求。
type SetRequest struct {
	// DeviceKey 设备标识
	DeviceKey string
	// PointKey 点位标识
	PointKey string
	// Value 写入值
	Value string
	// Timeout 写超时，非正数取默认值
	Timeout time.Duration
}

// SetResult 一次写入结果。
type SetResult struct {
	// Success 是否成功
	Success bool
	// Verified 是否通过回读校验
	Verified bool
	// ActualValue 回读值
	ActualValue string
	// ErrorMessage 失败原因
	ErrorMessage string
	// At 完成时间
	At time.Time
}

// Writer 设备写入器：把值写入设备点位，并可回读校验。
// 底层读写通道由 protocol 层注入（WriteFunc / ReadFunc），避免直接依赖协议实现。
type Writer struct {
	mu sync.RWMutex

	// write 写实现
	write WriteFunc
	// read 读实现
	read ReadFunc
	// localCache 本地缓存的最近写入值（用于设备离线时的乐观回显）
	localCache map[string]string
	// defaultTimeout 默认写超时
	defaultTimeout time.Duration
}

// WriteFunc 写实现：返回是否成功与错误。
type WriteFunc func(deviceKey, pointKey, value string) (bool, error)

// ReadFunc 读实现：返回当前值、是否可用、错误。
type ReadFunc func(deviceKey, pointKey string) (string, bool, error)

// NewWriter 创建设备写入器。
func NewWriter(write WriteFunc, read ReadFunc) *Writer {
	return &Writer{
		localCache:     make(map[string]string),
		defaultTimeout: 5 * time.Second,
		write:          write,
		read:           read,
	}
}

// cacheKey 缓存键。
func cacheKey(deviceKey, pointKey string) string { return deviceKey + "::" + pointKey }

// Write 写入设备点位。成功时更新本地缓存。
func (writer *Writer) Write(deviceKey, pointKey, textValue string) (bool, error) {
	writer.mu.RLock()
	write := writer.write
	writer.mu.RUnlock()
	if write == nil {
		return false, context.DeadlineExceeded
	}
	operationSucceeded, err := write(deviceKey, pointKey, textValue)
	if !operationSucceeded {
		return false, err
	}
	writer.mu.Lock()
	if writer.localCache == nil {
		writer.localCache = make(map[string]string)
	}
	writer.localCache[cacheKey(deviceKey, pointKey)] = textValue
	writer.mu.Unlock()
	return true, err
}

// ReadCurrentValue 回读设备点位当前值。
// 底层读通道不可用时回退到本地缓存的最近写入值。
func (writer *Writer) ReadCurrentValue(deviceKey, pointKey string) (string, bool, error) {
	writer.mu.RLock()
	read := writer.read
	cached := writer.localCache[cacheKey(deviceKey, pointKey)]
	writer.mu.RUnlock()

	if read == nil {
		if cached != "" {
			return cached, true, nil
		}
		return "", false, context.DeadlineExceeded
	}
	currentValue, operationSucceeded, err := read(deviceKey, pointKey)
	if err != nil {
		return "", false, err
	}
	if !operationSucceeded {
		if cached != "" {
			return cached, true, nil
		}
		return "", false, nil
	}
	return currentValue, true, nil
}

// WriteForFeedback 写入并回读确认：在 timeout 窗口内轮询回读直到值匹配。
// 无回读通道时写入成功即视为确认。
func (writer *Writer) WriteForFeedback(deviceKey, pointKey, textValue string, timeout time.Duration, tolerance string) SetResult {
	setResultResult := SetResult{At: time.Now()}
	operationSucceeded, err := writer.Write(deviceKey, pointKey, textValue)
	if err != nil {
		setResultResult.ErrorMessage = err.Error()
		return setResultResult
	}
	if !operationSucceeded {
		setResultResult.ErrorMessage = "写入被拒绝"
		return setResultResult
	}

	deadline := time.Now().Add(writer.timeoutOr(timeout))
	interval := 300 * time.Millisecond
	for {
		actual, okr, rerr := writer.ReadCurrentValue(deviceKey, pointKey)
		if rerr != nil {
			setResultResult.ErrorMessage = rerr.Error()
			return setResultResult
		}
		if okr {
			setResultResult.ActualValue = actual
			if valuesMatch(textValue, actual, tolerance) {
				setResultResult.Success = true
				setResultResult.Verified = true
				return setResultResult
			}
			setResultResult.ErrorMessage = "回读值不一致: " + actual
		}
		if time.Now().After(deadline) {
			return setResultResult
		}
		time.Sleep(interval)
	}
}

// timeoutOr 取超时值，非正数返回默认值。
func (writer *Writer) timeoutOr(duration time.Duration) time.Duration {
	if duration > 0 {
		return duration
	}
	return writer.defaultTimeout
}

// parseFloat 解析浮点串。
func parseFloat(text string) (float64, bool) {
	if text == "" {
		return 0, false
	}
	number, err := strconv.ParseFloat(text, 64)
	if err != nil {
		return 0, false
	}
	return number, true
}

// valuesMatch 数值优先、字符串兜底的值比较。
func valuesMatch(expected, actual, tolerance string) bool {
	text := strings.TrimSpace(expected)
	currentText := strings.TrimSpace(actual)
	if text == currentText {
		return true
	}
	ev, eok := parseFloat(text)
	av, aok := parseFloat(currentText)
	if !eok || !aok {
		return false
	}
	tol := 1e-9
	if matchValue, ok := parseFloat(strings.TrimSpace(tolerance)); ok {
		tol = matchValue
	}
	currentMatchValue := ev - av
	if currentMatchValue < 0 {
		currentMatchValue = -currentMatchValue
	}
	return currentMatchValue <= tol
}
