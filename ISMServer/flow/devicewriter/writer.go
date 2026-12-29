// Package devicewriter —— ISMServer 逆向还原（writer.go）。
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
func (w *Writer) Write(deviceKey, pointKey, value string) (bool, error) {
	w.mu.RLock()
	write := w.write
	w.mu.RUnlock()
	if write == nil {
		return false, context.DeadlineExceeded
	}
	ok, err := write(deviceKey, pointKey, value)
	if !ok {
		return false, err
	}
	w.mu.Lock()
	if w.localCache == nil {
		w.localCache = make(map[string]string)
	}
	w.localCache[cacheKey(deviceKey, pointKey)] = value
	w.mu.Unlock()
	return true, err
}

// ReadCurrentValue 回读设备点位当前值。
// 底层读通道不可用时回退到本地缓存的最近写入值。
func (w *Writer) ReadCurrentValue(deviceKey, pointKey string) (string, bool, error) {
	w.mu.RLock()
	read := w.read
	cached := w.localCache[cacheKey(deviceKey, pointKey)]
	w.mu.RUnlock()

	if read == nil {
		if cached != "" {
			return cached, true, nil
		}
		return "", false, context.DeadlineExceeded
	}
	v, ok, err := read(deviceKey, pointKey)
	if err != nil {
		return "", false, err
	}
	if !ok {
		if cached != "" {
			return cached, true, nil
		}
		return "", false, nil
	}
	return v, true, nil
}

// WriteForFeedback 写入并回读确认：在 timeout 窗口内轮询回读直到值匹配。
// 无回读通道时写入成功即视为确认。
func (w *Writer) WriteForFeedback(deviceKey, pointKey, value string, timeout time.Duration, tolerance string) SetResult {
	res := SetResult{At: time.Now()}
	ok, err := w.Write(deviceKey, pointKey, value)
	if err != nil {
		res.ErrorMessage = err.Error()
		return res
	}
	if !ok {
		res.ErrorMessage = "写入被拒绝"
		return res
	}

	deadline := time.Now().Add(w.timeoutOr(timeout))
	interval := 300 * time.Millisecond
	for {
		actual, okr, rerr := w.ReadCurrentValue(deviceKey, pointKey)
		if rerr != nil {
			res.ErrorMessage = rerr.Error()
			return res
		}
		if okr {
			res.ActualValue = actual
			if valuesMatch(value, actual, tolerance) {
				res.Success = true
				res.Verified = true
				return res
			}
			res.ErrorMessage = "回读值不一致: " + actual
		}
		if time.Now().After(deadline) {
			return res
		}
		time.Sleep(interval)
	}
}

// timeoutOr 取超时值，非正数返回默认值。
func (w *Writer) timeoutOr(d time.Duration) time.Duration {
	if d > 0 {
		return d
	}
	return w.defaultTimeout
}

// parseFloat 解析浮点串。
func parseFloat(s string) (float64, bool) {
	if s == "" {
		return 0, false
	}
	v, err := strconv.ParseFloat(s, 64)
	if err != nil {
		return 0, false
	}
	return v, true
}

// valuesMatch 数值优先、字符串兜底的值比较。
func valuesMatch(expected, actual, tolerance string) bool {
	e := strings.TrimSpace(expected)
	a := strings.TrimSpace(actual)
	if e == a {
		return true
	}
	ev, eok := parseFloat(e)
	av, aok := parseFloat(a)
	if !eok || !aok {
		return false
	}
	tol := 1e-9
	if t, ok := parseFloat(strings.TrimSpace(tolerance)); ok {
		tol = t
	}
	d := ev - av
	if d < 0 {
		d = -d
	}
	return d <= tol
}
