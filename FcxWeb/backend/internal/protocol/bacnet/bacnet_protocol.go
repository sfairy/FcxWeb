// Package bacnet —— FcxWeb 逆向还原（BacnetProtocol.go）。
// BACnet 采集入口与通道管理：通道关闭/复位/等待唤醒（与 iec61850 同构）。
package bacnet

import (
	"log"
	"sync"
	"time"

	"fcxweb/backend/internal/protocol/common"
)

// bacnetCtlIns 包级单例（惰性建采集通道）。
var (
	bacnetOnce    sync.Once
	bacnetCtlIns  *BacnetCtl
	bacnetCh      chan struct{}
	bacnetClosed  bool
	bacnetRunning bool
	bacnetWG      sync.WaitGroup
)

func bacnetCtl() *BacnetCtl {
	bacnetOnce.Do(func() {
		bacnetCtlIns = &BacnetCtl{}
		bacnetCh = make(chan struct{}, 1)
	})
	return bacnetCtlIns
}

// BacnetCloseChan 关闭采集通道：停止采集循环并清空实时缓存（可重入）。
func BacnetCloseChan() {
	chanValue := bacnetCtl()
	chanValue.mu.Lock()
	if !bacnetClosed {
		bacnetClosed = true
		if bacnetCh != nil {
			close(bacnetCh)
		}
		bacnetCh = nil
	}
	bacnetRunning = false
	chanValue.mu.Unlock()
	bacnetWG.Wait()
	chanValue.ClearRealData()
}

// BacnetGatherStart 启动 BACnet 采集服务（可重入幂等）：
// 装载设备点表 → 周期采集全部设备 → 写实时总线。
func BacnetGatherStart() {
	gatherValue := bacnetCtl()
	gatherValue.mu.Lock()
	if bacnetRunning {
		gatherValue.mu.Unlock()
		return
	}
	if bacnetCh == nil || bacnetClosed {
		bacnetCh = make(chan struct{}, 1)
		bacnetClosed = false
	}
	bacnetRunning = true
	bacnetWG.Add(1)
	gatherValue.mu.Unlock()
	if err := gatherValue.InitDeviceInfo(); err != nil {
		gatherValue.mu.Lock()
		bacnetRunning = false
		gatherValue.mu.Unlock()
		bacnetWG.Done()
		return
	}
	go func() {
		defer bacnetWG.Done()
		defer func() { _ = recover() }()
		gatherValue.mu.Lock()
		ch := bacnetCh
		gatherValue.mu.Unlock()
		if ch == nil {
			return
		}
		ticker := time.NewTicker(5 * time.Second)
		defer ticker.Stop()
		for {
			if isBacnetChanClose() {
				return
			}
			gatherValue.mu.Lock()
			names := make([]string, 0, len(gatherValue.Devices))
			for gatherKey := range gatherValue.Devices {
				names = append(names, gatherKey)
			}
			gatherValue.mu.Unlock()
			for _, currentGatherValue := range names {
				if err := gatherValue.GatherBacnetDeviceData(currentGatherValue); err != nil {
					continue
				}
				gatherValue.mu.Lock()
				for currentGatherKey, previousGatherValue := range gatherValue.RealData {
					common.SetRealPoint("", currentGatherKey, formatBacnetValue(previousGatherValue), previousGatherValue, common.QualityGood, time.Now(), false, 0)
				}
				gatherValue.mu.Unlock()
			}
			select {
			case <-ch:
				if isBacnetChanClose() {
					return
				}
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
	var payloadBytes [20]byte
	i := len(payloadBytes)
	for count > 0 {
		i--
		payloadBytes[i] = byte('0' + count%10)
		count /= 10
	}
	if neg {
		i--
		payloadBytes[i] = '-'
	}
	return string(payloadBytes[i:])
}

func ftoa(count float64) string {
	// 简单十进制展开（6 位有效小数）
	neg := count < 0
	if neg {
		count = -count
	}
	intPart := int64(count)
	frac := count - float64(intPart)
	ftoaValue := itoa(intPart)
	if frac <= 0 {
		if neg {
			return "-" + ftoaValue
		}
		return ftoaValue
	}
	const prec = 6
	numberValue := int64(frac * float64(prec))
	fs := itoa(numberValue)
	for len(fs) < prec {
		fs = "0" + fs
	}
	ftoaValue += "." + fs
	if neg {
		ftoaValue = "-" + ftoaValue
	}
	return ftoaValue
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
	chanValue := bacnetCtl()
	chanValue.mu.Lock()
	defer chanValue.mu.Unlock()
	if bacnetCh != nil && !bacnetClosed {
		close(bacnetCh)
	}
	bacnetCh = make(chan struct{}, 1)
	bacnetClosed = false
}

// waitForGather 等待采集唤醒（新数据/复位/超时），返回是否被唤醒。
func waitForGather() bool {
	gatherValue := bacnetCtl()
	gatherValue.mu.Lock()
	ch := bacnetCh
	gatherValue.mu.Unlock()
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
	chanValue := bacnetCtl()
	chanValue.mu.Lock()
	defer chanValue.mu.Unlock()
	return bacnetClosed || bacnetCh == nil
}
