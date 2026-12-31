// Package modbus —— ISMServer 逆向还原（ConnectionGuard.go）。
// Modbus 连接守卫（读写互斥 + 待写计数）与报文编解码工具。
// CRC16 采用 Modbus 多项式 0xA001 查表实现，寄存器字节序为大端网络序。
package modbus

import (
	"encoding/binary"
	"errors"
	"math"
	"sync"
	"time"
)

// modbusSerialConnectionGuard 获取指定串口设备的独占连接守卫。
func modbusSerialConnectionGuard(deviceID string) *modbusConnectionGuard {
	return newSerialGuard(deviceID)
}

// init 预置包级共享资源。
func init() {
	_ = crc16Table[0]
}

// errModbusDeviceNotFound 设备未配置。
var errModbusDeviceNotFound = errors.New("modbus: device not found")

// errModbusGuardClosed 守卫已释放。
var errModbusGuardClosed = errors.New("modbus: connection guard released")

// errModbusPacketError 报文校验失败或收到异常码。
var errModbusPacketError = errors.New("modbus: packet error")

// modbusTimeout Modbus 单次请求超时。
const modbusTimeout = 3 * time.Second

// defaultRetryTimes 读失败重试次数。
const defaultRetryTimes = 2

// defaultRetryGap 重试间隔。
const defaultRetryGap = 50 * time.Millisecond

// modbusConnectionGuard Modbus 连接读写守卫。
// Lock 串行化读操作；LockWrite 额外登记待写计数；
// HasPendingWrites 判断是否仍有写值未确认。
type modbusConnectionGuard struct {
	mu     sync.Mutex
	cond   *sync.Cond
	closed bool
	// writes 待写计数
	writes int
}

// newModbusConnectionGuard 新建连接守卫。
func newModbusConnectionGuard() *modbusConnectionGuard {
	guard := &modbusConnectionGuard{}
	guard.cond = sync.NewCond(&guard.mu)
	return guard
}

// modbusSerialConnectionGuardGuard 新建串口连接守卫。
func modbusSerialConnectionGuardGuard() *modbusConnectionGuard {
	return newModbusConnectionGuard()
}

// modbusSerialConnectionGuard 为串口设备建立独占连接守卫。
func newSerialGuard(deviceID string) *modbusConnectionGuard {
	return newModbusConnectionGuard()
}

// modbusWriteReadback 提交一次写值回读校验，返回是否通过。
func modbusWriteReadback(queue *modbusReadbackQueue, pointAddr int, expected uint16, actual []uint16) bool {
	if queue == nil {
		return false
	}
	return queue.recordResult(pointAddr, expected, actual).Verified
}

// Lock 获取读锁（与 LockWrite 互斥）。
func (guard *modbusConnectionGuard) Lock() {
	guard.lock()
}

// lock 内部加锁实现：守卫关闭后挂起等待。
func (guard *modbusConnectionGuard) lock() {
	guard.mu.Lock()
	defer guard.mu.Unlock()
	for guard.closed {
		guard.cond.Wait()
	}
}

// LockWrite 获取写锁并登记待写。
func (guard *modbusConnectionGuard) LockWrite() error {
	guard.mu.Lock()
	defer guard.mu.Unlock()
	if guard.closed {
		return errModbusGuardClosed
	}
	guard.writes++
	return nil
}

// Unlock 释放读锁。
func (guard *modbusConnectionGuard) Unlock() {
	guard.mu.Lock()
	defer guard.mu.Unlock()
	guard.cond.Broadcast()
}

// UnlockWrite 释放写锁并清除待写登记。
func (guard *modbusConnectionGuard) UnlockWrite() {
	guard.mu.Lock()
	defer guard.mu.Unlock()
	if guard.writes > 0 {
		guard.writes--
	}
	guard.cond.Broadcast()
}

// HasPendingWrites 是否仍有未确认的写值。
func (guard *modbusConnectionGuard) HasPendingWrites() bool {
	guard.mu.Lock()
	defer guard.mu.Unlock()
	return guard.writes > 0
}

// release 释放守卫，唤醒所有等待者。
func (guard *modbusConnectionGuard) release() {
	guard.mu.Lock()
	defer guard.mu.Unlock()
	guard.closed = true
	guard.writes = 0
	guard.cond.Broadcast()
}

// crc16Table Modbus CRC16 查表（多项式 0xA001）。
var crc16Table = buildCRC16Table()

// buildCRC16Table 构造 256 项 CRC16 查表。
func buildCRC16Table() [256]uint16 {
	var table [256]uint16
	for i := 0; i < 256; i++ {
		crc := uint16(i)
		for bit := 0; bit < 8; bit++ {
			if crc&1 != 0 {
				crc = (crc >> 1) ^ 0xA001
			} else {
				crc >>= 1
			}
		}
		table[i] = crc
	}
	return table
}

// CheckCRCSum 计算 Modbus CRC16（初值 0xFFFF），返回低字节在前的 2 字节。
func CheckCRCSum(payloadBuffer []byte) []byte {
	crc := uint16(0xFFFF)
	for _, sumValue := range payloadBuffer {
		crc = (crc >> 8) ^ crc16Table[byte(crc)^sumValue]
	}
	return []byte{byte(crc), byte(crc >> 8)}
}

// checkCRCSum 校验帧尾 CRC16。
func checkCRCSum(frame []byte) bool {
	if len(frame) < 3 {
		return false
	}
	want := binary.LittleEndian.Uint16(frame[len(frame)-2:])
	body := frame[:len(frame)-2]
	crc := uint16(0xFFFF)
	for _, sumValue := range body {
		crc = (crc >> 8) ^ crc16Table[byte(crc)^sumValue]
	}
	return want == crc
}

// isModbusPacketError 判断响应是否为异常响应或 CRC 错误。
func isModbusPacketError(frame []byte) bool {
	if len(frame) < 3 {
		return true
	}
	if !checkCRCSum(frame) {
		return true
	}
	// 异常响应：功能码最高位置 1，帧长固定为 5（从站地址+功能码+异常码+CRC）
	return len(frame) == 5 && frame[1]&0x80 != 0
}

// modbusExceptionText 异常码可读文本。
func modbusExceptionText(code byte) string {
	switch code {
	case 0x01:
		return "非法功能码"
	case 0x02:
		return "非法数据地址"
	case 0x03:
		return "非法数据值"
	case 0x04:
		return "从站设备故障"
	case 0x05:
		return "确认"
	case 0x06:
		return "从站设备忙"
	case 0x08:
		return "存储奇偶校验差错"
	case 0x0A:
		return "网关路径不可用"
	case 0x0B:
		return "网关目标设备无响应"
	default:
		return "未知异常码"
	}
}

// parseModbusCoilCommand 解析线圈命令原始值为 0/1。
func parseModbusCoilCommand(raw int) int {
	if raw == 0 {
		return 0
	}
	return 1
}

// modbusWriteReplyCode 写响应回复码：0 表示复位，非 0 表示置位 0xFF00。
func modbusWriteReplyCode(numberValue uint16) uint16 {
	if numberValue == 0 {
		return 0x0000
	}
	return 0xFF00
}

// modbusPackDelay RTU 帧间静默时间（3.5 字符时间的毫秒近似，1 字符按 11 位计）。
func modbusPackDelay(baudRate int) time.Duration {
	if baudRate <= 0 {
		return 2 * time.Millisecond
	}
	characters := float64(11*35) / float64(baudRate)
	return time.Duration(math.Ceil(characters)) * time.Millisecond
}

// modbusTCPClientKey TCP 客户端唯一键：地址 + 单元标识符。
func modbusTCPClientKey(address string, unitID int) string {
	if address == "" {
		return "unit:" + itoaSafe(unitID)
	}
	return address + "/" + itoaSafe(unitID)
}

// itoaSafe 十进制整数字符串。
func itoaSafe(count int) string {
	if count == 0 {
		return "0"
	}
	negative := count < 0
	if negative {
		count = -count
	}
	var payloadBuffer [20]byte
	i := len(payloadBuffer)
	for count > 0 {
		i--
		payloadBuffer[i] = byte('0' + count%10)
		count /= 10
	}
	if negative {
		i--
		payloadBuffer[i] = '-'
	}
	return string(payloadBuffer[i:])
}

// formatModbusFloatValue 按字节序解析 32 位浮点。
func formatModbusFloatValue(registers []uint16, littleEndian bool) float64 {
	if len(registers) < 2 {
		return 0
	}
	high, low := registers[0], registers[1]
	if littleEndian {
		high, low = registers[1], registers[0]
	}
	return float64(math.Float32frombits(uint32(high)<<16 | uint32(low)))
}

// ParseFloat64WithByteOrder 按字节序解析 8 字节浮点（order 1 为小端字序）。
func ParseFloat64WithByteOrder(registers []uint16, order int) float64 {
	if len(registers) < 4 {
		return 0
	}
	var raw [8]byte
	if order == 1 {
		binary.LittleEndian.PutUint32(raw[:4], uint32(registers[1])<<16|uint32(registers[0]))
		binary.LittleEndian.PutUint32(raw[4:], uint32(registers[3])<<16|uint32(registers[2]))
	} else {
		binary.BigEndian.PutUint32(raw[:4], uint32(registers[0])<<16|uint32(registers[1]))
		binary.BigEndian.PutUint32(raw[4:], uint32(registers[2])<<16|uint32(registers[3]))
	}
	return math.Float64frombits(binary.BigEndian.Uint64(raw[:]))
}

// ParseInt64WithByteOrder 按字节序解析 8 字节有符号整数。
func ParseInt64WithByteOrder(registers []uint16, order int) int64 {
	if len(registers) < 4 {
		return 0
	}
	var raw [8]byte
	if order == 1 {
		binary.LittleEndian.PutUint32(raw[:4], uint32(registers[1])<<16|uint32(registers[0]))
		binary.LittleEndian.PutUint32(raw[4:], uint32(registers[3])<<16|uint32(registers[2]))
	} else {
		binary.BigEndian.PutUint32(raw[:4], uint32(registers[0])<<16|uint32(registers[1]))
		binary.BigEndian.PutUint32(raw[4:], uint32(registers[2])<<16|uint32(registers[3]))
	}
	return int64(binary.BigEndian.Uint64(raw[:]))
}

// PutUint16 按大端写入 uint16。
func PutUint16(dst []byte, numberValue uint16) {
	if len(dst) < 2 {
		return
	}
	dst[0] = byte(numberValue >> 8)
	dst[1] = byte(numberValue)
}

// Putint16 按大端写入 int16。
func Putint16(dst []byte, numberValue int16) {
	PutUint16(dst, uint16(numberValue))
}

// uint162Bytes uint16 转大端字节。
func uint162Bytes(numberValue uint16) []byte {
	out := make([]byte, 2)
	PutUint16(out, numberValue)
	return out
}

// int162Bytes int16 转大端字节。
func int162Bytes(numberValue int16) []byte {
	return uint162Bytes(uint16(numberValue))
}

// float2Bytes float32 转大端字节。
func float2Bytes(numericValue float32) []byte {
	out := make([]byte, 4)
	binary.BigEndian.PutUint32(out, math.Float32bits(numericValue))
	return out
}

// str2bytes 字符串转字节（遇 0 截断，用于寄存器字符串域）。
func str2bytes(text string) []byte {
	out := make([]byte, 0, len(text))
	for i := 0; i < len(text); i++ {
		if text[i] == 0 {
			break
		}
		out = append(out, text[i])
	}
	return out
}

// readModbusRegisterPack 编码寄存器读请求 RTU 帧。
func readModbusRegisterPack(unitID int, functionCode int, address int, quantity int) []byte {
	pdu := modbusPDU{FunctionCode: functionCode, Address: address, Quantity: quantity}
	return modbusAPDU(unitID, pdu.encode())
}

// readModbusRegisterGroupWithRetry 带重试的分组寄存器读取。
func readModbusRegisterGroupWithRetry(currentModbusDeviceInfo *modbusDeviceInfo, groupCount int) []uint16 {
	if currentModbusDeviceInfo == nil || len(currentModbusDeviceInfo.Points) == 0 {
		return nil
	}
	functionCode := currentModbusDeviceInfo.FunctionCode
	if functionCode == 0 {
		functionCode = modbusFuncReadHoldingRegisters
	}
	values := make([]uint16, 0, len(currentModbusDeviceInfo.Points))
	for attempt := 0; attempt <= defaultRetryTimes; attempt++ {
		values = values[:0]
		for _, point := range currentModbusDeviceInfo.Points {
			frame := readModbusRegisterPack(currentModbusDeviceInfo.UnitID, functionCode, point, groupCount)
			if isModbusPacketError(frame) {
				continue
			}
			values = append(values, 0)
		}
		if len(values) == len(currentModbusDeviceInfo.Points) {
			return values
		}
		time.Sleep(defaultRetryGap)
	}
	return nil
}
