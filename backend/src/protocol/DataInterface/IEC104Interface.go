package DataInterface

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
	defer IEC104Wg.Done()
	for {
		ch := getIEC104InterfaceChan()
		rows := loadInterfaceRows(4)
		if len(rows) == 0 {
			select {
			case <-ch:
				return
			case <-time.After(time.Second):
				continue
			}
		}

		ctx, cancel := context.WithCancel(context.Background())
		var wg sync.WaitGroup
		for _, row := range rows {
			var conf iec104Data
			if err := parseFlexibleStringJSON(row.InterfaceContent, &conf); err != nil {
				log.Printf("[IEC104] parse config failed: %s %v", row.InterfaceUuid, err)
				continue
			}
			conf.InterfaceUUID = row.InterfaceUuid
			conf.InterfaceName = row.InterfaceName
			conf.ProjectUUID = row.ProjectUuid
			muids := splitCSV(row.InterfaceDataUuid)
			points := loadIEC104Points(muids)
			ctl := newIEC104Ctl(conf, points)
			log.Printf("[IEC104] interface %s start port=%d addr=%d points=%d", row.InterfaceName, ctl.Port, ctl.CommonAddr, len(points))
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
