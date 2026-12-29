// Package controllers —— ISMServer 逆向还原（dataRecipeCtl.go）。
// 数据配方辅助：配方服务、审批/版本人名填充。
package controllers

import (
	"ISMServer/models"
)

// dataRecipeService 返回配方相关 CRUD 服务的统一入口标识（供路由/日志用）
func dataRecipeService() string {
	return "data_recipe"
}

// fillDataRecipeApprovalNames 填充审批记录审批人姓名（approved_by 存 uuid）
func fillDataRecipeApprovalNames(items []*models.DataRecipeApproval) {
	if len(items) == 0 {
		return
	}
	uuids := make([]string, 0, len(items))
	for _, a := range items {
		if a.ApprovedBy != "" {
			uuids = append(uuids, a.ApprovedBy)
		}
	}
	names := userNameMap(maintenanceUniqueStrings(uuids))
	for _, a := range items {
		if n, ok := names[a.ApprovedBy]; ok {
			a.ApprovedBy = n
		}
	}
}

// fillDataRecipeVersionNames 填充版本发布人姓名（published_by 存 uuid）
func fillDataRecipeVersionNames(items []*models.DataRecipeVersion) {
	if len(items) == 0 {
		return
	}
	uuids := make([]string, 0, len(items))
	for _, v := range items {
		if v.PublishedBy != "" {
			uuids = append(uuids, v.PublishedBy)
		}
	}
	names := userNameMap(maintenanceUniqueStrings(uuids))
	for _, v := range items {
		if n, ok := names[v.PublishedBy]; ok {
			v.PublishedBy = n
		}
	}
}

// userNameMap 批量查询 uuid -> 用户姓名（全局用户与项目用户合并）
func userNameMap(uuids []string) map[string]string {
	out := make(map[string]string, len(uuids))
	if len(uuids) == 0 {
		return out
	}
	var users []*models.User
	models.EnsureDB().Where("uuid IN ?", uuids).Find(&users)
	for _, u := range users {
		name := u.Name
		if name == "" {
			name = u.Username
		}
		out[u.Uuid] = name
	}
	return out
}
