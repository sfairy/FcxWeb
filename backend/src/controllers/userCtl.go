// Package controllers —— ISMServer 逆向还原（userCtl.go）。
// 用户辅助：HTTP 契约层，CAS 解析与用户名去重在 service 包（user_service.go）。
package controllers

import (
	"net/http"

	"ISMServer/middleware"
	"ISMServer/models"
	"ISMServer/service"
)

// ParseCasUserInfo 解析 CAS 服务返回的用户信息（serviceValidate JSON）
func ParseCasUserInfo(data []byte) (string, error) {
	return service.ParseCasUserInfo(data)
}

// getAdminUserFromToken 从请求 token 声明中取全局管理员用户（无声明或非管理员返回 nil）
func getAdminUserFromToken(request *http.Request) *models.User {
	claims := middleware.GetClaims(request)
	if claims == nil || (!claims.Admin && claims.Role != "admin") {
		return nil
	}
	value, err := models.GetUserInfoByUuid(claims.UUID)
	if err != nil {
		return nil
	}
	return value
}

// importedProjectUsername 导入项目时为同名用户生成去重用户名（重名追加序号）
func importedProjectUsername(base, projectUuid string) string {
	return service.ImportedProjectUsername(base, projectUuid)
}
