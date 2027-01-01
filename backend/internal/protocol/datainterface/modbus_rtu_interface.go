// Package DataInterface —— ISMServer 逆向还原（ModbusRtuInterface.go）。
package datainterface

import (
	"context"
	"encoding/binary"
	"errors"
	"io"
	"log"
	"net"
	"strings"
	"sync"
	"time"

	"fcxweb/backend/internal/models"

	"github.com/tarm/serial"
)

// ModbusRTUPushDataCtl 为 RTU 推送侧控制器：串口独占访问由 mu 串行化。
type ModbusRTUPushDataCtl struct {
	mu       sync.Mutex
	Port     string
	Baud     uint32
	Conn     net.Conn
	Device   string
	LastErr  error
	ErrCount uint64

	DataBit       int
	StopBit       int
	VerifyBit     string
	UnitID        uint8
	SlaveAddr     int
	InterfaceUUID string
	InterfaceName string
	ProjectUUID   string
	Points        []models.ModbusTcpDataPushModel
}

// modbusRTUIfMu / modbusRTUIfCh 为 Modbus RTU 数据接口通道。
var (
	modbusRTUIfMu sync.Mutex
	modbusRTUIfCh = make(chan struct{})
	rTUWg         sync.WaitGroup
)

// ModbusRTUInterfaceCloseChan 关闭 Modbus RTU 接口通道。
func ModbusRTUInterfaceCloseChan() {
	modbusRTUIfMu.Lock()
	defer modbusRTUIfMu.Unlock()
	select {
	case <-modbusRTUIfCh:
	default:
		close(modbusRTUIfCh)
	}
}

// ModbusRTUInterfaceStart 读取 interface_type=6 配置并启动 Modbus RTU 从站。
func ModbusRTUInterfaceStart() {
	for {
		modbusRTUIfMu.Lock()
		ch := modbusRTUIfCh
		modbusRTUIfMu.Unlock()
		if isChanClose(ch) {
			resetModbusRTUInterfaceChan()
			modbusRTUIfMu.Lock()
			ch = modbusRTUIfCh
			modbusRTUIfMu.Unlock()
		}

		rtuRows := loadInterfaceRows(6)
		if len(rtuRows) == 0 {
			select {
			case <-ch:
				return
			case <-time.After(time.Second):
				continue
			}
		}

		ctx, cancel := context.WithCancel(context.Background())
		var wg sync.WaitGroup
		for _, rtuRow := range rtuRows {
			var conf modbusrtuData
			if err := parseFlexibleStringJSON(rtuRow.InterfaceContent, &conf); err != nil {
				log.Printf("[ModbusRTU] parse config failed: %s %v", rtuRow.InterfaceUuid, err)
				continue
			}
			ctl := &ModbusRTUPushDataCtl{
				Port:          conf.SerialPort,
				Baud:          uint32(conf.SerialPortBaud),
				DataBit:       int(conf.SerialPortDataBit),
				StopBit:       int(conf.SerialPortStopBit),
				VerifyBit:     conf.SerialPortVerifyBit.String(),
				SlaveAddr:     int(conf.Addr),
				UnitID:        uint8(conf.Addr),
				InterfaceUUID: rtuRow.InterfaceUuid,
				InterfaceName: rtuRow.InterfaceName,
				ProjectUUID:   rtuRow.ProjectUuid,
				Points:        loadModbusTcpPoints(splitCSV(rtuRow.InterfaceDataUuid)),
			}
			log.Printf("[ModbusRTU] interface %s start port=%s baud=%d points=%d", rtuRow.InterfaceName, ctl.Port, ctl.Baud, len(ctl.Points))
			wg.Add(1)
			go func() {
				defer wg.Done()
				_ = ctl.StartModbusRTUServer(ctx)
			}()
		}

		select {
		case <-ch:
			cancel()
			wg.Wait()
			return
		}
	}
}

// isModbusRTUChanClose 报告 Modbus RTU 通道是否关闭。
func isModbusRTUChanClose() bool {
	modbusRTUIfMu.Lock()
	defer modbusRTUIfMu.Unlock()
	return isChanClose(modbusRTUIfCh)
}

// isModbusTcpChanClose 报告 Modbus TCP 通道是否关闭。
func isModbusTcpChanClose() bool {
	modbusTcpIfMu.Lock()
	defer modbusTcpIfMu.Unlock()
	return isChanClose(modbusTcpIfCh)
}

func resetModbusRTUInterfaceChan() {
	modbusRTUIfMu.Lock()
	defer modbusRTUIfMu.Unlock()
	modbusRTUIfCh = make(chan struct{})
}

// ModbusTcpPushDataCtl 为 TCP 推送侧控制器。
type ModbusTcpPushDataCtl struct {
	mu       sync.Mutex
	Addr     string
	Conn     net.Conn
	Device   string
	LastErr  error
	ErrCount uint64

	Port          int
	UnitID        uint8
	SlaveAddr     int
	InterfaceUUID string
	InterfaceName string
	ProjectUUID   string
	Listener      net.Listener
	Points        []models.ModbusTcpDataPushModel
}

// ---- RTU 编解码与从站服务 ----

func modbusCRC16(payloadBuffer []byte) uint16 {
	var crc uint16 = 0xFFFF
	for _, valueItem := range payloadBuffer {
		crc ^= uint16(valueItem)
		for i := 0; i < 8; i++ {
			if crc&1 != 0 {
				crc = (crc >> 1) ^ 0xA001
			} else {
				crc >>= 1
			}
		}
	}
	return crc
}

func modbusAppendCRC(frame []byte) []byte {
	crc := modbusCRC16(frame)
	return append(frame, byte(crc), byte(crc>>8))
}

func modbusRTURequestLength(payloadBuffer []byte) int {
	if len(payloadBuffer) < 2 {
		return 0
	}
	fc := payloadBuffer[1]
	switch fc {
	case modbusFCReadCoils, modbusFCReadDiscreteInputs, modbusFCReadHoldingRegisters, modbusFCReadInputRegisters,
		modbusFCWriteSingleCoil, modbusFCWriteSingleRegister:
		return 8
	case modbusFCWriteMultipleRegisters:
		if len(payloadBuffer) < 7 {
			return 0
		}
		byteCount := int(payloadBuffer[6])
		if byteCount <= 0 || byteCount > 250 {
			return -1
		}
		return 7 + byteCount + 2
	default:
		return 8
	}
}

func modbusParseRTUFrame(frame []byte) (unit uint8, fc byte, payloadBuffer []byte, operationSucceeded bool) {
	if len(frame) < 4 {
		return 0, 0, nil, false
	}
	crc := binary.LittleEndian.Uint16(frame[len(frame)-2:])
	if modbusCRC16(frame[:len(frame)-2]) != crc {
		return 0, 0, nil, false
	}
	return frame[0], frame[1], frame[2 : len(frame)-2], true
}

// StartModbusRTUServer 启动 RTU 从站；优先使用注入的 Conn（测试/复用连接），否则打开串口。
func (modbusRTUPushDataCtl *ModbusRTUPushDataCtl) StartModbusRTUServer(ctx context.Context) error {
	if modbusRTUPushDataCtl.Conn != nil {
		return modbusRTUPushDataCtl.serveRTUConn(ctx, modbusRTUPushDataCtl.Conn)
	}
	if modbusRTUPushDataCtl.Port == "" {
		return errors.New("modbus rtu: serial port is empty")
	}
	baud := int(modbusRTUPushDataCtl.Baud)
	if baud == 0 {
		baud = 9600
	}
	size := byte(modbusRTUPushDataCtl.DataBit)
	if size == 0 {
		size = 8
	}
	stopBits := serial.Stop1
	if modbusRTUPushDataCtl.StopBit == 2 {
		stopBits = serial.Stop2
	}
	parity := serial.ParityNone
	switch strings.ToUpper(strings.TrimSpace(modbusRTUPushDataCtl.VerifyBit)) {
	case "O", "ODD", "1":
		parity = serial.ParityOdd
	case "E", "EVEN", "2":
		parity = serial.ParityEven
	}
	sp, err := serial.OpenPort(&serial.Config{
		Name:        modbusRTUPushDataCtl.Port,
		Baud:        baud,
		Size:        size,
		Parity:      parity,
		StopBits:    stopBits,
		ReadTimeout: 200 * time.Millisecond,
	})
	if err != nil {
		modbusRTUPushDataCtl.mu.Lock()
		modbusRTUPushDataCtl.LastErr = err
		modbusRTUPushDataCtl.ErrCount++
		modbusRTUPushDataCtl.mu.Unlock()
		log.Printf("[ModbusRTU] open %s failed: %v", modbusRTUPushDataCtl.Port, err)
		return err
	}
	defer sp.Close()

	modbusRTUPushDataCtl.mu.Lock()
	if modbusRTUPushDataCtl.Conn == nil {
		// 使用包装让串口满足 net.Conn 语义的读写
		modbusRTUPushDataCtl.Conn = &serialNetConn{port: sp}
	}
	conn := modbusRTUPushDataCtl.Conn
	modbusRTUPushDataCtl.mu.Unlock()

	err = modbusRTUPushDataCtl.serveRTUConn(ctx, conn)
	if err != nil && !errors.Is(err, net.ErrClosed) && !errors.Is(err, io.EOF) {
		modbusRTUPushDataCtl.mu.Lock()
		modbusRTUPushDataCtl.LastErr = err
		modbusRTUPushDataCtl.ErrCount++
		modbusRTUPushDataCtl.mu.Unlock()
	}
	return err
}

func (modbusRTUPushDataCtl *ModbusRTUPushDataCtl) serveRTUConn(ctx context.Context, conn net.Conn) error {
	go func() {
		<-ctx.Done()
		_ = conn.Close()
	}()
	payloadBuffer := make([]byte, 0, 512)
	scratchValue := make([]byte, 256)
	for {
		if ctx.Err() != nil {
			return nil
		}
		connValue, err := conn.Read(scratchValue)
		if connValue > 0 {
			payloadBuffer = append(payloadBuffer, scratchValue[:connValue]...)
			for len(payloadBuffer) >= 8 {
				need := modbusRTURequestLength(payloadBuffer)
				if need < 0 {
					payloadBuffer = payloadBuffer[1:]
					continue
				}
				if need == 0 || len(payloadBuffer) < need {
					break
				}
				frame := append([]byte(nil), payloadBuffer[:need]...)
				unit, fc, connData, operationSucceeded := modbusParseRTUFrame(frame)
				if !operationSucceeded {
					payloadBuffer = payloadBuffer[1:]
					continue
				}
				payloadBuffer = payloadBuffer[need:]
				resp := modbusRTUPushDataCtl.handleRTUFrame(unit, fc, connData)
				if len(resp) > 0 {
					resp = modbusAppendCRC(resp)
					if _, werr := conn.Write(resp); werr != nil {
						return werr
					}
				}
			}
			if len(payloadBuffer) > 1024 {
				payloadBuffer = payloadBuffer[len(payloadBuffer)-512:]
			}
		}
		if err != nil {
			if ne, ok := err.(net.Error); ok && ne.Timeout() {
				continue
			}
			if errors.Is(err, io.EOF) && len(payloadBuffer) == 0 {
				return nil
			}
			return err
		}
	}
}

func (modbusRTUPushDataCtl *ModbusRTUPushDataCtl) handleRTUFrame(unit, fc byte, payloadBuffer []byte) []byte {
	if len(payloadBuffer) < 4 {
		return nil
	}
	addr := binary.BigEndian.Uint16(payloadBuffer[0:2])
	qty := binary.BigEndian.Uint16(payloadBuffer[2:4])
	req := modbusPushRequest{Unit: unit, Fc: fc, Address: addr, Quantity: qty}
	var (
		resp []byte
		exc  byte
	)
	switch fc {
	case modbusFCReadCoils:
		resp, exc = modbusRTUPushDataCtl.ReadCoilsHander(req)
	case modbusFCReadDiscreteInputs:
		resp, exc = modbusRTUPushDataCtl.ReadDiscreteInputsHander(req)
	case modbusFCReadInputRegisters:
		resp, exc = modbusRTUPushDataCtl.ReadInputRegistersHander(req)
	case modbusFCReadHoldingRegisters:
		resp, exc = modbusRTUPushDataCtl.ReadReadHoldingRegistersHander(req)
	case modbusFCWriteSingleCoil:
		resp, exc = modbusRTUPushDataCtl.WriteSingleCoilHander(req, qty)
	case modbusFCWriteSingleRegister:
		resp, exc = modbusRTUPushDataCtl.WriteSingleHoldingRegisterHander(req, qty)
	case modbusFCWriteMultipleRegisters:
		if len(payloadBuffer) < 5 {
			return nil
		}
		byteCount := int(payloadBuffer[4])
		if byteCount != int(qty)*2 || len(payloadBuffer) < 5+byteCount {
			return modbusBuildException(fc, modbusExcIllegalData)
		}
		values := make([]uint16, qty)
		for i := 0; i < int(qty); i++ {
			values[i] = binary.BigEndian.Uint16(payloadBuffer[5+i*2 : 7+i*2])
		}
		resp, exc = modbusRTUPushDataCtl.WriteMupRegisterHander(req, values)
	default:
		exc = modbusExcIllegalFunction
	}
	if resp == nil {
		if exc == 0 {
			exc = modbusExcIllegalData
		}
		return []byte{unit, fc | 0x80, exc}
	}
	return resp
}

// serialNetConn 为 tarm/serial 提供 net.Conn 适配。
type serialNetConn struct {
	port *serial.Port
}

func (currentSerialNetConn *serialNetConn) Read(payload []byte) (int, error) {
	return currentSerialNetConn.port.Read(payload)
}
func (currentSerialNetConn *serialNetConn) Write(payload []byte) (int, error) {
	return currentSerialNetConn.port.Write(payload)
}
func (currentSerialNetConn *serialNetConn) Close() error                               { return currentSerialNetConn.port.Close() }
func (currentSerialNetConn *serialNetConn) LocalAddr() net.Addr                        { return serialAddr("local") }
func (currentSerialNetConn *serialNetConn) RemoteAddr() net.Addr                       { return serialAddr("remote") }
func (currentSerialNetConn *serialNetConn) SetDeadline(timestamp time.Time) error      { return nil }
func (currentSerialNetConn *serialNetConn) SetReadDeadline(timestamp time.Time) error  { return nil }
func (currentSerialNetConn *serialNetConn) SetWriteDeadline(timestamp time.Time) error { return nil }

type serialAddr string

func (currentSerialAddr serialAddr) Network() string { return "serial" }
func (currentSerialAddr serialAddr) String() string  { return string(currentSerialAddr) }
