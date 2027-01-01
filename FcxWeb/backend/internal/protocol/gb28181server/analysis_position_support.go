// Package gb28281Server —— GB28181 运行态查询与订阅辅助补齐。
package gb28181server

import (
	"strings"

	"fcxweb/backend/internal/models"
)

// ActiveAnalysisChannels 返回当前激活分析的通道列表。
func ActiveAnalysisChannels() []string {
	return activeAnalysisChannels()
}

// RefreshAnalysis 刷新分析配置并重建模型。
func RefreshAnalysis() {
	refreshAnalysis()
}

// LatestPosition 返回指定设备最新一条位置记录。
func LatestPosition(deviceID string) *models.Gb28181Position {
	db := models.EnsureDB()
	if db == nil {
		return nil
	}
	var position models.Gb28181Position
	query := db.Model(&models.Gb28181Position{})
	if strings.TrimSpace(deviceID) != "" {
		query = query.Where("device_id = ? OR channel_id = ?", deviceID, deviceID)
	}
	if err := query.Order("happen_time desc, id desc").First(&position).Error; err != nil {
		return nil
	}
	return &position
}

// Positions 返回指定设备的历史位置记录（空设备返回全部）。
func Positions(deviceID string) []models.Gb28181Position {
	db := models.EnsureDB()
	if db == nil {
		return nil
	}
	var gb28181PositionList []models.Gb28181Position
	query := db.Model(&models.Gb28181Position{})
	if strings.TrimSpace(deviceID) != "" {
		query = query.Where("device_id = ? OR channel_id = ?", deviceID, deviceID)
	}
	if err := query.Order("happen_time desc, id desc").Limit(1000).Find(&gb28181PositionList).Error; err != nil {
		return nil
	}
	return gb28181PositionList
}

// PTZPositions 返回指定设备的云台位置记录（按时间倒序）。
func PTZPositions(deviceID string) []models.Gb28181Position {
	return Positions(deviceID)
}

// SubscribeEvent 订阅设备事件通道（空设备表示全部）。
func SubscribeEvent(deviceID string, topics ...string) chan []byte {
	return BridgeSubscribeEvent(deviceID, topics...)
}
