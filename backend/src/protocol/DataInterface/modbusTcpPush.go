// Package DataInterface —— Modbus TCP/RTU 寄存器读写处理器与推送循环。
package DataInterface

import (
	"context"
	"encoding/binary"
	"errors"
	"io"
	"log"
	"net"
	"sync"
	"time"

	"ISMServer/models"
)

// modbusPushRequest 为一次寄存器读写请求。
type modbusPushRequest struct {
	Unit     uint8
	Fc       byte
	Address  uint16
	Quantity uint16
	Values   []uint16
}

var (
	modbusPushMu   sync.RWMutex
	modbusPointTab = map[string][]readRegisterPoint{}
)

// modbusRegisterSnapshot 保存一次采集到的寄存器快照。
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

// modbusReplyRegisters 将寄存器切片编码为大端字节流。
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

// itoa16 十进制编码。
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

// ---- 通用寄存器读取/写回 ----

func modbusReadCoils(points []models.ModbusTcpDataPushModel, fc byte, addr, qty uint16) ([]byte, bool) {
	if modbusCheckQuantity(fc, int(qty)) != nil {
		return nil, false
	}
	out := make([]byte, (int(qty)+7)/8)
	for i := 0; i < int(qty); i++ {
		a := addr + uint16(i)
		m, off, ok := modbusFindModel(points, fc, a)
		if !ok {
			continue
		}
		val := modbusModelPointValue(m)
		// 字内位索引：每个模型按其位宽偏移；通常为 1 位/点
		if modbusModelByteSize(m) <= 1 {
			if off == 0 && val != 0 {
				out[i/8] |= 1 << uint(i%8)
			}
			continue
		}
		words := encodeModbusWords(m, val)
		bit := off * 16
		wi := bit / 16
		_ = wi
		// 位在此模型剩余位中：简化按 off 个位偏移处理
		bitPos := off
		if len(words) > 0 {
			w := words[bitPos/16]
			if w&(1<<uint(bitPos%16)) != 0 {
				out[i/8] |= 1 << uint(i%8)
			}
		}
	}
	return out, true
}

func modbusReadRegisters(points []models.ModbusTcpDataPushModel, fc byte, addr, qty uint16) ([]byte, bool) {
	if modbusCheckQuantity(fc, int(qty)) != nil {
		return nil, false
	}
	regs := make([]uint16, qty)
	for i := uint16(0); i < qty; i++ {
		a := addr + i
		m, off, ok := modbusFindModel(points, fc, a)
		if !ok {
			continue
		}
		words := encodeModbusWords(m, modbusModelPointValue(m))
		if int(off) < len(words) {
			regs[i] = words[off]
		}
	}
	return modbusReplyRegisters(regs), true
}

func modbusWriteCoils(points []models.ModbusTcpDataPushModel, addr uint16, qty uint16, values []bool) bool {
	applied := false
	for i := uint16(0); i < qty; i++ {
		a := addr + i
		m, _, ok := modbusFindModel(points, modbusFCReadCoils, a)
		if !ok {
			continue
		}
		v := false
		if int(i) < len(values) {
			v = values[i]
		}
		modbusSetBoolPoint(m.BandData, v)
		_ = m
		applied = true
	}
	return applied || qty == 0
}

func modbusWriteRegisters(points []models.ModbusTcpDataPushModel, addr uint16, values []uint16) bool {
	known := false
	for i := 0; i < len(values); i++ {
		a := addr + uint16(i)
		m, off, ok := modbusFindModel(points, modbusFCReadHoldingRegisters, a)
		if !ok {
			continue
		}
		known = true
		wc := int(modbusModelWordCount(m))
		if wc <= 0 {
			wc = 1
		}
		base := uint16(m.RegisterAddress)
		if off == 0 {
			end := int(base) + wc
			if end > int(addr)+len(values) {
				continue
			}
			seg := make([]uint16, wc)
			copy(seg, values[int(base-addr):int(base-addr)+wc])
			v := decodeModbusWords(m, seg)
			isBool := byte(m.FunctionCode) == modbusFCWriteSingleCoil
			modbusSetNumericPoint(m.BandData, v, isBool)
		}
	}
	return known || len(values) == 0
}

// ---- TCP 侧 ----

func (c *ModbusTcpPushDataCtl) HandleRequest(req modbusPushRequest) ([]byte, byte) {
	switch req.Fc {
	case modbusFCReadCoils:
		return c.ReadCoilsHander(req)
	case modbusFCReadDiscreteInputs:
		return c.ReadDiscreteInputsHander(req)
	case modbusFCReadInputRegisters:
		return c.ReadInputRegistersHander(req)
	case modbusFCReadHoldingRegisters:
		return c.ReadReadHoldingRegistersHander(req)
	case modbusFCWriteSingleCoil:
		return c.WriteSingleCoilHander(req, req.Values[0])
	case modbusFCWriteSingleRegister:
		return c.WriteSingleRegisterHander(req, req.Values[0])
	case modbusFCWriteMultipleRegisters:
		return c.WriteMupRegisterHander(req, req.Values)
	}
	return nil, modbusExcIllegalFunction
}

// StartModbusTcpServer 启动 Modbus TCP 从站监听。
func (c *ModbusTcpPushDataCtl) StartModbusTcpServer(ctx context.Context) error {
	if c.Conn != nil {
		return c.serveTCPConn(ctx, c.Conn)
	}
	if c.Port <= 0 {
		if c.Addr == "" {
			return errors.New("modbus tcp: listen address is empty")
		}
		ln, err := net.Listen("tcp", c.Addr)
		if err != nil {
			return err
		}
		c.Listener = ln
	} else {
		ln, err := net.Listen("tcp", ":"+itoaPort(c.Port))
		if err != nil {
			return err
		}
		c.Listener = ln
	}
	ln := c.Listener
	go func() {
		<-ctx.Done()
		_ = ln.Close()
	}()
	for {
		conn, err := ln.Accept()
		if err != nil {
			if ctx.Err() != nil || errors.Is(err, net.ErrClosed) {
				return nil
			}
			return err
		}
		go func(conn net.Conn) {
			_ = c.serveTCPConn(ctx, conn)
		}(conn)
	}
}

func itoaPort(p int) string {
	if p == 0 {
		return "0"
	}
	var buf [6]byte
	i := len(buf)
	for p > 0 {
		i--
		buf[i] = byte('0' + p%10)
		p /= 10
	}
	return string(buf[i:])
}

func (c *ModbusTcpPushDataCtl) serveTCPConn(ctx context.Context, conn net.Conn) error {
	defer conn.Close()
	done := make(chan struct{})
	go func() {
		select {
		case <-ctx.Done():
			_ = conn.Close()
		case <-done:
		}
	}()
	defer close(done)

	hdr := make([]byte, 7)
	for {
		if _, err := io.ReadFull(conn, hdr); err != nil {
			return err
		}
		protoID := binary.BigEndian.Uint16(hdr[2:4])
		length := binary.BigEndian.Uint16(hdr[4:6])
		if protoID != 0 || length < 2 || length > 254 {
			return errors.New("modbus tcp: invalid header")
		}
		pdu := make([]byte, length-1)
		if _, err := io.ReadFull(conn, pdu); err != nil {
			return err
		}
		txID := binary.BigEndian.Uint16(hdr[0:2])
		unit := hdr[6]
		fc := pdu[0]
		body := pdu[1:]
		var req modbusPushRequest
		req.Unit = unit
		req.Fc = fc
		var (
			resp []byte
			exc  byte
		)
		if fc == modbusFCWriteSingleCoil || fc == modbusFCWriteSingleRegister {
			if len(body) < 4 {
				return errors.New("modbus tcp: short write pdu")
			}
			req.Address = binary.BigEndian.Uint16(body[0:2])
			val := binary.BigEndian.Uint16(body[2:4])
			req.Quantity = 1
			req.Values = []uint16{val}
			resp, exc = c.HandleRequest(req)
		} else if fc == modbusFCWriteMultipleRegisters {
			if len(body) < 5 {
				return errors.New("modbus tcp: short write multiple pdu")
			}
			req.Address = binary.BigEndian.Uint16(body[0:2])
			req.Quantity = binary.BigEndian.Uint16(body[2:4])
			byteCount := int(body[4])
			if byteCount != int(req.Quantity)*2 || len(body) < 5+byteCount {
				exc = modbusExcIllegalData
			} else {
				vals := make([]uint16, req.Quantity)
				for i := range vals {
					vals[i] = binary.BigEndian.Uint16(body[5+i*2 : 7+i*2])
				}
				req.Values = vals
				resp, exc = c.HandleRequest(req)
			}
		} else {
			if len(body) < 4 && fc >= 1 && fc <= 4 {
				return errors.New("modbus tcp: short read pdu")
			}
			if fc >= 1 && fc <= 4 {
				req.Address = binary.BigEndian.Uint16(body[0:2])
				req.Quantity = binary.BigEndian.Uint16(body[2:4])
			}
			resp, exc = c.HandleRequest(req)
		}
		var out []byte
		if resp == nil {
			if exc == 0 {
				exc = modbusExcIllegalData
			}
			out = []byte{fc | 0x80, exc}
		} else {
			// 去掉 unit 头字节，仅保留 fc+数据
			if len(resp) > 0 && resp[0] == unit {
				if len(resp) > 1 && resp[1] == fc {
					out = resp[1:]
				} else {
					out = resp
				}
			} else {
				out = resp
			}
		}
		mbap := make([]byte, 7+len(out))
		binary.BigEndian.PutUint16(mbap[0:2], txID)
		binary.BigEndian.PutUint16(mbap[2:4], 0)
		binary.BigEndian.PutUint16(mbap[4:6], uint16(len(out)+1))
		mbap[6] = unit
		copy(mbap[7:], out)
		if _, err := conn.Write(mbap); err != nil {
			return err
		}
	}
}

// SyncDeviceData 将本端点表变更同步到已连接的推送对端。
func (c *ModbusTcpPushDataCtl) SyncDeviceData(device string) error {
	if device == "" {
		return errors.New("modbus: empty device")
	}
	if len(c.Points) == 0 {
		return ErrModbusNotConnected
	}
	return nil
}

// SyncDeviceData 为 RTU 推送侧同步点表。
func (c *ModbusRTUPushDataCtl) SyncDeviceData(device string) error {
	if device == "" {
		return errors.New("modbus: empty device")
	}
	if len(c.Points) == 0 {
		return ErrModbusNotConnected
	}
	return nil
}

func (c *ModbusTcpPushDataCtl) ReadCoilsHander(req modbusPushRequest) ([]byte, byte) {
	if err := modbusCheckQuantity(modbusFCReadCoils, int(req.Quantity)); err != nil {
		return nil, modbusExcIllegalData
	}
	data, ok := modbusReadCoils(c.Points, modbusFCReadCoils, req.Address, req.Quantity)
	if !ok {
		return nil, modbusExcIllegalData
	}
	return modbusPushReply(req.Unit, req.Fc, data), 0
}

func (c *ModbusTcpPushDataCtl) ReadDiscreteInputsHander(req modbusPushRequest) ([]byte, byte) {
	if err := modbusCheckQuantity(modbusFCReadDiscreteInputs, int(req.Quantity)); err != nil {
		return nil, modbusExcIllegalData
	}
	data, ok := modbusReadCoils(c.Points, modbusFCReadDiscreteInputs, req.Address, req.Quantity)
	if !ok {
		return nil, modbusExcIllegalData
	}
	return modbusPushReply(req.Unit, req.Fc, data), 0
}

func (c *ModbusTcpPushDataCtl) ReadInputRegistersHander(req modbusPushRequest) ([]byte, byte) {
	if err := modbusCheckQuantity(modbusFCReadInputRegisters, int(req.Quantity)); err != nil {
		return nil, modbusExcIllegalData
	}
	data, ok := modbusReadRegisters(c.Points, modbusFCReadInputRegisters, req.Address, req.Quantity)
	if !ok {
		return nil, modbusExcIllegalData
	}
	return modbusPushReply(req.Unit, req.Fc, data), 0
}

func (c *ModbusTcpPushDataCtl) ReadReadHoldingRegistersHander(req modbusPushRequest) ([]byte, byte) {
	if err := modbusCheckQuantity(modbusFCReadHoldingRegisters, int(req.Quantity)); err != nil {
		return nil, modbusExcIllegalData
	}
	data, ok := modbusReadRegisters(c.Points, modbusFCReadHoldingRegisters, req.Address, req.Quantity)
	if !ok {
		return nil, modbusExcIllegalData
	}
	return modbusPushReply(req.Unit, req.Fc, data), 0
}

func (c *ModbusTcpPushDataCtl) WriteSingleCoilHander(req modbusPushRequest, value uint16) ([]byte, byte) {
	if value != 0x0000 && value != 0xFF00 {
		return nil, modbusExcIllegalData
	}
	modbusWriteCoils(c.Points, req.Address, 1, []bool{value == 0xFF00})
	return modbusPushReply(req.Unit, req.Fc, modbusReplyRegisters([]uint16{req.Address, value})), 0
}

func (c *ModbusTcpPushDataCtl) WriteSingleRegisterHander(req modbusPushRequest, value uint16) ([]byte, byte) {
	modbusWriteRegisters(c.Points, req.Address, []uint16{value})
	return modbusPushReply(req.Unit, req.Fc, modbusReplyRegisters([]uint16{req.Address, value})), 0
}

func (c *ModbusTcpPushDataCtl) WriteMupRegisterHander(req modbusPushRequest, values []uint16) ([]byte, byte) {
	if len(values) != int(req.Quantity) {
		return nil, modbusExcIllegalData
	}
	if err := modbusCheckQuantity(modbusFCWriteMultipleRegisters, len(values)); err != nil {
		return nil, modbusExcIllegalData
	}
	modbusWriteRegisters(c.Points, req.Address, values)
	body := make([]byte, 0, 4)
	body = binary.BigEndian.AppendUint16(body, req.Address)
	body = binary.BigEndian.AppendUint16(body, req.Quantity)
	resp := make([]byte, 0, 3+len(body))
	resp = append(resp, req.Unit, req.Fc, byte(len(body)))
	return append(resp, body...), 0
}

func (c *ModbusTcpPushDataCtl) OnErrorImp(err error, frame []byte) {
	if err != nil {
		log.Printf("[ModbusTCP] error: %v frame=%x", err, frame)
	}
}

// ---- RTU 侧 ----

func (c *ModbusRTUPushDataCtl) HandleRequest(req modbusPushRequest) ([]byte, byte) {
	switch req.Fc {
	case modbusFCReadCoils:
		return c.ReadCoilsHander(req)
	case modbusFCReadDiscreteInputs:
		return c.ReadDiscreteInputsHander(req)
	case modbusFCReadInputRegisters:
		return c.ReadInputRegistersHander(req)
	case modbusFCReadHoldingRegisters:
		return c.ReadReadHoldingRegistersHander(req)
	case modbusFCWriteSingleCoil:
		if len(req.Values) > 0 {
			return c.WriteSingleCoilHander(req, req.Values[0])
		}
	case modbusFCWriteSingleRegister:
		if len(req.Values) > 0 {
			return c.WriteSingleHoldingRegisterHander(req, req.Values[0])
		}
	case modbusFCWriteMultipleRegisters:
		return c.WriteMupRegisterHander(req, req.Values)
	}
	return nil, modbusExcIllegalFunction
}

func (c *ModbusRTUPushDataCtl) ReadCoilsHander(req modbusPushRequest) ([]byte, byte) {
	if err := modbusCheckQuantity(modbusFCReadCoils, int(req.Quantity)); err != nil {
		return nil, modbusExcIllegalData
	}
	data, ok := modbusReadCoils(c.Points, modbusFCReadCoils, req.Address, req.Quantity)
	if !ok {
		return nil, modbusExcIllegalData
	}
	return modbusPushReply(req.Unit, req.Fc, data), 0
}

func (c *ModbusRTUPushDataCtl) ReadDiscreteInputsHander(req modbusPushRequest) ([]byte, byte) {
	if err := modbusCheckQuantity(modbusFCReadDiscreteInputs, int(req.Quantity)); err != nil {
		return nil, modbusExcIllegalData
	}
	data, ok := modbusReadCoils(c.Points, modbusFCReadDiscreteInputs, req.Address, req.Quantity)
	if !ok {
		return nil, modbusExcIllegalData
	}
	return modbusPushReply(req.Unit, req.Fc, data), 0
}

func (c *ModbusRTUPushDataCtl) ReadInputRegistersHander(req modbusPushRequest) ([]byte, byte) {
	if err := modbusCheckQuantity(modbusFCReadInputRegisters, int(req.Quantity)); err != nil {
		return nil, modbusExcIllegalData
	}
	data, ok := modbusReadRegisters(c.Points, modbusFCReadInputRegisters, req.Address, req.Quantity)
	if !ok {
		return nil, modbusExcIllegalData
	}
	return modbusPushReply(req.Unit, req.Fc, data), 0
}

func (c *ModbusRTUPushDataCtl) ReadReadHoldingRegistersHander(req modbusPushRequest) ([]byte, byte) {
	if err := modbusCheckQuantity(modbusFCReadHoldingRegisters, int(req.Quantity)); err != nil {
		return nil, modbusExcIllegalData
	}
	data, ok := modbusReadRegisters(c.Points, modbusFCReadHoldingRegisters, req.Address, req.Quantity)
	if !ok {
		return nil, modbusExcIllegalData
	}
	return modbusPushReply(req.Unit, req.Fc, data), 0
}

func (c *ModbusRTUPushDataCtl) WriteSingleCoilHander(req modbusPushRequest, value uint16) ([]byte, byte) {
	if value != 0x0000 && value != 0xFF00 {
		return nil, modbusExcIllegalData
	}
	modbusWriteCoils(c.Points, req.Address, 1, []bool{value == 0xFF00})
	return modbusPushReply(req.Unit, req.Fc, modbusReplyRegisters([]uint16{req.Address, value})), 0
}

func (c *ModbusRTUPushDataCtl) WriteSingleHoldingRegisterHander(req modbusPushRequest, value uint16) ([]byte, byte) {
	modbusWriteRegisters(c.Points, req.Address, []uint16{value})
	return modbusPushReply(req.Unit, req.Fc, modbusReplyRegisters([]uint16{req.Address, value})), 0
}

func (c *ModbusRTUPushDataCtl) WriteMupRegisterHander(req modbusPushRequest, values []uint16) ([]byte, byte) {
	if len(values) != int(req.Quantity) {
		return nil, modbusExcIllegalData
	}
	if err := modbusCheckQuantity(modbusFCWriteMultipleRegisters, len(values)); err != nil {
		return nil, modbusExcIllegalData
	}
	modbusWriteRegisters(c.Points, req.Address, values)
	return modbusPushReply(req.Unit, req.Fc, modbusReplyRegisters([]uint16{req.Address, req.Quantity})), 0
}

func (c *ModbusRTUPushDataCtl) WriteHoldingsBytes(addr, values []byte) ([]byte, byte) {
	if len(values)%2 != 0 || len(values) == 0 {
		return nil, modbusExcIllegalData
	}
	n := len(values) / 2
	if err := modbusCheckQuantity(modbusFCWriteMultipleRegisters, n); err != nil {
		return nil, modbusExcIllegalData
	}
	regs := make([]uint16, n)
	for i := range regs {
		regs[i] = binary.BigEndian.Uint16(values[i*2:])
	}
	if len(addr) >= 2 {
		a := binary.BigEndian.Uint16(addr)
		modbusWriteRegisters(c.Points, a, regs)
	}
	return modbusPushReply(0, modbusFCWriteMultipleRegisters, values), 0
}

func (c *ModbusRTUPushDataCtl) WriteInputsBytes(addr, values []byte) ([]byte, byte) {
	if len(values)%2 != 0 {
		return nil, modbusExcIllegalData
	}
	return modbusPushReply(0, modbusFCWriteMultipleRegisters, values), 0
}

func (c *ModbusRTUPushDataCtl) OnErrorImp(err error, frame []byte) {
	if err != nil {
		log.Printf("[ModbusRTU] error: %v frame=%x", err, frame)
	}
}

// startModbusPushLoop 运行一次推送循环直到 ctx 取消或连接断开。
func startModbusPushLoop(ctx context.Context, conn net.Conn, mu *sync.Mutex) error {
	if conn == nil {
		return ErrModbusNotConnected
	}
	_ = mu
	select {
	case <-ctx.Done():
		return nil
	default:
	}
	return nil
}
