package models

// AddConnect 新增一条外连配置
func AddConnect(c *OutConnectList) error {
	return ensureDB().Create(c).Error
}

// DelConnectOut 按主键删除外连配置
func DelConnectOut(id uint) error {
	return ensureDB().Delete(&OutConnectList{}, id).Error
}

// EditConnect 按主键更新外连配置
func EditConnect(c *OutConnectList) error {
	return ensureDB().Save(c).Error
}

// EditConnectStatus 更新外连配置的启用状态（is_enable：1 启用 / 0 禁用）
func EditConnectStatus(id uint, enabled bool) error {
	v := 0
	if enabled {
		v = 1
	}
	return ensureDB().Model(&OutConnectList{}).Where("id = ?", id).Update("is_enable", v).Error
}

// GetConnectOutList 分页查询外连配置列表
func GetConnectOutList(page, size int, projectUuid string) ([]*OutConnectList, int64, error) {
	filters := map[string]interface{}{}
	if projectUuid != "" {
		filters["project_uuid"] = projectUuid
	}
	return ListOutConnectList(page, size, filters)
}
