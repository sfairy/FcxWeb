package datainterface

import (
	"context"
	"log"
	"sync"
	"time"
)

var (
	iec104IfMu           sync.Mutex
	iec104IfCh           = make(chan struct{})
	iec104ChanMu         sync.Mutex
	GIEC104InterfaceChan = make(chan struct{})
	IEC104Wg             sync.WaitGroup
)

func resetIEC104InterfaceChan() {
	iec104ChanMu.Lock()
	GIEC104InterfaceChan = make(chan struct{})
	iec104ChanMu.Unlock()
}

func getIEC104InterfaceChan() chan struct{} {
	iec104ChanMu.Lock()
	defer iec104ChanMu.Unlock()
	return GIEC104InterfaceChan
}

// IEC104InterfaceStart 读取 interface_type=4 的接口配置，装配点位并启动 IEC104 从站。
func IEC104InterfaceStart() {
	for {
		ch := getIEC104InterfaceChan()
		if isChanClose(ch) {
			resetIEC104InterfaceChan()
			ch = getIEC104InterfaceChan()
		}
		queryRows := loadInterfaceRows(4)
		if len(queryRows) == 0 {
			select {
			case <-ch:
				return
			case <-time.After(time.Second):
				continue
			}
		}

		ctx, cancel := context.WithCancel(context.Background())
		var wg sync.WaitGroup
		for _, databaseRow := range queryRows {
			var conf iec104Data
			if err := parseFlexibleStringJSON(databaseRow.InterfaceContent, &conf); err != nil {
				log.Printf("[IEC104] parse config failed: %s %v", databaseRow.InterfaceUuid, err)
				continue
			}
			conf.InterfaceUUID = databaseRow.InterfaceUuid
			conf.InterfaceName = databaseRow.InterfaceName
			conf.ProjectUUID = databaseRow.ProjectUuid
			muids := splitCSV(databaseRow.InterfaceDataUuid)
			points := loadIEC104Points(muids)
			ctl := newIEC104Ctl(conf, points)
			log.Printf("[IEC104] interface %s start port=%d addr=%d points=%d", databaseRow.InterfaceName, ctl.Port, ctl.CommonAddr, len(points))
			wg.Add(1)
			go func() {
				defer wg.Done()
				if err := ctl.Start(ctx); err != nil {
					log.Printf("[IEC104] server stopped: %v", err)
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
