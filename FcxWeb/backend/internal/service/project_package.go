package service

import (
	"fcxweb/backend/internal/models"
)

// UserCanAccessProject 统一项目归属守卫：管理员放行；非管理员要求为项目创建者或 project_user 成员。
func UserCanAccessProject(userUUID, projectUUID string, isAdmin bool) bool {
	if isAdmin {
		return true
	}
	userUUID = trimSpace(userUUID)
	projectUUID = trimSpace(projectUUID)
	if userUUID == "" || projectUUID == "" {
		return false
	}
	db := models.EnsureDB()
	if db == nil {
		return false
	}
	var count int64
	if err := db.Raw(`SELECT COUNT(1) FROM project_lists WHERE uuid = ? AND deleted_at IS NULL AND LOWER(creator_uuid) = LOWER(?)`, projectUUID, userUUID).Scan(&count).Error; err != nil {
		return false
	}
	if count > 0 {
		return true
	}
	var memberCount int64
	err := db.Raw(`SELECT COUNT(1) FROM project_user WHERE project_uuid = ? AND deleted_at IS NULL AND (LOWER(uuid) = LOWER(?) OR LOWER(admin_uuid) = LOWER(?))`, projectUUID, userUUID, userUUID).Scan(&memberCount).Error
	return err == nil && memberCount > 0
}

func trimSpace(value string) string {
	start := 0
	end := len(value)
	for start < end && (value[start] == ' ' || value[start] == '\t' || value[start] == '\n' || value[start] == '\r') {
		start++
	}
	for end > start && (value[end-1] == ' ' || value[end-1] == '\t' || value[end-1] == '\n' || value[end-1] == '\r') {
		end--
	}
	return value[start:end]
}
