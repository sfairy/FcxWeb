// Package controllers —— ISMServer 逆向还原（DataRecipeCtl.go）。
// 数据配方辅助：配方服务、审批/版本人名填充。
package controllers

import (
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/service"
)

// dataRecipeService 返回配方相关 CRUD 服务的统一入口标识（供路由/日志用）
func dataRecipeService() string {
	return "data_recipe"
}

// fillDataRecipeApprovalNames 填充审批记录审批人姓名（approved_by 存 uuid）
func fillDataRecipeApprovalNames(dataRecipeApprovalList []*models.DataRecipeApproval) {
	if len(dataRecipeApprovalList) == 0 {
		return
	}
	uuids := make([]string, 0, len(dataRecipeApprovalList))
	for _, approvalValue := range dataRecipeApprovalList {
		if approvalValue.ApprovedBy != "" {
			uuids = append(uuids, approvalValue.ApprovedBy)
		}
	}
	names := userNameMap(maintenanceUniqueStrings(uuids))
	for _, currentApprovalValue := range dataRecipeApprovalList {
		if approvalItem, ok := names[currentApprovalValue.ApprovedBy]; ok {
			currentApprovalValue.ApprovedBy = approvalItem
		}
	}
}

// fillDataRecipeVersionNames 填充版本发布人姓名（published_by 存 uuid）
func fillDataRecipeVersionNames(dataRecipeVersionList []*models.DataRecipeVersion) {
	if len(dataRecipeVersionList) == 0 {
		return
	}
	uuids := make([]string, 0, len(dataRecipeVersionList))
	for _, versionValue := range dataRecipeVersionList {
		if versionValue.PublishedBy != "" {
			uuids = append(uuids, versionValue.PublishedBy)
		}
	}
	names := userNameMap(maintenanceUniqueStrings(uuids))
	for _, currentVersionValue := range dataRecipeVersionList {
		if versionItem, ok := names[currentVersionValue.PublishedBy]; ok {
			currentVersionValue.PublishedBy = versionItem
		}
	}
}

// userNameMap 批量查询 uuid -> 用户姓名（全局用户与项目用户合并）
func userNameMap(uuids []string) map[string]string {
	return service.LoadUsersByUuids(uuids)
}
