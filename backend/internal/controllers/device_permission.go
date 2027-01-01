// Package controllers —— ISMServer 逆向还原（DevicePermission.go）。
// 请求级设备权限解析。
package controllers

import (
	"fcxweb/backend/internal/service"
	"net/http"

	"fcxweb/backend/internal/middleware"
)

// getRequestDevicePermission 从请求 JWT 声明解析设备权限白名单（管理员返回空表=全部允许）
func getRequestDevicePermission(request *http.Request) string {
	claims := middleware.GetClaims(request)
	if claims == nil || claims.Admin {
		return ""
	}
	role, err := service.FindUserDevicePermission(claims.UUID)
	if err != nil {
		return ""
	}
	return role.DevicePermission
}
