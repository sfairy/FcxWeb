// Package fins —— ISMServer 逆向还原（write_Value.go）。
//
// 二进制确证名（legacy/analysis/symbols.json，pclntab 点号子包 protocol/fins.FinsCtl.*）：
//
//	(*FinsCtl) FinsSetDataForPointWithFeedbackCommit
//	(*FinsCtl) finsSetData（含 deferwrap1..3）
//
// 语义：FINS 协议「带反馈提交写点位」路径——
// 先向 PLC 写内存区（finsSetData：设备操作锁 → 写 → 回读校验 → 状态收尾），
// 回读值等于写入值后把数据上下文（点位 → 值）提交进实时数据缓存。
package fins

import (
	"context"
	"errors"
	"strconv"
	"strings"
	"sync"
	"time"
)

// errFinsWriteRejected 写入未被回读反馈确认。
var errFinsWriteRejected = errors.New("fins: 写入未被反馈确认")

// finsWriteContext 一次写点位的运行时上下文。
type finsWriteContext struct {
	// Area 内存区码
	Area byte
	// Offset 区内偏移（字）
	Offset int
	// Value 写入的字面值
	Value string
	// Verified 回读校验是否通过
	Verified bool
	// UpdatedAt 上下文最近更新时间
	UpdatedAt time.Time
}

// FinsCtl FINS 写值控制器（点号子包 protocol/fins.FinsCtl 的 receiver 类型）。
type FinsCtl struct {
	mu sync.Mutex

	// client 底层 FINS 客户端（读写内存区）
	client *Client
	// points 点位数据上下文：deviceKey:tag → 最近一次已提交的写入
	points map[string]finsWriteContext
	// realData 实时数据缓存：deviceKey:tag → 已提交的字符串值
	realData map[string]string
	// feedback 写值反馈回调（可为 nil）
	feedback func(deviceKey, tag, value string, err error)
}

// NewFinsCtl 创建 FINS 写值控制器。
func NewFinsCtl(client *Client) *FinsCtl {
	return &FinsCtl{
		client:   client,
		points:   map[string]finsWriteContext{},
		realData: map[string]string{},
	}
}

// FinsSetDataForPointWithFeedbackCommit 带反馈提交写点位：
// 校验入参 → finsSetData 写内存区并回读 → 通过后提交实时数据上下文并触发反馈回调。
// ctx 取消时立即返回；设备/标签非法返回 errFinsArgs。
func (ctl *FinsCtl) FinsSetDataForPointWithFeedbackCommit(ctx context.Context, deviceKey, tag, textContent string) error {
	if ctl == nil || ctl.client == nil {
		return errFinsClientClosed
	}
	if err := ctx.Err(); err != nil {
		return err
	}
	area, offset, operationOK := parseFinsTag(tag)
	if !operationOK {
		return errFinsArgs
	}
	if _, err := strconv.ParseInt(strings.TrimSpace(textContent), 10, 64); err != nil {
		return errFinsArgs
	}
	okFlag, err := ctl.finsSetData(ctx, deviceKey, area, offset, textContent)
	if err != nil {
		ctl.notify(deviceKey, tag, textContent, err)
		return err
	}
	if !okFlag {
		err = errFinsWriteRejected
		ctl.notify(deviceKey, tag, textContent, err)
		return err
	}
	ctl.commit(deviceKey, tag, textContent)
	ctl.notify(deviceKey, tag, textContent, nil)
	return nil
}

// finsSetData 写内存区并回读校验：
// 1) 取设备操作锁，避免与采集轮询并发访问同一 PLC；
// 2) WriteTag 下发；
// 3) ReadTag 回读，与写入值比较；
// 4) 无论成败都发布设备状态并释放锁（对应二进制 3 个 deferwrap）。
func (ctl *FinsCtl) finsSetData(ctx context.Context, deviceKey string, area byte, offset int, textContent string) (bool, error) {
	if ctl == nil || ctl.client == nil {
		return false, errFinsClientClosed
	}
	finsDeviceOperationLock()
	defer finsDeviceOperationUnlock()
	defer ctl.closeOnFailure()
	defer ctl.publishWrite(deviceKey, ctx.Err() == nil)

	if err := ctx.Err(); err != nil {
		return false, err
	}
	tag := finsAreaName(area) + ":" + strconv.Itoa(offset)
	if err := ctl.client.WriteTag(tag, textContent); err != nil {
		applyFinsWriteFailure()
		return false, err
	}
	actual, err := ctl.client.ReadTag(tag)
	if err != nil {
		applyFinsWriteFailure()
		return false, err
	}
	if actual != strings.TrimSpace(textContent) {
		return false, errors.New("fins: 回读值与写入值不一致")
	}
	ctl.record(deviceKey, tag, area, offset, textContent)
	return true, nil
}

// commit 提交点位数据上下文（写值成功后刷新实时缓存）。
func (ctl *FinsCtl) commit(deviceKey, tag, textContent string) {
	if ctl == nil {
		return
	}
	ctl.mu.Lock()
	defer ctl.mu.Unlock()
	if ctl.realData == nil {
		ctl.realData = map[string]string{}
	}
	ctl.realData[finsPointKey(deviceKey, tag)] = textContent
}

// record 记录一次已校验的写入上下文。
func (ctl *FinsCtl) record(deviceKey, tag string, area byte, offset int, textContent string) {
	if ctl == nil {
		return
	}
	ctl.mu.Lock()
	defer ctl.mu.Unlock()
	if ctl.points == nil {
		ctl.points = map[string]finsWriteContext{}
	}
	ctl.points[finsPointKey(deviceKey, tag)] = finsWriteContext{
		Area:      area,
		Offset:    offset,
		Value:     textContent,
		Verified:  true,
		UpdatedAt: time.Now(),
	}
}

// notify 触发写值反馈回调（未注册时静默）。
func (ctl *FinsCtl) notify(deviceKey, tag, textContent string, err error) {
	if ctl == nil || ctl.feedback == nil {
		return
	}
	ctl.feedback(deviceKey, tag, textContent, err)
}

// publishWrite 发布一次写值后的设备状态（在线计数维护）。
func (ctl *FinsCtl) publishWrite(deviceKey string, operationOK bool) {
	if ctl == nil || !operationOK {
		return
	}
	markFinsOnline(deviceKey)
}

// closeOnFailure 写失败时丢弃底层连接，避免半帧残留污染下一次事务。
func (ctl *FinsCtl) closeOnFailure() {
	if ctl == nil || ctl.client == nil {
		return
	}
	if ctl.client.tcp != nil {
		ctl.client.tcp.dropConnection()
	}
}

// applyFinsWriteFailure 记一次写失败并置设备离线态。
func applyFinsWriteFailure() {
	setFinsOffline("")
	publishFinsDeviceStatus("", false, "fins: write failure")
}

// finsAreaName 区码 → 标签前缀名（parseFinsTag 的逆向映射）。
func finsAreaName(area byte) string {
	switch area {
	case finsAreaCIO:
		return "CIO"
	case finsAreaWR:
		return "W"
	case finsAreaH:
		return "H"
	case finsAreaA:
		return "A"
	case finsAreaDM:
		return "DM"
	case finsAreaDR:
		return "DR"
	case finsAreaExtension:
		return "EXT"
	default:
		return "DM"
	}
}

// finsPointKey 设备与标签拼合为上下文缓存键。
func finsPointKey(deviceKey, tag string) string {
	return deviceKey + ":" + tag
}

// finsDeviceOperationUnlock 释放设备操作锁（与 finsDeviceOperationLock 配对）。
func finsDeviceOperationUnlock() {
	finsDeviceOpMu.Unlock()
}
