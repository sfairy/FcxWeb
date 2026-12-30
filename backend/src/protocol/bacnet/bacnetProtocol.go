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
	value := bacnetCtl()
	value.mu.Lock()
	defer value.mu.Unlock()
	if !bacnetClosed {
		bacnetClosed = true
		close(bacnetCh)
		bacnetCh = nil
	}
	value.ClearRealData()
}

// BacnetGatherStart 启动 BACnet 采集服务（幂等）：
// 装载设备点表 → 周期采集全部设备 → 写实时总线。
func BacnetGatherStart() {
	value := bacnetCtl()
	if err := value.InitDeviceInfo(); err != nil {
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
			value.mu.Lock()
			names := make([]string, 0, len(value.Devices))
			for key := range value.Devices {
				names = append(names, key)
			}
			value.mu.Unlock()
			for _, value2 := range names {
				if err := value.GatherBacnetDeviceData(value2); err != nil {
					continue
				}
				value.mu.Lock()
				for key2, value3 := range value.RealData {
					common.SetRealPoint("", key2, formatBacnetValue(value3), value3, common.QualityGood, time.Now(), false, 0)
				}
				value.mu.Unlock()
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
func formatBacnetValue(count float64) string {
	return formatFloat(count)
}

func formatFloat(count float64) string {
	// 整数不带小数点，浮点保留 6 位
	if count == float64(int64(count)) {
		return itoa(int64(count))
	}
	return ftoa(count)
}

func itoa(count int64) string {
	if count == 0 {
		return "0"
	}
	neg := count < 0
	if neg {
		count = -count
	}
	var buf [20]byte
	i := len(buf)
	for count > 0 {
		i--
		buf[i] = byte('0' + count%10)
		count /= 10
	}
	if neg {
		i--
		buf[i] = '-'
	}
	return string(buf[i:])
}

func ftoa(count float64) string {
	// 简单十进制展开（6 位有效小数）
	neg := count < 0
	if neg {
		count = -count
	}
	intPart := int64(count)
	frac := count - float64(intPart)
	value := itoa(intPart)
	if frac <= 0 {
		if neg {
			return "-" + value
		}
		return value
	}
	const prec = 6
	value2 := int64(frac * float64(prec))
	fs := itoa(value2)
	for len(fs) < prec {
		fs = "0" + fs
	}
	value += "." + fs
	if neg {
		value = "-" + value
	}
	return value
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
	value := bacnetCtl()
	value.mu.Lock()
	defer value.mu.Unlock()
	if bacnetCh != nil {
		close(bacnetCh)
	}
	bacnetCh = make(chan struct{}, 1)
	bacnetClosed = false
}

// waitForGather 等待采集唤醒（新数据/复位/超时），返回是否被唤醒。
func waitForGather() bool {
	value := bacnetCtl()
	value.mu.Lock()
	ch := bacnetCh
	value.mu.Unlock()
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
	value := bacnetCtl()
	value.mu.Lock()
	defer value.mu.Unlock()
	return bacnetClosed || bacnetCh == nil
}
