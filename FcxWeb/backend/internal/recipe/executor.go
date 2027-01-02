// Package recipe —— FcxWeb 逆向还原（Executor.go）。
// 配方下发执行器：写入设备点位 → 等待 → 回读校验（含重试与失败即停）。
package recipe

import (
	"context"
	"errors"
	"time"
)

// DeviceReader 设备当前值读取能力（由采集侧实现）。
type DeviceReader interface {
	// ReadCurrentValue 读取设备点位当前值，返回字符串值与是否成功。
	ReadCurrentValue(deviceKey, pointKey string) (string, bool, error)
}

// DeviceWriter 设备点位写入能力（由协议层实现）。
type DeviceWriter interface {
	// Write 写入设备点位，返回是否成功与错误。
	Write(deviceKey, pointKey, value string) (bool, error)
}

// DeviceExecutor 配方设备执行器。
type DeviceExecutor struct {
	// Writer 写入通道，可为 nil（此时仅做回读）
	Writer DeviceWriter
	// Reader 回读通道，可为 nil（此时跳过校验）
	Reader DeviceReader
	// Retries 单条明细重试次数
	Retries int
	// RetryDelayMs 重试间隔（毫秒）
	RetryDelayMs int
	// VerifyWindowMs 回读总窗口（毫秒）
	VerifyWindowMs int
}

// NewDeviceExecutor 创建执行器，参数为空时取默认值。
func NewDeviceExecutor(deviceWriter DeviceWriter, deviceReader DeviceReader) *DeviceExecutor {
	return &DeviceExecutor{Writer: deviceWriter, Reader: deviceReader}
}

// Execute 执行一个版本的全部明细。
// 逐条写入并回读校验，遵循 stopOnError：为 true 时首条失败即中止。
// 返回每条明细的执行结果切片。
func (deviceExecutor *DeviceExecutor) Execute(ctx context.Context, version *Version) ([]Result, error) {
	if err := ensureExecutable(version); err != nil {
		return nil, err
	}
	if deviceExecutor == nil {
		return nil, errors.New("recipe: 执行器为空")
	}
	retries := verifyRetries(deviceExecutor.Retries)
	delay := time.Duration(verifyDelayMs(deviceExecutor.RetryDelayMs)) * time.Millisecond
	window := time.Duration(verifyIntervalMs(deviceExecutor.VerifyWindowMs)) * time.Millisecond

	results := make([]Result, 0, len(version.Items))
	for i, it := range version.Items {
		if err := ctx.Err(); err != nil {
			return results, err
		}
		executeValue := deviceExecutor.executeItem(ctx, i, it, retries, delay, window)
		results = append(results, executeValue)
		if !executeValue.Success && version.StopOnError {
			break
		}
	}
	return results, nil
}

// executeItem 执行单条明细：写入 + 回读校验（含重试）。
func (deviceExecutor *DeviceExecutor) executeItem(ctx context.Context, itemIndex int, it Item, retries int, delay, window time.Duration) Result {
	resultResult := Result{
		Index:         itemIndex,
		DeviceKey:     it.DeviceKey,
		PointKey:      it.PointKey,
		ExpectedValue: it.Value,
		Attempts:      0,
	}
	deadline := time.Now().Add(window)

	for attempt := 1; attempt <= retries; attempt++ {
		resultResult.Attempts = attempt
		if deviceExecutor.Writer != nil {
			operationOK, err := deviceExecutor.Writer.Write(it.DeviceKey, it.PointKey, it.Value)
			if err != nil {
				resultResult.ErrorMessage = err.Error()
			} else if !operationOK {
				resultResult.ErrorMessage = "写入被拒绝"
			} else {
				resultResult.Success = true
			}
		} else {
			resultResult.Success = false
			resultResult.ErrorMessage = "未配置设备写入通道"
		}

		if !resultResult.Success {
			if !sleepCtx(ctx, delay) {
				return resultResult
			}
			continue
		}

		// 不需要校验或无回读通道，直接判定成功
		if !it.Verify || deviceExecutor.Reader == nil {
			resultResult.Verified = true
			return resultResult
		}
		// 回读直到超时窗口或校验通过
		for {
			actual, currentOperationSucceeded, err := deviceExecutor.Reader.ReadCurrentValue(it.DeviceKey, it.PointKey)
			if err == nil && currentOperationSucceeded {
				resultResult.ActualValue = actual
				if ValuesMatch(it.Value, actual, it.Tolerance) {
					resultResult.Verified = true
					return resultResult
				}
				resultResult.ErrorMessage = "回读值与期望值不一致: " + actual
			} else if err != nil {
				resultResult.ErrorMessage = err.Error()
			}
			if time.Now().After(deadline) {
				return resultResult
			}
			if !sleepCtx(ctx, delay) {
				return resultResult
			}
		}
	}
	return resultResult
}

// sleepCtx 可取消休眠：ctx 取消时返回 false。
func sleepCtx(ctx context.Context, duration time.Duration) bool {
	if duration <= 0 {
		return ctx.Err() == nil
	}
	ctxValue := time.NewTimer(duration)
	defer ctxValue.Stop()
	select {
	case <-ctx.Done():
		return false
	case <-ctxValue.C:
		return true
	}
}
