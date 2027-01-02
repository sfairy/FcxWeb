// Package ethernetip —— FcxWeb 逆向还原（Gather.go）。
package ethernetip

import (
	"sync"
	"time"
)

// ethernetIPGatherLifecycle 保护 EtherNet/IP 采集的可重入启停。
var ethernetIPGatherLifecycle = struct {
	sync.Mutex
	running bool
	wg      sync.WaitGroup
}{}

func EthernetIPGatherStart() {
	ethernetIPGatherLifecycle.Lock()
	if ethernetIPGatherLifecycle.running {
		ethernetIPGatherLifecycle.Unlock()
		return
	}
	eipCloseMu.Lock()
	select {
	case <-eipCloseSignal:
		eipCloseSignal = make(chan struct{})
	default:
	}
	done := eipCloseSignal
	eipCloseMu.Unlock()
	nodes := loadEnabledEthernetIPDevice()
	if len(nodes) == 0 {
		ethernetIPGatherLifecycle.Unlock()
		return
	}
	addr := nodes[0].Addr
	gatherKey := nodes[0].Addr
	if gatherKey == "" {
		gatherKey = nodes[0].Tag
	}
	ethernetIPGatherLifecycle.running = true
	ethernetIPGatherLifecycle.wg.Add(1)
	ethernetIPGatherLifecycle.Unlock()
	go func() {
		defer ethernetIPGatherLifecycle.wg.Done()
		defer func() {
			ethernetIPGatherLifecycle.Lock()
			ethernetIPGatherLifecycle.running = false
			ethernetIPGatherLifecycle.Unlock()
		}()
		runEthernetIPDevice(gatherKey, addr, nodes, done)
	}()
}

// waitEthernetIPGather 按间隔等待采集节拍（采集线程外的兜底等待）。
func waitEthernetIPGather() {
	time.Sleep(eipGatherInterval)
}
