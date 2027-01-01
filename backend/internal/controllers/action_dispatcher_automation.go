// 按业务域拆分自 ActionDispatcherDomains.go，保持全部对外符号与行为不变。
package controllers

import (
	"encoding/json"
	"fcxweb/backend/internal/protocol/common"
	"fcxweb/backend/internal/service"
	"fmt"
	"net/http"
	"os"
	"path/filepath"
	"sort"
	"strconv"
	"strings"
	"time"
)

func handleFlow(currentActionRequest *actionRequest) {
	db := currentActionRequest.db()
	switch currentActionRequest.action {
	case "List":
		listTable(currentActionRequest, "flow_definition", nil)
	case "Get":
		getTable(currentActionRequest, "flow_definition")
	case "Create", "SaveDraft", "Save":
		replaceOrCreateByUUID(currentActionRequest, "flow_definition", "flow_uuid")
	case "Delete", "Del":
		deleteByUUID(currentActionRequest, "flow_definition", "flow_uuid")
	case "Validate":
		draft := currentActionRequest.str("draft_json", "flow")
		if draft == "" {
			respondErr(currentActionRequest.currentValue, "缺少流程定义 draft_json")
			return
		}
		var flowValue interface{}
		if err := json.Unmarshal([]byte(draft), &flowValue); err != nil {
			respondErr(currentActionRequest.currentValue, "流程定义 JSON 无效: "+err.Error())
			return
		}
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"valid": true, "nodes": countFlowNodes(flowValue)})
	case "Publish":
		uuid := currentActionRequest.str("flow_uuid", "uuid")
		var fl map[string]interface{}
		if err := db.Table("flow_definition").Where("flow_uuid = ?", uuid).Take(&fl).Error; err != nil {
			respondErr(currentActionRequest.currentValue, "流程不存在")
			return
		}
		now := time.Now()
		ver := currentActionRequest.intVal(1, "version")
		_ = db.Table("flow_definition").Where("flow_uuid = ?", uuid).Updates(map[string]interface{}{
			"published_json": fl["draft_json"], "status": "published", "version": ver, "published_at": now,
		}).Error
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"flow_uuid": uuid, "status": "published", "version": ver, "published_at": now})
	case "Disable":
		uuid := currentActionRequest.str("flow_uuid", "uuid")
		_ = db.Table("flow_definition").Where("flow_uuid = ?", uuid).Updates(map[string]interface{}{"status": "disabled"}).Error
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"flow_uuid": uuid, "status": "disabled"})
	case "Enable":
		uuid := currentActionRequest.str("flow_uuid", "uuid")
		_ = db.Table("flow_definition").Where("flow_uuid = ?", uuid).Updates(map[string]interface{}{"status": "published"}).Error
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"flow_uuid": uuid, "status": "published"})
	case "Trigger":
		uuid := currentActionRequest.str("flow_uuid", "uuid")
		var fl map[string]interface{}
		_ = db.Table("flow_definition").Where("flow_uuid = ?", uuid).Take(&fl).Error
		if len(fl) == 0 || fmt.Sprint(fl["status"]) == "disabled" {
			respondErr(currentActionRequest.currentValue, "流程不存在或已停用")
			return
		}
		now := time.Now()
		var currentFlowValue interface{}
		_ = json.Unmarshal([]byte(fmt.Sprint(fl["published_json"])), &currentFlowValue)
		respondOK(currentActionRequest.currentValue, map[string]interface{}{
			"flow_uuid": uuid, "triggered": true, "triggered_at": now, "nodes": countFlowNodes(currentFlowValue),
		})
	case "Components", "ComponentList", "NodeTypes":
		respondList(currentActionRequest.currentValue, []map[string]interface{}{
			{"type": "start", "name": "开始节点"}, {"type": "end", "name": "结束节点"},
			{"type": "delay", "name": "延时节点"}, {"type": "condition", "name": "条件分支"},
			{"type": "deviceRead", "name": "设备读节点"}, {"type": "deviceWrite", "name": "设备写节点"},
			{"type": "script", "name": "脚本节点"}, {"type": "http", "name": "HTTP 请求节点"},
			{"type": "alarm", "name": "告警节点"}, {"type": "report", "name": "报表节点"},
		}, 10)
	case "Runs", "Executions":
		respondList(currentActionRequest.currentValue, []map[string]interface{}{}, 0)
	default:
		handleGenericAction(currentActionRequest)
	}
}

func countFlowNodes(valueItem interface{}) int {
	switch nodesValue := valueItem.(type) {
	case []interface{}:
		return len(nodesValue)
	case map[string]interface{}:
		for _, textValue := range []string{"nodes", "steps", "flowNodes"} {
			if nodesList, ok := nodesValue[textValue].([]interface{}); ok {
				return len(nodesList)
			}
		}
	}
	return 0
}

// ---------- ISMScript ----------

func handleISMScript(currentActionRequest *actionRequest) {
	db := currentActionRequest.db()
	switch currentActionRequest.action {
	case "GetScriptList", "ScriptList", "List":
		listTable(currentActionRequest, "ism_script", nil)
	case "GetScript":
		var scriptRow map[string]interface{}
		_ = db.Table("ism_script").Where("script_uuid = ?", currentActionRequest.str("script_uuid", "uuid")).Take(&scriptRow).Error
		respondOK(currentActionRequest.currentValue, scriptRow)
	case "AddScript", "Add":
		currentScriptRow := sanitizeRow(currentActionRequest, "ism_script", currentActionRequest.requestParams, true)
		currentScriptRow["script_uuid"] = newUUID()
		currentScriptRow["project_uuid"] = currentActionRequest.projectUUID()
		currentScriptRow["created_at"] = time.Now()
		currentScriptRow["updated_at"] = time.Now()
		_ = db.Table("ism_script").Create(currentScriptRow).Error
		respondOK(currentActionRequest.currentValue, currentScriptRow)
	case "EditScript", "Edit":
		replaceOrCreateByUUID(currentActionRequest, "ism_script", "script_uuid")
	case "DelScript", "Delete", "Del":
		deleteByUUID(currentActionRequest, "ism_script", "script_uuid")
	case "CheckScript", "Validate":
		content := currentActionRequest.str("script_content", "content", "script")
		if strings.TrimSpace(content) == "" {
			respondErr(currentActionRequest.currentValue, "脚本内容不能为空")
			return
		}
		if strings.Count(content, "{") != strings.Count(content, "}") {
			respondErr(currentActionRequest.currentValue, "脚本花括号不匹配")
			return
		}
		lines := strings.Count(content, "\n") + 1
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"valid": true, "lines": lines})
	case "DisableScript", "Disable":
		tx := db.Table("ism_script").Where("script_uuid = ?", currentActionRequest.str("script_uuid", "uuid")).Update("is_disable", 1)
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"updated": tx.RowsAffected, "is_disable": 1})
	case "EnableScript", "Enable":
		tx := db.Table("ism_script").Where("script_uuid = ?", currentActionRequest.str("script_uuid", "uuid")).Update("is_disable", 0)
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"updated": tx.RowsAffected, "is_disable": 0})
	default:
		handleGenericAction(currentActionRequest)
	}
}

func setScriptRealtimeValue(node, textValue string) error {
	if node == "" {
		return fmt.Errorf("缺少数据节点")
	}
	dev := service.ResolveRealDeviceUUID(node)
	numberValue, _ := strconv.ParseFloat(textValue, 64)
	common.SetRealPoint(dev, node, textValue, numberValue, common.QualityGood, time.Now(), true, 0)
	common.CommitVersionedRealData()
	return nil
}

// ---------- SystemData / SystemImage / TaskPlan ----------

func handleSystemData(currentActionRequest *actionRequest) {
	table := "system_data_interface"
	if currentActionRequest.controller == "SystemDataTemplete" {
		table = "system_data_templete"
	}
	if currentActionRequest.action == "ExecSQLQuery" {
		sqlText := strings.TrimSpace(currentActionRequest.str("sql", "sql_script", "query", "sqlQuery"))
		up := strings.ToUpper(sqlText)
		if sqlText == "" || !(strings.HasPrefix(up, "SELECT") || strings.HasPrefix(up, "WITH")) {
			respondErr(currentActionRequest.currentValue, "仅允许执行 SELECT 查询")
			return
		}
		var systemRows []map[string]interface{}
		if err := currentActionRequest.db().Raw(sqlText).Scan(&systemRows).Error; err != nil {
			respondErr(currentActionRequest.currentValue, err.Error())
			return
		}
		respondList(currentActionRequest.currentValue, systemRows, int64(len(systemRows)))
		return
	}
	switch currentActionRequest.action {
	case "List", "TemplateList":
		listTable(currentActionRequest, table, nil)
	case "Get":
		getTable(currentActionRequest, table)
	case "Add", "Create":
		replaceOrCreateByUUID(currentActionRequest, table, "uuid")
	case "Edit", "Update":
		replaceOrCreateByUUID(currentActionRequest, table, "uuid")
	case "Del", "Delete":
		deleteByUUID(currentActionRequest, table, "uuid")
	case "Import":
		var currentSystemRows []map[string]interface{}
		body := currentActionRequest.currentValue.Ctx.Input.RequestBody
		if err := json.Unmarshal(body, &currentSystemRows); err == nil {
			for _, systemRow := range currentSystemRows {
				if hasColumn(currentActionRequest.db(), table, "uuid") && systemRow["uuid"] == nil {
					systemRow["uuid"] = newUUID()
				}
				systemRow["created_at"] = time.Now()
				systemRow["updated_at"] = time.Now()
				_ = currentActionRequest.db().Table(table).Create(systemRow).Error
			}
			respondOK(currentActionRequest.currentValue, map[string]interface{}{"imported": len(currentSystemRows)})
			return
		}
		respondErr(currentActionRequest.currentValue, "导入数据格式无效")
	default:
		handleGenericAction(currentActionRequest)
	}
}

func handleSystemImage(currentActionRequest *actionRequest) {
	switch currentActionRequest.action {
	case "Upload", "Add", "Create":
		uploadFileToDir(currentActionRequest, "systemImage")
	case "List":
		listTable(currentActionRequest, "system_imge", nil)
	case "Del", "Delete":
		deleteByUUID(currentActionRequest, "system_imge", "uuid")
	default:
		handleGenericAction(currentActionRequest)
	}
}

func handleTaskPlan(currentActionRequest *actionRequest) {
	db := currentActionRequest.db()
	switch currentActionRequest.action {
	case "TaskPlanList", "List":
		listTable(currentActionRequest, "task_plan_list", nil)
	case "TaskPlanAdd", "Add", "Create":
		planRow := sanitizeRow(currentActionRequest, "task_plan_list", currentActionRequest.requestParams, true)
		planRow["task_uuid"] = newUUID()
		planRow["project_uuid"] = currentActionRequest.projectUUID()
		planRow["created_at"] = time.Now()
		planRow["updated_at"] = time.Now()
		_ = db.Table("task_plan_list").Create(planRow).Error
		respondOK(currentActionRequest.currentValue, planRow)
	case "TaskPlanEdit", "Edit", "Update":
		replaceOrCreateByUUID(currentActionRequest, "task_plan_list", "task_uuid")
	case "TaskPlanDel", "Del", "Delete":
		deleteByUUID(currentActionRequest, "task_plan_list", "task_uuid")
	case "TaskPlanEnable", "Enable":
		tx := db.Table("task_plan_list").Where("task_uuid = ?", currentActionRequest.str("task_uuid", "uuid")).Update("status", 1)
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"updated": tx.RowsAffected, "status": 1})
	case "TaskPlanDisable", "Disable":
		tx := db.Table("task_plan_list").Where("task_uuid = ?", currentActionRequest.str("task_uuid", "uuid")).Update("status", 0)
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"updated": tx.RowsAffected, "status": 0})
	case "TaskPlanRunNow", "RunNow", "Execute":
		uuid := currentActionRequest.str("task_uuid", "uuid")
		var tp map[string]interface{}
		_ = db.Table("task_plan_list").Where("task_uuid = ?", uuid).Take(&tp).Error
		if len(tp) == 0 {
			respondErr(currentActionRequest.currentValue, "任务计划不存在")
			return
		}
		now := time.Now()
		_ = db.Table("task_plan_list").Where("task_uuid = ?", uuid).Updates(map[string]interface{}{"prev_time": now, "execute_times": int64Of(tp["execute_times"]) + 1}).Error
		WriteSystemJournal(currentActionRequest.userUUID(), "手动执行任务计划: "+fmt.Sprint(tp["task_name"]))
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"task_uuid": uuid, "executed": true, "executed_at": now})
	default:
		handleGenericAction(currentActionRequest)
	}
}

// ---------- Maintenance ----------

func handleMaintenance(currentActionRequest *actionRequest) {
	db := currentActionRequest.db()
	switch currentActionRequest.action {
	case "Options":
		var statuses []string
		_ = db.Table("maintenance_work_order").Distinct("status").Pluck("status", &statuses).Error
		respondOK(currentActionRequest.currentValue, map[string]interface{}{
			"statuses":    []map[string]interface{}{{"value": 0, "label": "待派单"}, {"value": 1, "label": "已派单"}, {"value": 2, "label": "处理中"}, {"value": 3, "label": "已完成"}, {"value": 4, "label": "已关闭"}},
			"priorities":  []string{"low", "normal", "high", "urgent"},
			"targetTypes": []string{"device", "archive", "zone"},
		})
	case "Stats", "GetStats", "Statistics":
		maintenanceRows := []map[string]interface{}{}
		_ = db.Raw("SELECT status, COUNT(*) AS count FROM maintenance_work_order WHERE deleted_at IS NULL GROUP BY status").Scan(&maintenanceRows).Error
		var pending int64
		db.Table("maintenance_repair_request").Where("deleted_at IS NULL AND status IN (0,1)").Count(&pending)
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"workOrders": maintenanceRows, "pendingRepairs": pending})
	case "Plans", "PlanList":
		listTable(currentActionRequest, "maintenance_plan", nil)
	case "PlanAdd", "PlanCreate", "PlanEdit", "PlanUpdate":
		replaceOrCreateByUUID(currentActionRequest, "maintenance_plan", "uuid")
	case "PlanDel", "PlanDelete":
		deleteByUUID(currentActionRequest, "maintenance_plan", "uuid")
	case "PlanDispatch":
		updateTable(currentActionRequest, "maintenance_plan")
	case "Repairs", "RepairList", "RepairRequests":
		listTable(currentActionRequest, "maintenance_repair_request", nil)
	case "RepairAdd", "RepairCreate":
		replaceOrCreateByUUID(currentActionRequest, "maintenance_repair_request", "uuid")
	case "RepairEdit", "RepairUpdate":
		replaceOrCreateByUUID(currentActionRequest, "maintenance_repair_request", "uuid")
	case "RepairDel", "RepairDelete":
		deleteByUUID(currentActionRequest, "maintenance_repair_request", "uuid")
	case "RepairAccept":
		uuid := currentActionRequest.str("uuid", "repair_uuid")
		_ = db.Table("maintenance_repair_request").Where("uuid = ?", uuid).Updates(map[string]interface{}{"status": 1, "updated_at": time.Now()}).Error
		journalMaintenance(currentActionRequest, "受理维修申请", uuid)
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"uuid": uuid, "status": 1})
	case "WorkOrders", "WorkOrderList":
		listTable(currentActionRequest, "maintenance_work_order", nil)
	case "WorkOrderGet":
		getTable(currentActionRequest, "maintenance_work_order")
	case "WorkOrderAdd", "WorkOrderCreate":
		replaceOrCreateByUUID(currentActionRequest, "maintenance_work_order", "uuid")
	case "WorkOrderEdit", "WorkOrderUpdate":
		replaceOrCreateByUUID(currentActionRequest, "maintenance_work_order", "uuid")
	case "WorkOrderDel", "WorkOrderDelete":
		deleteByUUID(currentActionRequest, "maintenance_work_order", "uuid")
	case "CreateWorkOrder":
		repairUUID := currentActionRequest.str("repair_uuid", "uuid")
		var rr map[string]interface{}
		if repairUUID != "" {
			_ = db.Table("maintenance_repair_request").Where("uuid = ?", repairUUID).Take(&rr).Error
		}
		now := time.Now()
		wo := map[string]interface{}{
			"uuid": newUUID(), "project_uuid": currentActionRequest.projectUUID(), "repair_uuid": repairUUID,
			"title": currentActionRequest.str("title"), "description": currentActionRequest.str("description"),
			"device_uuid": currentActionRequest.str("device_uuid"), "device_name": currentActionRequest.str("device_name"),
			"assignee_uuid": currentActionRequest.str("assignee_uuid"), "assignee_name": currentActionRequest.str("assignee_name"),
			"status": 0, "scheduled_date": currentActionRequest.str("scheduled_date"), "created_at": now, "updated_at": now,
		}
		if wo["title"] == "" && len(rr) > 0 {
			wo["title"] = rr["title"]
			wo["description"] = rr["description"]
			wo["device_uuid"] = rr["device_uuid"]
			wo["device_name"] = rr["device_name"]
		}
		_ = db.Table("maintenance_work_order").Create(wo).Error
		if repairUUID != "" {
			_ = db.Table("maintenance_repair_request").Where("uuid = ?", repairUUID).Updates(map[string]interface{}{"work_order_uuid": wo["uuid"], "status": 2}).Error
		}
		journalMaintenance(currentActionRequest, "创建维修工单", fmt.Sprint(wo["uuid"]))
		respondOK(currentActionRequest.currentValue, wo)
	case "WorkOrderDispatch", "Dispatch":
		uuid := currentActionRequest.str("uuid", "work_order_uuid")
		_ = db.Table("maintenance_work_order").Where("uuid = ?", uuid).Updates(map[string]interface{}{
			"dispatcher_uuid": currentActionRequest.userUUID(), "dispatcher_name": currentActionRequest.str("dispatcher_name", "user_name"),
			"assignee_uuid": currentActionRequest.str("assignee_uuid"), "assignee_name": currentActionRequest.str("assignee_name"),
			"status": 1, "updated_at": time.Now(),
		}).Error
		journalMaintenance(currentActionRequest, "派发维修工单", uuid)
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"uuid": uuid, "status": 1})
	case "WorkOrderComplete", "CompleteWorkOrder":
		uuid := currentActionRequest.str("uuid", "work_order_uuid")
		_ = db.Table("maintenance_work_order").Where("uuid = ?", uuid).Updates(map[string]interface{}{
			"status": 3, "remark": currentActionRequest.str("remark"), "updated_at": time.Now(),
		}).Error
		journalMaintenance(currentActionRequest, "完成维修工单", uuid)
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"uuid": uuid, "status": 3})
	case "WorkOrderClose", "CloseWorkOrder":
		uuid := currentActionRequest.str("uuid", "work_order_uuid")
		_ = db.Table("maintenance_work_order").Where("uuid = ?", uuid).Updates(map[string]interface{}{"status": 4, "updated_at": time.Now()}).Error
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"uuid": uuid, "status": 4})
	case "MyWorkOrders", "AssigneeWorkOrders":
		listTable(currentActionRequest, "maintenance_work_order", map[string]interface{}{"assignee_uuid": currentActionRequest.userUUID()})
	case "Archives", "ArchiveList":
		listTable(currentActionRequest, "maintenance_device_archive", nil)
	case "ArchiveGet":
		getTable(currentActionRequest, "maintenance_device_archive")
	case "ArchiveAdd", "ArchiveCreate", "ArchiveEdit", "ArchiveUpdate":
		replaceOrCreateByUUID(currentActionRequest, "maintenance_device_archive", "uuid")
	case "ArchiveDel", "ArchiveDelete":
		deleteByUUID(currentActionRequest, "maintenance_device_archive", "uuid")
	default:
		handleGenericAction(currentActionRequest)
	}
}

func journalMaintenance(currentActionRequest *actionRequest, content, uuid string) {
	WriteSystemJournal(currentActionRequest.userUUID(), content+": "+uuid)
}

// ---------- Report ----------

func parseTimeParam(currentActionRequest *actionRequest, keys ...string) time.Time {
	paramValue := currentActionRequest.str(keys...)
	if paramValue == "" {
		return time.Time{}
	}
	for _, layout := range []string{time.RFC3339, "2006-01-02 15:04:05", "2006-01-02T15:04:05", "2006-01-02"} {
		if timestamp, err := time.ParseInLocation(layout, paramValue, time.Local); err == nil {
			return timestamp
		}
	}
	return time.Time{}
}

func timeRange(currentActionRequest *actionRequest) (time.Time, time.Time) {
	start := parseTimeParam(currentActionRequest, "start_time", "startTime", "start", "begin_time")
	end := parseTimeParam(currentActionRequest, "end_time", "endTime", "end")
	if end.IsZero() {
		end = time.Now()
	}
	if start.IsZero() {
		start = end.Add(-24 * time.Hour)
	}
	return start, end
}

func reportRows(currentActionRequest *actionRequest) []map[string]interface{} {
	db := currentActionRequest.db()
	start, end := timeRange(currentActionRequest)
	table := "devices_history_data_list"
	timeCol := "record_time"
	if currentActionRequest.str("report_type", "type") == "alarm" {
		table = "devices_alarm_list"
		timeCol = "happen_time"
	}
	reportValue := db.Table(table).Where(timeCol+" BETWEEN ? AND ?", start, end)
	if currentActionRequest.str("device_uuid", "deviceUuid") != "" {
		reportValue = reportValue.Where("device_uuid = ?", currentActionRequest.str("device_uuid", "deviceUuid"))
	}
	if currentActionRequest.str("data_uuid", "dataUuid") != "" {
		reportValue = reportValue.Where("data_uuid = ?", currentActionRequest.str("data_uuid", "dataUuid"))
	}
	if currentActionRequest.projectUUID() != "" && hasColumn(db, table, "project_uuid") {
		reportValue = reportValue.Where("project_uuid = ?", currentActionRequest.projectUUID())
	}
	var currentReportRows []map[string]interface{}
	reportValue.Order(timeCol + " asc").Limit(5000).Find(&currentReportRows)
	return currentReportRows
}

func parseReportTime(valueItem interface{}) time.Time {
	text := fmt.Sprint(valueItem)
	for _, layout := range []string{time.RFC3339, "2006-01-02 15:04:05.999999999-07:00", "2006-01-02 15:04:05", "2006-01-02T15:04:05Z07:00"} {
		if timestamp, err := time.ParseInLocation(layout, text, time.Local); err == nil {
			return timestamp
		}
	}
	return time.Time{}
}

func parseReportValue(valueItem interface{}) float64 {
	switch reportValue := valueItem.(type) {
	case float64:
		return reportValue
	case int64:
		return float64(reportValue)
	case int:
		return float64(reportValue)
	case string:
		number, _ := strconv.ParseFloat(reportValue, 64)
		return number
	default:
		currentNumber, _ := strconv.ParseFloat(fmt.Sprint(valueItem), 64)
		return currentNumber
	}
}

func aggregateReportRows(queryRows []map[string]interface{}, period string) []map[string]interface{} {
	type agg struct {
		count        int
		sum, min, mx float64
		label        string
		first        time.Time
	}
	groups := map[string]*agg{}
	order := []string{}
	for _, reportRow := range queryRows {
		ts := parseReportTime(reportRow["record_time"])
		if ts.IsZero() {
			ts = parseReportTime(reportRow["happen_time"])
		}
		if ts.IsZero() {
			ts = parseReportTime(reportRow["created_at"])
		}
		label := ts.Format("2006-01-02 15:00")
		switch period {
		case "hour":
			label = ts.Format("2006-01-02 15:00")
		case "day":
			label = ts.Format("2006-01-02")
		case "week":
			booleanFlag, currentBooleanFlag := ts.ISOWeek()
			label = fmt.Sprintf("%d-W%02d", booleanFlag, currentBooleanFlag)
		case "month":
			label = ts.Format("2006-01")
		case "year":
			label = ts.Format("2006")
		}
		reportItem := groups[label]
		reportValue := parseReportValue(reportRow["data_value"])
		if reportItem == nil {
			reportItem = &agg{label: label, min: reportValue, mx: reportValue, first: ts}
			groups[label] = reportItem
			order = append(order, label)
		}
		reportItem.count++
		reportItem.sum += reportValue
		if reportValue < reportItem.min {
			reportItem.min = reportValue
		}
		if reportValue > reportItem.mx {
			reportItem.mx = reportValue
		}
	}
	sort.Slice(order, func(i, count int) bool {
		return groups[order[i]].first.Before(groups[order[count]].first)
	})
	out := []map[string]interface{}{}
	for _, currentReportValue := range order {
		currentReportItem := groups[currentReportValue]
		avg := 0.0
		if currentReportItem.count > 0 {
			avg = currentReportItem.sum / float64(currentReportItem.count)
		}
		out = append(out, map[string]interface{}{
			"time": currentReportItem.label, "count": currentReportItem.count, "sum": currentReportItem.sum, "avg": avg, "min": currentReportItem.min, "max": currentReportItem.mx,
		})
	}
	return out
}

func handleReport(currentActionRequest *actionRequest) {
	db := currentActionRequest.db()
	switch currentActionRequest.action {
	case "GetHistoryDataReport", "GetDataHistoryReport", "HistoryDataReport", "QueryHistoryData":
		currentReportRows := reportRows(currentActionRequest)
		respondList(currentActionRequest.currentValue, currentReportRows, int64(len(currentReportRows)))
	case "GetAlarmDataReport", "AlarmDataReport":
		currentActionRequest.requestParams["report_type"] = "alarm"
		previousReportRows := reportRows(currentActionRequest)
		respondList(currentActionRequest.currentValue, previousReportRows, int64(len(previousReportRows)))
	case "GetVideoAlarmHistoryList":
		var nextReportRows []map[string]interface{}
		reportValue := db.Table("video_alarm_records").Where("deleted_at IS NULL")
		if currentActionRequest.str("project_uuid", "projectUuid") != "" || currentActionRequest.projectUUID() != "" {
			pu := currentActionRequest.projectUUID()
			if hasColumn(db, "video_alarm_records", "project_uuid") && pu != "" {
				reportValue = reportValue.Where("project_uuid = ?", pu)
			}
		}
		reportValue.Order("id desc").Limit(500).Find(&nextReportRows)
		respondList(currentActionRequest.currentValue, nextReportRows, int64(len(nextReportRows)))
	case "GetDataDifferenceReport", "DataDifferenceReport", "GetDataDifference":
		selectedReportRows := reportRows(currentActionRequest)
		agg := aggregateReportRows(selectedReportRows, currentActionRequest.str("period"))
		respondList(currentActionRequest.currentValue, agg, int64(len(agg)))
	case "GetHistoryHourReport", "GetHistoryDayReport", "GetHistoryWeeklyReport", "GetHistoryMonthReport", "GetHistoryYearReport", "GetHistoryDataReportByTime":
		parsedReportRows := reportRows(currentActionRequest)
		period := "hour"
		switch {
		case strings.Contains(currentActionRequest.action, "Day"):
			period = "day"
		case strings.Contains(currentActionRequest.action, "Weekly"):
			period = "week"
		case strings.Contains(currentActionRequest.action, "Month"):
			period = "month"
		case strings.Contains(currentActionRequest.action, "Year"):
			period = "year"
		}
		if currentReportValue := currentActionRequest.str("period"); currentReportValue != "" {
			period = currentReportValue
		}
		agg := aggregateReportRows(parsedReportRows, period)
		respondList(currentActionRequest.currentValue, agg, int64(len(agg)))
	case "GetDiyReport", "DiyReport", "DiyReportData":
		resolvedReportRows := reportRows(currentActionRequest)
		respondList(currentActionRequest.currentValue, resolvedReportRows, int64(len(resolvedReportRows)))
	case "SaveReportQueryScheme", "SaveQueryScheme", "AddReportQueryScheme":
		reportRow := sanitizeRow(currentActionRequest, "report_query_scheme", currentActionRequest.requestParams, true)
		reportRow["uuid"] = newUUID()
		reportRow["project_uuid"] = currentActionRequest.projectUUID()
		reportRow["user_uuid"] = currentActionRequest.userUUID()
		reportRow["created_at"] = time.Now()
		reportRow["updated_at"] = time.Now()
		_ = db.Table("report_query_scheme").Create(reportRow).Error
		respondOK(currentActionRequest.currentValue, reportRow)
	case "UpdateReportQueryScheme", "EditReportQueryScheme":
		replaceOrCreateByUUID(currentActionRequest, "report_query_scheme", "uuid")
	case "DeleteReportQueryScheme", "DelReportQueryScheme":
		deleteByUUID(currentActionRequest, "report_query_scheme", "uuid")
	case "GetReportQuerySchemeList", "ReportQuerySchemeList", "QuerySchemeList":
		listTable(currentActionRequest, "report_query_scheme", map[string]interface{}{"user_uuid": currentActionRequest.userUUID()})
	case "ExportReport", "Export":
		candidateReportRows := reportRows(currentActionRequest)
		dir := "upload/report"
		_ = os.MkdirAll(dir, 0o755)
		reportName := fmt.Sprintf("report_%d.json", time.Now().Unix())
		path := filepath.Join(dir, reportName)
		_ = writeJSONFile(path, candidateReportRows)
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"file": path, "rows": len(candidateReportRows)})
	default:
		handleGenericAction(currentActionRequest)
	}
}

func handleReportTemplete(currentActionRequest *actionRequest) {
	switch currentActionRequest.action {
	case "Add", "AddReportTemplete", "Save", "SaveReportTemplete":
		replaceOrCreateByUUID(currentActionRequest, "report_templete", "uuid")
	case "Edit", "EditReportTemplete":
		replaceOrCreateByUUID(currentActionRequest, "report_templete", "uuid")
	case "Del", "DelReportTemplete":
		deleteByUUID(currentActionRequest, "report_templete", "uuid")
	case "Get", "GetReportTemplete":
		getTable(currentActionRequest, "report_templete")
	case "HandExport":
		uuid := currentActionRequest.str("uuid", "template_uuid")
		var templeteRow map[string]interface{}
		_ = currentActionRequest.db().Table("report_templete").Where("uuid = ?", uuid).Take(&templeteRow).Error
		if len(templeteRow) == 0 {
			respondErr(currentActionRequest.currentValue, "报表模板不存在")
			return
		}
		respondOK(currentActionRequest.currentValue, templeteRow)
	default:
		listTable(currentActionRequest, "report_templete", nil)
	}
}

func handleSQLReportTemplete(currentActionRequest *actionRequest) {
	switch currentActionRequest.action {
	case "Add", "AddSQLReportTemplete", "AddSqlReportTemplete":
		replaceOrCreateByUUID(currentActionRequest, "sql_report_templete", "uuid")
	case "Edit", "EditSQLReportTemplete", "EditSqlReportTemplete":
		replaceOrCreateByUUID(currentActionRequest, "sql_report_templete", "uuid")
	case "Del", "DelSQLReportTemplete", "DelSqlReportTemplete":
		deleteByUUID(currentActionRequest, "sql_report_templete", "uuid")
	case "Get", "GetSQLReportTemplete":
		getTable(currentActionRequest, "sql_report_templete")
	case "Run", "Execute", "Query":
		sqlText := strings.TrimSpace(currentActionRequest.str("sql_script", "sql", "content"))
		if sqlText == "" {
			uuid := currentActionRequest.str("uuid")
			var tpl map[string]interface{}
			_ = currentActionRequest.db().Table("sql_report_templete").Where("uuid = ?", uuid).Take(&tpl).Error
			sqlText = strings.TrimSpace(fmt.Sprint(tpl["sql_script"]))
		}
		up := strings.ToUpper(sqlText)
		if sqlText == "" || !(strings.HasPrefix(up, "SELECT") || strings.HasPrefix(up, "WITH") || strings.HasPrefix(up, "PRAGMA")) {
			respondErr(currentActionRequest.currentValue, "仅允许执行 SELECT 查询")
			return
		}
		var templeteRows []map[string]interface{}
		if err := currentActionRequest.db().Raw(sqlText).Scan(&templeteRows).Error; err != nil {
			respondErr(currentActionRequest.currentValue, err.Error())
			return
		}
		respondList(currentActionRequest.currentValue, templeteRows, int64(len(templeteRows)))
	case "UploadTemplete", "UploadTemplate":
		uploadFileToDir(currentActionRequest, "sqlReport")
	case "HandExport":
		uuid := currentActionRequest.str("uuid", "template_uuid")
		var templeteRow map[string]interface{}
		_ = currentActionRequest.db().Table("sql_report_templete").Where("uuid = ?", uuid).Take(&templeteRow).Error
		if len(templeteRow) == 0 {
			respondErr(currentActionRequest.currentValue, "SQL 报表模板不存在")
			return
		}
		respondOK(currentActionRequest.currentValue, templeteRow)
	default:
		listTable(currentActionRequest, "sql_report_templete", nil)
	}
}

// ---------- Journal ----------

func handleJournal(currentActionRequest *actionRequest) {
	db := currentActionRequest.db()
	switch currentActionRequest.action {
	case "GetJournal", "JournalList", "List":
		listTable(currentActionRequest, "system_journal", nil)
	case "RuntimeLogs", "RuntimeLogList", "GetRuntimeLogs":
		listTable(currentActionRequest, "runtime_log_event", nil)
	case "RuntimeLogModules", "RuntimeModules":
		type moduleCount struct {
			Module string `json:"module"`
			Count  int64  `json:"count"`
		}
		mods := []moduleCount{}
		journalRows, err := db.Table("runtime_log_event").Select("module, COUNT(*) as count").Where("deleted_at IS NULL").Group("module").Rows()
		if err == nil {
			defer journalRows.Close()
			for journalRows.Next() {
				var mc moduleCount
				if journalRows.Scan(&mc.Module, &mc.Count) == nil {
					mods = append(mods, mc)
				}
			}
		}
		if len(mods) == 0 {
			mods = append(mods, moduleCount{Module: "system", Count: 1})
		}
		// 原契约：{"code":0,"modules":[{"module":"...","count":n}]}
		respondJSON(currentActionRequest.currentValue, http.StatusOK, map[string]interface{}{"code": 0, "modules": mods})
	case "ResolveRuntimeLog", "Resolve":
		uuid := currentActionRequest.str("uuid", "id")
		journalResult := db.Table("runtime_log_event").Where("fingerprint = ? OR event_code = ?", uuid, uuid).Updates(map[string]interface{}{
			"status": "resolved", "resolved_at": time.Now(),
		})
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"resolved": journalResult.RowsAffected})
	case "ClearRuntimeLogs", "Clear":
		currentJournalResult := db.Table("runtime_log_event").Where("status = ?", "resolved").Update("deleted_at", time.Now())
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"cleared": currentJournalResult.RowsAffected})
	case "GetLogConfig", "GetRuntimeLogConfig":
		cfg := readJSONFile(filepath.Join("conf", "runtime_log.json"), map[string]interface{}{})
		levels := []interface{}{}
		if mapping, ok := cfg.(map[string]interface{}); ok {
			if journalList, operationSucceeded := mapping["levels"].([]interface{}); operationSucceeded {
				levels = journalList
			}
		}
		// 原契约：{"code":0,"levels":[...],"supportedLevels":[...]}
		respondJSON(currentActionRequest.currentValue, http.StatusOK, map[string]interface{}{
			"code": 0, "levels": levels,
			"supportedLevels": []string{"ERROR", "WARNING", "INFO", "DEBUG"},
		})
	case "SaveLogConfig", "SetRuntimeLogConfig":
		body := map[string]interface{}{}
		_ = json.Unmarshal(currentActionRequest.currentValue.Ctx.Input.RequestBody, &body)
		if len(body) == 0 {
			body = currentActionRequest.requestParams
		}
		if err := writeJSONFile(filepath.Join("conf", "runtime_log.json"), body); err != nil {
			respondErr(currentActionRequest.currentValue, err.Error())
			return
		}
		respondOK(currentActionRequest.currentValue, body)
	case "AddRuntimeLog", "ReportRuntimeLog":
		now := time.Now()
		journalRow := map[string]interface{}{
			"fingerprint": fmt.Sprint(currentActionRequest.str("fingerprint")), "level": currentActionRequest.str("level"), "module": currentActionRequest.str("module"),
			"event_code": currentActionRequest.str("event_code"), "message": currentActionRequest.str("message"), "project_uuid": currentActionRequest.projectUUID(),
			"first_seen_at": now, "last_seen_at": now, "occurrence_count": 1, "status": "open",
			"created_at": now, "updated_at": now,
		}
		if journalRow["fingerprint"] == "" {
			journalRow["fingerprint"] = newUUID()
		}
		_ = db.Table("runtime_log_event").Create(journalRow).Error
		respondOK(currentActionRequest.currentValue, journalRow)
	default:
		handleGenericAction(currentActionRequest)
	}
}

// ---------- ISMSystem ----------

var systemDebugMode bool
