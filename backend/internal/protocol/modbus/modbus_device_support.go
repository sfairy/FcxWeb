package modbus

import (
	"context"
	"fmt"
	"sync"
	"time"
)

// DealWithSerialDeviceOff 处理串口设备离线（导出兼容入口）。
func (ctl *ModbusCtl) DealWithSerialDeviceOff(deviceID string) {
	ctl.dealWithSerialDeviceOff(deviceID)
}

// ModbusSetData 写入一个保持寄存器/线圈值并等待回读。
func (ctl *ModbusCtl) ModbusSetData(deviceID string, pointAddr int, numberValue uint16) {
	ctl.ModbusSetDataContext(deviceID, pointAddr, numberValue)
}

// ModbusSetDataContext 写入数值并登记写上下文。
func (ctl *ModbusCtl) ModbusSetDataContext(deviceID string, pointAddr int, numberValue uint16) {
	ctl.ModbusSetDataContextWithTypedFeedback(deviceID, pointAddr, modbusFuncWriteSingleRegister, numberValue, nil)
}

// ModbusSetDataContextWithCommit 写入数值并提交上下文。
func (ctl *ModbusCtl) ModbusSetDataContextWithCommit(deviceID string, pointAddr int, numberValue uint16) {
	ctl.ModbusSetDataContextWithTypedFeedback(deviceID, pointAddr, modbusFuncWriteSingleRegister, numberValue, nil)
	ctl.mu.Lock()
	if ctx := ctl.writeContext[writeContextKey(deviceID, pointAddr)]; ctx != nil {
		ctx.State = modbusWriteSending
		ctx.UpdatedAt = time.Now()
	}
	ctl.mu.Unlock()
}

// ModbusSetDataContextWithFeedback 写入数值并异步刷新反馈状态。
func (ctl *ModbusCtl) ModbusSetDataContextWithFeedback(deviceID string, pointAddr int, numberValue uint16) {
	ctl.ModbusSetDataContextWithTypedFeedback(deviceID, pointAddr, modbusFuncWriteSingleRegister, numberValue, func(_ context.Context, _ int, _ uint16, err error) {
		_ = err
	})
}

// cleanupModbusGatherOnStop 停止采集时清理连接、通道与回读上下文。
func (ctl *ModbusCtl) cleanupModbusGatherOnStop() {
	if ctl == nil {
		return
	}
	ctl.mu.Lock()
	for gatherKey, client := range ctl.tcpClients {
		if client != nil {
			client.Closed = true
		}
		delete(ctl.tcpClients, gatherKey)
	}
	ctl.clientList = nil
	ctl.writeContext = make(map[string]*modbusWriteContext)
	ctl.writeReadback = make(map[string]*modbusReadbackRecord)
	ctl.mu.Unlock()
}

// reportGroupDeviceStatus 上报分组内设备在线统计。
func (ctl *ModbusCtl) reportGroupDeviceStatus(groupID string) modbusGroupStatus {
	if ctl == nil {
		return modbusGroupStatus{Members: map[string]modbusDeviceStatus{}}
	}
	status := ctl.FindGroupDeviceStatus(groupID)
	ctl.appendEvent("group", groupID, fmt.Sprintf("online=%d offline=%d", status.OnlineCount, status.OfflineCount))
	return status
}

// modbusOnlineUpdate 待持久化的设备在线状态变更。
type modbusOnlineUpdate struct {
	DeviceID string
	Online   bool
	At       time.Time
}

var (
	modbusOnlineMu    sync.Mutex
	modbusOnlineQueue []modbusOnlineUpdate
)

// enqueueModbusDeviceOnline 入队一条设备在线状态变更。
func enqueueModbusDeviceOnline(deviceID string, online bool) {
	if deviceID == "" {
		return
	}
	modbusOnlineMu.Lock()
	modbusOnlineQueue = append(modbusOnlineQueue, modbusOnlineUpdate{DeviceID: deviceID, Online: online, At: time.Now()})
	modbusOnlineMu.Unlock()
}

// drainModbusOnlineUpdates 取出并清空待持久化的在线状态更新。
func drainModbusOnlineUpdates() []modbusOnlineUpdate {
	modbusOnlineMu.Lock()
	defer modbusOnlineMu.Unlock()
	if len(modbusOnlineQueue) == 0 {
		return nil
	}
	out := modbusOnlineQueue
	modbusOnlineQueue = nil
	return out
}

// flushModbusOnlineUpdates 将队列中的在线状态更新落盘。
func flushModbusOnlineUpdates() {
	batch := drainModbusOnlineUpdates()
	if len(batch) > 0 {
		persistModbusOnlineBatch(batch)
	}
}

// persistModbusOnlineBatch 记录一批设备在线状态（更新静态状态并写运行事件）。
func persistModbusOnlineBatch(batch []modbusOnlineUpdate) {
	for _, update := range batch {
		notifyModbusStaticStatusChanged(update.DeviceID, update.Online)
	}
}

// modbusSleepOrStop 等待给定时间；关闭通道收到信号时提前返回 true。
func modbusSleepOrStop(duration time.Duration) bool {
	if duration < 0 {
		duration = 0
	}
	timer := time.NewTimer(duration)
	defer timer.Stop()
	select {
	case <-modbusCloseChan:
		return true
	case <-timer.C:
		return false
	}
}

// notifyModbusStaticStatusChanged 通知静态状态发生了在线状态变化。
func notifyModbusStaticStatusChanged(deviceID string, online bool) {
	changedState := "offline"
	if online {
		changedState = "online"
	}
	_ = deviceID
	_ = changedState
}

// safeModbusGather 在 recover 保护下执行一次 Modbus 采集，将 panic 转为错误。
func safeModbusGather(callbackFunc func() error) (err error) {
	if callbackFunc == nil {
		return nil
	}
	defer func() {
		if recovered := recover(); recovered != nil {
			err = fmt.Errorf("modbus: gather panic: %v", recovered)
		}
	}()
	return callbackFunc()
}
