// Package modbus —— ISMServer 逆向还原（ModbusProtocol.go）。
// Modbus 主站协议入口与客户端连接表：通道生命周期、连接表互斥访问、
// 连接等待队列、重复地址检查与断连清理。
package modbus

import (
	"sync"
	"time"
)

// modbusProtocolTimeout 单次 Modbus 请求超时。
const modbusProtocolTimeout = 3 * time.Second

// modbusProtocolGuard 保护 Modbus 客户端连接表与等待队列。
var modbusProtocolGuard = struct {
	sync.RWMutex
	// clients 已建立的 TCP 客户端
	clients map[string]*modbusTcpClient
	// order 客户端建立顺序
	order []string
	// waiters 连接等待队列（FIFO）
	waiters []chan *modbusTcpClient
}{clients: make(map[string]*modbusTcpClient), order: make([]string, 0, 16)}

// ModbusClientListRWMutexFunc 以读锁遍历 Modbus 客户端键列表。
func ModbusClientListRWMutexFunc() []string {
	modbusProtocolGuard.RLock()
	defer modbusProtocolGuard.RUnlock()
	out := make([]string, len(modbusProtocolGuard.order))
	copy(out, modbusProtocolGuard.order)
	return out
}

// ModbusClientMutexRWMutexFunc 以写锁登记/注销一个 Modbus 客户端。
func ModbusClientMutexRWMutexFunc(lookupKey string, online bool) {
	modbusProtocolGuard.Lock()
	defer modbusProtocolGuard.Unlock()
	for i, existing := range modbusProtocolGuard.order {
		if existing != lookupKey {
			continue
		}
		if !online {
			modbusProtocolGuard.order = append(modbusProtocolGuard.order[:i], modbusProtocolGuard.order[i+1:]...)
			break
		}
		return
	}
	if online {
		modbusProtocolGuard.order = append(modbusProtocolGuard.order, lookupKey)
	}
}

// ModbusTcpClientConnMutexFunc 以互斥方式读写单个 TCP 客户端条目。
func ModbusTcpClientConnMutexFunc(lookupKey string, touch bool) *modbusTcpClient {
	modbusProtocolGuard.Lock()
	defer modbusProtocolGuard.Unlock()
	client := modbusProtocolGuard.clients[lookupKey]
	if client == nil || client.Closed {
		return nil
	}
	if touch {
		client.LastUse = time.Now()
	}
	return client
}

// storeModbusTcpClient 登记一个 TCP 客户端（内部复用）。
func storeModbusTcpClient(lookupKey string, client *modbusTcpClient) {
	modbusProtocolGuard.Lock()
	defer modbusProtocolGuard.Unlock()
	if modbusProtocolGuard.clients == nil {
		modbusProtocolGuard.clients = make(map[string]*modbusTcpClient)
	}
	modbusProtocolGuard.clients[lookupKey] = client
	modbusProtocolGuard.order = append(modbusProtocolGuard.order, lookupKey)
}

// discardModbusTCPClient 关闭并从表中移除一个 TCP 客户端。
func discardModbusTCPClient(lookupKey string) bool {
	modbusProtocolGuard.Lock()
	defer modbusProtocolGuard.Unlock()
	client := modbusProtocolGuard.clients[lookupKey]
	if client == nil {
		return false
	}
	client.Closed = true
	delete(modbusProtocolGuard.clients, lookupKey)
	for i, existing := range modbusProtocolGuard.order {
		if existing == lookupKey {
			modbusProtocolGuard.order = append(modbusProtocolGuard.order[:i], modbusProtocolGuard.order[i+1:]...)
			break
		}
	}
	return true
}

// discardDisconnectedModbusTCPClient 清理所有已断开的 TCP 客户端，返回清理数量。
func discardDisconnectedModbusTCPClient() int {
	modbusProtocolGuard.Lock()
	defer modbusProtocolGuard.Unlock()
	removed := 0
	for clientKey, client := range modbusProtocolGuard.clients {
		if client == nil || !client.Closed {
			continue
		}
		delete(modbusProtocolGuard.clients, clientKey)
		removed++
	}
	for i := 0; i < len(modbusProtocolGuard.order); i++ {
		if modbusProtocolGuard.clients[modbusProtocolGuard.order[i]] == nil {
			modbusProtocolGuard.order = append(modbusProtocolGuard.order[:i], modbusProtocolGuard.order[i+1:]...)
			i--
		}
	}
	return removed
}

// popModbusConnectionWaiter 弹出一个等待中的连接请求（FIFO）。
func popModbusConnectionWaiter() chan *modbusTcpClient {
	modbusProtocolGuard.Lock()
	defer modbusProtocolGuard.Unlock()
	if len(modbusProtocolGuard.waiters) == 0 {
		return nil
	}
	waiter := modbusProtocolGuard.waiters[0]
	modbusProtocolGuard.waiters = modbusProtocolGuard.waiters[1:]
	return waiter
}

// pushModbusConnectionWaiter 将一个连接请求加入等待队列。
func pushModbusConnectionWaiter(waiter chan *modbusTcpClient) {
	modbusProtocolGuard.Lock()
	defer modbusProtocolGuard.Unlock()
	modbusProtocolGuard.waiters = append(modbusProtocolGuard.waiters, waiter)
}

// yieldModbusConnection 让出连接使用权：唤醒下一个等待者。
func yieldModbusConnection(guard *modbusConnectionGuard, waiter chan *modbusTcpClient) {
	if guard != nil {
		guard.Unlock()
	}
	if waiter != nil {
		select {
		case waiter <- nil:
		default:
		}
	}
}

// checkModbusDuplicateAddress 检查点位地址是否重复。
func checkModbusDuplicateAddress(points []int) bool {
	seen := make(map[int]struct{}, len(points))
	for _, point := range points {
		if _, ok := seen[point]; ok {
			return true
		}
		seen[point] = struct{}{}
	}
	return false
}

// appendModbusObservation 追加一次采集观测：更新设备在线状态与时间戳。
func appendModbusObservation(ctl *ModbusCtl, deviceID string) modbusDeviceStatus {
	if ctl == nil {
		return modbusDeviceStatus{}
	}
	ctl.mu.Lock()
	defer ctl.mu.Unlock()
	status := ctl.statusFor(deviceID)
	status.Online = true
	status.FailedTimes = 0
	status.LastError = ""
	status.UpdatedAt = time.Now()
	return *status
}

// clearModbusRealData 清空实时数据缓存。
func clearModbusRealData(ctl *ModbusCtl) {
	if ctl == nil {
		return
	}
	ctl.ClearRealData()
}

// setModbusDeviceOnline 标记设备在线并清零失败计数。
func setModbusDeviceOnline(ctl *ModbusCtl, deviceID string) {
	if ctl == nil || deviceID == "" {
		return
	}
	ctl.mu.Lock()
	defer ctl.mu.Unlock()
	status := ctl.statusFor(deviceID)
	status.Online = true
	status.FailedTimes = 0
	status.LastError = ""
	status.UpdatedAt = time.Now()
}

// getModbusTimedRecordDuration 定时历史记录周期。
func getModbusTimedRecordDuration() time.Duration {
	return defaultTimedRecordDuration
}
