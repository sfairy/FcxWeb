// Package DataInterface —— ISMServer 逆向还原（ModbusRTUInterface.go）。
package DataInterface

import (
	"context"
	"net"
	"sync"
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
}

// modbusRTUIfMu / modbusRTUIfCh 为 Modbus RTU 数据接口通道。
var (
	modbusRTUIfMu sync.Mutex
	modbusRTUIfCh = make(chan struct{})
)

func ModbusRTUInterfaceCloseChan() {
	modbusRTUIfMu.Lock()
	defer modbusRTUIfMu.Unlock()
	select {
	case <-modbusRTUIfCh:
	default:
		close(modbusRTUIfCh)
	}
}

func ModbusRTUInterfaceStart() {
	modbusRTUIfMu.Lock()
	ch := modbusRTUIfCh
	modbusRTUIfMu.Unlock()
	// 上一次关闭信号残留时重建通道，避免启动即退出。
	if isModbusRTUChanClose() {
		resetModbusRTUInterfaceChan()
		modbusRTUIfMu.Lock()
		ch = modbusRTUIfCh
		modbusRTUIfMu.Unlock()
	}
	c := &ModbusRTUPushDataCtl{}
	go func() {
		select {
		case <-ch:
		}
	}()
	// 启动 Modbus RTU 数据接口服务循环，失败即退出。
	_ = c.StartModbusRTUServer(context.Background())
}

// modbusRTUIfCh 已关闭则 true（RTU 通道收到关闭信号）。
func isModbusRTUChanClose() bool {
	select {
	case <-modbusRTUIfCh:
		return true
	default:
		return false
	}
}

// isModbusTcpChanClose 报告 Modbus TCP 接口通道是否已关闭。
func isModbusTcpChanClose() bool {
	select {
	case <-modbusTcpIfCh:
		return true
	default:
		return false
	}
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
}
