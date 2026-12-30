package S7

import (
	"sync"
	"time"
)

// SimS7CloseChan 关闭采集通知通道，终止采集循环。
func SimS7CloseChan() {
	closeOnce.Do(func() {
		gatherMu.Lock()
		defer gatherMu.Unlock()
		for {
			select {
			case <-gatherCh:
				continue
			default:
				close(gatherCh)
				gatherCh = nil
				return
			}
		}
	})
}

// SimS7GatherStart 触发一轮 S7 采集。
func SimS7GatherStart() {
	gatherMu.Lock()
	ch := gatherCh
	gatherMu.Unlock()
	if ch == nil {
		return
	}
	select {
	case ch <- struct{}{}:
	default:
	}
}

// resetSimS7Chan 重建采集通道（用于设备重载后重启采集循环）。
func resetSimS7Chan() {
	closeOnce = sync.Once{}
	gatherMu.Lock()
	gatherCh = make(chan struct{}, 1)
	gatherMu.Unlock()
}

// waitForGather 阻塞等待采集信号，ctx 结束或超时返回 false。
func waitForGather(timeout time.Duration) bool {
	gatherMu.Lock()
	ch := gatherCh
	gatherMu.Unlock()
	if ch == nil {
		return false
	}
	timer := time.NewTimer(timeout)
	defer timer.Stop()
	select {
	case <-ch:
		return true
	case <-timer.C:
		return false
	}
}
