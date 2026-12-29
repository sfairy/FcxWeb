// Package sl651 —— ISMServer 逆向还原（gather.go）。
package sl651

import (
	"sync"
)

// sl651GatherOnce 保证采集循环只启动一次。
var sl651GatherOnce sync.Once

func SL651GatherStart() {
	sl651GatherOnce.Do(func() {
		SL651ReloadStations()
		go sl651ConnPthread()
	})
}
