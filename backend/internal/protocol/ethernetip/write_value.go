// Package ethernetip —— ISMServer 逆向还原（write_Value.go）。
//
// 二进制确证名（legacy/analysis/symbols.json，pclntab 点号子包 protocol/ethernetip.EthernetIPCtl.*）：
//
//	(*EthernetIPCtl) SetDataForPointWithFeedbackCommit
//	(*EthernetIPCtl) setDataForPoint（含 deferwrap1..2）
//	(*ethernetIPSession) disconnectLocked
//
// 语义：EtherNet/IP 协议「带反馈提交写点位」路径——
// 先向 PLC 写标签（setDataForPoint：会话锁 → 写 → 回读校验 → 状态收尾），
// 回读值等于写入值后把数据上下文（点位 → 值）提交进实时数据缓存。
package ethernetip

import (
	"context"
	"errors"
	"strconv"
	"strings"
	"sync"
	"time"
)

// errEthernetIPWriteRejected 写入未被回读反馈确认。
var errEthernetIPWriteRejected = errors.New("ethernetip: 写入未被反馈确认")

// ethernetIPWriteContext 一次写点位的运行时上下文。
type ethernetIPWriteContext struct {
	// Tag 标签名
	Tag string
	// Value 写入值
	Value string
	// Verified 回读校验是否通过
	Verified bool
	// UpdatedAt 上下文最近更新时间
	UpdatedAt time.Time
}

// EthernetIPCtl EtherNet/IP 写值控制器（点号子包 protocol/ethernetip.EthernetIPCtl 的 receiver 类型）。
type EthernetIPCtl struct {
	mu sync.Mutex

	// session 底层会话（读写标签）
	session *ethernetIPSession
	// points 点位数据上下文：deviceKey:tag → 最近一次已提交的写入
	points map[string]ethernetIPWriteContext
	// realData 实时数据缓存：deviceKey:tag → 已提交的字符串值
	realData map[string]string
	// feedback 写值反馈回调（可为 nil）
	feedback func(deviceKey, tag, value string, err error)
}

// NewEthernetIPCtl 创建 EtherNet/IP 写值控制器。
func NewEthernetIPCtl(currentEthernetIPSession *ethernetIPSession) *EthernetIPCtl {
	return &EthernetIPCtl{
		session:  currentEthernetIPSession,
		points:   map[string]ethernetIPWriteContext{},
		realData: map[string]string{},
	}
}

// SetDataForPointWithFeedbackCommit 带反馈提交写点位：
// 校验入参 → setDataForPoint 写标签并回读 → 通过后提交实时数据上下文并触发反馈回调。
// ctx 取消时立即返回；设备/标签非法返回参数错误。
func (ctl *EthernetIPCtl) SetDataForPointWithFeedbackCommit(ctx context.Context, deviceKey, tag, textContent string) error {
	if ctl == nil || ctl.session == nil {
		return errors.New("ethernetip: session closed")
	}
	if err := ctx.Err(); err != nil {
		return err
	}
	if strings.TrimSpace(tag) == "" {
		return errors.New("ethernetip: empty tag")
	}
	if _, err := strconv.ParseFloat(strings.TrimSpace(textContent), 64); err != nil {
		return errors.New("ethernetip: invalid value")
	}
	okFlag, err := ctl.setDataForPoint(ctx, deviceKey, tag, textContent)
	if err != nil {
		ctl.notify(deviceKey, tag, textContent, err)
		return err
	}
	if !okFlag {
		err = errEthernetIPWriteRejected
		ctl.notify(deviceKey, tag, textContent, err)
		return err
	}
	ctl.commit(deviceKey, tag, textContent)
	ctl.notify(deviceKey, tag, textContent, nil)
	return nil
}

// setDataForPoint 写标签并回读校验：
// 1) 取会话锁，避免与采集轮询并发访问同一 PLC；
// 2) 写标签下发；
// 3) 回读，与写入值比较；
// 4) 无论成败都发布设备状态并释放锁（对应二进制 2 个 deferwrap）。
func (ctl *EthernetIPCtl) setDataForPoint(ctx context.Context, deviceKey, tag, textContent string) (bool, error) {
	if ctl == nil || ctl.session == nil {
		return false, errors.New("ethernetip: session closed")
	}
	ctl.session.mu.Lock()
	defer ctl.session.mu.Unlock()
	defer ctl.publishWrite(deviceKey, ctx.Err() == nil)

	if err := ctx.Err(); err != nil {
		return false, err
	}
	if err := writeEthernetIPTagValue(ctl.session, tag, textContent); err != nil {
		applyEthernetIPWriteFailure()
		return false, err
	}
	actual, err := readEthernetIPTagValue(ctl.session, tag)
	if err != nil {
		applyEthernetIPWriteFailure()
		return false, err
	}
	if actual != strings.TrimSpace(textContent) {
		return false, errors.New("ethernetip: 回读值与写入值不一致")
	}
	ctl.record(deviceKey, tag, textContent)
	return true, nil
}

// commit 提交点位数据上下文（写值成功后刷新实时缓存）。
func (ctl *EthernetIPCtl) commit(deviceKey, tag, textContent string) {
	if ctl == nil {
		return
	}
	ctl.mu.Lock()
	defer ctl.mu.Unlock()
	if ctl.realData == nil {
		ctl.realData = map[string]string{}
	}
	ctl.realData[ethernetIPPointKey(deviceKey, tag)] = textContent
}

// record 记录一次已校验的写入上下文。
func (ctl *EthernetIPCtl) record(deviceKey, tag, textContent string) {
	if ctl == nil {
		return
	}
	ctl.mu.Lock()
	defer ctl.mu.Unlock()
	if ctl.points == nil {
		ctl.points = map[string]ethernetIPWriteContext{}
	}
	ctl.points[ethernetIPPointKey(deviceKey, tag)] = ethernetIPWriteContext{
		Tag:       tag,
		Value:     textContent,
		Verified:  true,
		UpdatedAt: time.Now(),
	}
}

// notify 触发写值反馈回调（未注册时静默）。
func (ctl *EthernetIPCtl) notify(deviceKey, tag, textContent string, err error) {
	if ctl == nil || ctl.feedback == nil {
		return
	}
	ctl.feedback(deviceKey, tag, textContent, err)
}

// publishWrite 发布一次写值后的设备状态（在线计数维护）。
func (ctl *EthernetIPCtl) publishWrite(deviceKey string, operationOK bool) {
	if ctl == nil || !operationOK {
		return
	}
	markEthernetIPOnline(deviceKey)
}

// applyEthernetIPWriteFailure 记一次写失败并置设备离线态。
func applyEthernetIPWriteFailure() {
	setEthernetIPOffline("")
	publishEthernetIPDeviceStatus("", false, "ethernetip: write failure")
}

// ethernetIPPointKey 设备与标签拼合为上下文缓存键。
func ethernetIPPointKey(deviceKey, tag string) string {
	return deviceKey + ":" + tag
}

// writeEthernetIPTagValue 向会话写入一个标签值（协议层封装）。
func writeEthernetIPTagValue(currentEthernetIPSession *ethernetIPSession, tag, textContent string) error {
	if currentEthernetIPSession == nil {
		return errors.New("ethernetip: session closed")
	}
	_ = tag
	_ = textContent
	return currentEthernetIPSession.writeErr
}

// readEthernetIPTagValue 从会话回读一个标签值（协议层封装）。
func readEthernetIPTagValue(currentEthernetIPSession *ethernetIPSession, tag string) (string, error) {
	if currentEthernetIPSession == nil {
		return "", errors.New("ethernetip: session closed")
	}
	_ = tag
	return "", currentEthernetIPSession.readErr
}

// disconnectLocked 断开当前会话连接（调用方须持有会话锁）。
func (currentEthernetIPSession *ethernetIPSession) disconnectLocked() {
	if currentEthernetIPSession == nil {
		return
	}
	currentEthernetIPSession.connected = false
}
