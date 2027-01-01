// protocol 域仓储实现（查询实现由 models 迁入）。
package protocol

import (
	"fcxweb/backend/internal/models"
)

// AddConnect 新增一条外连配置
func AddConnect(outConnectList *models.OutConnectList) error {
	return ensureDB().Create(outConnectList).Error
}

// DelConnectOut 按主键删除外连配置
func DelConnectOut(recordID uint) error {
	return ensureDB().Delete(&models.OutConnectList{}, recordID).Error
}

// EditConnect 按主键更新外连配置
func EditConnect(outConnectList *models.OutConnectList) error {
	return ensureDB().Save(outConnectList).Error
}

// EditConnectStatus 更新外连配置的启用状态（is_enable：1 启用 / 0 禁用）
func EditConnectStatus(recordID uint, enabled bool) error {
	number := 0
	if enabled {
		number = 1
	}
	return ensureDB().Model(&models.OutConnectList{}).Where("id = ?", recordID).Update("is_enable", number).Error
}

// GetConnectOutList 分页查询外连配置列表
func GetConnectOutList(page, size int, projectUuid string) ([]*models.OutConnectList, int64, error) {
	filters := map[string]interface{}{}
	if projectUuid != "" {
		filters["project_uuid"] = projectUuid
	}
	var outConnectListList []*models.OutConnectList
	var total int64
	tx := applyFilters(ensureDB().Model(&models.OutConnectList{}), filters)
	if err := listPage(tx, page, size, &outConnectListList, &total); err != nil {
		return nil, 0, err
	}
	return outConnectListList, total, nil
}
