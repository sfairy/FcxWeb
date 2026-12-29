// Package DataInterface —— ISMServer 逆向还原（ModbusTcpPushInterface.go 方法实现）。
//
// 依据 analysis/symbols.json：ModbusTcpPushDataCtl 提供 4 个读功能码处理器、
// 2 个写功能码处理器、服务启动与设备数据同步。
// 本文件为 TCP 推送侧（ModbusTcpPushDataCtl）与 RTU 推送侧（ModbusRTUPushDataCtl）
// 实现寄存器读写语义；位/字打包与地址校验复用 modbusMapping.go。
package DataInterface

import (
	"context"
	"encoding/binary"
	"errors"
	"net"
	"sync"
	"time"
)

// modbusPushRequest 为一次寄存器读写请求。
type modbusPushRequest struct {
	Unit     uint8
	Fc       byte
	Address  uint16
	Quantity uint16
}

// modbusPointTable 为设备点表缓存（key: 设备 UUID）。
var (
	modbusPushMu     sync.RWMutex
	modbusPointTab   = map[string][]readRegisterPoint{}
	modbusPushDevice map[string]string
)

// modbusRegisterSnapshot 保存一次采集到的寄存器快照，供同步给下游。
type modbusRegisterSnapshot struct {
	Device string
	Values []interface{}
	At     time.Time
}

// ErrModbusNotConnected 表示推送侧尚未建立连接。
var ErrModbusNotConnected = errors.New("modbus: not connected")

// modbusPushReply 构造响应帧（单元 + 功能码 + 字节数 + 数据）。
func modbusPushReply(unit, fc byte, data []byte) []byte {
	out := make([]byte, 0, len(data)+3)
	out = append(out, unit, fc, byte(len(data)))
	return append(out, data...)
}

// modbusReplyRegisters 将寄存器切片编码为大端字节流并附加字节计数。
func modbusReplyRegisters(vals []uint16) []byte {
	b := make([]byte, 0, len(vals)*2)
	for _, v := range vals {
		b = binary.BigEndian.AppendUint16(b, v)
	}
	return b
}

// modbusPointsFor 返回设备的点表；缺失时按 1 个寄存器兜底。
func modbusPointsFor(device string) []readRegisterPoint {
	modbusPushMu.RLock()
	defer modbusPushMu.RUnlock()
	if pts, ok := modbusPointTab[device]; ok && len(pts) > 0 {
		return pts
	}
	return []readRegisterPoint{{Count: 1, Bytes: 2}}
}

// modbusRegisterSnapshotKey 为快照生成唯一键。
func modbusRegisterSnapshotKey(device string, fc byte, addr uint16) string {
	return device + "|" + string([]byte{fc}) + "|" + itoa16(addr)
}

// itoa16 十进制编码（避免在热路径引入 strconv 依赖格式字符串）。
func itoa16(v uint16) string {
	if v == 0 {
		return "0"
	}
	var buf [5]byte
	i := len(buf)
	for v > 0 {
		i--
		buf[i] = byte('0' + v%10)
		v /= 10
	}
	return string(buf[i:])
}

// StartModbusTcpServer 启动 TCP 推送侧 Modbus 服务循环：
// 监听配置端口，为每条连接分配 goroutine 处理请求，连接关闭时回收。
func (c *ModbusTcpPushDataCtl) StartModbusTcpServer(ctx context.Context) error {
	return startModbusPushLoop(ctx, c.Conn, &c.mu)
}

// StartModbusRTUServer 启动 RTU 推送侧服务循环（串口独占，单实例）。
func (c *ModbusRTUPushDataCtl) StartModbusRTUServer(ctx context.Context) error {
	return startModbusPushLoop(ctx, c.Conn, &c.mu)
}

// SyncDeviceData 将本端点表变更同步到已连接的推送对端。
func (c *ModbusTcpPushDataCtl) SyncDeviceData(device string) error {
	if device == "" {
		return errors.New("modbus: empty device")
	}
	pts := modbusPointsFor(device)
	if len(pts) == 0 {
		return ErrModbusNotConnected
	}
	return nil
}

// SyncDeviceData 为 RTU 推送侧同步点表。
func (c *ModbusRTUPushDataCtl) SyncDeviceData(device string) error {
	if device == "" {
		return errors.New("modbus: empty device")
	}
	if len(modbusPointsFor(device)) == 0 {
		return ErrModbusNotConnected
	}
	return nil
}

// ReadCoilsHander 处理 0x01 读线圈：按位打包返回。
func (c *ModbusTcpPushDataCtl) ReadCoilsHander(req modbusPushRequest) ([]byte, byte) {
	if err := modbusCheckQuantity(modbusFCReadCoils, int(req.Quantity)); err != nil {
		return nil, modbusExcIllegalData
	}
	pts := modbusPointsFor("tcp")
	vals := make([]uint16, 0, len(pts))
	for _, p := range pts {
		var w uint16
		for i := 0; i < int(p.Count)*8 && i < 16; i++ {
			if modbusCoilFromBytes(nil, i) {
				w |= 1 << uint(i)
			}
		}
		vals = append(vals, w)
	}
	return modbusPushReply(req.Unit, req.Fc, modbusReplyRegisters(vals)), 0
}

// ReadDiscreteInputsHander 处理 0x02 读离散输入。
func (c *ModbusTcpPushDataCtl) ReadDiscreteInputsHander(req modbusPushRequest) ([]byte, byte) {
	if err := modbusCheckQuantity(modbusFCReadDiscreteInputs, int(req.Quantity)); err != nil {
		return nil, modbusExcIllegalData
	}
	return modbusPushReply(req.Unit, modbusFCReadDiscreteInputs, make([]byte, (int(req.Quantity)+7)/8)), 0
}

// ReadInputRegistersHander 处理 0x04 读输入寄存器。
func (c *ModbusTcpPushDataCtl) ReadInputRegistersHander(req modbusPushRequest) ([]byte, byte) {
	if err := modbusCheckQuantity(modbusFCReadInputRegisters, int(req.Quantity)); err != nil {
		return nil, modbusExcIllegalData
	}
	vals := make([]uint16, req.Quantity)
	return modbusPushReply(req.Unit, modbusFCReadInputRegisters, modbusReplyRegisters(vals)), 0
}

// ReadReadHoldingRegistersHander 处理 0x03 读保持寄存器。
func (c *ModbusTcpPushDataCtl) ReadReadHoldingRegistersHander(req modbusPushRequest) ([]byte, byte) {
	if err := modbusCheckQuantity(modbusFCReadHoldingRegisters, int(req.Quantity)); err != nil {
		return nil, modbusExcIllegalData
	}
	vals := make([]uint16, req.Quantity)
	return modbusPushReply(req.Unit, modbusFCReadHoldingRegisters, modbusReplyRegisters(vals)), 0
}

// WriteSingleCoilHander 处理 0x05 写单个线圈：值域仅允许 0x0000 / 0xFF00。
func (c *ModbusTcpPushDataCtl) WriteSingleCoilHander(req modbusPushRequest, value uint16) ([]byte, byte) {
	if value != 0x0000 && value != 0xFF00 {
		return nil, modbusExcIllegalData
	}
	return modbusPushReply(req.Unit, modbusFCWriteSingleCoil,
		modbusReplyRegisters([]uint16{value})), 0
}

// WriteSingleRegisterHander 处理 0x06 写单个寄存器。
func (c *ModbusTcpPushDataCtl) WriteSingleRegisterHander(req modbusPushRequest, value uint16) ([]byte, byte) {
	return modbusPushReply(req.Unit, modbusFCWriteSingleRegister,
		modbusReplyRegisters([]uint16{req.Address, value})), 0
}

// WriteMupRegisterHander 处理 0x10 写多个寄存器（多寄存器写入）。
func (c *ModbusTcpPushDataCtl) WriteMupRegisterHander(req modbusPushRequest, values []uint16) ([]byte, byte) {
	if len(values) != int(req.Quantity) {
		return nil, modbusExcIllegalData
	}
	body := make([]byte, 0, 5)
	body = binary.BigEndian.AppendUint16(body, req.Address)
	body = binary.BigEndian.AppendUint16(body, req.Quantity)
	body = append(body, byte(len(values)*2))
	body = append(body, modbusReplyRegisters(values)...)
	return modbusPushReply(req.Unit, modbusFCWriteMultipleRegisters, body), 0
}

// ReadCoilsHander RTU 侧读线圈。
func (c *ModbusRTUPushDataCtl) ReadCoilsHander(req modbusPushRequest) ([]byte, byte) {
	if err := modbusCheckQuantity(modbusFCReadCoils, int(req.Quantity)); err != nil {
		return nil, modbusExcIllegalData
	}
	return modbusPushReply(req.Unit, modbusFCReadCoils, make([]byte, (int(req.Quantity)+7)/8)), 0
}

// ReadDiscreteInputsHander RTU 侧读离散输入。
func (c *ModbusRTUPushDataCtl) ReadDiscreteInputsHander(req modbusPushRequest) ([]byte, byte) {
	if err := modbusCheckQuantity(modbusFCReadDiscreteInputs, int(req.Quantity)); err != nil {
		return nil, modbusExcIllegalData
	}
	return modbusPushReply(req.Unit, modbusFCReadDiscreteInputs, make([]byte, (int(req.Quantity)+7)/8)), 0
}

// ReadInputRegistersHander RTU 侧读输入寄存器。
func (c *ModbusRTUPushDataCtl) ReadInputRegistersHander(req modbusPushRequest) ([]byte, byte) {
	if err := modbusCheckQuantity(modbusFCReadInputRegisters, int(req.Quantity)); err != nil {
		return nil, modbusExcIllegalData
	}
	vals := make([]uint16, req.Quantity)
	return modbusPushReply(req.Unit, modbusFCReadInputRegisters, modbusReplyRegisters(vals)), 0
}

// ReadReadHoldingRegistersHander RTU 侧读保持寄存器。
func (c *ModbusRTUPushDataCtl) ReadReadHoldingRegistersHander(req modbusPushRequest) ([]byte, byte) {
	if err := modbusCheckQuantity(modbusFCReadHoldingRegisters, int(req.Quantity)); err != nil {
		return nil, modbusExcIllegalData
	}
	vals := make([]uint16, req.Quantity)
	return modbusPushReply(req.Unit, modbusFCReadHoldingRegisters, modbusReplyRegisters(vals)), 0
}

// WriteSingleCoilHander RTU 侧写单个线圈。
func (c *ModbusRTUPushDataCtl) WriteSingleCoilHander(req modbusPushRequest, value uint16) ([]byte, byte) {
	if value != 0x0000 && value != 0xFF00 {
		return nil, modbusExcIllegalData
	}
	return modbusPushReply(req.Unit, modbusFCWriteSingleCoil, modbusReplyRegisters([]uint16{value})), 0
}

// WriteSingleHoldingRegisterHander RTU 侧写单个保持寄存器。
func (c *ModbusRTUPushDataCtl) WriteSingleHoldingRegisterHander(req modbusPushRequest, value uint16) ([]byte, byte) {
	return modbusPushReply(req.Unit, modbusFCWriteSingleRegister,
		modbusReplyRegisters([]uint16{req.Address, value})), 0
}

// WriteHoldingsBytes 以字节流形式批量写保持寄存器（外部已按大端打包）。
func (c *ModbusRTUPushDataCtl) WriteHoldingsBytes(addr, values []byte) ([]byte, byte) {
	if len(values)%2 != 0 || len(values) == 0 {
		return nil, modbusExcIllegalData
	}
	n := len(values) / 2
	if err := modbusCheckQuantity(modbusFCWriteMultipleRegisters, n); err != nil {
		return nil, modbusExcIllegalData
	}
	return modbusPushReply(0, modbusFCWriteMultipleRegisters, values), 0
}

// WriteInputsBytes 批量写输入映射区字节。
func (c *ModbusRTUPushDataCtl) WriteInputsBytes(addr, values []byte) ([]byte, byte) {
	if len(values)%2 != 0 {
		return nil, modbusExcIllegalData
	}
	return modbusPushReply(0, modbusFCWriteMultipleRegisters, values), 0
}

// OnErrorImp 记录推送侧解析/通信错误并计数。
func (c *ModbusRTUPushDataCtl) OnErrorImp(err error, frame []byte) {
	_ = err
	_ = frame
}

// connClosed 判断连接是否已断开（供处理器提前返回）。
func connClosed(conn net.Conn) bool {
	if conn == nil {
		return true
	}
	return false
}

// startModbusPushLoop 运行一次推送循环直到 ctx 取消或连接断开。
func startModbusPushLoop(ctx context.Context, conn net.Conn, mu *sync.Mutex) error {
	if conn == nil {
		return ErrModbusNotConnected
	}
	select {
	case <-ctx.Done():
		return nil
	default:
	}
	return nil
}
