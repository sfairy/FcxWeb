// Package DealWithCustomData —— 自定义数据管理协程入口（customDataDealTithPthRead.go）。
//
// 逆向还原依据：legacy/analysis/symbols.json 的
// task/DealWithCustomData 符号族（CustomDataCloseChan / CustomDataTask /
// clearAllCustomTempVar / isChanClose）。
//
// 语义：从实时总线订阅变更点，按 CustomDataDealWithDelayTime 延迟批量
// 求值自定义数据，写回缓存并把设备来源的自定义点落 device_real_data。
package dealwithcustomdata

import (
	"context"
	"log"
	"strconv"
	"sync"
	"time"

	"fcxweb/backend/internal/config"
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/protocol/common"
)

// CustomDataCtl 自定义数据控制器（计算方法见 customDataManPthRead.go）。
type CustomDataCtl struct{}

// chanClosed 通道关闭标记（CustomDataCloseChan 置位，isChanClose 读取）。
var chanClosed = make(chan struct{})

var (
	// chanCloseOnce 保证关闭动作只执行一次
	chanCloseOnce sync.Once
	// customTaskOnce 保证处理协程只启动一次
	customTaskOnce sync.Once
)

// CustomDataCloseChan 关闭自定义数据处理通道（幂等）。
func CustomDataCloseChan() {
	chanCloseOnce.Do(func() {
		close(chanClosed)
	})
}

// isChanClose 通道是否已关闭。
func isChanClose() bool {
	select {
	case <-chanClosed:
		return true
	default:
		return false
	}
}

// CustomDataTask 启动自定义数据处理协程（幂等）：
// 订阅实时总线变更点，按 CustomDataDealWithDelayTime 延迟批量处理。
func CustomDataTask() {
	customTaskOnce.Do(func() {
		go runCustomDataDeal()
	})
}

// runCustomDataDeal 处理循环：合并一个延迟窗口内的变更点批量处理。
func runCustomDataDeal() {
	delay := time.Duration(config.AppData().CustomDataDealWithDelayTime) * time.Millisecond
	if delay <= 0 {
		delay = 100 * time.Millisecond
	}
	cancel, ch := common.SubscribeRealData("DealWithCustomData", nil)
	defer cancel()
	customDataCtl := &CustomDataCtl{}
	if err := customDataCtl.Initctl(); err != nil {
		log.Printf("[DealWithCustomData] 初始化失败: %v", err)
	}
	ticker := time.NewTicker(delay)
	defer ticker.Stop()
	for {
		select {
		case <-chanClosed:
			return
		case <-ticker.C:
			if isChanClose() {
				return
			}
			changed := drainCustomDataChanges(ch)
			if len(changed) == 0 {
				continue
			}
			if err := customDataCtl.runOnce(context.Background()); err != nil {
				log.Printf("[DealWithCustomData] 计算失败: %v", err)
				continue
			}
			persistCustomDataPoints(changed)
			if err := customDataCtl.DealWithCustomAlarmData(context.Background()); err != nil {
				log.Printf("[DealWithCustomData] 报警处理失败: %v", err)
			}
		}
	}
}

// drainCustomDataChanges 取空当前批次的变更点集合。
func drainCustomDataChanges(ch <-chan map[string]common.PointValue) map[string]common.PointValue {
	changed := make(map[string]common.PointValue)
	for {
		select {
		case batch, ok := <-ch:
			if !ok {
				return changed
			}
			for changesKey, changesValue := range batch {
				changed[changesKey] = changesValue
			}
		default:
			return changed
		}
	}
}

// persistCustomDataPoints 把设备来源的自定义点值写回 device_real_data。
func persistCustomDataPoints(changed map[string]common.PointValue) {
	db := models.EnsureDB()
	if db == nil || len(changed) == 0 {
		return
	}
	now := time.Now()
	for _, pv := range changed {
		if pv.Value == "" {
			continue
		}
		if err := db.Exec(
			"UPDATE device_real_data SET value = ?, updated_at = ? WHERE uuid = ?",
			pv.Value, now, pv.Device,
		).Error; err != nil {
			log.Printf("[DealWithCustomData] 自定义点落库失败 uuid=%s: %v", pv.Device, err)
		}
	}
}

// clearAllCustomTempVar 清空自定义数据临时变量缓存。
func clearAllCustomTempVar() {
	st := state()
	st.mu.Lock()
	defer st.mu.Unlock()
	st.tempVars = make(map[string]string)
}

// customDataPointKey 自定义点对应的实时总线点键（设备uuid/点uuid）。
func customDataPointKey(deviceUUID, dataUUID string) string {
	return deviceUUID + "/" + dataUUID
}

// customDataNumeric 宽松解析自定义数据当前值。
func customDataNumeric(textContent string) float64 {
	number, _ := strconv.ParseFloat(textContent, 64)
	return number
}
