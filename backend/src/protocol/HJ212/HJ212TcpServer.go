// Package HJ212 —— ISMServer 逆向还原（HJ212TcpServer.go）。
//
// 依据 analysis/symbols.json：HJ212TcpServer / HJ212TcpServerHandler 提供
// HJ212 over TCP 的服务端接入（现场机主动连接上报），连接按 MN 维度维护，
// 同一 MN 重复接入时替换旧链路。
package HJ212

import (
	"errors"
	"io"
	"net"
	"sync"
	"time"

	hj "ISMServer/protocol/HJ212/protocol"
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
	for key, value := range tcpConns {
		if value != nil {
			_ = value.Close()
		}
		delete(tcpConns, key)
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
	buf := make([]byte, 0, 1024)
	tmp := make([]byte, 512)
	for {
		_ = nc.SetReadDeadline(time.Now().Add(120 * time.Second))
		value, err := nc.Read(tmp)
		if value > 0 {
			buf = append(buf, tmp[:value]...)
			for {
				value2, rest, derr := tcpCtl.readFromBuff(buf)
				if derr != nil || value2 == nil {
					break
				}
				if len(rest) == len(buf) {
					break
				}
				buf = rest
				if perr := tcpCtl.ParseMessage(value2); perr != nil {
					continue
				}
				// 回写应答（数据请求/命令类报文需要应答，解析失败静默跳过）
				_ = tcpCtl.DataReply(nc, value2)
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
func hj212DeleteConn(key string) {
	tcpMu.Lock()
	delete(tcpConns, key)
	tcpMu.Unlock()
}

// hj212GetTcpServerConn 获取某 MN 当前链路。
func hj212GetTcpServerConn(mn string) (net.Conn, bool) {
	tcpMu.Lock()
	defer tcpMu.Unlock()
	if item, ok := tcpConns[hj212ConnKey(mn)]; ok {
		return item, true
	}
	return nil, false
}

// hj212ReplaceTcpServerConn 替换某 MN 链路（重复接入时保新弃旧）。
func hj212ReplaceTcpServerConn(mn string, nc net.Conn) {
	key := hj212ConnKey(mn)
	tcpMu.Lock()
	if tcpConns == nil {
		tcpConns = map[string]net.Conn{}
	}
	if old, ok := tcpConns[key]; ok && old != nil {
		_ = old.Close()
	}
	tcpConns[key] = nc
	tcpMu.Unlock()
}

// _ 保证 hj 依赖（报文类型）在扩展时可用。
var _ = hj.CRCCheckout
