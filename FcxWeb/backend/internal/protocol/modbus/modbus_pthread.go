// Package modbus —— FcxWeb 逆向还原（modbusPthRead.go）。
// Modbus 主站采集线程：通道生命周期、采集循环与请求反馈。
package modbus

import (
	"sync"
	"time"
)

// modbusGatherDoneChan Modbus 采集完成信号通道。
var modbusGatherDoneChan = make(chan struct{}, 1)

// modbusCloseChan 关闭信号通道。
var modbusCloseChan = make(chan struct{}, 1)

// modbusLifecycle 保护采集循环的可重入启停。
var modbusLifecycle = struct {
	sync.Mutex
	running bool
	wg      sync.WaitGroup
}{}

// ModbusGatherStart 启动 Modbus 采集主循环（可重入幂等）。
func ModbusGatherStart() {
	modbusLifecycle.Lock()
	if modbusLifecycle.running {
		modbusLifecycle.Unlock()
		return
	}
	// 复位上一轮关闭残留信号，确保重启后采集循环可正常运行。
	drainChan(modbusCloseChan)
	drainChan(modbusGatherDoneChan)
	modbusLifecycle.running = true
	modbusLifecycle.wg.Add(1)
	modbusLifecycle.Unlock()
	go func() {
		defer modbusLifecycle.wg.Done()
		runModbusGather()
	}()
}

// runModbusGather 采集循环：按周期轮询设备并在通道关闭时退出。
func runModbusGather() {
	interval := getModbusTimedRecordDuration()
	if interval <= 0 {
		interval = time.Second
	}
	ticker := time.NewTicker(interval)
	defer ticker.Stop()
	for {
		select {
		case <-modbusCloseChan:
			return
		case <-ticker.C:
			modbusGatherOnceDevicePass()
			select {
			case modbusGatherDoneChan <- struct{}{}:
			default:
			}
		}
	}
}

// modbusGatherOnceDevicePass 单轮采集：清理断连客户端。
func modbusGatherOnceDevicePass() {
	discardDisconnectedModbusTCPClient()
}

// ModbusCloseChan 触发 Modbus 主站关闭并等待采集协程退出。
func ModbusCloseChan() {
	modbusLifecycle.Lock()
	if !modbusLifecycle.running {
		modbusLifecycle.Unlock()
		return
	}
	modbusLifecycle.running = false
	select {
	case modbusCloseChan <- struct{}{}:
	default:
	}
	modbusLifecycle.Unlock()
	modbusLifecycle.wg.Wait()
}

// ModbusDataFinishChan 触发一轮采集完成通知。
func ModbusDataFinishChan() {
	select {
	case modbusGatherDoneChan <- struct{}{}:
	default:
	}
}

// isChanClose 判断关闭通道是否已有信号。
func isChanClose(ch chan struct{}) bool {
	if ch == nil {
		return true
	}
	select {
	case <-ch:
		return true
	default:
		return false
	}
}

// isFinishChanClose 判断采集完成通道是否已有信号。
func isFinishChanClose() bool {
	return isChanClose(modbusGatherDoneChan)
}

// resetModbusChan 复位采集与关闭通道。
func resetModbusChan() {
	drainChan(modbusCloseChan)
	drainChan(modbusGatherDoneChan)
}

// drainChan 排空通道缓冲。
func drainChan(ch chan struct{}) {
	for {
		select {
		case <-ch:
		default:
			return
		}
	}
}

// waitForGather 等待一轮采集完成或关闭。
func waitForGather() bool {
	select {
	case <-modbusGatherDoneChan:
		return true
	case <-modbusCloseChan:
		return false
	}
}

// ModbusModelReConnect 重连所有已配置的 Modbus 设备。
func ModbusModelReConnect() {
	discardDisconnectedModbusTCPClient()
}

// RequestModbusFeedback 请求一次 Modbus 写值反馈。
func RequestModbusFeedback(ctl *ModbusCtl, deviceID string, pointAddr int, numberValue uint16) {
	if ctl == nil {
		return
	}
	feedbackKey := writeContextKey(deviceID, pointAddr)
	ctl.mu.Lock()
	defer ctl.mu.Unlock()
	if ctl.writeContext == nil {
		ctl.writeContext = make(map[string]*modbusWriteContext)
	}
	ctl.writeContext[feedbackKey] = &modbusWriteContext{
		PointAddr: pointAddr,
		Values:    []uint16{numberValue},
		State:     modbusWriteSending,
		UpdatedAt: time.Now(),
	}
}
