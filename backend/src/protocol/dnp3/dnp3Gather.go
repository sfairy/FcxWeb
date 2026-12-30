// Package dnp3 —— DNP3 采集与适配运行时。
package dnp3

import (
	"log"
	"net"
	"os"
	"strings"
	"sync"
	"time"

	"ISMServer/models"
)

var dnp3RunGuard = struct {
	sync.Mutex
	ln      net.Listener
	conns   map[net.Conn]struct{}
	started bool
}{}

// DNP3GatherStart 启动 DNP3 适配采集循环与 TCP 监听。
func DNP3GatherStart() {
	dnp3ChanMu.Lock()
	dnp3ChanClosed = false
	dnp3ChanMu.Unlock()

	dnp3RunGuard.Lock()
	if dnp3RunGuard.started {
		dnp3RunGuard.Unlock()
		return
	}
	dnp3RunGuard.started = true
	dnp3RunGuard.conns = map[net.Conn]struct{}{}
	dnp3RunGuard.Unlock()

	addr := strings.TrimSpace(os.Getenv("DNP3_LISTEN"))
	if addr == "" {
		addr = ":20000"
	}
	if ln, err := net.Listen("tcp", addr); err == nil {
		dnp3RunGuard.Lock()
		dnp3RunGuard.ln = ln
		dnp3RunGuard.Unlock()
		log.Printf("[dnp3] server listening on %s", addr)
		go func() {
			for {
				conn, err := ln.Accept()
				if err != nil {
					return
				}
				dnp3RunGuard.Lock()
				dnp3RunGuard.conns[conn] = struct{}{}
				dnp3RunGuard.Unlock()
				go func(conn2 net.Conn) {
					defer func() {
						dnp3RunGuard.Lock()
						delete(dnp3RunGuard.conns, conn2)
						dnp3RunGuard.Unlock()
						_ = conn2.Close()
					}()
					buf := make([]byte, 512)
					for {
						_ = conn2.SetReadDeadline(time.Now().Add(30 * time.Second))
						value, err := conn2.Read(buf)
						if err != nil || value == 0 {
							return
						}
						// 回显/应答占位，保持链路有效性；真实点表由下方采集循环同步。
						_, _ = conn2.Write(buf[:value])
					}
				}(conn)
			}
		}()
	} else {
		log.Printf("[dnp3] listen %s failed: %v", addr, err)
	}

	go func() {
		ticker := time.NewTicker(5 * time.Second)
		defer ticker.Stop()
		for range ticker.C {
			if isDNP3ChanClose() {
				return
			}
			dnp3SyncDataContext()
		}
	}()
}

// dnp3SyncDataContext 将 device_real_data 的值同步到 DNP3 数据上下文。
func dnp3SyncDataContext() {
	if models.DB == nil || isDNP3ChanClose() {
		return
	}
	var rows []*models.Dnp3DevicesDataModel
	if err := models.DB.Find(&rows).Error; err != nil {
		return
	}
	for _, row := range rows {
		if row == nil || row.Uuid == "" {
			continue
		}
		var real models.DeviceRealData
		if err := models.DB.Where("model_data_uuid = ? OR uuid = ?", row.Uuid, row.Uuid).First(&real).Error; err != nil {
			continue
		}
		dnp3DataContextMu.Lock()
		dnp3DataContext[row.Uuid] = real.Value
		dnp3DataContextMu.Unlock()
	}
}
