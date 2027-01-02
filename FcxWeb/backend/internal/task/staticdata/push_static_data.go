// Package staticData —— 静态数据处理（PushStaticData.go）。
//
// 逆向还原依据：legacy/analysis/symbols.json 的 task/staticData 符号族
// （PushStaticCloseChan / PushStaticDataTask / captureStaticDeviceSnapshot /
//
//	loadStaticDeviceSnapshot / waitStaticData）；
//
// models/StaticDataModel.go StaticData（static_data 表）。
//
// 语义：按 StaticDataDealWithDelayTime 周期把 static_data 表快照推入内存，
// 采集线程经快照读取最新静态数据；通道关闭时协程退出。
package staticdata

import (
	"log"
	"sync"
	"time"

	"fcxweb/backend/internal/config"
	"fcxweb/backend/internal/lifecycle"
	"fcxweb/backend/internal/models"
)

// staticDeviceSnapshot 静态设备数据快照：
// 推送任务与采集线程之间交换的最新静态数据集合。
type staticDeviceSnapshot struct {
	// mu 保护 rows 的并发读写
	mu sync.RWMutex
	// rows 最新快照行（静态数据表记录）
	snapshotRows []models.StaticData
	// version 快照版本号（单调递增）
	version int64
}

// pushData 推送静态数据到实时缓存：
// 以传入行集整体替换快照内容并递增版本号。
func (currentStaticDeviceSnapshot *staticDeviceSnapshot) pushData(queryRows []models.StaticData) {
	if currentStaticDeviceSnapshot == nil {
		return
	}
	currentStaticDeviceSnapshot.mu.Lock()
	defer currentStaticDeviceSnapshot.mu.Unlock()
	currentStaticDeviceSnapshot.snapshotRows = queryRows
	currentStaticDeviceSnapshot.version++
}

// staticSnapshot 静态数据全局快照。
var staticSnapshot = &staticDeviceSnapshot{}

// pushChan 推送协程退出通道。
var (
	pushChan      = make(chan struct{})
	pushCloseOnce sync.Once
)

// PushStaticCloseChan 关闭静态数据推送通道（幂等，协程随后退出）。
func PushStaticCloseChan() {
	pushCloseOnce.Do(func() {
		close(pushChan)
	})
}

// PushStaticDataTask 启动静态数据推送协程（每 StaticDataDealWithDelayTime 一轮）。
func PushStaticDataTask() {
	delay := time.Duration(config.AppData().StaticDataDealWithDelayTime) * time.Millisecond
	if delay <= 0 {
		delay = time.Second
	}
	ticker := time.NewTicker(delay)
	defer ticker.Stop()
	for {
		select {
		case <-pushChan:
			return
		case <-ticker.C:
			if lifecycle.IsActive() {
				captureStaticDeviceSnapshot()
			}
		}
	}
}

// captureStaticDeviceSnapshot 从数据库加载静态数据并推入全局快照。
func captureStaticDeviceSnapshot() {
	db := models.EnsureDB()
	if db == nil {
		return
	}
	var snapshotRows []models.StaticData
	if err := db.Find(&snapshotRows).Error; err != nil {
		log.Printf("[staticData] 加载静态数据失败: %v", err)
		return
	}
	staticSnapshot.pushData(snapshotRows)
}

// loadStaticDeviceSnapshot 读取最新静态数据快照行（无快照时返回 nil）。
func loadStaticDeviceSnapshot() []models.StaticData {
	staticSnapshot.mu.RLock()
	defer staticSnapshot.mu.RUnlock()
	if len(staticSnapshot.snapshotRows) == 0 {
		return nil
	}
	out := make([]models.StaticData, len(staticSnapshot.snapshotRows))
	copy(out, staticSnapshot.snapshotRows)
	return out
}

// waitStaticData 阻塞直到通道关闭（供主协程挂起等待）。
func waitStaticData() {
	<-pushChan
}

// StaticSnapshotVersion 返回静态快照版本号（供调试/测试）。
func StaticSnapshotVersion() int64 {
	staticSnapshot.mu.RLock()
	defer staticSnapshot.mu.RUnlock()
	return staticSnapshot.version
}

// StaticSnapshotRows 返回当前快照行副本。
func StaticSnapshotRows() []models.StaticData {
	return loadStaticDeviceSnapshot()
}
