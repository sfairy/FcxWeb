// Package cjt188 —— ISMServer 逆向还原（Cjt188TcpServer.go）。
//
// CJ/T 188 over TCP 服务端接入：concentrator 主动连接，按表号维度维护链路。
package cjt188

import (
	"errors"
	"fmt"
	"net"
	"sync"
	"time"

	"fcxweb/backend/internal/protocol/cjt188/cjt188pack"
	common "fcxweb/backend/internal/protocol/common"
)

var (
	tcpMu       sync.Mutex
	tcpListener net.Listener
	tcpConns    = map[string]net.Conn{}
)

// Cjt188TcpServerStop 关闭 CJ/T 188 TCP 接入服务端及全部 concentrator 链路。
func Cjt188TcpServerStop() {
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

// Cjt188TcpServer 启动 CJ/T 188 TCP 接入服务端。
func Cjt188TcpServer(addr string) error {
	tcpMu.Lock()
	if tcpListener != nil {
		tcpMu.Unlock()
		return errors.New("cjt188: tcp server already started")
	}
	lc, err := net.Listen("tcp", addr)
	if err != nil {
		tcpMu.Unlock()
		return err
	}
	tcpListener = lc
	tcpMu.Unlock()
	go Cjt188TcpServerHandler(lc)
	return nil
}

// Cjt188TcpServerHandler 接受连接并逐条处理上行帧。
func Cjt188TcpServerHandler(listener net.Listener) {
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
		go cjt188ServeConn(nc)
	}
}

// cjt188ServeConn 处理一条 concentrator 连接：按帧解析并上报实时数据。
func cjt188ServeConn(nc net.Conn) {
	defer nc.Close()
	payloadBuffer := make([]byte, 0, 256)
	scratchValue := make([]byte, 512)
	for {
		_ = nc.SetReadDeadline(time.Now().Add(120 * time.Second))
		connValue, err := nc.Read(scratchValue)
		if connValue > 0 {
			payloadBuffer = append(payloadBuffer, scratchValue[:connValue]...)
			for {
				frame, rest, ferr := readCjt188RegisterPack(payloadBuffer)
				if ferr != nil || len(rest) == len(payloadBuffer) {
					break
				}
				payloadBuffer = rest
				currentConnValue, derr := cjt188pack.Decode(frame)
				if derr != nil {
					continue
				}
				cjt188OnFrame(nc.RemoteAddr().String(), currentConnValue)
			}
		}
		if err != nil {
			return
		}
	}
}

// cjt188OnFrame 处理一帧解析结果：读应答数据写入实时总线。
func cjt188OnFrame(peer string, protocol *cjt188pack.Protocol) {
	frameList, derr := cjt188pack.DecodeData(protocol.Data)
	if derr != nil || len(frameList) == 0 {
		return
	}
	dev := peer
	for _, it := range frameList {
		frameValue := it.GetFloat64ValueUnsigned()
		common.SetRealPoint(dev, it.GetDataTypeStr(), formatCjt188Value(frameValue), frameValue, common.QualityGood, time.Now(), false, 0)
	}
	cjt188RuntimeEvent(dev, true)
}

// formatCjt188Value 将数值格式化为字符串（保留 3 位小数）。
func formatCjt188Value(count float64) string {
	return fmt.Sprintf("%.3f", count)
}

// getCjt188TcpServerConn 获取某表号当前链路。
func getCjt188TcpServerConn(meterID string) (net.Conn, bool) {
	tcpMu.Lock()
	defer tcpMu.Unlock()
	if connItem, ok := tcpConns[meterID]; ok {
		return connItem, true
	}
	return nil, false
}

// replaceCjt188TcpServerConn 替换某表号链路（重复接入时保新弃旧）。
func replaceCjt188TcpServerConn(meterID string, nc net.Conn) {
	tcpMu.Lock()
	if tcpConns == nil {
		tcpConns = map[string]net.Conn{}
	}
	if old, ok := tcpConns[meterID]; ok && old != nil {
		_ = old.Close()
	}
	tcpConns[meterID] = nc
	tcpMu.Unlock()
}
