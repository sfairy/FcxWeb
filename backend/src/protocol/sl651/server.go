// Package sl651 —— ISMServer 逆向还原（server.go）。
package sl651

import (
	"fmt"
	"sync"
)

// sl651ServerOnce 保证服务端只启动一次。
var sl651ServerOnce sync.Once

// SL651TcpServer 启动 SL651 TCP 服务端：加载站点表并监听接入。
func SL651TcpServer() {
	sl651ServerOnce.Do(func() {
		SL651ReloadStations()
		fmt.Printf("[I]  SL651 tcp server listening on %s\n", sl651ListenAddr)
		go func() { _ = sl651ServeListener(sl651ListenAddr) }()
	})
}

// sl651ListenAddr SL651 监听地址（与原程序运行时基线一致：0.0.0.0:5012）。
const sl651ListenAddr = "0.0.0.0:5012"
