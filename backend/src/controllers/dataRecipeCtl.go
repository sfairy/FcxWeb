// Package controllers —— ISMServer 逆向还原（dataRecipeCtl.go）。
// 数据配方辅助：配方服务、审批/版本人名填充。
package controllers

import (
	"ISMServer/models"
	"ISMServer/service"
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
	for _, value := range items {
		if value.ApprovedBy != "" {
			uuids = append(uuids, value.ApprovedBy)
		}
	}
	names := userNameMap(maintenanceUniqueStrings(uuids))
	for _, value2 := range items {
		if item, ok := names[value2.ApprovedBy]; ok {
			value2.ApprovedBy = item
		}
	}
}

// fillDataRecipeVersionNames 填充版本发布人姓名（published_by 存 uuid）
func fillDataRecipeVersionNames(items []*models.DataRecipeVersion) {
	if len(items) == 0 {
		return
	}
	uuids := make([]string, 0, len(items))
	for _, value := range items {
		if value.PublishedBy != "" {
			uuids = append(uuids, value.PublishedBy)
		}
	}
	names := userNameMap(maintenanceUniqueStrings(uuids))
	for _, value2 := range items {
		if item, ok := names[value2.PublishedBy]; ok {
			value2.PublishedBy = item
		}
	}
}

// userNameMap 批量查询 uuid -> 用户姓名（全局用户与项目用户合并）
func userNameMap(uuids []string) map[string]string {
	return service.LoadUsersByUuids(uuids)
}
