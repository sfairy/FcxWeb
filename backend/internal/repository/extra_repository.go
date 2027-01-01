package repository

import (
	"fcxweb/backend/internal/models"
)

// GetSystemDataList 委托 models.GetSystemDataList（分页查询系统数据点位）。
func GetSystemDataList(page, size int, projectUuid string) ([]*models.SystemDataModel, int64, error) {
	return models.GetSystemDataList(page, size, projectUuid)
}

// SnmpModelMibsGet 查询 SNMP 模型下的 MIB 条目。
func SnmpModelMibsGet(muid string) ([]*models.SnmpMibEntry, error) {
	return models.SnmpModelMibsGet(muid)
}

// FindRoleByName 按角色名查询角色。
func FindRoleByName(roleName string) (*models.RolesList, error) {
	var existing models.RolesList
	err := models.EnsureDB().Where("role_name = ?", roleName).First(&existing).Error
	if err != nil {
		return nil, err
	}
	return &existing, nil
}

// CountUsersByUsername 统计指定用户名的用户数量。
func CountUsersByUsername(username string) int64 {
	var count int64
	models.EnsureDB().Model(&models.User{}).Where("username = ?", username).Count(&count)
	return count
}

// FindProjectByUUID 按项目 uuid 查询项目主记录。
func FindProjectByUUID(projectUUID string) (*models.ProjectLists, error) {
	var project models.ProjectLists
	if err := models.EnsureDB().Where("uuid = ?", projectUUID).First(&project).Error; err != nil {
		return nil, err
	}
	return &project, nil
}
