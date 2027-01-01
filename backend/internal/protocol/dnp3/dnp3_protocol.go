// Package dnp3 —— ISMServer 逆向还原（Dnp3Protocol.go）。
package dnp3

import (
	"net"
	"sync"
)

type DNP3Ctl struct{}

func DNP3CloseChan() {
	// 逆向还原：置全局关闭标记并关闭通道
	dnp3ChanMu.Lock()
	dnp3ChanClosed = true
	dnp3ChanMu.Unlock()
	dnp3RunGuard.Lock()
	if dnp3RunGuard.ln != nil {
		_ = dnp3RunGuard.ln.Close()
		dnp3RunGuard.ln = nil
	}
	for chanKey := range dnp3RunGuard.conns {
		_ = chanKey.Close()
	}
	dnp3RunGuard.conns = map[net.Conn]struct{}{}
	dnp3RunGuard.started = false
	dnp3RunGuard.Unlock()
}

func isDNP3ChanClose() bool {
	dnp3ChanMu.Lock()
	defer dnp3ChanMu.Unlock()
	return dnp3ChanClosed
}

// dnp3ChanMu 保护关闭标记。
var dnp3ChanMu sync.Mutex

// dnp3ChanClosed 全局关闭标记（DNP3CloseChan 置位）。
var dnp3ChanClosed bool

// dnp3DataContextMu 保护本地数据上下文。
var dnp3DataContextMu sync.RWMutex

// dnp3DataContext 本地数据上下文：点位 → 最近一次已提交的值。
var dnp3DataContext = map[string]string{}
