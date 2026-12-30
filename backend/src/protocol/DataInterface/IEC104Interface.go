// Package DataInterface —— ISMServer 逆向还原（IEC104Interface.go）。
package DataInterface

import (
	"context"
	"sync"
)

// iec104IfMu / iec104IfCh 为 IEC104 数据接口通道：CloseChan 关闭、
// resetIEC104InterfaceChan 重建，接口协程以 <-ch 感知关闭。
var (
	iec104IfMu sync.Mutex
	iec104IfCh = make(chan struct{})
)

func IEC104InterfaceCloseChan() {
	iec104IfMu.Lock()
	defer iec104IfMu.Unlock()
	select {
	case <-iec104IfCh:
	default:
		close(iec104IfCh)
	}
}

func IEC104InterfaceStart() {
	iec104IfMu.Lock()
	ch := iec104IfCh
	iec104IfMu.Unlock()
	// 上一次关闭信号残留时重建通道，避免启动即退出。
	if isIEC104ChanClose() {
		resetIEC104InterfaceChan()
		iec104IfMu.Lock()
		ch = iec104IfCh
		iec104IfMu.Unlock()
	}
	c := &IEC104Ctl{}
	go func() {
		select {
		case <-ch:
		}
	}()
	go func() {
		dc := &iec104DebugConnect{Addr: c.Addr, Deadline: iec104DeadlineAfter(5e9)}
		_, _ = dc.Params()
		select {
		case <-ch:
		}
	}()
	// 启动 IEC104 数据接口服务循环，失败即退出。
	_ = c.StartIEC104Server(context.Background())
}

func resetIEC104InterfaceChan() {
	iec104IfMu.Lock()
	defer iec104IfMu.Unlock()
	iec104IfCh = make(chan struct{})
}
