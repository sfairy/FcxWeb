// Package ethernetip —— ISMServer 逆向还原（Gather.go）。
package ethernetip

import (
	"sync"
	"time"
)

// ethernetIPGatherOnce 保证采集循环只启动一次。
var ethernetIPGatherOnce sync.Once

func EthernetIPGatherStart() {
	ethernetIPGatherOnce.Do(func() {
		nodes := loadEnabledEthernetIPDevice()
		if len(nodes) == 0 {
			return
		}
		addr := nodes[0].Addr
		gatherKey := nodes[0].Addr
		if gatherKey == "" {
			gatherKey = nodes[0].Tag
		}
		go runEthernetIPDevice(gatherKey, addr, nodes, eipCloseSignal)
	})
}

// waitEthernetIPGather 按间隔等待采集节拍（采集线程外的兜底等待）。
func waitEthernetIPGather() {
	time.Sleep(eipGatherInterval)
}
