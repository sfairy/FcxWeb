// Package controllers —— ISMServer 逆向还原（userCtl.go）。
// 用户辅助：CAS 用户解析、token 取用户、Ai2D 用户内容、导入用户名。
package controllers

import (
	"encoding/json"
	"errors"
	"net/http"
	"strings"

	"ISMServer/middleware"
	"ISMServer/models"
)

// errCASUserEmpty CAS 返回中无用户名
var errCASUserEmpty = errors.New("CAS 返回缺少用户信息")

// ParseCasUserInfo 解析 CAS 服务返回的用户信息（serviceValidate JSON）
func ParseCasUserInfo(data []byte) (string, error) {
	var doc struct {
		ServiceResponse struct {
			AuthenticationSuccess struct {
				User       string `json:"user"`
				Attributes struct {
					Name  string `json:"name"`
					Email string `json:"email"`
				} `json:"attributes"`
			} `json:"authenticationSuccess"`
		} `json:"serviceValidateResponse"`
	}
	if err := json.Unmarshal(data, &doc); err != nil {
		return "", err
	}
	user := strings.TrimSpace(doc.ServiceResponse.AuthenticationSuccess.User)
	if user == "" {
		user = strings.TrimSpace(doc.ServiceResponse.AuthenticationSuccess.Attributes.Name)
	}
	if user == "" {
		return "", errCASUserEmpty
	}
	return user, nil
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
	base = strings.TrimSpace(base)
	if base == "" {
		base = "user"
	}
	name := base
	for i := 1; i <= 100; i++ {
		var count int64
		models.EnsureDB().Model(&models.ProjectUser{}).
			Where("username = ? AND project_uuid = ?", name, projectUuid).Count(&count)
		if count == 0 {
			return name
		}
		name = base + itoa(i)
	}
	return base + itoa(101)
}
