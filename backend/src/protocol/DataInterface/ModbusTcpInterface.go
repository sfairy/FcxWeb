// Package DataInterface —— ISMServer 逆向还原（ModbusTcpInterface.go）。
package DataInterface

import (
	"context"
	"sync"
)

// modbusTcpIfMu / modbusTcpIfCh 为 Modbus TCP 数据接口通道。
var (
	modbusTcpIfMu sync.Mutex
	modbusTcpIfCh = make(chan struct{})
)

func ModbusTcpInterfaceCloseChan() {
	modbusTcpIfMu.Lock()
	defer modbusTcpIfMu.Unlock()
	select {
	case <-modbusTcpIfCh:
	default:
		close(modbusTcpIfCh)
	}
}

func ModbusTcpInterfaceStart() {
	modbusTcpIfMu.Lock()
	ch := modbusTcpIfCh
	modbusTcpIfMu.Unlock()
	// 上一次关闭信号残留时重建通道，避免启动即退出。
	if isModbusTcpChanClose() {
		resetModbusTcpInterfaceChan()
		modbusTcpIfMu.Lock()
		ch = modbusTcpIfCh
		modbusTcpIfMu.Unlock()
	}
	c := &ModbusTcpPushDataCtl{}
	go func() {
		select {
		case <-ch:
		}
	}()
	// 启动 Modbus TCP 数据接口服务循环，失败即退出。
	_ = c.StartModbusTcpServer(context.Background())
}

func resetModbusTcpInterfaceChan() {
	modbusTcpIfMu.Lock()
	defer modbusTcpIfMu.Unlock()
	modbusTcpIfCh = make(chan struct{})
}
