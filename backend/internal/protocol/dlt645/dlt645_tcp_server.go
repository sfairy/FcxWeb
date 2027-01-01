// Package dlt645 —— ISMServer 逆向还原（Dlt645TcpServer.go）。
//
// 依据 legacy/analysis/symbols.json：Dlt645TcpServer / Dlt645TcpServerHandler 提供
// DL/T645 over TCP 的服务端接入，getDlt645TcpServerConn /
// replaceDlt645TcpServerConn 维护分组链路。
package dlt645

import (
	"errors"
	"net"
	"sync"
	"time"
)

var (
	tcpMu        sync.Mutex
	tcpListener  net.Listener
	tcpConns     = map[string]net.Conn{}
	tcpGatherCh  = make(chan struct{}, 1)
	tcpCloseOnce sync.Once
)

// stopDlt645TcpServer 关闭 DL/T645 TCP 服务端及全部分组链路。
func stopDlt645TcpServer() {
	tcpMu.Lock()
	if tcpListener != nil {
		_ = tcpListener.Close()
		tcpListener = nil
	}
	for serverKey, serverValue := range tcpConns {
		if serverValue != nil {
			_ = serverValue.Close()
		}
		delete(tcpConns, serverKey)
	}
	tcpMu.Unlock()
}

// Dlt645TcpServer 启动 DL/T645 TCP 服务端（分组链路接入）。
func Dlt645TcpServer(addr string) error {
	tcpMu.Lock()
	if tcpListener != nil {
		tcpMu.Unlock()
		return errors.New("dlt645: tcp server already started")
	}
	lc, err := net.Listen("tcp", addr)
	if err != nil {
		tcpMu.Unlock()
		return err
	}
	tcpListener = lc
	ch := tcpGatherCh
	tcpMu.Unlock()
	go Dlt645TcpServerHandler(lc, ch)
	return nil
}

// Dlt645TcpServerHandler 接受连接并逐条处理电表上行帧。
func Dlt645TcpServerHandler(listener net.Listener, ch chan struct{}) {
	defer func() {
		tcpMu.Lock()
		if tcpListener != nil {
			_ = tcpListener.Close()
			tcpListener = nil
		}
		tcpMu.Unlock()
	}()
	for {
		nc, err := listener.Accept()
		if err != nil {
			return
		}
		handlerKey := nc.RemoteAddr().String()
		tcpMu.Lock()
		if old, ok := tcpConns[handlerKey]; ok && old != nil {
			_ = old.Close()
		}
		if tcpConns == nil {
			tcpConns = map[string]net.Conn{}
		}
		tcpConns[handlerKey] = nc
		tcpMu.Unlock()
		go dlt645ServeConn(nc, ch)
	}
}

// dlt645ServeConn 读取一条连接上的上行帧。
func dlt645ServeConn(nc net.Conn, ch chan struct{}) {
	defer nc.Close()
	payloadBuffer := make([]byte, 512)
	for {
		_ = nc.SetReadDeadline(time.Now().Add(60 * time.Second))
		connValue, err := nc.Read(payloadBuffer)
		if err != nil {
			deleteDlt645Conn(nc.RemoteAddr().String())
			return
		}
		if _, _, _, derr := decodeDLT645(payloadBuffer[:connValue]); derr != nil {
			continue
		}
		select {
		case ch <- struct{}{}:
		default:
		}
	}
}

// deleteDlt645Conn 移除一条链路。
func deleteDlt645Conn(lookupKey string) {
	tcpMu.Lock()
	delete(tcpConns, lookupKey)
	tcpMu.Unlock()
}

// getDlt645TcpServerConn 获取分组当前链路。
func getDlt645TcpServerConn(group string) (net.Conn, bool) {
	tcpMu.Lock()
	defer tcpMu.Unlock()
	if connItem, ok := tcpConns[group]; ok {
		return connItem, true
	}
	return nil, false
}

// replaceDlt645TcpServerConn 替换分组链路。
func replaceDlt645TcpServerConn(group string, nc net.Conn) {
	tcpMu.Lock()
	if tcpConns == nil {
		tcpConns = map[string]net.Conn{}
	}
	if old, ok := tcpConns[group]; ok && old != nil {
		_ = old.Close()
	}
	tcpConns[group] = nc
	tcpMu.Unlock()
}
