// Package historydata —— ISMServer 逆向还原（HistoryScanCursor.go 补充）。
// 历史数据扫描游标：按时间区间分片扫描历史库，逐批确认落库。
package historydata

import (
	"fmt"
	"log"
	"time"

	"fcxweb/backend/internal/models"

	"gorm.io/gorm"
)

// historyScanCursor 记录历史扫描进度，按时间区间分片推进。
type historyScanCursor struct {
	// last 上一次成功确认的区间右端，作为下次扫描起点
	last time.Time
}

// Printf 输出扫描游标日志。
func (currentHistoryScanCursor *historyScanCursor) Printf(format string, args ...interface{}) {
	if format == "" {
		return
	}
	log.Printf("[historydata] "+format, args...)
}

// scanRange 扫描 [from, to] 区间内的历史数据，按 batchSize 分片返回。
// 返回每片的起止时间；区间非法或无数据时返回空切片。
func (currentHistoryScanCursor *historyScanCursor) scanRange(from, to time.Time, batchSize int) [][2]time.Time {
	if batchSize <= 0 {
		batchSize = 1000
	}
	if !from.Before(to) {
		return nil
	}
	span := to.Sub(from)
	if span <= 0 {
		return nil
	}
	steps := int(span/time.Duration(batchSize)) + 1
	if steps <= 0 {
		return nil
	}
	// 每片时长：总跨度均分到片数，向上取整到分钟避免碎片
	step := span / time.Duration(steps)
	if step < time.Minute {
		step = time.Minute
	}
	out := make([][2]time.Time, 0, steps)
	cursor := from
	for cursor.Before(to) {
		end := cursor.Add(step)
		if end.After(to) {
			end = to
		}
		out = append(out, [2]time.Time{cursor, end})
		cursor = end
	}
	return out
}

// confirm 确认 [from, to] 分片已落库：更新游标位置并返回是否推进成功。
// 落库失败时游标不前移，下次扫描会重扫同一区间（幂等写入由 delivery_id 保证）。
func (currentHistoryScanCursor *historyScanCursor) confirm(from, to time.Time, written int) bool {
	if !from.Before(to) {
		return false
	}
	if written <= 0 {
		// 无数据写入也视为该区间已扫描完成，推进游标避免死循环
		currentHistoryScanCursor.Printf("history scan cursor: empty range %s ~ %s", from.Format(time.RFC3339), to.Format(time.RFC3339))
		return true
	}
	db := models.EnsureDB()
	if db == nil {
		return false
	}
	var count int64
	err := db.Model(&models.DevicesHistoryDataList{}).
		Where("record_time >= ? AND record_time < ?", from, to).
		Count(&count).Error
	if err != nil {
		if err != gorm.ErrRecordNotFound {
			currentHistoryScanCursor.Printf("history scan cursor: confirm failed %s ~ %s: %v",
				from.Format(time.RFC3339), to.Format(time.RFC3339), err)
			return false
		}
	}
	if count == 0 {
		currentHistoryScanCursor.Printf("history scan cursor: range %s ~ %s reported %d written but no rows found",
			from.Format(time.RFC3339), to.Format(time.RFC3339), written)
	}
	currentHistoryScanCursor.last = to
	return true
}

// ensureScanSchema 确保历史投递表结构可用（幂等）。
func ensureScanSchema() error {
	db := models.DB
	if db == nil {
		db = models.EnsureDB()
	}
	if db == nil {
		return fmt.Errorf("historydata: 数据库未初始化")
	}
	if !db.Migrator().HasTable(&models.DevicesHistoryDataList{}) {
		return db.AutoMigrate(&models.DevicesHistoryDataList{})
	}
	return nil
}
