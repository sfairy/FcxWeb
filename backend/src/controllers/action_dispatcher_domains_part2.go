// 按业务域拆分自 action_dispatcher_domains.go，保持全部对外符号与行为不变。
package controllers

import (
	"ISMServer/models"
	"ISMServer/protocol/common"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"path/filepath"
	"sort"
	"strconv"
	"strings"
	"time"
)

func handleFlow(actionRequest2 *actionRequest) {
	db := actionRequest2.db()
	switch actionRequest2.action {
	case "List":
		listTable(actionRequest2, "flow_definition", nil)
	case "Get":
		getTable(actionRequest2, "flow_definition")
	case "Create", "SaveDraft", "Save":
		replaceOrCreateByUUID(actionRequest2, "flow_definition", "flow_uuid")
	case "Delete", "Del":
		deleteByUUID(actionRequest2, "flow_definition", "flow_uuid")
	case "Validate":
		draft := actionRequest2.str("draft_json", "flow")
		if draft == "" {
			respondErr(actionRequest2.c, "缺少流程定义 draft_json")
			return
		}
		var value interface{}
		if err := json.Unmarshal([]byte(draft), &value); err != nil {
			respondErr(actionRequest2.c, "流程定义 JSON 无效: "+err.Error())
			return
		}
		respondOK(actionRequest2.c, map[string]interface{}{"valid": true, "nodes": countFlowNodes(value)})
	case "Publish":
		uuid := actionRequest2.str("flow_uuid", "uuid")
		var fl map[string]interface{}
		if err := db.Table("flow_definition").Where("flow_uuid = ?", uuid).Take(&fl).Error; err != nil {
			respondErr(actionRequest2.c, "流程不存在")
			return
		}
		now := time.Now()
		ver := actionRequest2.intVal(1, "version")
		_ = db.Table("flow_definition").Where("flow_uuid = ?", uuid).Updates(map[string]interface{}{
			"published_json": fl["draft_json"], "status": "published", "version": ver, "published_at": now,
		}).Error
		respondOK(actionRequest2.c, map[string]interface{}{"flow_uuid": uuid, "status": "published", "version": ver, "published_at": now})
	case "Disable":
		uuid := actionRequest2.str("flow_uuid", "uuid")
		_ = db.Table("flow_definition").Where("flow_uuid = ?", uuid).Updates(map[string]interface{}{"status": "disabled"}).Error
		respondOK(actionRequest2.c, map[string]interface{}{"flow_uuid": uuid, "status": "disabled"})
	case "Enable":
		uuid := actionRequest2.str("flow_uuid", "uuid")
		_ = db.Table("flow_definition").Where("flow_uuid = ?", uuid).Updates(map[string]interface{}{"status": "published"}).Error
		respondOK(actionRequest2.c, map[string]interface{}{"flow_uuid": uuid, "status": "published"})
	case "Trigger":
		uuid := actionRequest2.str("flow_uuid", "uuid")
		var fl map[string]interface{}
		_ = db.Table("flow_definition").Where("flow_uuid = ?", uuid).Take(&fl).Error
		if len(fl) == 0 || fmt.Sprint(fl["status"]) == "disabled" {
			respondErr(actionRequest2.c, "流程不存在或已停用")
			return
		}
		now := time.Now()
		var value2 interface{}
		_ = json.Unmarshal([]byte(fmt.Sprint(fl["published_json"])), &value2)
		respondOK(actionRequest2.c, map[string]interface{}{
			"flow_uuid": uuid, "triggered": true, "triggered_at": now, "nodes": countFlowNodes(value2),
		})
	case "Components", "ComponentList", "NodeTypes":
		respondList(actionRequest2.c, []map[string]interface{}{
			{"type": "start", "name": "开始节点"}, {"type": "end", "name": "结束节点"},
			{"type": "delay", "name": "延时节点"}, {"type": "condition", "name": "条件分支"},
			{"type": "deviceRead", "name": "设备读节点"}, {"type": "deviceWrite", "name": "设备写节点"},
			{"type": "script", "name": "脚本节点"}, {"type": "http", "name": "HTTP 请求节点"},
			{"type": "alarm", "name": "告警节点"}, {"type": "report", "name": "报表节点"},
		}, 10)
	case "Runs", "Executions":
		respondList(actionRequest2.c, []map[string]interface{}{}, 0)
	default:
		handleGenericAction(actionRequest2)
	}
}

func countFlowNodes(value interface{}) int {
	switch value2 := value.(type) {
	case []interface{}:
		return len(value2)
	case map[string]interface{}:
		for _, value3 := range []string{"nodes", "steps", "flowNodes"} {
			if items, ok := value2[value3].([]interface{}); ok {
				return len(items)
			}
		}
	}
	return 0
}

// ---------- ISMScript ----------

func handleISMScript(actionRequest2 *actionRequest) {
	db := actionRequest2.db()
	switch actionRequest2.action {
	case "GetScriptList", "ScriptList", "List":
		listTable(actionRequest2, "ism_script", nil)
	case "GetScript":
		var row map[string]interface{}
		_ = db.Table("ism_script").Where("script_uuid = ?", actionRequest2.str("script_uuid", "uuid")).Take(&row).Error
		respondOK(actionRequest2.c, row)
	case "AddScript", "Add":
		row := sanitizeRow(actionRequest2, "ism_script", actionRequest2.params, true)
		row["script_uuid"] = newUUID()
		row["project_uuid"] = actionRequest2.projectUUID()
		row["created_at"] = time.Now()
		row["updated_at"] = time.Now()
		_ = db.Table("ism_script").Create(row).Error
		respondOK(actionRequest2.c, row)
	case "EditScript", "Edit":
		replaceOrCreateByUUID(actionRequest2, "ism_script", "script_uuid")
	case "DelScript", "Delete", "Del":
		deleteByUUID(actionRequest2, "ism_script", "script_uuid")
	case "CheckScript", "Validate":
		content := actionRequest2.str("script_content", "content", "script")
		if strings.TrimSpace(content) == "" {
			respondErr(actionRequest2.c, "脚本内容不能为空")
			return
		}
		if strings.Count(content, "{") != strings.Count(content, "}") {
			respondErr(actionRequest2.c, "脚本花括号不匹配")
			return
		}
		lines := strings.Count(content, "\n") + 1
		respondOK(actionRequest2.c, map[string]interface{}{"valid": true, "lines": lines})
	case "DisableScript", "Disable":
		tx := db.Table("ism_script").Where("script_uuid = ?", actionRequest2.str("script_uuid", "uuid")).Update("is_disable", 1)
		respondOK(actionRequest2.c, map[string]interface{}{"updated": tx.RowsAffected, "is_disable": 1})
	case "EnableScript", "Enable":
		tx := db.Table("ism_script").Where("script_uuid = ?", actionRequest2.str("script_uuid", "uuid")).Update("is_disable", 0)
		respondOK(actionRequest2.c, map[string]interface{}{"updated": tx.RowsAffected, "is_disable": 0})
	default:
		handleGenericAction(actionRequest2)
	}
}

func setScriptRealtimeValue(node, value string) error {
	if node == "" {
		return fmt.Errorf("缺少数据节点")
	}
	var row map[string]interface{}
	models.EnsureDB().Table("device_real_data").Where("uuid = ? OR muid = ? OR oid = ?", node, node, node).Take(&row)
	dev := fmt.Sprint(row["device_uuid"])
	if dev == "" || dev == "<nil>" {
		dev = node
	}
	num, _ := strconv.ParseFloat(value, 64)
	common.SetRealPoint(dev, node, value, num, common.QualityGood, time.Now(), true, 0)
	common.CommitVersionedRealData()
	return nil
}

// ---------- SystemData / SystemImage / TaskPlan ----------

func handleSystemData(actionRequest2 *actionRequest) {
	table := "system_data_interface"
	if actionRequest2.controller == "SystemDataTemplete" {
		table = "system_data_templete"
	}
	if actionRequest2.action == "ExecSQLQuery" {
		sqlText := strings.TrimSpace(actionRequest2.str("sql", "sql_script", "query", "sqlQuery"))
		up := strings.ToUpper(sqlText)
		if sqlText == "" || !(strings.HasPrefix(up, "SELECT") || strings.HasPrefix(up, "WITH")) {
			respondErr(actionRequest2.c, "仅允许执行 SELECT 查询")
			return
		}
		var rows []map[string]interface{}
		if err := actionRequest2.db().Raw(sqlText).Scan(&rows).Error; err != nil {
			respondErr(actionRequest2.c, err.Error())
			return
		}
		respondList(actionRequest2.c, rows, int64(len(rows)))
		return
	}
	switch actionRequest2.action {
	case "List", "TemplateList":
		listTable(actionRequest2, table, nil)
	case "Get":
		getTable(actionRequest2, table)
	case "Add", "Create":
		replaceOrCreateByUUID(actionRequest2, table, "uuid")
	case "Edit", "Update":
		replaceOrCreateByUUID(actionRequest2, table, "uuid")
	case "Del", "Delete":
		deleteByUUID(actionRequest2, table, "uuid")
	case "Import":
		var rows []map[string]interface{}
		body := actionRequest2.c.Ctx.Input.RequestBody
		if err := json.Unmarshal(body, &rows); err == nil {
			for _, row := range rows {
				if hasColumn(actionRequest2.db(), table, "uuid") && row["uuid"] == nil {
					row["uuid"] = newUUID()
				}
				row["created_at"] = time.Now()
				row["updated_at"] = time.Now()
				_ = actionRequest2.db().Table(table).Create(row).Error
			}
			respondOK(actionRequest2.c, map[string]interface{}{"imported": len(rows)})
			return
		}
		respondErr(actionRequest2.c, "导入数据格式无效")
	default:
		handleGenericAction(actionRequest2)
	}
}

func handleSystemImage(actionRequest2 *actionRequest) {
	switch actionRequest2.action {
	case "Upload", "Add", "Create":
		uploadFileToDir(actionRequest2, "systemImage")
	case "List":
		listTable(actionRequest2, "system_imge", nil)
	case "Del", "Delete":
		deleteByUUID(actionRequest2, "system_imge", "uuid")
	default:
		handleGenericAction(actionRequest2)
	}
}

func handleTaskPlan(actionRequest2 *actionRequest) {
	db := actionRequest2.db()
	switch actionRequest2.action {
	case "TaskPlanList", "List":
		listTable(actionRequest2, "task_plan_list", nil)
	case "TaskPlanAdd", "Add", "Create":
		row := sanitizeRow(actionRequest2, "task_plan_list", actionRequest2.params, true)
		row["task_uuid"] = newUUID()
		row["project_uuid"] = actionRequest2.projectUUID()
		row["created_at"] = time.Now()
		row["updated_at"] = time.Now()
		_ = db.Table("task_plan_list").Create(row).Error
		respondOK(actionRequest2.c, row)
	case "TaskPlanEdit", "Edit", "Update":
		replaceOrCreateByUUID(actionRequest2, "task_plan_list", "task_uuid")
	case "TaskPlanDel", "Del", "Delete":
		deleteByUUID(actionRequest2, "task_plan_list", "task_uuid")
	case "TaskPlanEnable", "Enable":
		tx := db.Table("task_plan_list").Where("task_uuid = ?", actionRequest2.str("task_uuid", "uuid")).Update("status", 1)
		respondOK(actionRequest2.c, map[string]interface{}{"updated": tx.RowsAffected, "status": 1})
	case "TaskPlanDisable", "Disable":
		tx := db.Table("task_plan_list").Where("task_uuid = ?", actionRequest2.str("task_uuid", "uuid")).Update("status", 0)
		respondOK(actionRequest2.c, map[string]interface{}{"updated": tx.RowsAffected, "status": 0})
	case "TaskPlanRunNow", "RunNow", "Execute":
		uuid := actionRequest2.str("task_uuid", "uuid")
		var tp map[string]interface{}
		_ = db.Table("task_plan_list").Where("task_uuid = ?", uuid).Take(&tp).Error
		if len(tp) == 0 {
			respondErr(actionRequest2.c, "任务计划不存在")
			return
		}
		now := time.Now()
		_ = db.Table("task_plan_list").Where("task_uuid = ?", uuid).Updates(map[string]interface{}{"prev_time": now, "execute_times": int64Of(tp["execute_times"]) + 1}).Error
		WriteSystemJournal(actionRequest2.userUUID(), "手动执行任务计划: "+fmt.Sprint(tp["task_name"]))
		respondOK(actionRequest2.c, map[string]interface{}{"task_uuid": uuid, "executed": true, "executed_at": now})
	default:
		handleGenericAction(actionRequest2)
	}
}

// ---------- Maintenance ----------

func handleMaintenance(actionRequest2 *actionRequest) {
	db := actionRequest2.db()
	switch actionRequest2.action {
	case "Options":
		var statuses []string
		_ = db.Table("maintenance_work_order").Distinct("status").Pluck("status", &statuses).Error
		respondOK(actionRequest2.c, map[string]interface{}{
			"statuses":    []map[string]interface{}{{"value": 0, "label": "待派单"}, {"value": 1, "label": "已派单"}, {"value": 2, "label": "处理中"}, {"value": 3, "label": "已完成"}, {"value": 4, "label": "已关闭"}},
			"priorities":  []string{"low", "normal", "high", "urgent"},
			"targetTypes": []string{"device", "archive", "zone"},
		})
	case "Stats", "GetStats", "Statistics":
		rows := []map[string]interface{}{}
		_ = db.Raw("SELECT status, COUNT(*) AS count FROM maintenance_work_order WHERE deleted_at IS NULL GROUP BY status").Scan(&rows).Error
		var pending int64
		db.Table("maintenance_repair_request").Where("deleted_at IS NULL AND status IN (0,1)").Count(&pending)
		respondOK(actionRequest2.c, map[string]interface{}{"workOrders": rows, "pendingRepairs": pending})
	case "Plans", "PlanList":
		listTable(actionRequest2, "maintenance_plan", nil)
	case "PlanAdd", "PlanCreate", "PlanEdit", "PlanUpdate":
		replaceOrCreateByUUID(actionRequest2, "maintenance_plan", "uuid")
	case "PlanDel", "PlanDelete":
		deleteByUUID(actionRequest2, "maintenance_plan", "uuid")
	case "PlanDispatch":
		updateTable(actionRequest2, "maintenance_plan")
	case "Repairs", "RepairList", "RepairRequests":
		listTable(actionRequest2, "maintenance_repair_request", nil)
	case "RepairAdd", "RepairCreate":
		replaceOrCreateByUUID(actionRequest2, "maintenance_repair_request", "uuid")
	case "RepairEdit", "RepairUpdate":
		replaceOrCreateByUUID(actionRequest2, "maintenance_repair_request", "uuid")
	case "RepairDel", "RepairDelete":
		deleteByUUID(actionRequest2, "maintenance_repair_request", "uuid")
	case "RepairAccept":
		uuid := actionRequest2.str("uuid", "repair_uuid")
		_ = db.Table("maintenance_repair_request").Where("uuid = ?", uuid).Updates(map[string]interface{}{"status": 1, "updated_at": time.Now()}).Error
		journalMaintenance(actionRequest2, "受理维修申请", uuid)
		respondOK(actionRequest2.c, map[string]interface{}{"uuid": uuid, "status": 1})
	case "WorkOrders", "WorkOrderList":
		listTable(actionRequest2, "maintenance_work_order", nil)
	case "WorkOrderGet":
		getTable(actionRequest2, "maintenance_work_order")
	case "WorkOrderAdd", "WorkOrderCreate":
		replaceOrCreateByUUID(actionRequest2, "maintenance_work_order", "uuid")
	case "WorkOrderEdit", "WorkOrderUpdate":
		replaceOrCreateByUUID(actionRequest2, "maintenance_work_order", "uuid")
	case "WorkOrderDel", "WorkOrderDelete":
		deleteByUUID(actionRequest2, "maintenance_work_order", "uuid")
	case "CreateWorkOrder":
		repairUUID := actionRequest2.str("repair_uuid", "uuid")
		var rr map[string]interface{}
		if repairUUID != "" {
			_ = db.Table("maintenance_repair_request").Where("uuid = ?", repairUUID).Take(&rr).Error
		}
		now := time.Now()
		wo := map[string]interface{}{
			"uuid": newUUID(), "project_uuid": actionRequest2.projectUUID(), "repair_uuid": repairUUID,
			"title": actionRequest2.str("title"), "description": actionRequest2.str("description"),
			"device_uuid": actionRequest2.str("device_uuid"), "device_name": actionRequest2.str("device_name"),
			"assignee_uuid": actionRequest2.str("assignee_uuid"), "assignee_name": actionRequest2.str("assignee_name"),
			"status": 0, "scheduled_date": actionRequest2.str("scheduled_date"), "created_at": now, "updated_at": now,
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
		journalMaintenance(actionRequest2, "创建维修工单", fmt.Sprint(wo["uuid"]))
		respondOK(actionRequest2.c, wo)
	case "WorkOrderDispatch", "Dispatch":
		uuid := actionRequest2.str("uuid", "work_order_uuid")
		_ = db.Table("maintenance_work_order").Where("uuid = ?", uuid).Updates(map[string]interface{}{
			"dispatcher_uuid": actionRequest2.userUUID(), "dispatcher_name": actionRequest2.str("dispatcher_name", "user_name"),
			"assignee_uuid": actionRequest2.str("assignee_uuid"), "assignee_name": actionRequest2.str("assignee_name"),
			"status": 1, "updated_at": time.Now(),
		}).Error
		journalMaintenance(actionRequest2, "派发维修工单", uuid)
		respondOK(actionRequest2.c, map[string]interface{}{"uuid": uuid, "status": 1})
	case "WorkOrderComplete", "CompleteWorkOrder":
		uuid := actionRequest2.str("uuid", "work_order_uuid")
		_ = db.Table("maintenance_work_order").Where("uuid = ?", uuid).Updates(map[string]interface{}{
			"status": 3, "remark": actionRequest2.str("remark"), "updated_at": time.Now(),
		}).Error
		journalMaintenance(actionRequest2, "完成维修工单", uuid)
		respondOK(actionRequest2.c, map[string]interface{}{"uuid": uuid, "status": 3})
	case "WorkOrderClose", "CloseWorkOrder":
		uuid := actionRequest2.str("uuid", "work_order_uuid")
		_ = db.Table("maintenance_work_order").Where("uuid = ?", uuid).Updates(map[string]interface{}{"status": 4, "updated_at": time.Now()}).Error
		respondOK(actionRequest2.c, map[string]interface{}{"uuid": uuid, "status": 4})
	case "MyWorkOrders", "AssigneeWorkOrders":
		listTable(actionRequest2, "maintenance_work_order", map[string]interface{}{"assignee_uuid": actionRequest2.userUUID()})
	case "Archives", "ArchiveList":
		listTable(actionRequest2, "maintenance_device_archive", nil)
	case "ArchiveGet":
		getTable(actionRequest2, "maintenance_device_archive")
	case "ArchiveAdd", "ArchiveCreate", "ArchiveEdit", "ArchiveUpdate":
		replaceOrCreateByUUID(actionRequest2, "maintenance_device_archive", "uuid")
	case "ArchiveDel", "ArchiveDelete":
		deleteByUUID(actionRequest2, "maintenance_device_archive", "uuid")
	default:
		handleGenericAction(actionRequest2)
	}
}

func journalMaintenance(actionRequest2 *actionRequest, content, uuid string) {
	WriteSystemJournal(actionRequest2.userUUID(), content+": "+uuid)
}

// ---------- Report ----------

func parseTimeParam(actionRequest2 *actionRequest, keys ...string) time.Time {
	value := actionRequest2.str(keys...)
	if value == "" {
		return time.Time{}
	}
	for _, layout := range []string{time.RFC3339, "2006-01-02 15:04:05", "2006-01-02T15:04:05", "2006-01-02"} {
		if timestamp, err := time.ParseInLocation(layout, value, time.Local); err == nil {
			return timestamp
		}
	}
	return time.Time{}
}

func timeRange(actionRequest2 *actionRequest) (time.Time, time.Time) {
	start := parseTimeParam(actionRequest2, "start_time", "startTime", "start", "begin_time")
	end := parseTimeParam(actionRequest2, "end_time", "endTime", "end")
	if end.IsZero() {
		end = time.Now()
	}
	if start.IsZero() {
		start = end.Add(-24 * time.Hour)
	}
	return start, end
}

func reportRows(actionRequest2 *actionRequest) []map[string]interface{} {
	db := actionRequest2.db()
	start, end := timeRange(actionRequest2)
	table := "devices_history_data_list"
	timeCol := "record_time"
	if actionRequest2.str("report_type", "type") == "alarm" {
		table = "devices_alarm_list"
		timeCol = "happen_time"
	}
	value := db.Table(table).Where(timeCol+" BETWEEN ? AND ?", start, end)
	if actionRequest2.str("device_uuid", "deviceUuid") != "" {
		value = value.Where("device_uuid = ?", actionRequest2.str("device_uuid", "deviceUuid"))
	}
	if actionRequest2.str("data_uuid", "dataUuid") != "" {
		value = value.Where("data_uuid = ?", actionRequest2.str("data_uuid", "dataUuid"))
	}
	if actionRequest2.projectUUID() != "" && hasColumn(db, table, "project_uuid") {
		value = value.Where("project_uuid = ?", actionRequest2.projectUUID())
	}
	var rows []map[string]interface{}
	value.Order(timeCol + " asc").Limit(5000).Find(&rows)
	return rows
}

func parseReportTime(value interface{}) time.Time {
	text := fmt.Sprint(value)
	for _, layout := range []string{time.RFC3339, "2006-01-02 15:04:05.999999999-07:00", "2006-01-02 15:04:05", "2006-01-02T15:04:05Z07:00"} {
		if timestamp, err := time.ParseInLocation(layout, text, time.Local); err == nil {
			return timestamp
		}
	}
	return time.Time{}
}

func parseReportValue(value interface{}) float64 {
	switch value2 := value.(type) {
	case float64:
		return value2
	case int64:
		return float64(value2)
	case int:
		return float64(value2)
	case string:
		number, _ := strconv.ParseFloat(value2, 64)
		return number
	default:
		number2, _ := strconv.ParseFloat(fmt.Sprint(value), 64)
		return number2
	}
}

func aggregateReportRows(rows []map[string]interface{}, period string) []map[string]interface{} {
	type agg struct {
		count        int
		sum, min, mx float64
		label        string
		first        time.Time
	}
	groups := map[string]*agg{}
	order := []string{}
	for _, row := range rows {
		ts := parseReportTime(row["record_time"])
		if ts.IsZero() {
			ts = parseReportTime(row["happen_time"])
		}
		if ts.IsZero() {
			ts = parseReportTime(row["created_at"])
		}
		label := ts.Format("2006-01-02 15:00")
		switch period {
		case "hour":
			label = ts.Format("2006-01-02 15:00")
		case "day":
			label = ts.Format("2006-01-02")
		case "week":
			value, value2 := ts.ISOWeek()
			label = fmt.Sprintf("%d-W%02d", value, value2)
		case "month":
			label = ts.Format("2006-01")
		case "year":
			label = ts.Format("2006")
		}
		item := groups[label]
		val := parseReportValue(row["data_value"])
		if item == nil {
			item = &agg{label: label, min: val, mx: val, first: ts}
			groups[label] = item
			order = append(order, label)
		}
		item.count++
		item.sum += val
		if val < item.min {
			item.min = val
		}
		if val > item.mx {
			item.mx = val
		}
	}
	sort.Slice(order, func(i, count2 int) bool {
		return groups[order[i]].first.Before(groups[order[count2]].first)
	})
	out := []map[string]interface{}{}
	for _, value3 := range order {
		item2 := groups[value3]
		avg := 0.0
		if item2.count > 0 {
			avg = item2.sum / float64(item2.count)
		}
		out = append(out, map[string]interface{}{
			"time": item2.label, "count": item2.count, "sum": item2.sum, "avg": avg, "min": item2.min, "max": item2.mx,
		})
	}
	return out
}

func handleReport(actionRequest2 *actionRequest) {
	db := actionRequest2.db()
	switch actionRequest2.action {
	case "GetHistoryDataReport", "GetDataHistoryReport", "HistoryDataReport", "QueryHistoryData":
		rows := reportRows(actionRequest2)
		respondList(actionRequest2.c, rows, int64(len(rows)))
	case "GetAlarmDataReport", "AlarmDataReport":
		actionRequest2.params["report_type"] = "alarm"
		rows := reportRows(actionRequest2)
		respondList(actionRequest2.c, rows, int64(len(rows)))
	case "GetVideoAlarmHistoryList":
		var rows []map[string]interface{}
		value := db.Table("video_alarm_records").Where("deleted_at IS NULL")
		if actionRequest2.str("project_uuid", "projectUuid") != "" || actionRequest2.projectUUID() != "" {
			pu := actionRequest2.projectUUID()
			if hasColumn(db, "video_alarm_records", "project_uuid") && pu != "" {
				value = value.Where("project_uuid = ?", pu)
			}
		}
		value.Order("id desc").Limit(500).Find(&rows)
		respondList(actionRequest2.c, rows, int64(len(rows)))
	case "GetDataDifferenceReport", "DataDifferenceReport", "GetDataDifference":
		rows := reportRows(actionRequest2)
		agg := aggregateReportRows(rows, actionRequest2.str("period"))
		respondList(actionRequest2.c, agg, int64(len(agg)))
	case "GetHistoryHourReport", "GetHistoryDayReport", "GetHistoryWeeklyReport", "GetHistoryMonthReport", "GetHistoryYearReport", "GetHistoryDataReportByTime":
		rows := reportRows(actionRequest2)
		period := "hour"
		switch {
		case strings.Contains(actionRequest2.action, "Day"):
			period = "day"
		case strings.Contains(actionRequest2.action, "Weekly"):
			period = "week"
		case strings.Contains(actionRequest2.action, "Month"):
			period = "month"
		case strings.Contains(actionRequest2.action, "Year"):
			period = "year"
		}
		if value2 := actionRequest2.str("period"); value2 != "" {
			period = value2
		}
		agg := aggregateReportRows(rows, period)
		respondList(actionRequest2.c, agg, int64(len(agg)))
	case "GetDiyReport", "DiyReport", "DiyReportData":
		rows := reportRows(actionRequest2)
		respondList(actionRequest2.c, rows, int64(len(rows)))
	case "SaveReportQueryScheme", "SaveQueryScheme", "AddReportQueryScheme":
		row := sanitizeRow(actionRequest2, "report_query_scheme", actionRequest2.params, true)
		row["uuid"] = newUUID()
		row["project_uuid"] = actionRequest2.projectUUID()
		row["user_uuid"] = actionRequest2.userUUID()
		row["created_at"] = time.Now()
		row["updated_at"] = time.Now()
		_ = db.Table("report_query_scheme").Create(row).Error
		respondOK(actionRequest2.c, row)
	case "UpdateReportQueryScheme", "EditReportQueryScheme":
		replaceOrCreateByUUID(actionRequest2, "report_query_scheme", "uuid")
	case "DeleteReportQueryScheme", "DelReportQueryScheme":
		deleteByUUID(actionRequest2, "report_query_scheme", "uuid")
	case "GetReportQuerySchemeList", "ReportQuerySchemeList", "QuerySchemeList":
		listTable(actionRequest2, "report_query_scheme", map[string]interface{}{"user_uuid": actionRequest2.userUUID()})
	case "ExportReport", "Export":
		rows := reportRows(actionRequest2)
		dir := "upload/report"
		_ = os.MkdirAll(dir, 0o755)
		name := fmt.Sprintf("report_%d.json", time.Now().Unix())
		path := filepath.Join(dir, name)
		_ = writeJSONFile(path, rows)
		respondOK(actionRequest2.c, map[string]interface{}{"file": path, "rows": len(rows)})
	default:
		handleGenericAction(actionRequest2)
	}
}

func handleReportTemplete(actionRequest2 *actionRequest) {
	switch actionRequest2.action {
	case "Add", "AddReportTemplete", "Save", "SaveReportTemplete":
		replaceOrCreateByUUID(actionRequest2, "report_templete", "uuid")
	case "Edit", "EditReportTemplete":
		replaceOrCreateByUUID(actionRequest2, "report_templete", "uuid")
	case "Del", "DelReportTemplete":
		deleteByUUID(actionRequest2, "report_templete", "uuid")
	case "Get", "GetReportTemplete":
		getTable(actionRequest2, "report_templete")
	case "HandExport":
		uuid := actionRequest2.str("uuid", "template_uuid")
		var row map[string]interface{}
		_ = actionRequest2.db().Table("report_templete").Where("uuid = ?", uuid).Take(&row).Error
		if len(row) == 0 {
			respondErr(actionRequest2.c, "报表模板不存在")
			return
		}
		respondOK(actionRequest2.c, row)
	default:
		listTable(actionRequest2, "report_templete", nil)
	}
}

func handleSQLReportTemplete(actionRequest2 *actionRequest) {
	switch actionRequest2.action {
	case "Add", "AddSQLReportTemplete", "AddSqlReportTemplete":
		replaceOrCreateByUUID(actionRequest2, "sql_report_templete", "uuid")
	case "Edit", "EditSQLReportTemplete", "EditSqlReportTemplete":
		replaceOrCreateByUUID(actionRequest2, "sql_report_templete", "uuid")
	case "Del", "DelSQLReportTemplete", "DelSqlReportTemplete":
		deleteByUUID(actionRequest2, "sql_report_templete", "uuid")
	case "Get", "GetSQLReportTemplete":
		getTable(actionRequest2, "sql_report_templete")
	case "Run", "Execute", "Query":
		sqlText := strings.TrimSpace(actionRequest2.str("sql_script", "sql", "content"))
		if sqlText == "" {
			uuid := actionRequest2.str("uuid")
			var tpl map[string]interface{}
			_ = actionRequest2.db().Table("sql_report_templete").Where("uuid = ?", uuid).Take(&tpl).Error
			sqlText = strings.TrimSpace(fmt.Sprint(tpl["sql_script"]))
		}
		up := strings.ToUpper(sqlText)
		if sqlText == "" || !(strings.HasPrefix(up, "SELECT") || strings.HasPrefix(up, "WITH") || strings.HasPrefix(up, "PRAGMA")) {
			respondErr(actionRequest2.c, "仅允许执行 SELECT 查询")
			return
		}
		var rows []map[string]interface{}
		if err := actionRequest2.db().Raw(sqlText).Scan(&rows).Error; err != nil {
			respondErr(actionRequest2.c, err.Error())
			return
		}
		respondList(actionRequest2.c, rows, int64(len(rows)))
	case "UploadTemplete", "UploadTemplate":
		uploadFileToDir(actionRequest2, "sqlReport")
	case "HandExport":
		uuid := actionRequest2.str("uuid", "template_uuid")
		var row map[string]interface{}
		_ = actionRequest2.db().Table("sql_report_templete").Where("uuid = ?", uuid).Take(&row).Error
		if len(row) == 0 {
			respondErr(actionRequest2.c, "SQL 报表模板不存在")
			return
		}
		respondOK(actionRequest2.c, row)
	default:
		listTable(actionRequest2, "sql_report_templete", nil)
	}
}

// ---------- Journal ----------

func handleJournal(actionRequest2 *actionRequest) {
	db := actionRequest2.db()
	switch actionRequest2.action {
	case "GetJournal", "JournalList", "List":
		listTable(actionRequest2, "system_journal", nil)
	case "RuntimeLogs", "RuntimeLogList", "GetRuntimeLogs":
		listTable(actionRequest2, "runtime_log_event", nil)
	case "RuntimeLogModules", "RuntimeModules":
		type moduleCount struct {
			Module string `json:"module"`
			Count  int64  `json:"count"`
		}
		mods := []moduleCount{}
		rows, err := db.Table("runtime_log_event").Select("module, COUNT(*) as count").Where("deleted_at IS NULL").Group("module").Rows()
		if err == nil {
			defer rows.Close()
			for rows.Next() {
				var mc moduleCount
				if rows.Scan(&mc.Module, &mc.Count) == nil {
					mods = append(mods, mc)
				}
			}
		}
		if len(mods) == 0 {
			mods = append(mods, moduleCount{Module: "system", Count: 1})
		}
		// 原契约：{"code":0,"modules":[{"module":"...","count":n}]}
		respondJSON(actionRequest2.c, http.StatusOK, map[string]interface{}{"code": 0, "modules": mods})
	case "ResolveRuntimeLog", "Resolve":
		uuid := actionRequest2.str("uuid", "id")
		res := db.Table("runtime_log_event").Where("fingerprint = ? OR event_code = ?", uuid, uuid).Updates(map[string]interface{}{
			"status": "resolved", "resolved_at": time.Now(),
		})
		respondOK(actionRequest2.c, map[string]interface{}{"resolved": res.RowsAffected})
	case "ClearRuntimeLogs", "Clear":
		res := db.Table("runtime_log_event").Where("status = ?", "resolved").Update("deleted_at", time.Now())
		respondOK(actionRequest2.c, map[string]interface{}{"cleared": res.RowsAffected})
	case "GetLogConfig", "GetRuntimeLogConfig":
		cfg := readJSONFile(filepath.Join("conf", "runtime_log.json"), map[string]interface{}{})
		levels := []interface{}{}
		if mapping, ok := cfg.(map[string]interface{}); ok {
			if items, ok2 := mapping["levels"].([]interface{}); ok2 {
				levels = items
			}
		}
		// 原契约：{"code":0,"levels":[...],"supportedLevels":[...]}
		respondJSON(actionRequest2.c, http.StatusOK, map[string]interface{}{
			"code": 0, "levels": levels,
			"supportedLevels": []string{"ERROR", "WARNING", "INFO", "DEBUG"},
		})
	case "SaveLogConfig", "SetRuntimeLogConfig":
		body := map[string]interface{}{}
		_ = json.Unmarshal(actionRequest2.c.Ctx.Input.RequestBody, &body)
		if len(body) == 0 {
			body = actionRequest2.params
		}
		if err := writeJSONFile(filepath.Join("conf", "runtime_log.json"), body); err != nil {
			respondErr(actionRequest2.c, err.Error())
			return
		}
		respondOK(actionRequest2.c, body)
	case "AddRuntimeLog", "ReportRuntimeLog":
		now := time.Now()
		row := map[string]interface{}{
			"fingerprint": fmt.Sprint(actionRequest2.str("fingerprint")), "level": actionRequest2.str("level"), "module": actionRequest2.str("module"),
			"event_code": actionRequest2.str("event_code"), "message": actionRequest2.str("message"), "project_uuid": actionRequest2.projectUUID(),
			"first_seen_at": now, "last_seen_at": now, "occurrence_count": 1, "status": "open",
			"created_at": now, "updated_at": now,
		}
		if row["fingerprint"] == "" {
			row["fingerprint"] = newUUID()
		}
		_ = db.Table("runtime_log_event").Create(row).Error
		respondOK(actionRequest2.c, row)
	default:
		handleGenericAction(actionRequest2)
	}
}

// ---------- ISMSystem ----------

var systemDebugMode bool
