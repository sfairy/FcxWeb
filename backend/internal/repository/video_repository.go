// Package repository —— 视频监控域。
//
// Task 4 分层骨架：把控制器的 models.<Fn> 调用收敛为按业务域分组的 repository 门面。
// 门面逐符号 1:1 委托 models 包（移动调用点，不复制实现），models 仍是 GORM 实体与
// schema 的唯一归属。分层范式参照 internal/recipe（domain / service / gorm_repository）。
package repository

import (
	"fcxweb/backend/internal/models"
)

// GetAllVideoList 委托 models.GetAllVideoList（签名保持一致）。
func GetAllVideoList(projectUuid string) ([]*models.ProjectVideoList, error) {
	return models.GetAllVideoList(projectUuid)
}

// GetProjectVideoList 委托 models.GetProjectVideoList（签名保持一致）。
func GetProjectVideoList(recordID uint) (*models.ProjectVideoList, error) {
	return models.GetProjectVideoList(recordID)
}

// VideoAdd 委托 models.VideoAdd（签名保持一致）。
func VideoAdd(projectVideoList *models.ProjectVideoList) error {
	return models.VideoAdd(projectVideoList)
}

// VideoDel 委托 models.VideoDel（签名保持一致）。
func VideoDel(recordID uint) error {
	return models.VideoDel(recordID)
}

// VideoUpdate 委托 models.VideoUpdate（签名保持一致）。
func VideoUpdate(projectVideoList *models.ProjectVideoList) error {
	return models.VideoUpdate(projectVideoList)
}
