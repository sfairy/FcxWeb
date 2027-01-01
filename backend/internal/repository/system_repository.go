// Package repository —— 系统、用户与权限域。
//
// Task 4 分层骨架：把控制器的 models.<Fn> 调用收敛为按业务域分组的 repository 门面。
// 门面逐符号 1:1 委托 models 包（移动调用点，不复制实现），models 仍是 GORM 实体与
// schema 的唯一归属。分层范式参照 internal/recipe（domain / service / gorm_repository）。
package repository

import (
	"fcxweb/backend/internal/models"
	"gorm.io/gorm"
)

// CheckPassword 委托 models.CheckPassword（签名保持一致）。
func CheckPassword(username, password string) (*models.User, error) {
	return models.CheckPassword(username, password)
}

// CheckProjectUsername 委托 models.CheckProjectUsername（签名保持一致）。
func CheckProjectUsername(username, projectUuid string) (bool, error) {
	return models.CheckProjectUsername(username, projectUuid)
}

// CreateSystemRole 委托 models.CreateSystemRole（签名保持一致）。
func CreateSystemRole(rolesList *models.RolesList) error {
	return models.CreateSystemRole(rolesList)
}

// CreateUser 委托 models.CreateUser（签名保持一致）。
func CreateUser(user *models.User) error {
	return models.CreateUser(user)
}

// DefaultDBPath 委托 models.DefaultDBPath（签名保持一致）。
func DefaultDBPath() string {
	return models.DefaultDBPath()
}

// EnsureDB 委托 models.EnsureDB（签名保持一致）。
func EnsureDB() *gorm.DB {
	return models.EnsureDB()
}

// FindUserDevicePermission 委托 models.FindUserDevicePermission（签名保持一致）。
func FindUserDevicePermission(uuid string) (*models.RolesList, error) {
	return models.FindUserDevicePermission(uuid)
}

// GetUserInfoByUuid 委托 models.GetUserInfoByUuid（签名保持一致）。
func GetUserInfoByUuid(uuid string) (*models.User, error) {
	return models.GetUserInfoByUuid(uuid)
}
