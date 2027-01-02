// Package devicechannel 提供全仓统一的设备点位写值通道：
// 所有写值最终委托给 internal/flow/devicewriter.WritePoint（协议写 → 回读确认 → 实时总线/落库）。
package devicechannel

import (
	"context"
	"time"

	"fcxweb/backend/internal/flow/devicewriter"
)

// ErrNoProtocolChannel 表示未配置协议写通道（禁止假成功）。
var ErrNoProtocolChannel = devicewriter.ErrNoProtocolChannel

// WriteResult 一次点位写入结果。
type WriteResult struct {
	Success      bool
	Verified     bool
	ActualValue  string
	Quality      string
	Source       string
	ErrorMessage string
	At           time.Time
}

// ProtocolWriteFunc 协议写适配器。
type ProtocolWriteFunc = devicewriter.ProtocolWriteFunc

// ProtocolReadFunc 协议读适配器。
type ProtocolReadFunc = devicewriter.ProtocolReadFunc

// SetProtocolHooks 注入统一协议读写适配器（装配点或测试使用）。
func SetProtocolHooks(write ProtocolWriteFunc, read ProtocolReadFunc) {
	devicewriter.SetProtocolHooks(write, read)
}

// ResetProtocolHooks 清空注入的协议钩子（测试清理）。
func ResetProtocolHooks() { devicewriter.ResetProtocolHooks() }

// HasProtocolHooks 返回是否已配置写通道。
func HasProtocolHooks() bool { return devicewriter.HasProtocolHooks() }

// WritePoint 统一写值入口（委托给 devicewriter）。
func WritePoint(ctx context.Context, projectUUID, deviceUUID, pointUUID, value, source string) (WriteResult, error) {
	res, err := devicewriter.WritePoint(ctx, projectUUID, deviceUUID, pointUUID, value, source)
	return WriteResult{
		Success:      res.Success,
		Verified:     res.Verified,
		ActualValue:  res.ActualValue,
		Quality:      res.Quality,
		Source:       res.Source,
		ErrorMessage: res.ErrorMessage,
		At:           res.At,
	}, err
}

// ReadPoint 统一点位读取入口。
func ReadPoint(ctx context.Context, projectUUID, deviceUUID, pointUUID string) (string, bool, error) {
	return devicewriter.ReadPoint(ctx, projectUUID, deviceUUID, pointUUID)
}
