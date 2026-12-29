// Package recipe —— ISMServer 逆向还原（executor_point.go）。
//
// 二进制确证名（analysis/symbols.json，pclntab 点号子包 `recipe.DeviceExecutor.*`）：
//
//	readPoint / writePoint / verifyWrite / verifyReadback / waitForFeedback / wait
//
// 说明：Go 不允许包级函数与包内类型同名，故这些符号在二进制里以「点号子包」形式出现，
// 等价于以 *DeviceExecutor 为 receiver 的方法组。本文件按语义实现为 *DeviceExecutor 的方法，
// 把 executor.go 中 executeItem 内联的「写点位 → 等待 → 回读校验」拆分为可复用步骤。
// 依据：recipe/executor.go（DeviceExecutor 字段 Writer/Reader/Retries/RetryDelayMs/VerifyWindowMs）、
// recipe/audit_verify.go（ValuesMatch/verifyRetries/verifyDelayMs/verifyIntervalMs/sleepCtx）。
package recipe

import (
	"context"
	"errors"
	"time"
)

// writePoint 写入单个点位：委托 Writer 通道；Writer 为 nil 时视为「仅回读模式」直接成功。
// 返回写入是否被接受与底层错误。
func (e *DeviceExecutor) writePoint(deviceKey, pointKey, value string) (bool, error) {
	if e == nil {
		return false, errors.New("recipe: 执行器为空")
	}
	if e.Writer == nil {
		return true, nil
	}
	return e.Writer.Write(deviceKey, pointKey, value)
}

// readPoint 回读单个点位当前值；Reader 为 nil 时返回空串与 false。
func (e *DeviceExecutor) readPoint(deviceKey, pointKey string) (string, bool, error) {
	if e == nil || e.Reader == nil {
		return "", false, nil
	}
	return e.Reader.ReadCurrentValue(deviceKey, pointKey)
}

// verifyWrite 执行「写入 + 有限重试」：按重试次数反复尝试，直到写入被接受或耗尽次数。
// 返回写入是否成功、实际尝试次数、失败原因（成功时为空串）。
func (e *DeviceExecutor) verifyWrite(ctx context.Context, deviceKey, pointKey, value string) (bool, int, string) {
	retries := verifyRetries(e.retryCount())
	delay := e.retryDelay()
	for attempt := 1; attempt <= retries; attempt++ {
		if err := ctx.Err(); err != nil {
			return false, attempt, err.Error()
		}
		ok, err := e.writePoint(deviceKey, pointKey, value)
		if err != nil {
			return false, attempt, err.Error()
		}
		if ok {
			return true, attempt, ""
		}
		if !sleepCtx(ctx, delay) {
			return false, attempt, ctx.Err().Error()
		}
	}
	return false, retries, "写入被拒绝"
}

// verifyReadback 回读校验：在 deadline 内按重试间隔反复读取，直到值与期望一致或超时。
// 返回实际回读值、是否通过、失败原因。
func (e *DeviceExecutor) verifyReadback(ctx context.Context, it Item, deadline time.Time) (string, bool, string) {
	delay := e.retryDelay()
	for {
		actual, ok, err := e.readPoint(it.DeviceKey, it.PointKey)
		if err == nil && ok {
			if ValuesMatch(it.Value, actual, it.Tolerance) {
				return actual, true, ""
			}
		} else if err != nil {
			return actual, false, err.Error()
		}
		if time.Now().After(deadline) {
			return actual, false, "回读值与期望值不一致"
		}
		if !sleepCtx(ctx, delay) {
			return actual, false, ctx.Err().Error()
		}
	}
}

// waitForFeedback 等待设备反馈：先确认写入被接受，再按 it.Verify 决定是否回读校验。
// 返回回读值、是否成功、失败原因（供 Result.ErrorMessage 使用）。
func (e *DeviceExecutor) waitForFeedback(ctx context.Context, it Item) (string, bool, string) {
	ok, attempts, reason := e.verifyWrite(ctx, it.DeviceKey, it.PointKey, it.Value)
	if !ok {
		_ = attempts
		return "", false, reason
	}
	if !it.Verify || e.Reader == nil {
		return "", true, ""
	}
	actual, verified, reason := e.verifyReadback(ctx, it, time.Now().Add(e.verifyWindow()))
	return actual, verified, reason
}

// wait 可中断休眠：返回是否在超时前完成（ctx 取消时返回 false）。
func (e *DeviceExecutor) wait(ctx context.Context) bool {
	return sleepCtx(ctx, e.retryDelay())
}

// retryCount 取原始重试次数配置，再经 verifyRetries 归一化（默认 3，上限 10）。
func (e *DeviceExecutor) retryCount() int {
	if e == nil {
		return 0
	}
	return e.Retries
}

// retryDelay 归一化重试间隔（默认 500ms，上限 60s）。
func (e *DeviceExecutor) retryDelay() time.Duration {
	ms := 0
	if e != nil {
		ms = e.RetryDelayMs
	}
	return time.Duration(verifyDelayMs(ms)) * time.Millisecond
}

// verifyWindow 归一化回读总窗口（默认 5000ms，上限 300s）。
func (e *DeviceExecutor) verifyWindow() time.Duration {
	ms := 0
	if e != nil {
		ms = e.VerifyWindowMs
	}
	return time.Duration(verifyIntervalMs(ms)) * time.Millisecond
}
