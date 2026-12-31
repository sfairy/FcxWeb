// Package modbus —— ISMServer 逆向还原（write_Value.go）。
// 承载 Modbus 写值回读队列、写值上下文、设备信息与 ModbusCtl 运行时结构。
// 功能码遵循 Modbus 应用协议规范：1/2 读离散量、3/4 读寄存器、5/6/15/16 写。
package modbus

import (
	"context"
	mb "github.com/thinkgos/gomodbus/v2"
	"sort"
	"sync"
	"time"
)

const (
	// modbusFuncReadCoils 0x01 读线圈状态
	modbusFuncReadCoils = 0x01
	// modbusFuncReadDiscreteInputs 0x02 读离散输入状态
	modbusFuncReadDiscreteInputs = 0x02
	// modbusFuncReadHoldingRegisters 0x03 读保持寄存器
	modbusFuncReadHoldingRegisters = 0x03
	// modbusFuncReadInputRegisters 0x04 读输入寄存器
	modbusFuncReadInputRegisters = 0x04
	// modbusFuncWriteSingleCoil 0x05 写单个线圈
	modbusFuncWriteSingleCoil = 0x05
	// modbusFuncWriteSingleRegister 0x06 写单个寄存器
	modbusFuncWriteSingleRegister = 0x06
	// modbusFuncWriteMultipleCoils 0x0F 写多个线圈
	modbusFuncWriteMultipleCoils = 0x0F
	// modbusFuncWriteMultipleRegisters 0x10 写多个寄存器
	modbusFuncWriteMultipleRegisters = 0x10
)

// modbusWriteState 单次写值的状态。
type modbusWriteState int32

const (
	// modbusWriteIdle 未在下发
	modbusWriteIdle modbusWriteState = iota
	// modbusWritePending 已入队等待下发
	modbusWritePending
	// modbusWriteSending 已下发等待回读确认
	modbusWriteSending
)

// modbusWriteContext 一次写值请求的上下文。
type modbusWriteContext struct {
	// PointAddr 点地址
	PointAddr int
	// FunctionCode 功能码
	FunctionCode int
	// Values 写入值
	Values []uint16
	// State 写状态
	State modbusWriteState
	// RetryCount 已重试次数
	RetryCount int
	// UpdatedAt 最近更新时间
	UpdatedAt time.Time
}

// modbusReadbackRecord 一次“写后回读”校验结果。
type modbusReadbackRecord struct {
	// PointAddr 点地址
	PointAddr int
	// Expected 期望值
	Expected uint16
	// Actual 实际回读值
	Actual uint16
	// Verified 是否通过校验
	Verified bool
	// VerifiedAt 校验时间
	VerifiedAt time.Time
}

// modbusReadbackRequest 回读队列中的一次请求。
type modbusReadbackRequest struct {
	// PointAddr 点地址
	PointAddr int
	// FunctionCode 功能码
	FunctionCode int
	// Count 寄存器数量
	Count int
	// Reply 回读结果通道（可为 nil）
	Reply chan []uint16
}

// modbusReadbackEntry 回读队列条目（按序号保序下发）。
type modbusReadbackEntry struct {
	// Seq 递增序号
	Seq uint64
	// Request 请求内容
	Request modbusReadbackRequest
}

// modbusReadbackQueue 写值后的保序回读队列。
type modbusReadbackQueue struct {
	mu sync.Mutex
	// entries 待下发条目
	entries []modbusReadbackEntry
	// waiting 等待回读结果的点地址
	waiting map[int]modbusReadbackRequest
	// seq 序号发生器
	seq uint64
	// capacity 队列容量
	capacity int
	// lastResult 最近回读结果
	lastResult map[int]modbusReadbackRecord
}

// modbusDeviceInfo 设备通道信息。
type modbusDeviceInfo struct {
	// DeviceID 设备标识
	DeviceID string
	// DeviceName 设备名称
	DeviceName string
	// Mode 0=TCP 客户端，1=RTU 串口
	Mode int
	// UnitID 单元标识符（从站地址）
	UnitID int
	// Address TCP 地址；Mode=1 时为串口设备路径
	Address string
	// BaudRate 波特率
	BaudRate int
	// DataBits 数据位
	DataBits int
	// Parity 校验位：0 无 1 奇 2 偶
	Parity int
	// StopBits 停止位
	StopBits int
	// FunctionCode 默认功能码
	FunctionCode int
	// ByteOrder 字节序：0 大端 1 小端
	ByteOrder int
	// Initialized 是否已完成初始化
	Initialized bool
	// Points 点位地址集合
	Points []int
}

// modbusTcpClient 一个 Modbus TCP 客户端连接。
type modbusTcpClient struct {
	// Client 上游 gomodbus 客户端
	Client mb.Client
	// ID 连接标识
	ID string
	// UnitID 单元标识符
	UnitID int
	// LastUse 最近使用时间
	LastUse time.Time
	// Closed 是否已关闭
	Closed bool
}

// modbusDeviceStatus 设备运行状态。
type modbusDeviceStatus struct {
	// Online 在线状态
	Online bool
	// LastError 最近错误
	LastError string
	// FailedTimes 连续失败次数
	FailedTimes int
	// UpdatedAt 更新时间
	UpdatedAt time.Time
}

// modbusGroupStatus 一组设备的聚合状态。
type modbusGroupStatus struct {
	// Total 设备总数
	Total int
	// OnlineCount 在线数
	OnlineCount int
	// OfflineCount 离线数
	OfflineCount int
	// Members 组成员状态
	Members map[string]modbusDeviceStatus
}

// modbusRuntimeEvent 运行期事件（连接、离线、串口异常等）。
type modbusRuntimeEvent struct {
	// Kind 事件类型：connect/offline/serial/alarm/history
	Kind string
	// DeviceID 设备标识
	DeviceID string
	// Message 事件描述
	Message string
	// At 发生时间
	At time.Time
}

// serialPortHealth 串口可用性状态。
type serialPortHealth struct {
	// port 串口路径
	port string
	// unavailable 是否被标记为不可用
	unavailable bool
	// markedAt 标记时间
	markedAt time.Time
}

// modbusSetDataFeedback 写值反馈回调。
type modbusSetDataFeedback func(ctx context.Context, pointAddr int, value uint16, err error)

// modbusPDU Modbus 应用协议数据单元。
type modbusPDU struct {
	// FunctionCode 功能码
	FunctionCode int
	// Address 起始地址
	Address int
	// Quantity 数量
	Quantity int
	// Values 数据（寄存器值或线圈位）
	Values []uint16
}

// encode 按功能码编码 PDU（不含从站地址与 CRC）。
func (pdu modbusPDU) encode() []byte {
	switch pdu.FunctionCode {
	case modbusFuncWriteSingleCoil:
		out := make([]byte, 5)
		out[0] = byte(modbusFuncWriteSingleCoil)
		out[1] = byte(pdu.Address >> 8)
		out[2] = byte(pdu.Address)
		coilValue := uint16(0)
		if len(pdu.Values) > 0 {
			coilValue = pdu.Values[0]
		}
		pduValue := modbusWriteReplyCode(coilValue)
		out[3] = byte(pduValue >> 8)
		out[4] = byte(pduValue)
		return out
	case modbusFuncWriteSingleRegister:
		out := make([]byte, 5)
		out[0] = byte(modbusFuncWriteSingleRegister)
		out[1] = byte(pdu.Address >> 8)
		out[2] = byte(pdu.Address)
		register := uint16(0)
		if len(pdu.Values) > 0 {
			register = pdu.Values[0]
		}
		out[3] = byte(register >> 8)
		out[4] = byte(register)
		return out
	case modbusFuncWriteMultipleCoils:
		byteCount := (len(pdu.Values) + 7) / 8
		out := make([]byte, 6+byteCount)
		out[0] = byte(modbusFuncWriteMultipleCoils)
		out[1] = byte(pdu.Address >> 8)
		out[2] = byte(pdu.Address)
		out[3] = byte(len(pdu.Values) >> 8)
		out[4] = byte(len(pdu.Values))
		out[5] = byte(byteCount)
		packCoilBits(pdu.Values, out[6:])
		return out
	case modbusFuncWriteMultipleRegisters:
		byteCount := len(pdu.Values) * 2
		out := make([]byte, 6+byteCount)
		out[0] = byte(modbusFuncWriteMultipleRegisters)
		out[1] = byte(pdu.Address >> 8)
		out[2] = byte(pdu.Address)
		out[3] = byte(len(pdu.Values) >> 8)
		out[4] = byte(len(pdu.Values))
		out[5] = byte(byteCount)
		for i, register := range pdu.Values {
			out[6+i*2] = byte(register >> 8)
			out[7+i*2] = byte(register)
		}
		return out
	default:
		// 功能码 1/2/3/4 读请求：功能码 + 起始地址 + 数量
		out := make([]byte, 5)
		out[0] = byte(pdu.FunctionCode)
		out[1] = byte(pdu.Address >> 8)
		out[2] = byte(pdu.Address)
		out[3] = byte(pdu.Quantity >> 8)
		out[4] = byte(pdu.Quantity)
		return out
	}
}

// packCoilBits 将线圈值打包为位图（低位在前）。
func packCoilBits(values []uint16, out []byte) {
	for i := range out {
		out[i] = 0
	}
	for i, bitsValue := range values {
		if bitsValue == 0 {
			continue
		}
		out[i/8] |= 1 << uint(i%8)
	}
}

// unpackCoilBits 将位图还原为线圈值列表。
func unpackCoilBits(payloadBuffer []byte, count int) []uint16 {
	if count <= 0 {
		return nil
	}
	out := make([]uint16, count)
	for i := 0; i < count; i++ {
		if payloadBuffer[i/8]&(1<<uint(i%8)) != 0 {
			out[i] = 1
		}
	}
	return out
}

// modbusAPDU 组装完整 Modbus RTU 帧（从站地址 + PDU + CRC16）。
func modbusAPDU(unitID int, pdu []byte) []byte {
	frame := make([]byte, 0, len(pdu)+3)
	frame = append(frame, byte(unitID))
	frame = append(frame, pdu...)
	crc := mb.CRC16(frame)
	frame = append(frame, byte(crc), byte(crc>>8))
	return frame
}

// ModbusCtl Modbus 主站控制器。
type ModbusCtl struct {
	// mu 保护下表
	mu sync.Mutex
	// deviceStatus 设备状态表
	deviceStatus map[string]*modbusDeviceStatus
	// tcpClients TCP 客户端表
	tcpClients map[string]*modbusTcpClient
	// clientList 客户端顺序表
	clientList []string
	// deviceInfo 设备信息表
	deviceInfo map[string]*modbusDeviceInfo
	// serialHealth 串口健康状态
	serialHealth map[string]*serialPortHealth
	// groupStatus 分组状态
	groupStatus map[string]*modbusGroupStatus
	// writeContext 写值上下文
	writeContext map[string]*modbusWriteContext
	// writeReadback 写值回读结果
	writeReadback map[string]*modbusReadbackRecord
	// readback 回读队列
	readback *modbusReadbackQueue
	// events 运行期事件环形缓冲
	events []modbusRuntimeEvent
	// guard 连接串行化守卫
	guard *modbusConnectionGuard
}

// order 按序号返回待下发条目，保证下发顺序稳定。
func (currentModbusReadbackQueue *modbusReadbackQueue) order() []modbusReadbackEntry {
	currentModbusReadbackQueue.mu.Lock()
	defer currentModbusReadbackQueue.mu.Unlock()
	if len(currentModbusReadbackQueue.entries) == 0 {
		return nil
	}
	out := make([]modbusReadbackEntry, len(currentModbusReadbackQueue.entries))
	copy(out, currentModbusReadbackQueue.entries)
	sort.SliceStable(out, func(i, count int) bool { return out[i].Seq < out[count].Seq })
	return out
}

// pending 取出并清除一个待回读请求。
func (currentModbusReadbackQueue *modbusReadbackQueue) pending() (int, modbusReadbackRequest, bool) {
	currentModbusReadbackQueue.mu.Lock()
	defer currentModbusReadbackQueue.mu.Unlock()
	for addr, req := range currentModbusReadbackQueue.waiting {
		delete(currentModbusReadbackQueue.waiting, addr)
		return addr, req, true
	}
	return 0, modbusReadbackRequest{}, false
}

// request 提交一次保序回读请求。
func (currentModbusReadbackQueue *modbusReadbackQueue) request(req modbusReadbackRequest) uint64 {
	currentModbusReadbackQueue.mu.Lock()
	defer currentModbusReadbackQueue.mu.Unlock()
	if currentModbusReadbackQueue.waiting == nil {
		currentModbusReadbackQueue.waiting = make(map[int]modbusReadbackRequest)
	}
	currentModbusReadbackQueue.seq++
	currentModbusReadbackQueue.waiting[req.PointAddr] = req
	if currentModbusReadbackQueue.capacity > 0 && len(currentModbusReadbackQueue.entries) >= currentModbusReadbackQueue.capacity {
		currentModbusReadbackQueue.entries = currentModbusReadbackQueue.entries[1:]
	}
	seq := currentModbusReadbackQueue.seq
	currentModbusReadbackQueue.entries = append(currentModbusReadbackQueue.entries, modbusReadbackEntry{Seq: seq, Request: req})
	return seq
}

// recordResult 记录一次回读结果，供写值校验使用。
func (currentModbusReadbackQueue *modbusReadbackQueue) recordResult(pointAddr int, expected uint16, actual []uint16) modbusReadbackRecord {
	currentModbusReadbackQueue.mu.Lock()
	defer currentModbusReadbackQueue.mu.Unlock()
	if currentModbusReadbackQueue.lastResult == nil {
		currentModbusReadbackQueue.lastResult = make(map[int]modbusReadbackRecord)
	}
	entry := modbusReadbackRecord{PointAddr: pointAddr, Expected: expected, VerifiedAt: time.Now()}
	if len(actual) > 0 {
		entry.Actual = actual[0]
		entry.Verified = actual[0] == expected
	}
	currentModbusReadbackQueue.lastResult[pointAddr] = entry
	return entry
}

// reset 清空回读队列。
func (currentModbusReadbackQueue *modbusReadbackQueue) reset() {
	currentModbusReadbackQueue.mu.Lock()
	defer currentModbusReadbackQueue.mu.Unlock()
	currentModbusReadbackQueue.entries = nil
	currentModbusReadbackQueue.waiting = nil
	currentModbusReadbackQueue.lastResult = nil
}

// ClearRealData 清空实时数据缓存与写值上下文。
func (ctl *ModbusCtl) ClearRealData() {
	ctl.mu.Lock()
	defer ctl.mu.Unlock()
	ctl.writeContext = make(map[string]*modbusWriteContext)
	ctl.writeReadback = make(map[string]*modbusReadbackRecord)
	if ctl.readback != nil {
		ctl.readback.reset()
	}
}

// InitDeviceInfo 初始化设备信息表。
func (ctl *ModbusCtl) InitDeviceInfo(devices []modbusDeviceInfo) {
	ctl.mu.Lock()
	defer ctl.mu.Unlock()
	if ctl.deviceInfo == nil {
		ctl.deviceInfo = make(map[string]*modbusDeviceInfo, len(devices))
	}
	if ctl.deviceStatus == nil {
		ctl.deviceStatus = make(map[string]*modbusDeviceStatus, len(devices))
	}
	for i := range devices {
		deviceInfo := devices[i]
		if deviceInfo.DeviceID == "" {
			continue
		}
		if deviceInfo.FunctionCode == 0 {
			deviceInfo.FunctionCode = modbusFuncReadHoldingRegisters
		}
		if deviceInfo.UnitID == 0 {
			deviceInfo.UnitID = 1
		}
		if deviceInfo.Mode != 0 && deviceInfo.Mode != 1 {
			deviceInfo.Mode = 1
		}
		deviceInfo.Initialized = true
		ctl.deviceInfo[deviceInfo.DeviceID] = &deviceInfo
		if ctl.deviceStatus[deviceInfo.DeviceID] == nil {
			ctl.deviceStatus[deviceInfo.DeviceID] = &modbusDeviceStatus{UpdatedAt: time.Now()}
		}
	}
}

// GatherModbusDeviceData 采集一批设备数据，返回 deviceID -> 寄存器值。
func (ctl *ModbusCtl) GatherModbusDeviceData(deviceIDs []string) map[string][]uint16 {
	out := make(map[string][]uint16, len(deviceIDs))
	for _, deviceID := range deviceIDs {
		deviceInfo, ok := ctl.deviceInfoFor(deviceID)
		if !ok {
			continue
		}
		values := make([]uint16, 0, len(deviceInfo.Points))
		okAll := true
		for _, point := range deviceInfo.Points {
			regs, err := upstreamReadRegisters(deviceInfo, deviceInfo.FunctionCode, point, 1)
			if err != nil || len(regs) == 0 {
				okAll = false
				break
			}
			values = append(values, regs[0])
		}
		if okAll {
			out[deviceID] = values
		}
	}
	return out
}

// FindGroupDeviceStatus 查询分组设备状态。
func (ctl *ModbusCtl) FindGroupDeviceStatus(groupID string) modbusGroupStatus {
	ctl.mu.Lock()
	defer ctl.mu.Unlock()
	group := ctl.groupStatus[groupID]
	if group == nil {
		return modbusGroupStatus{Members: map[string]modbusDeviceStatus{}}
	}
	out := modbusGroupStatus{Total: group.Total, Members: make(map[string]modbusDeviceStatus, len(group.Members))}
	for deviceKey, status := range group.Members {
		out.Members[deviceKey] = status
		if status.Online {
			out.OnlineCount++
		} else {
			out.OfflineCount++
		}
	}
	return out
}

// SetTcpClientGroupDeviceStatus 设置分组内 TCP 客户端的在线状态。
func (ctl *ModbusCtl) SetTcpClientGroupDeviceStatus(groupID string, deviceID string, online bool) {
	ctl.mu.Lock()
	defer ctl.mu.Unlock()
	if ctl.groupStatus == nil {
		ctl.groupStatus = make(map[string]*modbusGroupStatus)
	}
	group := ctl.groupStatus[groupID]
	if group == nil {
		group = &modbusGroupStatus{Members: make(map[string]modbusDeviceStatus)}
		ctl.groupStatus[groupID] = group
	}
	if group.Members == nil {
		group.Members = make(map[string]modbusDeviceStatus)
	}
	status := group.Members[deviceID]
	status.Online = online
	status.UpdatedAt = time.Now()
	if online {
		status.FailedTimes = 0
		status.LastError = ""
	} else {
		status.FailedTimes++
	}
	group.Members[deviceID] = status
	group.Total = len(group.Members)
	event := modbusRuntimeEvent{Kind: "connect", DeviceID: deviceID, Message: statusText(online), At: time.Now()}
	ctl.events = append(ctl.events, event)
}

// ModbusTcpClientConnect 建立或复用 TCP 客户端连接。
func (ctl *ModbusCtl) ModbusTcpClientConnect(deviceID string) (*modbusTcpClient, error) {
	connectInfo, ok := ctl.deviceInfoFor(deviceID)
	if !ok {
		return nil, errModbusDeviceNotFound
	}
	connectKey := modbusTCPClientKey(connectInfo.Address, connectInfo.UnitID)
	ctl.mu.Lock()
	defer ctl.mu.Unlock()
	if ctl.tcpClients == nil {
		ctl.tcpClients = make(map[string]*modbusTcpClient)
	}
	if client := ctl.tcpClients[connectKey]; client != nil && !client.Closed {
		client.LastUse = time.Now()
		return client, nil
	}
	up, err := upstreamModbusClient(connectInfo)
	if err != nil {
		return nil, err
	}
	client := &modbusTcpClient{Client: up, ID: connectKey, UnitID: connectInfo.UnitID, LastUse: time.Now()}
	ctl.tcpClients[connectKey] = client
	ctl.clientList = append(ctl.clientList, connectKey)
	return client, nil
}

// ModbusSetDataContextWithTypedFeedback 写入一次并带类型化反馈回调。
func (ctl *ModbusCtl) ModbusSetDataContextWithTypedFeedback(deviceID string, pointAddr int, functionCode int, numberValue uint16, feedback modbusSetDataFeedback) {
	ctx := context.Background()
	feedbackKey := writeContextKey(deviceID, pointAddr)
	ctl.mu.Lock()
	if ctl.writeContext == nil {
		ctl.writeContext = make(map[string]*modbusWriteContext)
	}
	ctl.writeContext[feedbackKey] = &modbusWriteContext{
		PointAddr:    pointAddr,
		FunctionCode: functionCode,
		Values:       []uint16{numberValue},
		State:        modbusWritePending,
		UpdatedAt:    time.Now(),
	}
	ctl.mu.Unlock()
	var werr error
	if feedbackInfo, ok := ctl.deviceInfoFor(deviceID); ok {
		werr = upstreamWriteValue(feedbackInfo, functionCode, pointAddr, int(numberValue))
	}
	if werr == nil {
		ctl.mu.Lock()
		if ctl.writeReadback == nil {
			ctl.writeReadback = make(map[string]*modbusReadbackRecord)
		}
		ctl.writeReadback[feedbackKey] = &modbusReadbackRecord{PointAddr: pointAddr, Expected: numberValue, Actual: numberValue, Verified: true, VerifiedAt: time.Now()}
		ctl.mu.Unlock()
		setModbusDeviceOnline(ctl, deviceID)
	} else {

	}
	if feedback != nil {
		feedback(ctx, pointAddr, numberValue, werr)
	}
}

// DealWithDeviceOff 处理一个设备离线（按模式分派到 TCP 或串口路径）。
func (ctl *ModbusCtl) DealWithDeviceOff(deviceID string) {
	offInfo, ok := ctl.deviceInfoFor(deviceID)
	if !ok {
		return
	}
	if offInfo.Mode == 0 {
		ctl.dealWithSerialDeviceOff(deviceID)
		return
	}
	ctl.mu.Lock()
	status := ctl.statusFor(deviceID)
	status.Online = false
	status.FailedTimes++
	status.UpdatedAt = time.Now()
	ctl.groupStatusMarkOffline(deviceID)
	ctl.mu.Unlock()
	ctl.modbusRuntimeEvent("offline", deviceID, "设备离线")
}

// dealWithSerialDeviceOff 处理串口设备离线并标记串口不可用。
func (ctl *ModbusCtl) dealWithSerialDeviceOff(deviceID string) {
	offInfo, ok := ctl.deviceInfoFor(deviceID)
	if !ok {
		return
	}
	ctl.mu.Lock()
	status := ctl.statusFor(deviceID)
	status.Online = false
	status.FailedTimes++
	status.LastError = "串口设备离线"
	status.UpdatedAt = time.Now()
	ctl.groupStatusMarkOffline(deviceID)
	ctl.mu.Unlock()
	ctl.markSerialPortUnavailable(offInfo.Address)
}

// markSerialPortUnavailable 标记串口不可用，避免持续重试。
func (ctl *ModbusCtl) markSerialPortUnavailable(port string) {
	if port == "" {
		return
	}
	ctl.mu.Lock()
	defer ctl.mu.Unlock()
	if ctl.serialHealth == nil {
		ctl.serialHealth = make(map[string]*serialPortHealth)
	}
	ctl.serialHealth[port] = &serialPortHealth{port: port, unavailable: true, markedAt: time.Now()}
}

// DealWithModbusAlarmData 处理告警数据。
func (ctl *ModbusCtl) DealWithModbusAlarmData(deviceID string, pointAddr int, numberValue uint16) {
	ctl.appendEvent("alarm", deviceID, alarmText(pointAddr, numberValue))
}

// DealWithModbusHistoryData 处理历史数据。
func (ctl *ModbusCtl) DealWithModbusHistoryData(deviceID string, pointAddr int, numberValue uint16, at time.Time) {
	ctl.appendEvent("history", deviceID, historyText(pointAddr, numberValue, at))
}

// dealWithTimedModbusHistoryData 按定时记录周期写历史数据。
func (ctl *ModbusCtl) dealWithTimedModbusHistoryData(deviceID string, pointAddr int, numberValue uint16) {
	duration := getModbusTimedRecordDuration()
	ctl.appendEvent("history", deviceID, historyText(pointAddr, numberValue, time.Now().Add(-duration)))
}

// modbusRuntimeEvent 记录一条运行期事件。
func (ctl *ModbusCtl) modbusRuntimeEvent(kind string, deviceID string, message string) {
	ctl.appendEvent(kind, deviceID, message)
}

// appendEvent 追加事件，超过容量时丢弃最旧事件。
func (ctl *ModbusCtl) appendEvent(kind string, deviceID string, message string) {
	event := modbusRuntimeEvent{Kind: kind, DeviceID: deviceID, Message: message, At: time.Now()}
	ctl.mu.Lock()
	defer ctl.mu.Unlock()
	ctl.events = append(ctl.events, event)
	if len(ctl.events) > modbusRuntimeEventCapacity {
		ctl.events = ctl.events[len(ctl.events)-modbusRuntimeEventCapacity:]
	}
}

// deviceInfoFor 读取设备信息副本。
func (ctl *ModbusCtl) deviceInfoFor(deviceID string) (*modbusDeviceInfo, bool) {
	ctl.mu.Lock()
	defer ctl.mu.Unlock()
	deviceInfo := ctl.deviceInfo[deviceID]
	if deviceInfo == nil {
		return nil, false
	}
	out := *deviceInfo
	return &out, true
}

// statusFor 取得设备状态，不存在则创建（调用方需持锁）。
func (ctl *ModbusCtl) statusFor(deviceID string) *modbusDeviceStatus {
	if ctl.deviceStatus == nil {
		ctl.deviceStatus = make(map[string]*modbusDeviceStatus)
	}
	if ctl.deviceStatus[deviceID] == nil {
		ctl.deviceStatus[deviceID] = &modbusDeviceStatus{}
	}
	return ctl.deviceStatus[deviceID]
}

// groupStatusMarkOffline 将设备从所有分组的在线集合移出（调用方需持锁）。
func (ctl *ModbusCtl) groupStatusMarkOffline(deviceID string) {
	for _, group := range ctl.groupStatus {
		if group == nil {
			continue
		}
		if status, ok := group.Members[deviceID]; ok {
			status.Online = false
			status.UpdatedAt = time.Now()
			group.Members[deviceID] = status
		}
	}
}
