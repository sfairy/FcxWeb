// Package sl651 —— FcxWeb 逆向还原（Server.go）。
package sl651

import (
	"fmt"
	"net"
	"sync"
)

var (
	sl651ServerGuard struct {
		sync.Mutex
		running bool
		ln      net.Listener
		done    chan struct{}
	}
)

// SL651TcpServer 启动 SL651 TCP 服务端：加载站点表并监听接入（可重入）。
func SL651TcpServer() {
	sl651ServerGuard.Lock()
	if sl651ServerGuard.running {
		sl651ServerGuard.Unlock()
		return
	}
	sl651ResetChan()
	ln, err := net.Listen("tcp", sl651ListenAddr)
	if err != nil {
		sl651ServerGuard.Unlock()
		fmt.Printf("[I]  SL651 tcp server listen %s failed: %v\n", sl651ListenAddr, err)
		return
	}
	done := make(chan struct{})
	sl651ServerGuard.ln = ln
	sl651ServerGuard.done = done
	sl651ServerGuard.running = true
	sl651ServerGuard.Unlock()
	SL651ReloadStations()
	fmt.Printf("[I]  SL651 tcp server listening on %s\n", sl651ListenAddr)
	go func() {
		defer close(done)
		_ = sl651ServeListenerOn(ln)
		sl651ServerGuard.Lock()
		if sl651ServerGuard.ln == ln {
			sl651ServerGuard.ln = nil
		}
		sl651ServerGuard.running = false
		sl651ServerGuard.Unlock()
	}()
}

// sl651ListenAddr SL651 监听地址（与原程序运行时基线一致：0.0.0.0:5012）。
const sl651ListenAddr = "0.0.0.0:5012"
