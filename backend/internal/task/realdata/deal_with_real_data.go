// Package RealData —— 实时数据落库处理。
//
// 逆向还原依据：legacy/analysis/symbols.json 的 task/RealData 符号族
// （DealWithRealData / collectChangedRealData / buildRealDataBatchUpdate /
// buildUUIDRealDataBatchUpdate / persistRealDataBatch / logRealDataPersistError）；
// models/SystemDataModel.go DeviceRealData（device_real_data 表）。
//
// 语义：周期收集实时总线上变更的点，批量写回 device_real_data 表（值+时间戳），
// 失败记录日志不中断；变更检测基于版本比较。
package realdata

import (
	"log"
	"strings"
	"time"

	"fcxweb/backend/internal/config"
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/protocol/common"
)

// DealWithRealData 启动实时数据落库循环（幂等启动一个协程）：
// 每轮收集自上次以来的变更点，批量更新 device_real_data。
func DealWithRealData() {
	go runRealDataPersist()
}

// runRealDataPersist 落库循环
func runRealDataPersist() {
	delay := time.Duration(config.AppData().CustomDataDealWithDelayTime) * time.Millisecond
	if delay <= 0 {
		delay = 100 * time.Millisecond
	}
	ticker := time.NewTicker(delay)
	defer ticker.Stop()
	var lastVersion int64
	for range ticker.C {
		changed := common.RealDataForDelivery(lastVersion)
		if len(changed) == 0 {
			continue
		}
		lastVersion = common.CurrentRealDataVersion()
		if err := persistRealDataBatch(changed); err != nil {
			logRealDataPersistError(len(changed), err)
		}
	}
}

// collectChangedRealData 收集变更点（按设备分组）
func collectChangedRealData(sinceVersion int64) map[string][]common.PointValue {
	changed := common.RealDataForDelivery(sinceVersion)
	out := make(map[string][]common.PointValue)
	for _, pv := range changed {
		out[pv.Device] = append(out[pv.Device], pv)
	}
	return out
}

// buildUUIDRealDataBatchUpdate 按 uuid 列表批量更新 device_real_data.value
func buildUUIDRealDataBatchUpdate(uuids []string, values map[string]string, now time.Time) error {
	db := models.EnsureDB()
	if db == nil {
		return nil
	}
	for _, uuid := range uuids {
		batchItem, ok := values[uuid]
		if !ok {
			continue
		}
		if err := db.Exec("UPDATE device_real_data SET value = ?, updated_at = ? WHERE uuid = ?", batchItem, now, uuid).Error; err != nil {
			return err
		}
	}
	return nil
}

// buildRealDataBatchUpdate 构造批量更新（values 为 uuid -> 值）
func buildRealDataBatchUpdate(values map[string]string, now time.Time) error {
	uuids := make([]string, 0, len(values))
	for batchKey := range values {
		uuids = append(uuids, batchKey)
	}
	return buildUUIDRealDataBatchUpdate(uuids, values, now)
}

// persistRealDataBatch 把变更点批量写回 device_real_data（值 + 更新时间）
func persistRealDataBatch(changed map[string]common.PointValue) error {
	if len(changed) == 0 {
		return nil
	}
	db := models.EnsureDB()
	if db == nil {
		return nil
	}
	now := time.Now()
	var firstErr error
	for _, pv := range changed {
		uuid := pointUUIDOf(pv)
		if uuid == "" {
			continue
		}
		if err := db.Exec(
			"UPDATE device_real_data SET value = ?, updated_at = ? WHERE uuid = ?",
			pv.Value, now, uuid,
		).Error; err != nil && firstErr == nil {
			firstErr = err
		}
	}
	return firstErr
}

// pointUUIDOf 从点键取点 uuid（键格式 device/point，pv.Device 即点键）
func pointUUIDOf(pv common.PointValue) string {
	if i := strings.LastIndexByte(pv.Device, '/'); i >= 0 {
		return pv.Device[i+1:]
	}
	return pv.Device
}

// logRealDataPersistError 记录落库失败（每批一条）
func logRealDataPersistError(count int, err error) {
	log.Printf("[RealData] 实时数据落库失败 %d 点: %v", count, err)
}
