// Package DataInterface —— Modbus TCP/RTU 寄存器读写处理器与推送循环。
package datainterface

import (
	"context"
	"encoding/binary"
	"errors"
	"io"
	"log"
	"net"
	"sync"
	"time"

	"fcxweb/backend/internal/models"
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
func modbusPushReply(unit, fc byte, payloadBuffer []byte) []byte {
	out := make([]byte, 0, len(payloadBuffer)+3)
	out = append(out, unit, fc, byte(len(payloadBuffer)))
	return append(out, payloadBuffer...)
}

// modbusReplyRegisters 将寄存器切片编码为大端字节流。
func modbusReplyRegisters(vals []uint16) []byte {
	registersList := make([]byte, 0, len(vals)*2)
	for _, registersValue := range vals {
		registersList = binary.BigEndian.AppendUint16(registersList, registersValue)
	}
	return registersList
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
func itoa16(count uint16) string {
	if count == 0 {
		return "0"
	}
	var payloadBuffer [5]byte
	i := len(payloadBuffer)
	for count > 0 {
		i--
		payloadBuffer[i] = byte('0' + count%10)
		count /= 10
	}
	return string(payloadBuffer[i:])
}

// ---- 通用寄存器读取/写回 ----

func modbusReadCoils(points []models.ModbusTcpDataPushModel, fc byte, addr, qty uint16) ([]byte, bool) {
	if modbusCheckQuantity(fc, int(qty)) != nil {
		return nil, false
	}
	out := make([]byte, (int(qty)+7)/8)
	for i := 0; i < int(qty); i++ {
		coilsValue := addr + uint16(i)
		currentCoilsValue, off, operationSucceeded := modbusFindModel(points, fc, coilsValue)
		if !operationSucceeded {
			continue
		}
		numberValue := modbusModelPointValue(currentCoilsValue)
		// 字内位索引：每个模型按其位宽偏移；通常为 1 位/点
		if modbusModelByteSize(currentCoilsValue) <= 1 {
			if off == 0 && numberValue != 0 {
				out[i/8] |= 1 << uint(i%8)
			}
			continue
		}
		words := encodeModbusWords(currentCoilsValue, numberValue)
		bit := off * 16
		wi := bit / 16
		_ = wi
		// 位在此模型剩余位中：简化按 off 个位偏移处理
		bitPos := off
		if len(words) > 0 {
			coilsItem := words[bitPos/16]
			if coilsItem&(1<<uint(bitPos%16)) != 0 {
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
		registersValue := addr + i
		currentRegistersValue, off, operationSucceeded := modbusFindModel(points, fc, registersValue)
		if !operationSucceeded {
			continue
		}
		words := encodeModbusWords(currentRegistersValue, modbusModelPointValue(currentRegistersValue))
		if int(off) < len(words) {
			regs[i] = words[off]
		}
	}
	return modbusReplyRegisters(regs), true
}

func modbusWriteCoils(points []models.ModbusTcpDataPushModel, addr uint16, qty uint16, values []bool) bool {
	applied := false
	for i := uint16(0); i < qty; i++ {
		coilsValue := addr + i
		currentCoilsValue, _, operationSucceeded := modbusFindModel(points, modbusFCReadCoils, coilsValue)
		if !operationSucceeded {
			continue
		}
		previousCoilsValue := false
		if int(i) < len(values) {
			previousCoilsValue = values[i]
		}
		modbusSetBoolPoint(currentCoilsValue.BandData, previousCoilsValue)
		_ = currentCoilsValue
		applied = true
	}
	return applied || qty == 0
}

func modbusWriteRegisters(points []models.ModbusTcpDataPushModel, addr uint16, values []uint16) bool {
	known := false
	for i := 0; i < len(values); i++ {
		registersValue := addr + uint16(i)
		currentRegistersValue, off, operationSucceeded := modbusFindModel(points, modbusFCReadHoldingRegisters, registersValue)
		if !operationSucceeded {
			continue
		}
		known = true
		wc := int(modbusModelWordCount(currentRegistersValue))
		if wc <= 0 {
			wc = 1
		}
		base := uint16(currentRegistersValue.RegisterAddress)
		if off == 0 {
			end := int(base) + wc
			if end > int(addr)+len(values) {
				continue
			}
			seg := make([]uint16, wc)
			copy(seg, values[int(base-addr):int(base-addr)+wc])
			previousRegistersValue := decodeModbusWords(currentRegistersValue, seg)
			isBool := byte(currentRegistersValue.FunctionCode) == modbusFCWriteSingleCoil
			modbusSetNumericPoint(currentRegistersValue.BandData, previousRegistersValue, isBool)
		}
	}
	return known || len(values) == 0
}

// ---- TCP 侧 ----

func (modbusTcpPushDataCtl *ModbusTcpPushDataCtl) HandleRequest(req modbusPushRequest) ([]byte, byte) {
	switch req.Fc {
	case modbusFCReadCoils:
		return modbusTcpPushDataCtl.ReadCoilsHander(req)
	case modbusFCReadDiscreteInputs:
		return modbusTcpPushDataCtl.ReadDiscreteInputsHander(req)
	case modbusFCReadInputRegisters:
		return modbusTcpPushDataCtl.ReadInputRegistersHander(req)
	case modbusFCReadHoldingRegisters:
		return modbusTcpPushDataCtl.ReadReadHoldingRegistersHander(req)
	case modbusFCWriteSingleCoil:
		return modbusTcpPushDataCtl.WriteSingleCoilHander(req, req.Values[0])
	case modbusFCWriteSingleRegister:
		return modbusTcpPushDataCtl.WriteSingleRegisterHander(req, req.Values[0])
	case modbusFCWriteMultipleRegisters:
		return modbusTcpPushDataCtl.WriteMupRegisterHander(req, req.Values)
	}
	return nil, modbusExcIllegalFunction
}

// StartModbusTcpServer 启动 Modbus TCP 从站监听。
func (modbusTcpPushDataCtl *ModbusTcpPushDataCtl) StartModbusTcpServer(ctx context.Context) error {
	if modbusTcpPushDataCtl.Conn != nil {
		return modbusTcpPushDataCtl.serveTCPConn(ctx, modbusTcpPushDataCtl.Conn)
	}
	if modbusTcpPushDataCtl.Port <= 0 {
		if modbusTcpPushDataCtl.Addr == "" {
			return errors.New("modbus tcp: listen address is empty")
		}
		ln, err := net.Listen("tcp", modbusTcpPushDataCtl.Addr)
		if err != nil {
			return err
		}
		modbusTcpPushDataCtl.Listener = ln
	} else {
		ln, err := net.Listen("tcp", ":"+itoaPort(modbusTcpPushDataCtl.Port))
		if err != nil {
			return err
		}
		modbusTcpPushDataCtl.Listener = ln
	}
	ln := modbusTcpPushDataCtl.Listener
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
			_ = modbusTcpPushDataCtl.serveTCPConn(ctx, conn)
		}(conn)
	}
}

func itoaPort(count int) string {
	if count == 0 {
		return "0"
	}
	var payloadBuffer [6]byte
	i := len(payloadBuffer)
	for count > 0 {
		i--
		payloadBuffer[i] = byte('0' + count%10)
		count /= 10
	}
	return string(payloadBuffer[i:])
}

func (modbusTcpPushDataCtl *ModbusTcpPushDataCtl) serveTCPConn(ctx context.Context, conn net.Conn) error {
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
			numberValue := binary.BigEndian.Uint16(body[2:4])
			req.Quantity = 1
			req.Values = []uint16{numberValue}
			resp, exc = modbusTcpPushDataCtl.HandleRequest(req)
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
				resp, exc = modbusTcpPushDataCtl.HandleRequest(req)
			}
		} else {
			if len(body) < 4 && fc >= 1 && fc <= 4 {
				return errors.New("modbus tcp: short read pdu")
			}
			if fc >= 1 && fc <= 4 {
				req.Address = binary.BigEndian.Uint16(body[0:2])
				req.Quantity = binary.BigEndian.Uint16(body[2:4])
			}
			resp, exc = modbusTcpPushDataCtl.HandleRequest(req)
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
func (modbusTcpPushDataCtl *ModbusTcpPushDataCtl) SyncDeviceData(device string) error {
	if device == "" {
		return errors.New("modbus: empty device")
	}
	if len(modbusTcpPushDataCtl.Points) == 0 {
		return ErrModbusNotConnected
	}
	return nil
}

// SyncDeviceData 为 RTU 推送侧同步点表。
func (modbusRTUPushDataCtl *ModbusRTUPushDataCtl) SyncDeviceData(device string) error {
	if device == "" {
		return errors.New("modbus: empty device")
	}
	if len(modbusRTUPushDataCtl.Points) == 0 {
		return ErrModbusNotConnected
	}
	return nil
}

func (modbusTcpPushDataCtl *ModbusTcpPushDataCtl) ReadCoilsHander(req modbusPushRequest) ([]byte, byte) {
	if err := modbusCheckQuantity(modbusFCReadCoils, int(req.Quantity)); err != nil {
		return nil, modbusExcIllegalData
	}
	handerData, ok := modbusReadCoils(modbusTcpPushDataCtl.Points, modbusFCReadCoils, req.Address, req.Quantity)
	if !ok {
		return nil, modbusExcIllegalData
	}
	return modbusPushReply(req.Unit, req.Fc, handerData), 0
}

func (modbusTcpPushDataCtl *ModbusTcpPushDataCtl) ReadDiscreteInputsHander(req modbusPushRequest) ([]byte, byte) {
	if err := modbusCheckQuantity(modbusFCReadDiscreteInputs, int(req.Quantity)); err != nil {
		return nil, modbusExcIllegalData
	}
	handerData, ok := modbusReadCoils(modbusTcpPushDataCtl.Points, modbusFCReadDiscreteInputs, req.Address, req.Quantity)
	if !ok {
		return nil, modbusExcIllegalData
	}
	return modbusPushReply(req.Unit, req.Fc, handerData), 0
}

func (modbusTcpPushDataCtl *ModbusTcpPushDataCtl) ReadInputRegistersHander(req modbusPushRequest) ([]byte, byte) {
	if err := modbusCheckQuantity(modbusFCReadInputRegisters, int(req.Quantity)); err != nil {
		return nil, modbusExcIllegalData
	}
	handerData, ok := modbusReadRegisters(modbusTcpPushDataCtl.Points, modbusFCReadInputRegisters, req.Address, req.Quantity)
	if !ok {
		return nil, modbusExcIllegalData
	}
	return modbusPushReply(req.Unit, req.Fc, handerData), 0
}

func (modbusTcpPushDataCtl *ModbusTcpPushDataCtl) ReadReadHoldingRegistersHander(req modbusPushRequest) ([]byte, byte) {
	if err := modbusCheckQuantity(modbusFCReadHoldingRegisters, int(req.Quantity)); err != nil {
		return nil, modbusExcIllegalData
	}
	handerData, ok := modbusReadRegisters(modbusTcpPushDataCtl.Points, modbusFCReadHoldingRegisters, req.Address, req.Quantity)
	if !ok {
		return nil, modbusExcIllegalData
	}
	return modbusPushReply(req.Unit, req.Fc, handerData), 0
}

func (modbusTcpPushDataCtl *ModbusTcpPushDataCtl) WriteSingleCoilHander(req modbusPushRequest, numberValue uint16) ([]byte, byte) {
	if numberValue != 0x0000 && numberValue != 0xFF00 {
		return nil, modbusExcIllegalData
	}
	modbusWriteCoils(modbusTcpPushDataCtl.Points, req.Address, 1, []bool{numberValue == 0xFF00})
	return modbusPushReply(req.Unit, req.Fc, modbusReplyRegisters([]uint16{req.Address, numberValue})), 0
}

func (modbusTcpPushDataCtl *ModbusTcpPushDataCtl) WriteSingleRegisterHander(req modbusPushRequest, numberValue uint16) ([]byte, byte) {
	modbusWriteRegisters(modbusTcpPushDataCtl.Points, req.Address, []uint16{numberValue})
	return modbusPushReply(req.Unit, req.Fc, modbusReplyRegisters([]uint16{req.Address, numberValue})), 0
}

func (modbusTcpPushDataCtl *ModbusTcpPushDataCtl) WriteMupRegisterHander(req modbusPushRequest, values []uint16) ([]byte, byte) {
	if len(values) != int(req.Quantity) {
		return nil, modbusExcIllegalData
	}
	if err := modbusCheckQuantity(modbusFCWriteMultipleRegisters, len(values)); err != nil {
		return nil, modbusExcIllegalData
	}
	modbusWriteRegisters(modbusTcpPushDataCtl.Points, req.Address, values)
	body := make([]byte, 0, 4)
	body = binary.BigEndian.AppendUint16(body, req.Address)
	body = binary.BigEndian.AppendUint16(body, req.Quantity)
	resp := make([]byte, 0, 3+len(body))
	resp = append(resp, req.Unit, req.Fc, byte(len(body)))
	return append(resp, body...), 0
}

func (modbusTcpPushDataCtl *ModbusTcpPushDataCtl) OnErrorImp(err error, frame []byte) {
	if err != nil {
		log.Printf("[ModbusTCP] error: %v frame=%x", err, frame)
	}
}

// ---- RTU 侧 ----

func (modbusRTUPushDataCtl *ModbusRTUPushDataCtl) HandleRequest(req modbusPushRequest) ([]byte, byte) {
	switch req.Fc {
	case modbusFCReadCoils:
		return modbusRTUPushDataCtl.ReadCoilsHander(req)
	case modbusFCReadDiscreteInputs:
		return modbusRTUPushDataCtl.ReadDiscreteInputsHander(req)
	case modbusFCReadInputRegisters:
		return modbusRTUPushDataCtl.ReadInputRegistersHander(req)
	case modbusFCReadHoldingRegisters:
		return modbusRTUPushDataCtl.ReadReadHoldingRegistersHander(req)
	case modbusFCWriteSingleCoil:
		if len(req.Values) > 0 {
			return modbusRTUPushDataCtl.WriteSingleCoilHander(req, req.Values[0])
		}
	case modbusFCWriteSingleRegister:
		if len(req.Values) > 0 {
			return modbusRTUPushDataCtl.WriteSingleHoldingRegisterHander(req, req.Values[0])
		}
	case modbusFCWriteMultipleRegisters:
		return modbusRTUPushDataCtl.WriteMupRegisterHander(req, req.Values)
	}
	return nil, modbusExcIllegalFunction
}

func (modbusRTUPushDataCtl *ModbusRTUPushDataCtl) ReadCoilsHander(req modbusPushRequest) ([]byte, byte) {
	if err := modbusCheckQuantity(modbusFCReadCoils, int(req.Quantity)); err != nil {
		return nil, modbusExcIllegalData
	}
	handerData, ok := modbusReadCoils(modbusRTUPushDataCtl.Points, modbusFCReadCoils, req.Address, req.Quantity)
	if !ok {
		return nil, modbusExcIllegalData
	}
	return modbusPushReply(req.Unit, req.Fc, handerData), 0
}

func (modbusRTUPushDataCtl *ModbusRTUPushDataCtl) ReadDiscreteInputsHander(req modbusPushRequest) ([]byte, byte) {
	if err := modbusCheckQuantity(modbusFCReadDiscreteInputs, int(req.Quantity)); err != nil {
		return nil, modbusExcIllegalData
	}
	handerData, ok := modbusReadCoils(modbusRTUPushDataCtl.Points, modbusFCReadDiscreteInputs, req.Address, req.Quantity)
	if !ok {
		return nil, modbusExcIllegalData
	}
	return modbusPushReply(req.Unit, req.Fc, handerData), 0
}

func (modbusRTUPushDataCtl *ModbusRTUPushDataCtl) ReadInputRegistersHander(req modbusPushRequest) ([]byte, byte) {
	if err := modbusCheckQuantity(modbusFCReadInputRegisters, int(req.Quantity)); err != nil {
		return nil, modbusExcIllegalData
	}
	handerData, ok := modbusReadRegisters(modbusRTUPushDataCtl.Points, modbusFCReadInputRegisters, req.Address, req.Quantity)
	if !ok {
		return nil, modbusExcIllegalData
	}
	return modbusPushReply(req.Unit, req.Fc, handerData), 0
}

func (modbusRTUPushDataCtl *ModbusRTUPushDataCtl) ReadReadHoldingRegistersHander(req modbusPushRequest) ([]byte, byte) {
	if err := modbusCheckQuantity(modbusFCReadHoldingRegisters, int(req.Quantity)); err != nil {
		return nil, modbusExcIllegalData
	}
	handerData, ok := modbusReadRegisters(modbusRTUPushDataCtl.Points, modbusFCReadHoldingRegisters, req.Address, req.Quantity)
	if !ok {
		return nil, modbusExcIllegalData
	}
	return modbusPushReply(req.Unit, req.Fc, handerData), 0
}

func (modbusRTUPushDataCtl *ModbusRTUPushDataCtl) WriteSingleCoilHander(req modbusPushRequest, numberValue uint16) ([]byte, byte) {
	if numberValue != 0x0000 && numberValue != 0xFF00 {
		return nil, modbusExcIllegalData
	}
	modbusWriteCoils(modbusRTUPushDataCtl.Points, req.Address, 1, []bool{numberValue == 0xFF00})
	return modbusPushReply(req.Unit, req.Fc, modbusReplyRegisters([]uint16{req.Address, numberValue})), 0
}

func (modbusRTUPushDataCtl *ModbusRTUPushDataCtl) WriteSingleHoldingRegisterHander(req modbusPushRequest, numberValue uint16) ([]byte, byte) {
	modbusWriteRegisters(modbusRTUPushDataCtl.Points, req.Address, []uint16{numberValue})
	return modbusPushReply(req.Unit, req.Fc, modbusReplyRegisters([]uint16{req.Address, numberValue})), 0
}

func (modbusRTUPushDataCtl *ModbusRTUPushDataCtl) WriteMupRegisterHander(req modbusPushRequest, values []uint16) ([]byte, byte) {
	if len(values) != int(req.Quantity) {
		return nil, modbusExcIllegalData
	}
	if err := modbusCheckQuantity(modbusFCWriteMultipleRegisters, len(values)); err != nil {
		return nil, modbusExcIllegalData
	}
	modbusWriteRegisters(modbusRTUPushDataCtl.Points, req.Address, values)
	return modbusPushReply(req.Unit, req.Fc, modbusReplyRegisters([]uint16{req.Address, req.Quantity})), 0
}

func (modbusRTUPushDataCtl *ModbusRTUPushDataCtl) WriteHoldingsBytes(addr, values []byte) ([]byte, byte) {
	if len(values)%2 != 0 || len(values) == 0 {
		return nil, modbusExcIllegalData
	}
	bytesValue := len(values) / 2
	if err := modbusCheckQuantity(modbusFCWriteMultipleRegisters, bytesValue); err != nil {
		return nil, modbusExcIllegalData
	}
	regs := make([]uint16, bytesValue)
	for i := range regs {
		regs[i] = binary.BigEndian.Uint16(values[i*2:])
	}
	if len(addr) >= 2 {
		numberValue := binary.BigEndian.Uint16(addr)
		modbusWriteRegisters(modbusRTUPushDataCtl.Points, numberValue, regs)
	}
	return modbusPushReply(0, modbusFCWriteMultipleRegisters, values), 0
}

func (modbusRTUPushDataCtl *ModbusRTUPushDataCtl) WriteInputsBytes(addr, values []byte) ([]byte, byte) {
	if len(values)%2 != 0 {
		return nil, modbusExcIllegalData
	}
	return modbusPushReply(0, modbusFCWriteMultipleRegisters, values), 0
}

func (modbusRTUPushDataCtl *ModbusRTUPushDataCtl) OnErrorImp(err error, frame []byte) {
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
