// Package modbus —— ISMServer 逆向还原（ModbusTcpServer.go）。
// Modbus TCP 服务端：监听 TCP、按 MBAP 头拆包、维护连接表。
// MBAP：事务标识(2) + 协议标识(2) + 长度(2) + 单元标识(1) + PDU。
package modbus

import (
	"encoding/binary"
	"net"
	"sync"
	"time"
)

// modbusTCPServerDefaultAddr 默认监听地址。
const modbusTCPServerDefaultAddr = ":502"

// modbusTCPServerConn TCP 服务端连接条目。
type modbusTCPServerConn struct {
	// Conn 底层连接
	Conn net.Conn
	// UnitID 单元标识符
	UnitID int
	// CreatedAt 建立时间
	CreatedAt time.Time
}

// modbusTCPServerRegistry Modbus TCP 服务端连接表。
var modbusTCPServerRegistry = struct {
	sync.RWMutex
	conns map[string]*modbusTCPServerConn
}{conns: make(map[string]*modbusTCPServerConn)}

// ModbusTcpServer 启动 Modbus TCP 服务端并循环接受连接。
func ModbusTcpServer(addr string) {
	if addr == "" {
		addr = modbusTCPServerDefaultAddr
	}
	listener, err := net.Listen("tcp", addr)
	if err != nil {
		return
	}
	defer func() {
		_ = listener.Close()
	}()
	for {
		conn, err := listener.Accept()
		if err != nil {
			return
		}
		go ModbusTcpServerHandler(conn)
	}
}

// ModbusTcpServerHandler 处理单个 Modbus TCP 连接：读 MBAP 头并按长度读 PDU。
func ModbusTcpServerHandler(conn net.Conn) {
	if conn == nil {
		return
	}
	handlerKey := conn.RemoteAddr().String()
	storeModbusTCPServerConnection(handlerKey, &modbusTCPServerConn{Conn: conn, CreatedAt: time.Now()})
	defer func() {
		deleteModbusTCPServerConnection(handlerKey)
		_ = conn.Close()
	}()

	header := make([]byte, 7)
	for {
		if _, err := readFull(conn, header); err != nil {
			return
		}
		length := int(binary.BigEndian.Uint16(header[4:6]))
		if length < 2 || length > 260 {
			return
		}
		pdu := make([]byte, length-1)
		if _, err := readFull(conn, pdu); err != nil {
			return
		}
		unitID := header[6]
		response := modbusTCPServerReply(unitID, pdu)
		frame := make([]byte, 0, len(response)+7)
		frame = append(frame, header[0], header[1], header[2], header[3])
		frame = append(frame, byte(len(response)), 0)
		frame = append(frame, unitID)
		frame = append(frame, response...)
		if _, err := conn.Write(frame); err != nil {
			return
		}
	}
}

// readFull 读满 len(buf) 字节。
func readFull(conn net.Conn, payloadBuffer []byte) (int, error) {
	read := 0
	for read < len(payloadBuffer) {
		fullValue, err := conn.Read(payloadBuffer[read:])
		read += fullValue
		if err != nil {
			return read, err
		}
	}
	return read, nil
}

// modbusTCPServerReply 依据 PDU 功能码给出响应 PDU。
func modbusTCPServerReply(unitID byte, pdu []byte) []byte {
	if len(pdu) == 0 {
		return []byte{0x81, 0x01}
	}
	functionCode := pdu[0]
	switch functionCode {
	case modbusFuncReadCoils, modbusFuncReadDiscreteInputs, modbusFuncReadHoldingRegisters, modbusFuncReadInputRegisters:
		if len(pdu) < 5 {
			return []byte{functionCode | 0x80, 0x03}
		}
		quantity := int(binary.BigEndian.Uint16(pdu[3:5]))
		byteCount := quantity
		if functionCode == modbusFuncReadCoils || functionCode == modbusFuncReadDiscreteInputs {
			byteCount = (quantity + 7) / 8
		} else {
			byteCount = quantity * 2
		}
		out := make([]byte, 2+byteCount)
		out[0] = functionCode
		out[1] = byte(byteCount)
		return out
	case modbusFuncWriteSingleCoil, modbusFuncWriteSingleRegister, modbusFuncWriteMultipleCoils, modbusFuncWriteMultipleRegisters:
		if len(pdu) < 5 {
			return []byte{functionCode | 0x80, 0x03}
		}
		return append([]byte{functionCode}, pdu[1:5]...)
	default:
		return []byte{functionCode | 0x80, 0x01}
	}
}

// storeModbusTCPServerConnection 登记一个服务端连接。
func storeModbusTCPServerConnection(lookupKey string, entry *modbusTCPServerConn) {
	modbusTCPServerRegistry.Lock()
	defer modbusTCPServerRegistry.Unlock()
	modbusTCPServerRegistry.conns[lookupKey] = entry
}

// loadModbusTCPServerConnection 读取一个服务端连接。
func loadModbusTCPServerConnection(lookupKey string) *modbusTCPServerConn {
	modbusTCPServerRegistry.RLock()
	defer modbusTCPServerRegistry.RUnlock()
	return modbusTCPServerRegistry.conns[lookupKey]
}

// deleteModbusTCPServerConnection 移除一个服务端连接。
func deleteModbusTCPServerConnection(lookupKey string) {
	modbusTCPServerRegistry.Lock()
	defer modbusTCPServerRegistry.Unlock()
	delete(modbusTCPServerRegistry.conns, lookupKey)
}

// ModbusTcpServerConnectionCount 当前服务端连接数。
func ModbusTcpServerConnectionCount() int {
	modbusTCPServerRegistry.RLock()
	defer modbusTCPServerRegistry.RUnlock()
	return len(modbusTCPServerRegistry.conns)
}
