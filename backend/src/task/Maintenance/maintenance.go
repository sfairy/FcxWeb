// Package Maintenance —— 保养计划周期调度（maintenance.go）。
//
// 依据：原 ELF 符号 task/Maintenance.*（MaintenancePthread / dispatchMaintenancePlans /
// dispatchPlan / createPlanOrder / maintenanceCycle / planDevices 等）。
//
// 语义：周期扫描状态为 active 的保养计划，按提前派单配置生成维护工单
// （maintenance_work_order）与派单记录（maintenance_dispatch_record），
// 并推进下一次保养日期。
package Maintenance

import (
	"encoding/json"
	"fmt"
	"log"
	"strings"
	"sync"
	"time"

	"ISMServer/models"
)

var (
	maintenanceOnce sync.Once
	maintenanceStop = make(chan struct{})
)

// MaintenancePthread 保养计划调度主线程（每小时扫描一次）。
func MaintenancePthread() {
	maintenanceOnce.Do(func() {
		go func() {
			defer func() {
				if value := recover(); value != nil {
					log.Printf("[Maintenance] 调度线程异常退出: %v", value)
				}
			}()
			ticker := time.NewTicker(time.Hour)
			defer ticker.Stop()
			dispatchMaintenancePlans()
			for {
				select {
				case <-maintenanceStop:
					return
				case <-ticker.C:
					dispatchMaintenancePlans()
				}
			}
		}()
	})
}

// StopMaintenance 停止调度线程（测试用）。
func StopMaintenance() {
	select {
	case <-maintenanceStop:
	default:
		close(maintenanceStop)
	}
}

// dispatchMaintenancePlans 扫描全部项目的启用保养计划并按计划派单。
func dispatchMaintenancePlans() {
	db := models.EnsureDB()
	if db == nil {
		return
	}
	var plans []models.MaintenancePlan
	if err := db.Where("status = ?", "active").Find(&plans).Error; err != nil {
		log.Printf("[Maintenance] 读取保养计划失败: %v", err)
		return
	}
	for i := range plans {
		dispatchPlan(&plans[i])
	}
}

// dispatchPlan 处理单个计划：在派单窗口内按目标设备生成工单与派单记录。
func dispatchPlan(plan *models.MaintenancePlan) {
	if plan == nil || plan.ProjectUuid == "" {
		return
	}
	db := models.EnsureDB()
	if db == nil {
		return
	}
	nextDate, ok := parsePlanDate(plan.NextDate)
	if !ok {
		return
	}
	advance := plan.DispatchAdvanceValue
	if advance < 0 {
		advance = 0
	}
	advanceDate := maintenanceAddDate(nextDate, -advance, normalizeMaintenanceUnit(plan.DispatchAdvanceUnit))
	if time.Now().Truncate(24 * time.Hour).Before(advanceDate.Truncate(24 * time.Hour)) {
		return
	}
	uuids, names := planDevices(plan)
	if len(uuids) == 0 && len(names) == 0 {
		uuids = []string{plan.DeviceUuid}
		names = []string{plan.DeviceName}
	}
	for i := range uuids {
		if uuids[i] == "" {
			continue
		}
		deviceName := ""
		if i < len(names) {
			deviceName = names[i]
		}
		key := plan.Uuid + ":" + plan.NextDate + ":" + uuids[i]
		var cnt int64
		db.Model(&models.MaintenanceDispatchRecord{}).Where("dispatch_key = ?", key).Count(&cnt)
		if cnt > 0 {
			continue
		}
		order, err := createPlanOrder(plan, uuids[i], deviceName, plan.NextDate)
		if err != nil {
			log.Printf("[Maintenance] 生成工单失败 plan=%s device=%s: %v", plan.Uuid, uuids[i], err)
			continue
		}
		rec := &models.MaintenanceDispatchRecord{
			Uuid:          models.RandString(16),
			DispatchKey:   key,
			ProjectUuid:   plan.ProjectUuid,
			PlanUuid:      plan.Uuid,
			ScheduledDate: plan.NextDate,
			DeviceUuid:    uuids[i],
			OrderUuid:     order.Uuid,
		}
		if err := db.Create(rec).Error; err != nil {
			log.Printf("[Maintenance] 写入派单记录失败: %v", err)
		}
	}
	maintenanceCycle(plan)
}

// createPlanOrder 为计划下的设备生成维护工单。
func createPlanOrder(plan *models.MaintenancePlan, deviceUuid, deviceName, scheduledDate string) (*models.MaintenanceWorkOrder, error) {
	if plan == nil {
		return nil, fmt.Errorf("计划为空")
	}
	order := &models.MaintenanceWorkOrder{
		Uuid:          models.RandString(16),
		ProjectUuid:   plan.ProjectUuid,
		PlanUuid:      plan.Uuid,
		ScheduledDate: scheduledDate,
		Source:        "plan",
		DeviceUuid:    deviceUuid,
		DeviceName:    deviceName,
		Title:         plan.Title,
		Description:   plan.Remark,
		Status:        "pending",
	}
	if err := models.EnsureDB().Create(order).Error; err != nil {
		return nil, err
	}
	return order, nil
}

// maintenanceCycle 推进计划周期：将 NextDate 加到下一个周期的同一日期，并写回。
func maintenanceCycle(plan *models.MaintenancePlan) {
	if plan == nil {
		return
	}
	cur, ok := parsePlanDate(plan.NextDate)
	if !ok {
		return
	}
	next := maintenanceAddDate(cur, plan.CycleValue, normalizeMaintenanceUnit(plan.CycleUnit))
	plan.NextDate = next.Format("2006-01-02")
	if plan.LastReminderDate == "" {
		plan.LastReminderDate = next.Format("2006-01-02")
	}
	_ = models.EnsureDB().Model(plan).Update("next_date", plan.NextDate).Error
}

// normalizeMaintenanceUnit 规范化周期单位（支持中文/英文别名，缺省 day）。
func normalizeMaintenanceUnit(unit string) string {
	switch strings.ToLower(strings.TrimSpace(unit)) {
	case "hour", "h", "小时", "时":
		return "hour"
	case "month", "m", "月":
		return "month"
	case "year", "y", "年":
		return "year"
	case "week", "w", "周", "星期":
		return "week"
	case "day", "d", "天", "日", "":
		return "day"
	default:
		return "day"
	}
}

// addMaintenanceUnit 返回给定单位对应的时长天数（用于展示/计算）。
func addMaintenanceUnit(base time.Time, value int, unit string) time.Time {
	return maintenanceAddDate(base, value, normalizeMaintenanceUnit(unit))
}

func maintenanceAddDate(base time.Time, value int, unit string) time.Time {
	switch unit {
	case "hour":
		return base.Add(time.Duration(value) * time.Hour)
	case "month":
		return base.AddDate(0, value, 0)
	case "year":
		return base.AddDate(value, 0, 0)
	case "week":
		return base.AddDate(0, 0, value*7)
	default:
		return base.AddDate(0, 0, value)
	}
}

// parsePlanDate 解析计划日期（yyyy-MM-dd 或完整 RFC3339）。
func parsePlanDate(text string) (time.Time, bool) {
	text = strings.TrimSpace(text)
	if text == "" {
		return time.Time{}, false
	}
	layouts := []string{"2006-01-02", time.RFC3339, "2006-01-02 15:04:05"}
	for _, value := range layouts {
		if timestamp, err := time.ParseInLocation(value, text, time.Local); err == nil {
			return timestamp, true
		}
	}
	return time.Time{}, false
}

// parseStringList 解析 JSON 数组或逗号分隔字符串为切片。
func parseStringList(text string) []string {
	text = strings.TrimSpace(text)
	if text == "" {
		return nil
	}
	var arr []string
	if strings.HasPrefix(text, "[") {
		if err := json.Unmarshal([]byte(text), &arr); err == nil {
			return uniqueStrings(arr)
		}
	}
	text = strings.ReplaceAll(text, "，", ",")
	for _, value := range strings.Split(text, ",") {
		if value = strings.TrimSpace(value); value != "" {
			arr = append(arr, value)
		}
	}
	return uniqueStrings(arr)
}

// planDevices 展开计划目标设备 uuid 与名称。
func planDevices(plan *models.MaintenancePlan) ([]string, []string) {
	if plan == nil {
		return nil, nil
	}
	uuids := parseStringList(plan.DeviceUuids)
	names := parseStringList(plan.DeviceNames)
	if len(uuids) == 0 && plan.DeviceUuid != "" {
		uuids = []string{plan.DeviceUuid}
		names = []string{plan.DeviceName}
	}
	return uuids, names
}

// uniqueStrings 去重并保持顺序。
func uniqueStrings(list []string) []string {
	seen := make(map[string]bool, len(list))
	out := make([]string, 0, len(list))
	for _, value := range list {
		value = strings.TrimSpace(value)
		if value == "" || seen[value] {
			continue
		}
		seen[value] = true
		out = append(out, value)
	}
	return out
}
