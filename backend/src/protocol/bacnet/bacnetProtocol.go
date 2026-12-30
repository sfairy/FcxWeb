// Package bacnet —— ISMServer 逆向还原（bacnetProtocol.go）。
// BACnet 采集入口与通道管理：通道关闭/复位/等待唤醒（与 iec61850 同构）。
package bacnet

import (
	"log"
	"sync"
	"time"

	"ISMServer/protocol/common"
)

// bacnetCtlIns 包级单例（惰性建采集通道）。
var (
	bacnetOnce   sync.Once
	bacnetCtlIns *BacnetCtl
	bacnetCh     chan struct{}
	bacnetClosed bool
)

func bacnetCtl() *BacnetCtl {
	bacnetOnce.Do(func() {
		bacnetCtlIns = &BacnetCtl{}
		bacnetCh = make(chan struct{}, 1)
	})
	return bacnetCtlIns
}

// BacnetCloseChan 关闭采集通道：停止采集循环并清空实时缓存。
func BacnetCloseChan() {
	c := bacnetCtl()
	c.mu.Lock()
	defer c.mu.Unlock()
	if !bacnetClosed {
		bacnetClosed = true
		close(bacnetCh)
		bacnetCh = nil
	}
	c.ClearRealData()
}

// BacnetGatherStart 启动 BACnet 采集服务（幂等）：
// 装载设备点表 → 周期采集全部设备 → 写实时总线。
func BacnetGatherStart() {
	c := bacnetCtl()
	if err := c.InitDeviceInfo(); err != nil {
		return
	}
	go func() {
		defer func() { _ = recover() }()
		ticker := time.NewTicker(5 * time.Second)
		defer ticker.Stop()
		for {
			if isBacnetChanClose() {
				return
			}
			c.mu.Lock()
			names := make([]string, 0, len(c.Devices))
			for n := range c.Devices {
				names = append(names, n)
			}
			c.mu.Unlock()
			for _, n := range names {
				if err := c.GatherBacnetDeviceData(n); err != nil {
					continue
				}
				c.mu.Lock()
				for k, v := range c.RealData {
					common.SetRealPoint("", k, formatBacnetValue(v), v, common.QualityGood, time.Now(), false, 0)
				}
				c.mu.Unlock()
			}
			select {
			case <-bacnetCh:
			case <-ticker.C:
			case <-time.After(60 * time.Second):
				return
			}
		}
	}()
}

// formatBacnetValue 把采集值格式化为实时总线字符串。
func formatBacnetValue(v float64) string {
	return formatFloat(v)
}

func formatFloat(v float64) string {
	// 整数不带小数点，浮点保留 6 位
	if v == float64(int64(v)) {
		return itoa(int64(v))
	}
	return ftoa(v)
}

func itoa(v int64) string {
	if v == 0 {
		return "0"
	}
	neg := v < 0
	if neg {
		v = -v
	}
	var buf [20]byte
	i := len(buf)
	for v > 0 {
		i--
		buf[i] = byte('0' + v%10)
		v /= 10
	}
	if neg {
		i--
		buf[i] = '-'
	}
	return string(buf[i:])
}

func ftoa(v float64) string {
	// 简单十进制展开（6 位有效小数）
	neg := v < 0
	if neg {
		v = -v
	}
	intPart := int64(v)
	frac := v - float64(intPart)
	s := itoa(intPart)
	if frac <= 0 {
		if neg {
			return "-" + s
		}
		return s
	}
	const prec = 6
	f := int64(frac * float64(prec))
	fs := itoa(f)
	for len(fs) < prec {
		fs = "0" + fs
	}
	s += "." + fs
	if neg {
		s = "-" + s
	}
	return s
}

// bacnetRuntimeEvent 记录一次运行事件（采集/写点/异常）。
func bacnetRuntimeEvent(format string, args ...any) {
	if len(args) == 0 {
		log.Println(append([]any{"[bacnet]"}, format)...)
		return
	}
	log.Printf("[bacnet] "+format, args...)
}

// resetBacnetChan 复位采集通道（关闭旧通道并重建），用于设备配置变更后重启采集。
func resetBacnetChan() {
	c := bacnetCtl()
	c.mu.Lock()
	defer c.mu.Unlock()
	if bacnetCh != nil {
		close(bacnetCh)
	}
	bacnetCh = make(chan struct{}, 1)
	bacnetClosed = false
}

// waitForGather 等待采集唤醒（新数据/复位/超时），返回是否被唤醒。
func waitForGather() bool {
	c := bacnetCtl()
	c.mu.Lock()
	ch := bacnetCh
	c.mu.Unlock()
	if ch == nil {
		return false
	}
	select {
	case <-ch:
		return true
	case <-time.After(60 * time.Second):
		return false
	}
}

// isBacnetChanClose 判断采集通道是否已关闭。
func isBacnetChanClose() bool {
	c := bacnetCtl()
	c.mu.Lock()
	defer c.mu.Unlock()
	return bacnetClosed || bacnetCh == nil
}
