package system

import (
	"strings"

	"gorm.io/gorm"

	"fcxweb/backend/internal/models"
)

// DefaultDBPath 默认数据库文件路径。
func DefaultDBPath() string {
	path := models.DefaultDBPath()
	return path
}

// FindRoleByName 按角色标识查询角色（兼容 role_id 与 role_name，大小写不敏感）。
// user.role / JWT claims.Role 存的是 role_id（如 "Admin"），展示名在 role_name（如 "管理员"），
// 因此两种标识都要能命中；查询使用 Find 避免缺失角色时输出 record not found 噪声日志。
func FindRoleByName(roleName string) (*models.RolesList, error) {
	name := strings.TrimSpace(roleName)
	if name == "" {
		return nil, gorm.ErrRecordNotFound
	}
	var existing models.RolesList
	res := models.EnsureDB().
		Where("LOWER(role_id) = LOWER(?) OR LOWER(role_name) = LOWER(?)", name, name).
		Limit(1).
		Find(&existing)
	if res.Error != nil {
		return nil, res.Error
	}
	if res.RowsAffected == 0 {
		return nil, gorm.ErrRecordNotFound
	}
	return &existing, nil
}

// CountUsersByUsername 统计指定用户名的用户数量。
func CountUsersByUsername(username string) int64 {
	var count int64
	models.EnsureDB().Model(&models.User{}).Where("username = ?", username).Count(&count)
	return count
}
