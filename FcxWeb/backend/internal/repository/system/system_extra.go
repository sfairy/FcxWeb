package system

import "fcxweb/backend/internal/models"

// DefaultDBPath 默认数据库文件路径。
func DefaultDBPath() string {
	path := models.DefaultDBPath()
	return path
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
