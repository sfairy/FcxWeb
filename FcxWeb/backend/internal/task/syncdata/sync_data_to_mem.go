// Package SyncData —— 设备数据同步到内存（SyncDataToMem.go）。
//
// 逆向还原依据：legacy/analysis/symbols.json 的 task/SyncData.SyncDevicesDataToMemory；
// models/DeviceLibraryModel.go DevicesModel（devices_model 表）、
// models/SystemDataModel.go DeviceRealData（device_real_data 表）。
//
// 语义：从数据库加载全部设备与实时点模型进内存缓存，
// 供采集线程按设备 uuid 快速查询，避免每轮采集查库。
package syncdata

import (
	"log"
	"sync"

	"fcxweb/backend/internal/models"
)

// memoryCache 设备与点模型的内存缓存。
type memoryCache struct {
	// mu 保护并发读写
	mu sync.RWMutex
	// devices 设备缓存（uuid → 设备）
	devices map[string]*models.DevicesModel
	// points 实时点缓存（点 uuid → 点）
	points map[string]*models.DeviceRealData
	// loadedAt 最近加载时间
	loadedAt int64
}

var (
	// cache 全局内存缓存
	cache = &memoryCache{
		devices: make(map[string]*models.DevicesModel),
		points:  make(map[string]*models.DeviceRealData),
	}
	// cacheMu 保护同步过程串行
	cacheMu sync.Mutex
)

// SyncDevicesDataToMemory 从数据库加载设备与点模型进内存缓存（幂等可重复调用）。
func SyncDevicesDataToMemory() {
	cacheMu.Lock()
	defer cacheMu.Unlock()
	db := models.EnsureDB()
	if db == nil {
		return
	}
	var devices []*models.DevicesModel
	if err := db.Find(&devices).Error; err != nil {
		log.Printf("[SyncData] 加载设备失败: %v", err)
		return
	}
	var points []*models.DeviceRealData
	if err := db.Find(&points).Error; err != nil {
		log.Printf("[SyncData] 加载实时点失败: %v", err)
		return
	}
	cache.mu.Lock()
	devMap := make(map[string]*models.DevicesModel, len(devices))
	for _, memoryValue := range devices {
		devMap[memoryValue.Uuid] = memoryValue
	}
	pointMap := make(map[string]*models.DeviceRealData, len(points))
	for _, currentMemoryValue := range points {
		pointMap[currentMemoryValue.Uuid] = currentMemoryValue
	}
	cache.devices = devMap
	cache.points = pointMap
	cache.mu.Unlock()
	log.Printf("[SyncData] 设备数据同步完成: 设备 %d 台, 实时点 %d 个", len(devices), len(points))
}

// CachedDevices 返回设备缓存副本（按 uuid 索引）。
func CachedDevices() map[string]*models.DevicesModel {
	cache.mu.RLock()
	defer cache.mu.RUnlock()
	out := make(map[string]*models.DevicesModel, len(cache.devices))
	for devicesKey, devicesValue := range cache.devices {
		out[devicesKey] = devicesValue
	}
	return out
}

// CachedPoints 返回实时点缓存副本（按 uuid 索引）。
func CachedPoints() map[string]*models.DeviceRealData {
	cache.mu.RLock()
	defer cache.mu.RUnlock()
	out := make(map[string]*models.DeviceRealData, len(cache.points))
	for pointsKey, pointsValue := range cache.points {
		out[pointsKey] = pointsValue
	}
	return out
}
