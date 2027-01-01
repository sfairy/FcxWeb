// Package recipe —— ISMServer 逆向还原（ExecutorPoint.go）。
//
// 二进制确证名（legacy/analysis/symbols.json，pclntab 点号子包 `recipe.DeviceExecutor.*`）：
//
//	readPoint / writePoint / verifyWrite / verifyReadback / waitForFeedback / wait
//
// 说明：Go 不允许包级函数与包内类型同名，故这些符号在二进制里以「点号子包」形式出现，
// 等价于以 *DeviceExecutor 为 receiver 的方法组。本文件按语义实现为 *DeviceExecutor 的方法，
// 把 Executor.go 中 executeItem 内联的「写点位 → 等待 → 回读校验」拆分为可复用步骤。
// 依据：recipe/Executor.go（DeviceExecutor 字段 Writer/Reader/Retries/RetryDelayMs/VerifyWindowMs）、
// recipe/AuditVerify.go（ValuesMatch/verifyRetries/verifyDelayMs/verifyIntervalMs/sleepCtx）。
package recipe

import (
	"context"
	"errors"
	"time"
)

// writePoint 写入单个点位：委托 Writer 通道；Writer 为 nil 时视为「仅回读模式」直接成功。
// 返回写入是否被接受与底层错误。
func (deviceExecutor *DeviceExecutor) writePoint(deviceKey, pointKey, textValue string) (bool, error) {
	if deviceExecutor == nil {
		return false, errors.New("recipe: 执行器为空")
	}
	if deviceExecutor.Writer == nil {
		return true, nil
	}
	return deviceExecutor.Writer.Write(deviceKey, pointKey, textValue)
}

// readPoint 回读单个点位当前值；Reader 为 nil 时返回空串与 false。
func (deviceExecutor *DeviceExecutor) readPoint(deviceKey, pointKey string) (string, bool, error) {
	if deviceExecutor == nil || deviceExecutor.Reader == nil {
		return "", false, nil
	}
	return deviceExecutor.Reader.ReadCurrentValue(deviceKey, pointKey)
}

// verifyWrite 执行「写入 + 有限重试」：按重试次数反复尝试，直到写入被接受或耗尽次数。
// 返回写入是否成功、实际尝试次数、失败原因（成功时为空串）。
func (deviceExecutor *DeviceExecutor) verifyWrite(ctx context.Context, deviceKey, pointKey, textValue string) (bool, int, string) {
	retries := verifyRetries(deviceExecutor.retryCount())
	delay := deviceExecutor.retryDelay()
	for attempt := 1; attempt <= retries; attempt++ {
		if err := ctx.Err(); err != nil {
			return false, attempt, err.Error()
		}
		operationSucceeded, err := deviceExecutor.writePoint(deviceKey, pointKey, textValue)
		if err != nil {
			return false, attempt, err.Error()
		}
		if operationSucceeded {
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
func (deviceExecutor *DeviceExecutor) verifyReadback(ctx context.Context, it Item, deadline time.Time) (string, bool, string) {
	delay := deviceExecutor.retryDelay()
	for {
		actual, operationSucceeded, err := deviceExecutor.readPoint(it.DeviceKey, it.PointKey)
		if err == nil && operationSucceeded {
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
func (deviceExecutor *DeviceExecutor) waitForFeedback(ctx context.Context, it Item) (string, bool, string) {
	operationSucceeded, attempts, reason := deviceExecutor.verifyWrite(ctx, it.DeviceKey, it.PointKey, it.Value)
	if !operationSucceeded {
		_ = attempts
		return "", false, reason
	}
	if !it.Verify || deviceExecutor.Reader == nil {
		return "", true, ""
	}
	actual, verified, reason := deviceExecutor.verifyReadback(ctx, it, time.Now().Add(deviceExecutor.verifyWindow()))
	return actual, verified, reason
}

// wait 可中断休眠：返回是否在超时前完成（ctx 取消时返回 false）。
func (deviceExecutor *DeviceExecutor) wait(ctx context.Context) bool {
	return sleepCtx(ctx, deviceExecutor.retryDelay())
}

// retryCount 取原始重试次数配置，再经 verifyRetries 归一化（默认 3，上限 10）。
func (deviceExecutor *DeviceExecutor) retryCount() int {
	if deviceExecutor == nil {
		return 0
	}
	return deviceExecutor.Retries
}

// retryDelay 归一化重试间隔（默认 500ms，上限 60s）。
func (deviceExecutor *DeviceExecutor) retryDelay() time.Duration {
	ms := 0
	if deviceExecutor != nil {
		ms = deviceExecutor.RetryDelayMs
	}
	return time.Duration(verifyDelayMs(ms)) * time.Millisecond
}

// verifyWindow 归一化回读总窗口（默认 5000ms，上限 300s）。
func (deviceExecutor *DeviceExecutor) verifyWindow() time.Duration {
	ms := 0
	if deviceExecutor != nil {
		ms = deviceExecutor.VerifyWindowMs
	}
	return time.Duration(verifyIntervalMs(ms)) * time.Millisecond
}
