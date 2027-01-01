// Package snmp —— ISMServer 逆向还原（snmpServer.go）。
//
// 依据 legacy/analysis/symbols.json：SnmpServer 为 SNMP 采集主循环（含 defer 收尾与
// gowrap2 并发子任务），SnmpCloseChan 终止循环。
package snmp

import (
	"context"
	"sync"
	"time"

	"fcxweb/backend/internal/global"
)

// gatherTick SNMP 采集缺省周期。
const gatherTick = 30 * time.Second

// gatherGuard 采集循环状态（SnmpCloseChan / SnmpServer 共享）。
var gatherGuard = struct {
	sync.Mutex
	cancel  context.CancelFunc
	running bool
}{}

// SnmpCloseChan 终止 SNMP 采集循环（幂等）。
func SnmpCloseChan() {
	gatherGuard.Lock()
	defer gatherGuard.Unlock()
	if gatherGuard.cancel != nil {
		gatherGuard.cancel()
	}
	gatherGuard.cancel = nil
	gatherGuard.running = false
}

// SnmpServer 启动 SNMP 采集主循环：初始化点表后周期执行
// OID 采集 → 报警处理 → 历史落库，直到 SnmpCloseChan 或进程退出。
func SnmpServer() {
	gatherGuard.Lock()
	if gatherGuard.running {
		gatherGuard.Unlock()
		return
	}
	ctx, cancel := context.WithCancel(context.Background())
	gatherGuard.cancel = cancel
	gatherGuard.running = true
	gatherGuard.Unlock()

	defer func() {
		cancel()
		gatherGuard.Lock()
		gatherGuard.running = false
		gatherGuard.cancel = nil
		gatherGuard.Unlock()
	}()

	ctl := &SnmpCtl{}
	if err := ctl.InitDeviceSnmpInfo(deviceAddress()); err != nil {
		global.GetLogger().Warnf("snmp server: 点表初始化失败: %v", err)
	}
	// 立即采集一轮后再进入周期循环，保证启动后尽快刷新实时点。
	go func() {
		_ = ctl.GatherSnmpOids(ctx)
		_ = ctl.DealWithSnmpCtlAlarmData()
		_ = ctl.DealWithSnmpHistoryData()
	}()
	ticker := time.NewTicker(gatherTick)
	defer ticker.Stop()
	for {
		select {
		case <-ctx.Done():
			return
		case <-ticker.C:
			_ = ctl.GatherSnmpOids(ctx)
			_ = ctl.DealWithSnmpCtlAlarmData()
			_ = ctl.DealWithSnmpHistoryData()
		}
	}
}

// deviceAddress 返回当前 SNMP 目标设备地址（缺省本机回环，供联调）。
func deviceAddress() string { return "127.0.0.1" }
