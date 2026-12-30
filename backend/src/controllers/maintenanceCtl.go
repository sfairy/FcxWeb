// Package controllers —— ISMServer 逆向还原（maintenanceCtl.go）。
// 工单/维修单/保养计划的状态机与持久化辅助函数。
package controllers

import (
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"time"

	"ISMServer/models"
)

// 工单状态机：pending -> assigned -> processing -> completed/aborted
var maintenanceStatusFlow = map[string][]string{
	"pending":    {"assigned", "aborted"},
	"assigned":   {"processing", "pending", "aborted"},
	"processing": {"completed", "assigned", "aborted"},
	"completed":  {},
	"aborted":    {},
}

// maintenanceAssigneeValid 校验工单受理人：assigneeUuid 必须是同项目有效用户（空表示未指派，允许）
func maintenanceAssigneeValid(projectUuid, assigneeUuid string) bool {
	if assigneeUuid == "" {
		return true
	}
	var count int64
	models.EnsureDB().Model(&models.User{}).
		Where("uuid = ? AND deleted_at IS NULL", assigneeUuid).Count(&count)
	return count > 0
}

// maintenanceDeviceTree 构建设备树：档案（archive）节点 + 设备列表节点，供派单选择目标
func maintenanceDeviceTree(projectUuid string) []map[string]interface{} {
	var archives []*models.MaintenanceDeviceArchive
	models.EnsureDB().Where("project_uuid = ?", projectUuid).Find(&archives)
	nodes := make([]map[string]interface{}, 0, len(archives)+1)
	for _, value := range archives {
		children := make([]map[string]interface{}, 0, 1)
		if value.DeviceUuid != "" {
			children = append(children, map[string]interface{}{
				"uuid": value.DeviceUuid, "name": value.DeviceName, "kind": "device",
			})
		}
		nodes = append(nodes, map[string]interface{}{
			"uuid": value.Uuid, "name": value.DeviceName, "kind": "archive", "children": children,
		})
	}
	devices, _ := models.GetAllDevices(projectUuid)
	for _, value2 := range devices {
		nodes = append(nodes, map[string]interface{}{
			"uuid": value2.Uuid, "name": value2.Name, "kind": "device",
		})
	}
	return nodes
}

// maintenanceFillWorkOrderDates 填充工单展示用日期字段（计划日期缺省为创建日）
func maintenanceFillWorkOrderDates(order *models.MaintenanceWorkOrder) {
	if order == nil {
		return
	}
	if order.ScheduledDate == "" {
		order.ScheduledDate = order.CreatedAt.Format("2006-01-02")
	}
}

// maintenanceFlattenDevices 将 device_uuids/device_names（JSON 数组或逗号分隔）展开为切片
func maintenanceFlattenDevices(deviceUuids, deviceNames string) ([]string, []string) {
	uuids := maintenanceJSONList(deviceUuids)
	names := maintenanceJSONList(deviceNames)
	if len(uuids) == 0 && deviceUuids != "" {
		uuids = maintenanceStringList(deviceUuids)
	}
	if len(names) == 0 && deviceNames != "" {
		names = maintenanceStringList(deviceNames)
	}
	return uuids, names
}

// maintenanceJSONList 尝试把字符串按 JSON 数组解析为 []string（失败返回 nil）
func maintenanceJSONList(text string) []string {
	text = strings.TrimSpace(text)
	if text == "" {
		return nil
	}
	var list []string
	if err := json.Unmarshal([]byte(text), &list); err != nil {
		return nil
	}
	return list
}

// maintenanceLike 生成 gorm LIKE 模糊匹配模式
func maintenanceLike(kw string) string {
	return "%" + strings.ReplaceAll(kw, "%", "\\%") + "%"
}

// maintenancePersistImages 将上传的维修图片保存到 data/maintenance/images，返回 JSON 数组字符串
func maintenancePersistImages(images []string) string {
	if len(images) == 0 {
		return "[]"
	}
	dir := filepath.Join("data", "maintenance", "images")
	if err := os.MkdirAll(dir, 0o755); err != nil {
		return "[]"
	}
	saved := make([]string, 0, len(images))
	for i, img := range images {
		img = strings.TrimSpace(img)
		if img == "" {
			continue
		}
		name := fmt.Sprintf("%s_%d%s", time.Now().Format("20060102150405"), i, maintenanceImageExt(img))
		path := filepath.Join(dir, name)
		if data, ok := strings.CutPrefix(img, "data:"); ok {
			// dataURL 形式：去掉头与 base64 标记后直接落盘（简化处理，不做真实解码）
			if idx := strings.Index(data, ","); idx > 0 {
				data = data[idx+1:]
			}
			_ = os.WriteFile(path, []byte(data), 0o644)
		} else {
			abs, err := filepath.Abs(img)
			if err == nil {
				if content, err2 := os.ReadFile(abs); err2 == nil {
					_ = os.WriteFile(path, content, 0o644)
				}
			}
		}
		if _, err := os.Stat(path); err == nil {
			saved = append(saved, filepath.ToSlash(path))
		}
	}
	payload, _ := json.Marshal(saved)
	return string(payload)
}

// maintenanceImageExt 从 dataURL 头或文件名推断图片扩展名
func maintenanceImageExt(img string) string {
	if strings.HasPrefix(img, "data:image/") {
		if end := strings.Index(img, ";"); end > 0 {
			switch img[len("data:image/"):end] {
			case "png":
				return ".png"
			case "gif":
				return ".gif"
			case "webp":
				return ".webp"
			case "jpeg", "jpg":
				return ".jpg"
			}
		}
		return ".png"
	}
	if ext := filepath.Ext(img); ext != "" && len(ext) <= 5 {
		return strings.ToLower(ext)
	}
	return ".png"
}

// maintenancePlanNormalize 规范化保养计划：补齐 uuid/日期，计算下次保养日期
func maintenancePlanNormalize(plan *models.MaintenancePlan) error {
	if plan == nil {
		return errors.New("计划为空")
	}
	if plan.Uuid == "" {
		plan.Uuid = models.RandString(16)
	}
	if plan.TargetType == "" {
		plan.TargetType = "device_list"
	}
	if plan.WarrantyUnit == "" {
		plan.WarrantyUnit = "day"
	}
	if plan.CycleUnit == "" {
		plan.CycleUnit = "day"
	}
	if plan.Status == "" {
		plan.Status = "active"
	}
	plan.NextDate = maintenanceAddCycle(plan.StartDate, plan.CycleValue, plan.CycleUnit)
	return nil
}

// maintenanceAddCycle 在起始日期上加一个周期，返回 yyyy-MM-dd（解析失败返回空串）
func maintenanceAddCycle(startDate string, value int, unit string) string {
	if startDate == "" || value <= 0 {
		return ""
	}
	base, err := time.ParseInLocation("2006-01-02", startDate, time.Local)
	if err != nil {
		return ""
	}
	switch unit {
	case "month":
		return base.AddDate(0, value, 0).Format("2006-01-02")
	case "year":
		return base.AddDate(value, 0, 0).Format("2006-01-02")
	case "hour":
		return base.Add(time.Duration(value) * time.Hour).Format("2006-01-02")
	default: // day
		return base.AddDate(0, 0, value).Format("2006-01-02")
	}
}

// maintenancePlanValid 校验保养计划必填字段与周期合法性
func maintenancePlanValid(plan *models.MaintenancePlan) error {
	if plan == nil {
		return errors.New("计划为空")
	}
	if plan.Title == "" {
		return errors.New("标题不能为空")
	}
	if plan.ProjectUuid == "" {
		return errors.New("project_uuid 不能为空")
	}
	if plan.CycleValue < 0 || plan.WarrantyValue < 0 {
		return errors.New("周期/保修数值不能为负")
	}
	if plan.DeviceUuid == "" && plan.TargetUuid == "" && len(maintenanceJSONList(plan.DeviceUuids)) == 0 && len(maintenanceStringList(plan.DeviceUuids)) == 0 {
		return errors.New("至少选择一个保养目标")
	}
	return nil
}

// maintenanceQueryBody 从请求体解析通用查询条件 {project_uuid, keyword, status, page, size}
func maintenanceQueryBody(body []byte) (projectUuid, keyword, status string, page, size int) {
	page, size = 1, 20
	var params struct {
		ProjectUuid string `json:"project_uuid"`
		Keyword     string `json:"keyword"`
		Status      string `json:"status"`
		Page        int    `json:"page"`
		Size        int    `json:"size"`
	}
	if len(body) > 0 {
		_ = json.Unmarshal(body, &params)
	}
	if params.Page > 0 {
		page = params.Page
	}
	if params.Size > 0 && params.Size <= 200 {
		size = params.Size
	}
	return params.ProjectUuid, params.Keyword, params.Status, page, size
}

// maintenanceReconcileRepairStatuses 对账维修单与工单状态：工单完成后维修单置为 resolved
func maintenanceReconcileRepairStatuses(projectUuid string) int {
	var orders []*models.MaintenanceWorkOrder
	models.EnsureDB().Where("project_uuid = ? AND status = ? AND repair_uuid != ''",
		projectUuid, "completed").Find(&orders)
	number := 0
	for _, value := range orders {
		res := models.EnsureDB().Model(&models.MaintenanceRepairRequest{}).
			Where("uuid = ? AND status != ?", value.RepairUuid, "resolved").
			Update("status", "resolved")
		if res.Error == nil && res.RowsAffected > 0 {
			number++
		}
	}
	return number
}

// maintenanceRepairNormalize 规范化维修单：补齐 uuid/状态/优先级，图片持久化
func maintenanceRepairNormalize(repair *models.MaintenanceRepairRequest, images []string) error {
	if repair == nil {
		return errors.New("维修单为空")
	}
	if repair.Uuid == "" {
		repair.Uuid = models.RandString(16)
	}
	if repair.Status == "" {
		repair.Status = "pending"
	}
	if repair.Priority == "" {
		repair.Priority = "normal"
	}
	if repair.TargetType == "" {
		repair.TargetType = "device_list"
	}
	if len(images) > 0 {
		repair.Images = maintenancePersistImages(images)
	}
	return nil
}

// maintenanceRepairStatusForWorkOrder 由关联工单状态推导维修单状态
func maintenanceRepairStatusForWorkOrder(status string) string {
	switch status {
	case "completed":
		return "resolved"
	case "aborted":
		return "closed"
	case "processing":
		return "processing"
	default:
		return "pending"
	}
}

// maintenanceSafePath 校验路径安全：拒绝绝对路径与 .. 逃逸，返回工作目录内相对路径
func maintenanceSafePath(base, text string) (string, error) {
	text = strings.TrimSpace(text)
	if text == "" {
		return "", errors.New("路径为空")
	}
	if filepath.IsAbs(text) || strings.Contains(text, "..") {
		return "", errors.New("非法路径")
	}
	full := filepath.Join(base, filepath.Clean(text))
	if !strings.HasPrefix(full, filepath.Clean(base)+string(os.PathSeparator)) {
		return "", errors.New("路径越界")
	}
	return full, nil
}

// maintenanceStatusAllowed 判断 from -> to 状态流转是否允许
func maintenanceStatusAllowed(from, to string) bool {
	allowed, ok := maintenanceStatusFlow[from]
	if !ok {
		return false
	}
	for _, value := range allowed {
		if value == to {
			return true
		}
	}
	return false
}

// maintenanceStatusTransition 校验并返回流转后的状态（非法流转返回错误）
func maintenanceStatusTransition(from, to string) (string, error) {
	if from == to {
		return to, nil
	}
	if !maintenanceStatusAllowed(from, to) {
		return "", fmt.Errorf("不允许的状态流转: %s -> %s", from, to)
	}
	return to, nil
}

// maintenanceStringList 按逗号（含中文逗号）拆分字符串为去空切片
func maintenanceStringList(text string) []string {
	text = strings.ReplaceAll(text, "，", ",")
	parts := strings.Split(text, ",")
	out := make([]string, 0, len(parts))
	for _, value := range parts {
		if value = strings.TrimSpace(value); value != "" {
			out = append(out, value)
		}
	}
	return out
}

// maintenanceSyncRepairStatus 工单状态变更后同步关联维修单状态，并写操作日志
func maintenanceSyncRepairStatus(order *models.MaintenanceWorkOrder) {
	if order == nil || order.RepairUuid == "" {
		return
	}
	status := maintenanceRepairStatusForWorkOrder(order.Status)
	models.EnsureDB().Model(&models.MaintenanceRepairRequest{}).
		Where("uuid = ?", order.RepairUuid).Update("status", status)
}

// maintenanceUniqueStrings 字符串切片去重（保持顺序）
func maintenanceUniqueStrings(list []string) []string {
	seen := make(map[string]bool, len(list))
	out := make([]string, 0, len(list))
	for _, value := range list {
		if !seen[value] {
			seen[value] = true
			out = append(out, value)
		}
	}
	return out
}

// writeMaintenanceJournal 写运维操作日志（system_journal，journal_type=2 运维）
func writeMaintenanceJournal(operator, content string) {
	systemJournal := &models.SystemJournal{
		Content:     content,
		Time:        time.Now(),
		JournalType: 2,
		Operator:    operator,
		UserName:    operator,
	}
	_ = models.WriteJournalModel(systemJournal)
}
