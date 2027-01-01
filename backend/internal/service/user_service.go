// Package service —— ISMServer 业务编排层。
//
// Task 5 分层：把控制器里的纯业务逻辑（权限过滤、编排、状态流转）从 controllers
// 包下沉到本包，控制器只保留 HTTP 契约（路由动作、请求解析、响应写出）。
// 本文件承载用户与认证域；数据访问统一经 repository 门面，不直接触碰 gorm。
package service

import (
	"encoding/json"
	"errors"
	"strconv"
	"strings"

	systemrepo "fcxweb/backend/internal/repository/system"
)

// ErrCASUserEmpty CAS 返回中无用户名
var ErrCASUserEmpty = errors.New("CAS 返回缺少用户信息")

// ParseCasUserInfo 解析 CAS 服务返回的用户信息（serviceValidate JSON）
func ParseCasUserInfo(payloadBuffer []byte) (string, error) {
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
	if err := json.Unmarshal(payloadBuffer, &doc); err != nil {
		return "", err
	}
	user := strings.TrimSpace(doc.ServiceResponse.AuthenticationSuccess.User)
	if user == "" {
		user = strings.TrimSpace(doc.ServiceResponse.AuthenticationSuccess.Attributes.Name)
	}
	if user == "" {
		return "", ErrCASUserEmpty
	}
	return user, nil
}

// ImportedProjectUsername 导入项目时为同名用户生成去重用户名（重名追加序号）
func ImportedProjectUsername(base, projectUuid string) string {
	base = strings.TrimSpace(base)
	if base == "" {
		base = "user"
	}
	usernameName := base
	for i := 1; i <= 100; i++ {
		taken, _ := systemrepo.CheckProjectUsername(usernameName, projectUuid)
		if !taken {
			return usernameName
		}
		usernameName = base + strconv.Itoa(i)
	}
	return base + strconv.Itoa(101)
}
