// Package Maintenance —— 保养计划周期调度（Maintenance.go）。
//
// 依据：原 ELF 符号 task/Maintenance.*（MaintenancePthread / dispatchMaintenancePlans /
// dispatchPlan / createPlanOrder / maintenanceCycle / planDevices 等）。
//
// 语义：周期扫描状态为 active 的保养计划，按提前派单配置生成维护工单
// （maintenance_work_order）与派单记录（maintenance_dispatch_record），
// 并推进下一次保养日期。
package maintenance

import (
	"encoding/json"
	"errors"
	"fmt"
	"log"
	"strings"
	"sync"
	"time"

	"gorm.io/gorm"

	"fcxweb/backend/internal/lifecycle"
	"fcxweb/backend/internal/models"
	opsrepo "fcxweb/backend/internal/repository/ops"
)

var (
	maintenanceMu   sync.Mutex
	maintenanceRun  bool
	maintenanceStop = make(chan struct{})
	maintenanceDone = make(chan struct{})
)

// MaintenancePthread 保养计划调度主线程（每小时扫描一次，可重入启停）。
func MaintenancePthread() {
	maintenanceMu.Lock()
	if maintenanceRun {
		maintenanceMu.Unlock()
		return
	}
	maintenanceRun = true
	stopCh := make(chan struct{})
	doneCh := make(chan struct{})
	maintenanceStop = stopCh
	maintenanceDone = doneCh
	maintenanceMu.Unlock()
	go func() {
		defer close(doneCh)
		defer func() {
			if pthreadValue := recover(); pthreadValue != nil {
				log.Printf("[Maintenance] 调度线程异常退出: %v", pthreadValue)
			}
		}()
		ticker := time.NewTicker(time.Hour)
		defer ticker.Stop()
		if lifecycle.IsActive() {
			dispatchMaintenancePlans()
		}
		for {
			select {
			case <-stopCh:
				return
			case <-ticker.C:
				if lifecycle.IsActive() {
					dispatchMaintenancePlans()
				}
			}
		}
	}()
}

// StopMaintenance 停止调度线程并等待退出（可重复调用，支持重新启动）。
func StopMaintenance() {
	maintenanceMu.Lock()
	if !maintenanceRun {
		maintenanceMu.Unlock()
		return
	}
	maintenanceRun = false
	stopCh := maintenanceStop
	doneCh := maintenanceDone
	maintenanceMu.Unlock()
	select {
	case <-stopCh:
	default:
		close(stopCh)
	}
	if doneCh != nil {
		<-doneCh
	}
}

var errMaintenanceAlreadyAdvanced = errors.New("maintenance plan already advanced")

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
		if err := dispatchPlan(&plans[i]); err != nil {
			log.Printf("[Maintenance] 计划 %s 派单失败: %v", plans[i].Uuid, err)
		}
	}
}

// DispatchPlan 供接口主动触发单个保养计划派单（按项目隔离并走事务）。
func DispatchPlan(projectUUID, planUUID string) (*models.MaintenancePlan, error) {
	db := models.EnsureDB()
	if db == nil {
		return nil, fmt.Errorf("数据库未初始化")
	}
	var plan models.MaintenancePlan
	query := db.Where("uuid = ?", planUUID)
	if strings.TrimSpace(projectUUID) != "" {
		query = query.Where("project_uuid = ?", projectUUID)
	}
	if err := query.First(&plan).Error; err != nil {
		return nil, err
	}
	if err := dispatchPlan(&plan); err != nil {
		return &plan, err
	}
	var refreshed models.MaintenancePlan
	if err := db.Where("uuid = ?", plan.Uuid).First(&refreshed).Error; err == nil {
		return &refreshed, nil
	}
	return &plan, nil
}

// dispatchPlan 处理单个计划：在派单窗口内按目标设备生成工单与派单记录（同一事务推进周期）。
func dispatchPlan(plan *models.MaintenancePlan) error {
	if plan == nil || plan.ProjectUuid == "" {
		return fmt.Errorf("计划缺少项目归属")
	}
	db := models.EnsureDB()
	if db == nil {
		return fmt.Errorf("数据库未初始化")
	}
	nextDate, ok := parsePlanDate(plan.NextDate)
	if !ok {
		return nil
	}
	unit := normalizeMaintenanceUnit(plan.CycleUnit)
	preserveTime := strings.ContainsAny(strings.TrimSpace(plan.NextDate), " T")
	advance := plan.DispatchAdvanceValue
	if advance < 0 {
		advance = 0
	}
	advanceDate := maintenanceAddDate(nextDate, -advance, normalizeMaintenanceUnit(plan.DispatchAdvanceUnit))
	// 保留小时/分钟/秒精度，不再按自然日截断。
	if time.Now().Before(advanceDate) {
		return nil
	}
	uuids, names := planDevices(plan)
	if len(uuids) == 0 && len(names) == 0 {
		uuids = []string{plan.DeviceUuid}
		names = []string{plan.DeviceName}
	}
	nextTime := maintenanceAddDate(nextDate, plan.CycleValue, unit)
	nextText := formatPlanDate(nextTime, unit, preserveTime)
	lastReminder := nextText
	err := db.Transaction(func(tx *gorm.DB) error {
		for i := range uuids {
			if strings.TrimSpace(uuids[i]) == "" {
				continue
			}
			deviceName := ""
			if i < len(names) {
				deviceName = names[i]
			}
			planKey := plan.Uuid + ":" + plan.NextDate + ":" + uuids[i]
			var existing models.MaintenanceDispatchRecord
			err := tx.Where("dispatch_key = ?", planKey).First(&existing).Error
			if err == nil {
				// 派单键已存在：只更新记录，不重复创建工单。
				orderUUID := existing.OrderUuid
				if strings.TrimSpace(orderUUID) == "" {
					order, oerr := createPlanOrderTx(tx, plan, uuids[i], deviceName, plan.NextDate)
					if oerr != nil {
						return oerr
					}
					orderUUID = order.Uuid
				}
				if uerr := tx.Model(&models.MaintenanceDispatchRecord{}).Where("id = ?", existing.ID).Updates(map[string]interface{}{
					"project_uuid": plan.ProjectUuid, "plan_uuid": plan.Uuid,
					"scheduled_date": plan.NextDate, "device_uuid": uuids[i], "order_uuid": orderUUID,
				}).Error; uerr != nil {
					return uerr
				}
				continue
			}
			if !errors.Is(err, gorm.ErrRecordNotFound) {
				return err
			}
			order, err := createPlanOrderTx(tx, plan, uuids[i], deviceName, plan.NextDate)
			if err != nil {
				return err
			}
			rec := &models.MaintenanceDispatchRecord{
				Uuid:          opsrepo.RandString(16),
				DispatchKey:   planKey,
				ProjectUuid:   plan.ProjectUuid,
				PlanUuid:      plan.Uuid,
				ScheduledDate: plan.NextDate,
				DeviceUuid:    uuids[i],
				OrderUuid:     order.Uuid,
			}
			if err := tx.Create(rec).Error; err != nil {
				return err
			}
		}
		// 生成工单 + 派单记录 + 推进周期必须在同一事务内提交，失败整体回滚。
		// 以旧 next_date 作为乐观锁条件，避免并发扫描重复派单；未命中则回滚本轮写入。
		result := tx.Model(&models.MaintenancePlan{}).
			Where("id = ? AND next_date = ?", plan.ID, plan.NextDate).
			Updates(map[string]interface{}{
				"next_date": nextText, "last_reminder_date": lastReminder,
			})
		if result.Error != nil {
			return result.Error
		}
		if result.RowsAffected == 0 {
			return errMaintenanceAlreadyAdvanced
		}
		return nil
	})
	if errors.Is(err, errMaintenanceAlreadyAdvanced) {
		return nil
	}
	if err != nil {
		return err
	}
	plan.NextDate = nextText
	plan.LastReminderDate = lastReminder
	return nil
}

// createPlanOrder 为计划下的设备生成维护工单（独立事务，兼容单测/旧调用）。
func createPlanOrder(plan *models.MaintenancePlan, deviceUuid, deviceName, scheduledDate string) (*models.MaintenanceWorkOrder, error) {
	if plan == nil {
		return nil, fmt.Errorf("计划为空")
	}
	db := models.EnsureDB()
	if db == nil {
		return nil, fmt.Errorf("数据库未初始化")
	}
	return createPlanOrderTx(db, plan, deviceUuid, deviceName, scheduledDate)
}

func createPlanOrderTx(tx *gorm.DB, plan *models.MaintenancePlan, deviceUuid, deviceName, scheduledDate string) (*models.MaintenanceWorkOrder, error) {
	order := &models.MaintenanceWorkOrder{
		Uuid:          opsrepo.RandString(16),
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
	if err := tx.Create(order).Error; err != nil {
		return nil, err
	}
	return order, nil
}

func formatPlanDate(value time.Time, unit string, preserveTime bool) string {
	if unit == "hour" || preserveTime {
		return value.Format("2006-01-02 15:04:05")
	}
	return value.Format("2006-01-02")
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
	unit := normalizeMaintenanceUnit(plan.CycleUnit)
	preserveTime := strings.ContainsAny(strings.TrimSpace(plan.NextDate), " T")
	next := maintenanceAddDate(cur, plan.CycleValue, unit)
	plan.NextDate = formatPlanDate(next, unit, preserveTime)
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
func addMaintenanceUnit(base time.Time, numberValue int, unit string) time.Time {
	return maintenanceAddDate(base, numberValue, normalizeMaintenanceUnit(unit))
}

func maintenanceAddDate(base time.Time, numberValue int, unit string) time.Time {
	switch unit {
	case "hour":
		return base.Add(time.Duration(numberValue) * time.Hour)
	case "month":
		return base.AddDate(0, numberValue, 0)
	case "year":
		return base.AddDate(numberValue, 0, 0)
	case "week":
		return base.AddDate(0, 0, numberValue*7)
	default:
		return base.AddDate(0, 0, numberValue)
	}
}

// parsePlanDate 解析计划日期（yyyy-MM-dd 或完整 RFC3339）。
func parsePlanDate(text string) (time.Time, bool) {
	text = strings.TrimSpace(text)
	if text == "" {
		return time.Time{}, false
	}
	layouts := []string{"2006-01-02", time.RFC3339, "2006-01-02 15:04:05"}
	for _, dateValue := range layouts {
		if timestamp, err := time.ParseInLocation(dateValue, text, time.Local); err == nil {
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
	var valueList []string
	if strings.HasPrefix(text, "[") {
		if err := json.Unmarshal([]byte(text), &valueList); err == nil {
			return uniqueStrings(valueList)
		}
	}
	text = strings.ReplaceAll(text, "，", ",")
	for _, rawFieldValue := range strings.Split(text, ",") {
		if rawFieldValue = strings.TrimSpace(rawFieldValue); rawFieldValue != "" {
			valueList = append(valueList, rawFieldValue)
		}
	}
	return uniqueStrings(valueList)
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
func uniqueStrings(resultList []string) []string {
	seen := make(map[string]bool, len(resultList))
	out := make([]string, 0, len(resultList))
	for _, stringsValue := range resultList {
		stringsValue = strings.TrimSpace(stringsValue)
		if stringsValue == "" || seen[stringsValue] {
			continue
		}
		seen[stringsValue] = true
		out = append(out, stringsValue)
	}
	return out
}
