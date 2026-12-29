// Package DataInterface —— ISMServer 逆向还原（urlInterface.go）。
package DataInterface

import (
	"sync"
)

// urlIfMu / urlIfCh 为 URL 数据接收接口通道：CloseChan 关闭、
// resetURLInterfaceChan 重建，接口协程以 <-ch 感知关闭。
var (
	urlIfMu sync.Mutex
	urlIfCh = make(chan struct{})
)

func UrlInterfaceCloseChan() {
	urlIfMu.Lock()
	defer urlIfMu.Unlock()
	select {
	case <-urlIfCh:
	default:
		close(urlIfCh)
	}
}

func UrlInterfaceStart() {
	urlIfMu.Lock()
	ch := urlIfCh
	urlIfMu.Unlock()
	go func() {
		<-ch
	}()
}

func resetURLInterfaceChan() {
	urlIfMu.Lock()
	defer urlIfMu.Unlock()
	urlIfCh = make(chan struct{})
}
