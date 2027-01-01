// Package repository —— 设备与数据模板域。
//
// Task 4 分层骨架：把控制器的 models.<Fn> 调用收敛为按业务域分组的 repository 门面。
// 门面逐符号 1:1 委托 models 包（移动调用点，不复制实现），models 仍是 GORM 实体与
// schema 的唯一归属。分层范式参照 internal/recipe（domain / service / gorm_repository）。
package repository

import (
	"fcxweb/backend/internal/models"
)

// CustomDataAdd 委托 models.CustomDataAdd（签名保持一致）。
func CustomDataAdd(customData *models.CustomData) error {
	return models.CustomDataAdd(customData)
}

// CustomDataDel 委托 models.CustomDataDel（签名保持一致）。
func CustomDataDel(recordID uint) error {
	return models.CustomDataDel(recordID)
}

// CustomDataEdit 委托 models.CustomDataEdit（签名保持一致）。
func CustomDataEdit(customData *models.CustomData) error {
	return models.CustomDataEdit(customData)
}

// CustomDataList 委托 models.CustomDataList（签名保持一致）。
func CustomDataList(page, size int, projectUuid string) ([]*models.CustomData, int64, error) {
	return models.CustomDataList(page, size, projectUuid)
}

// ListSystemDataModel 委托 models.ListSystemDataModel（签名保持一致）。
func ListSystemDataModel(page, size int, filters map[string]interface{}) ([]*models.SystemDataModel, int64, error) {
	return models.ListSystemDataModel(page, size, filters)
}

// SetDeviceEnable 委托 models.SetDeviceEnable（签名保持一致）。
func SetDeviceEnable(deviceUuid string, enabled bool) error {
	return models.SetDeviceEnable(deviceUuid, enabled)
}

// StaticDataAdd 委托 models.StaticDataAdd（签名保持一致）。
func StaticDataAdd(staticData *models.StaticData) error {
	return models.StaticDataAdd(staticData)
}

// StaticDataDel 委托 models.StaticDataDel（签名保持一致）。
func StaticDataDel(recordID uint) error {
	return models.StaticDataDel(recordID)
}

// StaticDataEdit 委托 models.StaticDataEdit（签名保持一致）。
func StaticDataEdit(staticData *models.StaticData) error {
	return models.StaticDataEdit(staticData)
}

// StaticDataList 委托 models.StaticDataList（签名保持一致）。
func StaticDataList(page, size int, projectUuid string) ([]*models.StaticData, int64, error) {
	return models.StaticDataList(page, size, projectUuid)
}
