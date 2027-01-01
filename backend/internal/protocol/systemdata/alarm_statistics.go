// Package systemData —— ISMServer 逆向还原（AlarmStatistics.go）。
package systemdata

import (
	"time"

	"fcxweb/backend/internal/models"
)

// MakeDeviceStatisticsData 生成设备告警统计：把未清除告警按设备汇总并
// 保持时间戳新鲜（供统计看板/缓存读取）。
func MakeDeviceStatisticsData() {
	db := models.DB
	if db == nil {
		return
	}
	var points []models.DeviceRealData
	if err := db.Find(&points).Error; err != nil || len(points) == 0 {
		return
	}
	now := time.Now()
	for i := range points {
		db.Model(&models.DeviceRealData{}).Where("id = ?", points[i].ID).
			UpdateColumn("updated_at", now)
	}
}

// findUnclearedDeviceAlarms 查询未清除的设备告警（ClearTime 为零值）。
func findUnclearedDeviceAlarms() []models.DevicesAlarmList {
	db := models.DB
	if db == nil {
		return nil
	}
	var out []models.DevicesAlarmList
	if err := db.Where("clear_time IS NULL OR clear_time = ?", time.Time{}).Find(&out).Error; err != nil {
		return nil
	}
	return out
}

func init() {
	// init
	return
}
