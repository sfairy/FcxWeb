// system 域仓储实现（查询实现由 models 迁入）。
package system

import (
	"errors"
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/utils/passwordutil"
)

// CheckPassword 按用户名查询用户并校验口令（成功返回用户，供登录链路复用）
func CheckPassword(username, password string) (*models.User, error) {
	var user models.User
	err := ensureDB().Where("username = ?", username).First(&user).Error
	if err != nil {
		return nil, err
	}
	if !passwordutil.ComparePasswords(user.Password, password) {
		return nil, errors.New("密码错误")
	}
	return &user, nil
}

// CheckProjectUsername 检查项目内用户名是否已存在
func CheckProjectUsername(username, projectUuid string) (bool, error) {
	var count int64
	err := ensureDB().Model(&models.ProjectUser{}).Where("username = ? AND project_uuid = ?", username, projectUuid).Count(&count).Error
	return count > 0, err
}

// CreateSystemRole 新增系统角色
func CreateSystemRole(rolesList *models.RolesList) error {
	return ensureDB().Create(rolesList).Error
}

// CreateUser 新增用户
func CreateUser(user *models.User) error {
	return ensureDB().Create(user).Error
}

// FindUserDevicePermission 查询用户在设备维度的权限（基于 user.role 关联 roles_list.role_name）
func FindUserDevicePermission(uuid string) (*models.RolesList, error) {
	var user models.User
	if err := ensureDB().Where("uuid = ?", uuid).First(&user).Error; err != nil {
		return nil, err
	}
	var rolesList models.RolesList
	err := ensureDB().Where("role_name = ?", user.Role).First(&rolesList).Error
	return &rolesList, err
}

// GetUserInfoByUuid 按 uuid 查询用户
func GetUserInfoByUuid(uuid string) (*models.User, error) {
	var user models.User
	err := ensureDB().Where("uuid = ?", uuid).First(&user).Error
	return &user, err
}
