// Package controllers —— ISMServer 逆向还原（MaintenanceCtl.go）。
// 工单/维修单/保养计划的 HTTP 契约层；状态机与规范化编排在 service 包。
package controllers

import (
	"encoding/json"
	"net/http"
	"strings"

	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/service"
)

// maintenanceJSONList 尝试把字符串按 JSON 数组解析为 []string（失败返回 nil）
func maintenanceJSONList(text string) []string {
	return service.PermissionList(text)
}

// maintenanceQueryBody 从请求体解析通用查询条件 {project_uuid, keyword, status, page, size}
func maintenanceQueryBody(body []byte) (projectUuid, keyword, status string, page, size int) {
	page, size = 1, 20
	var queryParams struct {
		ProjectUuid string `json:"project_uuid"`
		Keyword     string `json:"keyword"`
		Status      string `json:"status"`
		Page        int    `json:"page"`
		Size        int    `json:"size"`
	}
	if len(body) > 0 {
		_ = json.Unmarshal(body, &queryParams)
	}
	if queryParams.Page > 0 {
		page = queryParams.Page
	}
	if queryParams.Size > 0 && queryParams.Size <= 200 {
		size = queryParams.Size
	}
	return queryParams.ProjectUuid, queryParams.Keyword, queryParams.Status, page, size
}

// maintenanceUniqueStrings 字符串切片去重（保持顺序）
func maintenanceUniqueStrings(resultList []string) []string {
	return service.UniqueStrings(resultList)
}

// maintenanceSafePath 校验路径安全：拒绝绝对路径与 .. 逃逸，返回工作目录内相对路径
func maintenanceSafePath(base, text string) (string, error) {
	return service.SafePath(base, text)
}

// maintenanceFlattenDevices 将 device_uuids/device_names（JSON 数组或逗号分隔）展开为切片
func maintenanceFlattenDevices(deviceUuids, deviceNames string) ([]string, []string) {
	return service.FlattenDevices(deviceUuids, deviceNames)
}

// maintenanceFillWorkOrderDates 填充工单展示用日期字段（计划日期缺省为创建日）
func maintenanceFillWorkOrderDates(order *models.MaintenanceWorkOrder) {
	service.FillWorkOrderDates(order)
}

// maintenanceStatusTransition 校验并返回流转后的状态（非法流转返回错误）
func maintenanceStatusTransition(from, to string) (string, error) {
	return service.StatusTransition(from, to)
}

// ---------- 下沉符号薄委托（Task 5：原私有函数体已移入 service 包） ----------

// maintenanceAssigneeValid 指派人（assignee_uuid）必填校验委托
func maintenanceAssigneeValid(assigneeUuid string) bool {
	return strings.TrimSpace(assigneeUuid) != ""
}

// maintenanceDeviceTree 设备树视图委托（monitor 树构建，语义即 service.BuildMonitorTree）
func maintenanceDeviceTree(queryRows []map[string]interface{}) []map[string]interface{} {
	return service.BuildMonitorTree(queryRows)
}

// maintenanceLike 生成 gorm LIKE 模糊匹配模式委托
func maintenanceLike(kw string) string {
	return service.Like(kw)
}

// maintenancePersistImages 维修图片持久化委托
func maintenancePersistImages(images []string) string {
	return service.PersistImages(images)
}

// maintenancePlanNormalize 保养计划规范化委托
func maintenancePlanNormalize(plan *models.MaintenancePlan) error {
	return service.NormalizePlan(plan)
}

// maintenancePlanValid 保养计划合法性校验委托
func maintenancePlanValid(plan *models.MaintenancePlan) error {
	return service.ValidatePlan(plan)
}

// maintenanceReconcileRepairStatuses 维修单状态对账委托
func maintenanceReconcileRepairStatuses(order *models.MaintenanceWorkOrder) {
	service.SyncRepairStatus(order)
}

// maintenanceRepairNormalize 维修单规范化委托
func maintenanceRepairNormalize(repair *models.MaintenanceRepairRequest, images []string) error {
	return service.NormalizeRepair(repair, images)
}

// maintenanceRepairStatusForWorkOrder 由工单状态推导维修单状态委托
func maintenanceRepairStatusForWorkOrder(status string) string {
	return service.RepairStatusForWorkOrder(status)
}

// maintenanceStatusAllowed 状态流转允许性委托
func maintenanceStatusAllowed(from, to string) bool {
	return service.StatusAllowed(from, to)
}

// maintenanceStringList 逗号拆分字符串委托
func maintenanceStringList(text string) []string {
	return service.StringList(text)
}

// maintenanceSyncRepairStatus 工单状态同步维修单委托
func maintenanceSyncRepairStatus(order *models.MaintenanceWorkOrder) {
	service.SyncRepairStatus(order)
}

// writeMaintenanceJournal 写运维操作日志委托
func writeMaintenanceJournal(operator, content string) {
	service.WriteJournal(operator, content)
}

// deprecatedAlarmCreateOrder 旧版告警转工单接口（兼容保留）：返回弃用提示。
func (maintenanceController *MaintenanceController) deprecatedAlarmCreateOrder() {
	maintenanceController.Data["json"] = map[string]any{
		"code": 410,
		"msg":  "该接口已废弃，请使用维修工单创建接口",
	}
	_ = maintenanceController.ServeJSON()
	maintenanceController.Ctx.Output.SetStatus(http.StatusGone)
}
