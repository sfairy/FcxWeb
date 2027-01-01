// Package iec104 —— IEC 60870-5-104 服务端监听与连接调度。
package iec104

import (
	"log"
	"net"
	"os"
	"strings"
	"sync"
	"time"
)

var iecSrvGuard = struct {
	sync.Mutex
	ln      net.Listener
	conns   map[net.Conn]struct{}
	started bool
}{}

// defaultIEC104ListenAddr 返回 IEC104 服务端监听地址。
func defaultIEC104ListenAddr() string {
	if text := strings.TrimSpace(os.Getenv("IEC104_LISTEN")); text != "" {
		return text
	}
	return ":2404"
}

// startIEC104Server 启动 IEC104 TCP 监听（幂等）。
func startIEC104Server() {
	iecSrvGuard.Lock()
	if iecSrvGuard.started {
		iecSrvGuard.Unlock()
		return
	}
	iecSrvGuard.started = true
	iecSrvGuard.conns = map[net.Conn]struct{}{}
	iecSrvGuard.Unlock()

	addr := defaultIEC104ListenAddr()
	ln, err := net.Listen("tcp", addr)
	if err != nil {
		log.Printf("[iec104] listen %s failed: %v", addr, err)
		iecSrvGuard.Lock()
		iecSrvGuard.started = false
		iecSrvGuard.Unlock()
		return
	}
	iecSrvGuard.Lock()
	iecSrvGuard.ln = ln
	iecSrvGuard.Unlock()
	log.Printf("[iec104] server listening on %s", addr)

	go func() {
		for {
			conn, err := ln.Accept()
			if err != nil {
				return
			}
			iecSrvGuard.Lock()
			iecSrvGuard.conns[conn] = struct{}{}
			iecSrvGuard.Unlock()
			go handleIEC104Conn(conn)
		}
	}()
}

// handleIEC104Conn 为每个主站连接建立独立控制器并启动采集/应答循环。
func handleIEC104Conn(conn net.Conn) {
	defer func() {
		_ = recover()
		iecSrvGuard.Lock()
		delete(iecSrvGuard.conns, conn)
		iecSrvGuard.Unlock()
		_ = conn.Close()
	}()
	ctl := NewIEC1045Ctl(defaultIEC104CommonAddress())
	_ = ctl.InitDeviceInfo()
	if err := ctl.OnConnectHandler(conn); err != nil {
		log.Printf("[iec104] connect handler failed: %v", err)
		return
	}
	ticker := time.NewTicker(2 * time.Second)
	defer ticker.Stop()
	for range ticker.C {
		ctl.mu.Lock()
		connected := ctl.conn != nil
		ctl.mu.Unlock()
		if !connected {
			return
		}
		_ = ctl.GatherIEC104DeviceData()
	}
}

// defaultIEC104CommonAddress 返回默认公共地址。
func defaultIEC104CommonAddress() uint16 {
	if text := strings.TrimSpace(os.Getenv("IEC104_COM_ADDR")); text != "" {
		var count uint16
		for i := 0; i < len(text); i++ {
			if text[i] < '0' || text[i] > '9' {
				return 1
			}
			count = count*10 + uint16(text[i]-'0')
		}
		if count > 0 {
			return count
		}
	}
	return 1
}

// stopIEC104Server 关闭监听与全部连接。
func stopIEC104Server() {
	iecSrvGuard.Lock()
	ln := iecSrvGuard.ln
	iecSrvGuard.ln = nil
	iecSrvGuard.started = false
	for serverKey := range iecSrvGuard.conns {
		_ = serverKey.Close()
	}
	iecSrvGuard.conns = map[net.Conn]struct{}{}
	iecSrvGuard.Unlock()
	if ln != nil {
		_ = ln.Close()
	}
}
