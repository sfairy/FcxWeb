// Package systemData —— ISMServer 逆向还原（SystemSelfData.go）。
package systemdata

import (
	"strconv"
	"time"

	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/protocol/common"
)

// MakeSystemDataPthread 系统自身数据线程：周期采集运行指标写实时总线。
func MakeSystemDataPthread() {
	ticker := time.NewTicker(time.Minute)
	defer ticker.Stop()
	for range ticker.C {
		if db := models.DB; db != nil {
			var pthreadRows []models.SystemDataModel
			if err := db.Find(&pthreadRows).Error; err == nil {
				for _, pthreadRow := range pthreadRows {
					common.SetRealPoint("system", pthreadRow.Uuid, pthreadRow.Value, parseFloatSafe(pthreadRow.Value), common.QualityGood, time.Now(), true, time.Minute)
				}
			}
		}
	}
}

// parseFloatSafe 解析浮点，失败返回 0。
func parseFloatSafe(text string) float64 {
	number, err := strconv.ParseFloat(text, 64)
	if err != nil {
		return 0
	}
	return number
}
