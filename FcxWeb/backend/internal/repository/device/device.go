// device 域仓储实现（查询实现由 models 迁入）。
package device

import (
	"fcxweb/backend/internal/models"
)

// CustomDataAdd 新增自定义数据
func CustomDataAdd(customData *models.CustomData) error {
	return ensureDB().Create(customData).Error
}

// CustomDataDel 按主键删除自定义数据
func CustomDataDel(recordID uint) error {
	return ensureDB().Delete(&models.CustomData{}, recordID).Error
}

// CustomDataEdit 更新自定义数据
func CustomDataEdit(customData *models.CustomData) error {
	return ensureDB().Save(customData).Error
}

// CustomDataList 分页查询自定义数据列表
func CustomDataList(page, size int, projectUuid string) ([]*models.CustomData, int64, error) {
	filters := map[string]interface{}{}
	if projectUuid != "" {
		filters["project_uuid"] = projectUuid
	}
	var customDataList []*models.CustomData
	var total int64
	tx := applyFilters(ensureDB().Model(&models.CustomData{}), filters)
	if err := listPage(tx, page, size, &customDataList, &total); err != nil {
		return nil, 0, err
	}
	return customDataList, total, nil
}

// ListSystemDataModel 分页查询 SystemDataModel 列表，filters 为可选条件，total 为满足条件的总条数
func ListSystemDataModel(page, size int, filters map[string]interface{}) ([]*models.SystemDataModel, int64, error) {
	var systemDataModelList []*models.SystemDataModel
	var total int64
	tx := applyFilters(ensureDB().Model(&models.SystemDataModel{}), filters)
	if err := listPage(tx, page, size, &systemDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return systemDataModelList, total, nil
}

// SetDeviceEnable 设置设备采集启用/禁用（更新 monitor_list 的 is_enable）
func SetDeviceEnable(deviceUuid string, enabled bool) error {
	number := 0
	if enabled {
		number = 1
	}
	return ensureDB().Model(&models.MonitorList{}).Where("uuid = ?", deviceUuid).Update("is_enable", number).Error
}

// StaticDataAdd 新增静态数据
func StaticDataAdd(staticData *models.StaticData) error {
	return ensureDB().Create(staticData).Error
}

// StaticDataDel 按主键删除静态数据
func StaticDataDel(recordID uint) error {
	return ensureDB().Delete(&models.StaticData{}, recordID).Error
}

// StaticDataEdit 更新静态数据
func StaticDataEdit(staticData *models.StaticData) error {
	return ensureDB().Save(staticData).Error
}

// StaticDataList 分页查询静态数据列表
func StaticDataList(page, size int, projectUuid string) ([]*models.StaticData, int64, error) {
	filters := map[string]interface{}{}
	if projectUuid != "" {
		filters["project_uuid"] = projectUuid
	}
	var staticDataList []*models.StaticData
	var total int64
	tx := applyFilters(ensureDB().Model(&models.StaticData{}), filters)
	if err := listPage(tx, page, size, &staticDataList, &total); err != nil {
		return nil, 0, err
	}
	return staticDataList, total, nil
}

// GetSystemDataList 分页查询系统数据模型列表
func GetSystemDataList(page, size int, projectUuid string) ([]*models.SystemDataModel, int64, error) {
	filters := map[string]interface{}{}
	if projectUuid != "" {
		filters["project_uuid"] = projectUuid
	}
	return ListSystemDataModel(page, size, filters)
}
