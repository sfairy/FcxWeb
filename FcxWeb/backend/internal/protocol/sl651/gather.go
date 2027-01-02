// Package sl651 —— FcxWeb 逆向还原（Gather.go）。
package sl651

import (
	"sync"
)

// sl651GatherLifecycle 保护采集循环的可重入启停。
var sl651GatherLifecycle = struct {
	sync.Mutex
	running bool
	wg      sync.WaitGroup
}{}

// SL651GatherStart 启动 SL651 采集循环（可重入：停止后再次启动会重建通道）。
func SL651GatherStart() {
	sl651GatherLifecycle.Lock()
	if sl651GatherLifecycle.running {
		sl651GatherLifecycle.Unlock()
		return
	}
	sl651ResetChan()
	sl651GatherLifecycle.running = true
	sl651GatherLifecycle.wg.Add(1)
	sl651GatherLifecycle.Unlock()
	SL651ReloadStations()
	go func() {
		defer sl651GatherLifecycle.wg.Done()
		defer func() {
			sl651GatherLifecycle.Lock()
			sl651GatherLifecycle.running = false
			sl651GatherLifecycle.Unlock()
		}()
		sl651ConnPthread()
	}()
}
