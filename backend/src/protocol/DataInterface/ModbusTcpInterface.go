// Package DataInterface —— ISMServer 逆向还原（ModbusTcpInterface.go）。
package DataInterface

import (
	"context"
	"log"
	"sync"
	"time"
)

// modbusTcpIfMu / modbusTcpIfCh 为 Modbus TCP 数据接口通道。
var (
	modbusTcpIfMu sync.Mutex
	modbusTcpIfCh = make(chan struct{})
)

func ModbusTcpInterfaceCloseChan() {
	modbusTcpIfMu.Lock()
	defer modbusTcpIfMu.Unlock()
	select {
	case <-modbusTcpIfCh:
	default:
		close(modbusTcpIfCh)
	}
}

// ModbusTcpInterfaceStart 读取 interface_type=5 配置并启动 Modbus TCP 从站。
func ModbusTcpInterfaceStart() {
	for {
		modbusTcpIfMu.Lock()
		ch := modbusTcpIfCh
		modbusTcpIfMu.Unlock()
		if isModbusTcpChanClose() {
			resetModbusTcpInterfaceChan()
			modbusTcpIfMu.Lock()
			ch = modbusTcpIfCh
			modbusTcpIfMu.Unlock()
		}

		tcpRows := loadInterfaceRows(5)
		if len(tcpRows) == 0 {
			select {
			case <-ch:
				return
			case <-time.After(time.Second):
				continue
			}
		}

		ctx, cancel := context.WithCancel(context.Background())
		var wg sync.WaitGroup
		for _, tcpRow := range tcpRows {
			var conf modbustcpData
			if err := parseFlexibleStringJSON(tcpRow.InterfaceContent, &conf); err != nil {
				log.Printf("[ModbusTCP] parse config failed: %s %v", tcpRow.InterfaceUuid, err)
				continue
			}
			ctl := &ModbusTcpPushDataCtl{
				Port:          int(conf.Port),
				SlaveAddr:     int(conf.Addr),
				UnitID:        uint8(conf.Addr),
				InterfaceUUID: tcpRow.InterfaceUuid,
				InterfaceName: tcpRow.InterfaceName,
				ProjectUUID:   tcpRow.ProjectUuid,
				Points:        loadModbusTcpPoints(splitCSV(tcpRow.InterfaceDataUuid)),
			}
			log.Printf("[ModbusTCP] interface %s start port=%d addr=%d points=%d", tcpRow.InterfaceName, ctl.Port, ctl.SlaveAddr, len(ctl.Points))
			wg.Add(1)
			go func() {
				defer wg.Done()
				if err := ctl.StartModbusTcpServer(ctx); err != nil {
					log.Printf("[ModbusTCP] server stopped: %v", err)
				}
			}()
		}

		select {
		case <-ch:
			cancel()
			wg.Wait()
			return
		}
	}
}

func resetModbusTcpInterfaceChan() {
	modbusTcpIfMu.Lock()
	defer modbusTcpIfMu.Unlock()
	modbusTcpIfCh = make(chan struct{})
}
