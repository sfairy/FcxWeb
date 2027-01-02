// Package service —— FcxWeb 业务编排层。
//
// Task 5 分层：把控制器里的纯业务逻辑（状态机、规范化、图片持久化）从 controllers
// 包下沉到本包，控制器只保留 HTTP 契约。本文件承载工单/维修单/保养计划域。
package service

import (
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"time"

	"fcxweb/backend/internal/models"
	opsrepo "fcxweb/backend/internal/repository/ops"
)

// StatusFlow 工单状态机：pending -> assigned -> processing -> completed/aborted
var StatusFlow = map[string][]string{
	"pending":    {"assigned", "aborted"},
	"assigned":   {"processing", "pending", "aborted"},
	"processing": {"completed", "assigned", "aborted"},
	"completed":  {},
	"aborted":    {},
}

// StatusAllowed 判断 from -> to 状态流转是否允许
func StatusAllowed(from, to string) bool {
	allowed, ok := StatusFlow[from]
	if !ok {
		return false
	}
	for _, allowedValue := range allowed {
		if allowedValue == to {
			return true
		}
	}
	return false
}

// StatusTransition 校验并返回流转后的状态（非法流转返回错误）
func StatusTransition(from, to string) (string, error) {
	if from == to {
		return to, nil
	}
	if !StatusAllowed(from, to) {
		return "", fmt.Errorf("不允许的状态流转: %s -> %s", from, to)
	}
	return to, nil
}

// FillWorkOrderDates 填充工单展示用日期字段（计划日期缺省为创建日）
func FillWorkOrderDates(order *models.MaintenanceWorkOrder) {
	if order == nil {
		return
	}
	if order.ScheduledDate == "" {
		order.ScheduledDate = order.CreatedAt.Format("2006-01-02")
	}
}

// FlattenDevices 将 device_uuids/device_names（JSON 数组或逗号分隔）展开为切片
func FlattenDevices(deviceUuids, deviceNames string) ([]string, []string) {
	uuids := PermissionList(deviceUuids)
	names := PermissionList(deviceNames)
	if len(uuids) == 0 && deviceUuids != "" {
		uuids = StringList(deviceUuids)
	}
	if len(names) == 0 && deviceNames != "" {
		names = StringList(deviceNames)
	}
	return uuids, names
}

// PersistImages 将上传的维修图片保存到 data/maintenance/images，返回 JSON 数组字符串
func PersistImages(images []string) string {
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
		imagesName := fmt.Sprintf("%s_%d%s", time.Now().Format("20060102150405"), i, ImageExt(img))
		path := filepath.Join(dir, imagesName)
		if imagesData, ok := strings.CutPrefix(img, "data:"); ok {
			// dataURL 形式：去掉头与 base64 标记后直接落盘（与原实现一致，不做真实解码）
			if imagesIndex := strings.Index(imagesData, ","); imagesIndex > 0 {
				imagesData = imagesData[imagesIndex+1:]
			}
			_ = os.WriteFile(path, []byte(imagesData), 0o644)
		} else {
			abs, err := filepath.Abs(img)
			if err == nil {
				if content, imagesError := os.ReadFile(abs); imagesError == nil {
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

// ImageExt 从 dataURL 头或文件名推断图片扩展名
func ImageExt(img string) string {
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

// NormalizePlan 规范化保养计划：补齐 uuid/日期，计算下次保养日期
func NormalizePlan(plan *models.MaintenancePlan) error {
	if plan == nil {
		return errors.New("计划为空")
	}
	if plan.Uuid == "" {
		plan.Uuid = opsrepo.RandString(16)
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
	plan.NextDate = AddCycle(plan.StartDate, plan.CycleValue, plan.CycleUnit)
	return nil
}

// AddCycle 在起始日期上加一个周期；小时级周期保留完整时间戳（解析失败返回空串）。
func AddCycle(startDate string, numberValue int, unit string) string {
	if startDate == "" || numberValue <= 0 {
		return ""
	}
	text := strings.TrimSpace(startDate)
	base, err := time.ParseInLocation("2006-01-02 15:04:05", text, time.Local)
	if err != nil {
		base, err = time.ParseInLocation("2006-01-02", text, time.Local)
	}
	if err != nil {
		base, err = time.ParseInLocation(time.RFC3339, text, time.Local)
	}
	if err != nil {
		return ""
	}
	switch strings.ToLower(strings.TrimSpace(unit)) {
	case "month", "月":
		return base.AddDate(0, numberValue, 0).Format("2006-01-02")
	case "year", "年":
		return base.AddDate(numberValue, 0, 0).Format("2006-01-02")
	case "hour", "小时", "时":
		return base.Add(time.Duration(numberValue) * time.Hour).Format("2006-01-02 15:04:05")
	case "week", "周", "星期":
		return base.AddDate(0, 0, numberValue*7).Format("2006-01-02")
	default: // day
		return base.AddDate(0, 0, numberValue).Format("2006-01-02")
	}
}

// ValidatePlan 校验保养计划必填字段与周期合法性
func ValidatePlan(plan *models.MaintenancePlan) error {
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
	if plan.DeviceUuid == "" && plan.TargetUuid == "" && len(PermissionList(plan.DeviceUuids)) == 0 && len(StringList(plan.DeviceUuids)) == 0 {
		return errors.New("至少选择一个保养目标")
	}
	return nil
}

// NormalizeRepair 规范化维修单：补齐 uuid/状态/优先级，图片持久化
func NormalizeRepair(repair *models.MaintenanceRepairRequest, images []string) error {
	if repair == nil {
		return errors.New("维修单为空")
	}
	if repair.Uuid == "" {
		repair.Uuid = opsrepo.RandString(16)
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
		repair.Images = PersistImages(images)
	}
	return nil
}

// RepairStatusForWorkOrder 由关联工单状态推导维修单状态
func RepairStatusForWorkOrder(status string) string {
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

// SyncRepairStatus 工单状态变更后同步关联维修单状态。
// models 未提供该方法级更新，经 repository.EnsureDB 门面执行（Task 6.1 待消除）。
func SyncRepairStatus(order *models.MaintenanceWorkOrder) {
	if order == nil || order.RepairUuid == "" {
		return
	}
	status := RepairStatusForWorkOrder(order.Status)
	_ = opsrepo.UpdateRepairStatus(order.RepairUuid, status)
}

// SafePath 校验路径安全：拒绝绝对路径与 .. 逃逸，返回工作目录内相对路径
func SafePath(base, text string) (string, error) {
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

// StringList 按逗号（含中文逗号）拆分字符串为去空切片
func StringList(text string) []string {
	text = strings.ReplaceAll(text, "，", ",")
	parts := strings.Split(text, ",")
	out := make([]string, 0, len(parts))
	for _, rawFieldValue := range parts {
		if rawFieldValue = strings.TrimSpace(rawFieldValue); rawFieldValue != "" {
			out = append(out, rawFieldValue)
		}
	}
	return out
}

// UniqueStrings 字符串切片去重（保持顺序）
func UniqueStrings(resultList []string) []string {
	seen := make(map[string]bool, len(resultList))
	out := make([]string, 0, len(resultList))
	for _, stringsValue := range resultList {
		if !seen[stringsValue] {
			seen[stringsValue] = true
			out = append(out, stringsValue)
		}
	}
	return out
}

// WriteJournal 写运维操作日志（system_journal，journal_type=2 运维）
func WriteJournal(operator, content string) {
	systemJournal := &models.SystemJournal{
		Content:     content,
		Time:        time.Now(),
		JournalType: 2,
		Operator:    operator,
		UserName:    operator,
	}
	_ = opsrepo.WriteJournalModel(systemJournal)
}

// Like 生成 gorm LIKE 模糊匹配模式
func Like(kw string) string {
	return "%" + strings.ReplaceAll(kw, "%", "\\%") + "%"
}

// ---------- 项目菜单配置域（Task 6 数据访问收口续） ----------

// LoadProjectMenuConfig 读取项目菜单配置（project_menu_config）。
func LoadProjectMenuConfig(projectUuid string) (models.ProjectMenuConfig, error) {
	var cfg models.ProjectMenuConfig
	err := models.EnsureDB().Where("project_uuid = ?", projectUuid).First(&cfg).Error
	return cfg, err
}

// ProjectMenuEnabled 判断项目菜单配置是否启用。
func ProjectMenuEnabled(projectUuid string) bool {
	cfg, err := LoadProjectMenuConfig(projectUuid)
	return err == nil && cfg.Enabled
}

// SaveProjectMenuConfig 保存项目菜单配置：存在则更新，不存在则创建。
func SaveProjectMenuConfig(cfg models.ProjectMenuConfig, updateUser string) error {
	if updateUser != "" {
		cfg.UpdateUser = updateUser
	}
	db := models.EnsureDB()
	if cfg.ID == 0 {
		return db.Create(&cfg).Error
	}
	return db.Save(&cfg).Error
}

// LoadRoleByName 按角色标识加载角色（roles_list，兼容 role_id 与 role_name）。
func LoadRoleByName(roleName string) (models.RolesList, error) {
	role, err := FindRoleByName(roleName)
	if err != nil {
		return models.RolesList{}, err
	}
	return *role, nil
}

// LoadUsersByUuids 批量查询 uuid -> 用户姓名（全局用户表，缺失回退 username）。
func LoadUsersByUuids(uuids []string) map[string]string {
	out := make(map[string]string, len(uuids))
	if len(uuids) == 0 {
		return out
	}
	var users []*models.User
	models.EnsureDB().Where("uuid IN ?", uuids).Find(&users)
	for _, uuidsValue := range users {
		uuidsName := uuidsValue.Name
		if uuidsName == "" {
			uuidsName = uuidsValue.Username
		}
		out[uuidsValue.Uuid] = uuidsName
	}
	return out
}

// LoadProjectUsersByUuids 批量查询 uuid -> 项目用户姓名（project_user 表）。
func LoadProjectUsersByUuids(uuids []string) map[string]string {
	out := make(map[string]string, len(uuids))
	if len(uuids) == 0 {
		return out
	}
	if db := models.EnsureDB(); db != nil {
		var projectUserList []models.ProjectUser
		if err := db.Where("uuid IN ?", uuids).Find(&projectUserList).Error; err == nil {
			for _, uuidsValue := range projectUserList {
				uuidsName := uuidsValue.Name
				if uuidsName == "" {
					uuidsName = uuidsValue.Username
				}
				out[uuidsValue.Uuid] = uuidsName
			}
		}
	}
	return out
}

// LookupStreamURLByUuid 按视频 uuid 查拉流地址（project_video_list）。
func LookupStreamURLByUuid(uuid string) string {
	if db := models.EnsureDB(); db != nil {
		var projectVideoList models.ProjectVideoList
		if qerr := db.Where("uuid = ?", uuid).First(&projectVideoList).Error; qerr == nil {
			return projectVideoList.StreamUrl
		}
	}
	return ""
}

// ResolveRealDeviceUUID 按 uuid/muid/oid 反查实时数据行的设备 uuid（缺失回退原值）。
func ResolveRealDeviceUUID(node string) string {
	var uuidRow map[string]interface{}
	models.EnsureDB().Table("device_real_data").Where("uuid = ? OR muid = ? OR oid = ?", node, node, node).Take(&uuidRow)
	dev := fmt.Sprint(uuidRow["device_uuid"])
	if dev == "" || dev == "<nil>" {
		dev = node
	}
	return dev
}

// FinsModelExists 判定点表模型 uuid 是否存在（fins_devices_data_model 无 project_uuid 列，
// 模型归属由所属项目的项目列表间接约束）。
func FinsModelExists(muid string) bool {
	db := models.EnsureDB()
	if db == nil {
		return false
	}
	var count int64
	db.Table("fins_devices_data_model").Where("uuid = ?", muid).Count(&count)
	return count > 0
}
