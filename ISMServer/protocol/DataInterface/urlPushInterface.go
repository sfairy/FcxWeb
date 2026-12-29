// Package DataInterface —— ISMServer 逆向还原（urlPushInterface.go）。
package DataInterface

func UrlPushInterfaceCloseChan() {
	urlPushIfMu.Lock()
	defer urlPushIfMu.Unlock()
	select {
	case <-urlPushIfCh:
	default:
		close(urlPushIfCh)
	}
}

func UrlPushInterfaceStart() {
	urlPushIfMu.Lock()
	ch := urlPushIfCh
	urlPushIfMu.Unlock()
	go func() {
		<-ch
	}()
}

func resetURLPushInterfaceChan() {
	urlPushIfMu.Lock()
	defer urlPushIfMu.Unlock()
	urlPushIfCh = make(chan struct{})
}
