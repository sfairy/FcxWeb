// Package HJ212 —— ISMServer 逆向还原（Hj212TcpServer.go）。
//
// 依据 legacy/analysis/symbols.json：HJ212TcpServer / HJ212TcpServerHandler 提供
// HJ212 over TCP 的服务端接入（现场机主动连接上报），连接按 MN 维度维护，
// 同一 MN 重复接入时替换旧链路。
package hj212

import (
	"errors"
	"io"
	"net"
	"sync"
	"time"

	hj "fcxweb/backend/internal/protocol/hj212/protocol"
)

var (
	tcpMu       sync.Mutex
	tcpListener net.Listener
	tcpConns    = map[string]net.Conn{}
	tcpCtl      = &HJ212Ctl{}
)

// DefaultHJ212Ctl 返回 HJ212 协议控制器单例（含实时数据缓存）。
func DefaultHJ212Ctl() *HJ212Ctl {
	return tcpCtl
}

// hj212ConnKey 以 "MN" 标识一条上行链路。
func hj212ConnKey(mn string) string {
	if mn == "" {
		return "default"
	}
	return mn
}

// HJ212TcpServerStop 关闭 HJ212 TCP 接入服务端及全部现场机链路。
func HJ212TcpServerStop() {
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

// HJ212TcpServer 启动 HJ212 TCP 接入服务端（addr 为监听地址）。
func HJ212TcpServer(addr string) error {
	tcpMu.Lock()
	if tcpListener != nil {
		tcpMu.Unlock()
		return errors.New("hj212: tcp server already started")
	}
	lc, err := net.Listen("tcp", addr)
	if err != nil {
		tcpMu.Unlock()
		return err
	}
	tcpListener = lc
	tcpMu.Unlock()
	go HJ212TcpServerHandler(lc)
	return nil
}

// HJ212TcpServerHandler 接受连接并逐条处理现场机上行报文：
// 读满一帧 -> 解析分发 -> 回写应答；断开时清理链路。
func HJ212TcpServerHandler(listener net.Listener) {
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
		go hj212ServeConn(nc)
	}
}

// hj212ServeConn 处理一条现场机连接：增量解析 HJ212 报文并分发。
func hj212ServeConn(nc net.Conn) {
	defer func() {
		nc.Close()
		hj212DeleteConn(nc.RemoteAddr().String())
	}()
	payloadBuffer := make([]byte, 0, 1024)
	scratchValue := make([]byte, 512)
	for {
		_ = nc.SetReadDeadline(time.Now().Add(120 * time.Second))
		connValue, err := nc.Read(scratchValue)
		if connValue > 0 {
			payloadBuffer = append(payloadBuffer, scratchValue[:connValue]...)
			for {
				currentConnValue, rest, derr := tcpCtl.readFromBuff(payloadBuffer)
				if derr != nil || currentConnValue == nil {
					break
				}
				if len(rest) == len(payloadBuffer) {
					break
				}
				payloadBuffer = rest
				if perr := tcpCtl.ParseMessage(currentConnValue); perr != nil {
					continue
				}
				// 回写应答（数据请求/命令类报文需要应答，解析失败静默跳过）
				_ = tcpCtl.DataReply(nc, currentConnValue)
			}
		}
		if err != nil {
			if err != io.EOF {
				hj212RuntimeEvent(nc.RemoteAddr().String(), false)
			}
			return
		}
	}
}

// hj212DeleteConn 移除一条链路。
func hj212DeleteConn(lookupKey string) {
	tcpMu.Lock()
	delete(tcpConns, lookupKey)
	tcpMu.Unlock()
}

// hj212GetTcpServerConn 获取某 MN 当前链路。
func hj212GetTcpServerConn(mn string) (net.Conn, bool) {
	tcpMu.Lock()
	defer tcpMu.Unlock()
	if connItem, ok := tcpConns[hj212ConnKey(mn)]; ok {
		return connItem, true
	}
	return nil, false
}

// hj212ReplaceTcpServerConn 替换某 MN 链路（重复接入时保新弃旧）。
func hj212ReplaceTcpServerConn(mn string, nc net.Conn) {
	connKey := hj212ConnKey(mn)
	tcpMu.Lock()
	if tcpConns == nil {
		tcpConns = map[string]net.Conn{}
	}
	if old, ok := tcpConns[connKey]; ok && old != nil {
		_ = old.Close()
	}
	tcpConns[connKey] = nc
	tcpMu.Unlock()
}

// _ 保证 hj 依赖（报文类型）在扩展时可用。
var _ = hj.CRCCheckout
