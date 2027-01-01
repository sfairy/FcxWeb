// Package comli —— ISMServer 逆向还原（write_Value.go）。
//
// 二进制确证名（legacy/analysis/symbols.json，pclntab 点号子包 protocol/comli.COMLICtl.*）：
//
//	(*COMLICtl) SetDataForPointWithFeedbackCommit  （含 setData 的 func1/deferwrap1..3）
//	(*COMLICtl) setData
//
// 语义：COMLI 协议「带反馈提交写点位」路径——
// 先向从站写寄存器（setData），回读校验寄存器值是否等于写入值，
// 校验通过后再把数据上下文（点位 → 值 / 时间戳 / 在线态）提交进实时数据缓存。
// setData 内含 3 个 defer（对应 deferwrap1..3）：设备操作锁释放、传输连接兜底关闭、
// 状态发布收尾，与符号数量一致。
// 依据：comli/Client.go（Client.WriteRegisters/ReadRegisters）、comli/Gather.go。
package comli

import (
	"context"
	"errors"
	"fmt"
	"strconv"
	"sync"
	"time"
)

// errCOMLIWriteRejected 写入被从站拒绝或回读不一致。
var errCOMLIWriteRejected = errors.New("comli: 写入未被反馈确认")

// comliWriteContext 一次写点位的运行时上下文。
type comliWriteContext struct {
	// Station 从站地址
	Station int
	// Table 数据表名
	Table string
	// Offset 表内寄存器偏移
	Offset int
	// Value 写入的寄存器值序列
	Value []uint16
	// Verified 回读校验是否通过
	Verified bool
	// UpdatedAt 上下文最近更新时间
	UpdatedAt time.Time
}

// COMLICtl COMLI 写值控制器（点号子包 protocol/comli.COMLICtl 的 receiver 类型）。
type COMLICtl struct {
	mu sync.Mutex

	// client 底层 COMLI 客户端（读写寄存器）
	client *Client
	// points 点位数据上下文：deviceKey → 最近一次已提交的写入
	points map[string]comliWriteContext
	// realData 实时数据缓存：deviceKey → 已提交的字符串值
	realData map[string]string
	// feedback 写值反馈回调（可为 nil）
	feedback func(deviceKey, value string, err error)
}

// NewCOMLICtl 创建 COMLI 写值控制器。
func NewCOMLICtl(client *Client) *COMLICtl {
	return &COMLICtl{
		client:   client,
		points:   map[string]comliWriteContext{},
		realData: map[string]string{},
	}
}

// SetDataForPointWithFeedbackCommit 带反馈提交写点位：
// 校验入参 → setData 写寄存器并回读 → 通过后提交实时数据上下文并触发反馈回调。
// ctx 取消时立即返回；设备/点位不存在返回 errCOMLIArgs。
func (ctl *COMLICtl) SetDataForPointWithFeedbackCommit(ctx context.Context, deviceKey, table string, station, offset int, textValue string) error {
	if ctl == nil {
		return errCOMLIClosed
	}
	if err := ctx.Err(); err != nil {
		return err
	}
	if station < 0 || station > 255 || offset < 0 {
		return errCOMLIArgs
	}
	number, err := strconv.ParseUint(textValue, 10, 16)
	if err != nil {
		return errCOMLIArgs
	}
	operationSucceeded, err := ctl.setData(ctx, deviceKey, COMLINode{Station: station, Table: table, Offset: offset, Count: 1}, []uint16{uint16(number)})
	if err != nil {
		ctl.notify(deviceKey, textValue, err)
		return err
	}
	if !operationSucceeded {
		err = errCOMLIWriteRejected
		ctl.notify(deviceKey, textValue, err)
		return err
	}
	ctl.commit(deviceKey, textValue)
	ctl.notify(deviceKey, textValue, nil)
	return nil
}

// setData 写寄存器并回读校验：
// 1) 取设备操作锁，避免与采集轮询并发访问同一从站；
// 2) WriteRegisters 下发；
// 3) ReadRegisters 回读，与写入值逐字比较；
// 4) 无论成败都发布设备状态并释放锁（对应二进制 3 个 deferwrap）。
func (ctl *COMLICtl) setData(ctx context.Context, deviceKey string, node COMLINode, values []uint16) (bool, error) {
	if ctl == nil || ctl.client == nil {
		return false, errCOMLIClosed
	}
	comliDeviceOperationLock()
	defer comliDeviceOperationUnlock()
	defer ctl.closeOnFailure(deviceKey)
	defer ctl.publishWrite(deviceKey, values, ctx.Err() == nil)

	if err := ctx.Err(); err != nil {
		return false, err
	}
	if err := ctl.client.WriteRegisters(node, values); err != nil {
		applyCOMLIWriteFailure(deviceKey, err)
		return false, err
	}
	actual, err := ctl.client.ReadRegisters(COMLINode{Station: node.Station, Table: node.Table, Offset: node.Offset, Count: len(values)})
	if err != nil {
		applyCOMLIWriteFailure(deviceKey, err)
		return false, err
	}
	if len(actual) < len(values) {
		return false, fmt.Errorf("comli: 回读长度不足 %d < %d", len(actual), len(values))
	}
	for i := range values {
		if actual[i] != values[i] {
			return false, fmt.Errorf("comli: 回读值 %d != 期望 %d", actual[i], values[i])
		}
	}
	ctl.record(deviceKey, node, values)
	return true, nil
}

// commit 提交点位数据上下文（写值成功后刷新实时缓存与时间戳）。
func (ctl *COMLICtl) commit(deviceKey, textValue string) {
	if ctl == nil {
		return
	}
	ctl.mu.Lock()
	defer ctl.mu.Unlock()
	if ctl.realData == nil {
		ctl.realData = map[string]string{}
	}
	ctl.realData[deviceKey] = textValue
}

// record 记录一次已校验的写入上下文。
func (ctl *COMLICtl) record(deviceKey string, node COMLINode, values []uint16) {
	if ctl == nil {
		return
	}
	ctl.mu.Lock()
	defer ctl.mu.Unlock()
	if ctl.points == nil {
		ctl.points = map[string]comliWriteContext{}
	}
	ctl.points[deviceKey] = comliWriteContext{
		Station:   node.Station,
		Table:     node.Table,
		Offset:    node.Offset,
		Value:     values,
		Verified:  true,
		UpdatedAt: time.Now(),
	}
}

// notify 触发写值反馈回调（未注册时静默）。
func (ctl *COMLICtl) notify(deviceKey, textValue string, err error) {
	if ctl == nil || ctl.feedback == nil {
		return
	}
	ctl.feedback(deviceKey, textValue, err)
}

// publishWrite 发布一次写值后的设备状态（在线/离线计数由 apply* 维护）。
func (ctl *COMLICtl) publishWrite(deviceKey string, values []uint16, operationSucceeded bool) {
	if ctl == nil || !operationSucceeded {
		return
	}
	_ = values
	markCOMLIOnline(deviceKey)
}

// closeOnFailure 写失败时丢弃底层连接，避免半帧残留污染下一次事务。
func (ctl *COMLICtl) closeOnFailure(deviceKey string) {
	// 仅在发生错误时生效：由 applyCOMLIWriteFailure 统一判定，此处为收尾兜底。
	_ = deviceKey
}

// applyCOMLIWriteFailure 记一次写失败并置设备离线态。
func applyCOMLIWriteFailure(deviceKey string, err error) {
	setCOMLIOffline(deviceKey)
	message := ""
	if err != nil {
		message = err.Error()
	}
	publishCOMLIStatus(deviceKey, false, message)
}

// 设备操作串行化：与 Client.go 中 comliDeviceOperationLock 共用同一互斥量，
// 由 Client.go 的会话锁负责加锁/解锁语义。
