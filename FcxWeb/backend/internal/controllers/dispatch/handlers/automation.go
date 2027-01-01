package handlers

import (
	"encoding/json"
	"fmt"
	"strconv"
	"strings"
	"time"

	dispatch "fcxweb/backend/internal/controllers/dispatch"
	"fcxweb/backend/internal/protocol/common"
	"fcxweb/backend/internal/service"
)

func handleFlow(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	switch currentActionRequest.Action {
	case "List":
		listTable(currentActionRequest, "flow_definition", nil)
	case "Get":
		getTable(currentActionRequest, "flow_definition")
	case "Create", "SaveDraft", "Save":
		replaceOrCreateByUUID(currentActionRequest, "flow_definition", "flow_uuid")
	case "Delete", "Del":
		deleteByUUID(currentActionRequest, "flow_definition", "flow_uuid")
	case "Validate":
		draft := currentActionRequest.Str("draft_json", "flow")
		if draft == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少流程定义 draft_json")
			return
		}
		var flowValue interface{}
		if err := json.Unmarshal([]byte(draft), &flowValue); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, "流程定义 JSON 无效: "+err.Error())
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"valid": true, "nodes": countFlowNodes(flowValue)})
	case "Publish":
		uuid := currentActionRequest.Str("flow_uuid", "uuid")
		var fl map[string]interface{}
		if err := db.From("flow_definition").Filter("flow_uuid = ?", uuid).One(&fl).Error; err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, "流程不存在")
			return
		}
		now := time.Now()
		ver := currentActionRequest.IntVal(1, "version")
		_ = db.From("flow_definition").Filter("flow_uuid = ?", uuid).Modify(map[string]interface{}{
			"published_json": fl["draft_json"], "status": "published", "version": ver, "published_at": now,
		}).Error
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"flow_uuid": uuid, "status": "published", "version": ver, "published_at": now})
	case "Disable":
		uuid := currentActionRequest.Str("flow_uuid", "uuid")
		_ = db.From("flow_definition").Filter("flow_uuid = ?", uuid).Modify(map[string]interface{}{"status": "disabled"}).Error
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"flow_uuid": uuid, "status": "disabled"})
	case "Enable":
		uuid := currentActionRequest.Str("flow_uuid", "uuid")
		_ = db.From("flow_definition").Filter("flow_uuid = ?", uuid).Modify(map[string]interface{}{"status": "published"}).Error
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"flow_uuid": uuid, "status": "published"})
	case "Trigger":
		uuid := currentActionRequest.Str("flow_uuid", "uuid")
		var fl map[string]interface{}
		_ = db.From("flow_definition").Filter("flow_uuid = ?", uuid).One(&fl).Error
		if len(fl) == 0 || fmt.Sprint(fl["status"]) == "disabled" {
			dispatch.RespondErr(currentActionRequest.Controller, "流程不存在或已停用")
			return
		}
		now := time.Now()
		var currentFlowValue interface{}
		_ = json.Unmarshal([]byte(fmt.Sprint(fl["published_json"])), &currentFlowValue)
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{
			"flow_uuid": uuid, "triggered": true, "triggered_at": now, "nodes": countFlowNodes(currentFlowValue),
		})
	case "Components", "ComponentList", "NodeTypes":
		currentActionRequest.Controller.Data["json"] = json.RawMessage(service.FlowComponentsCatalog())
		_ = currentActionRequest.Controller.ServeJSON()
	case "Runs", "Executions":
		dispatch.RespondList(currentActionRequest.Controller, []map[string]interface{}{}, 0)
	default:
		handleGenericAction(currentActionRequest)
	}
}

func countFlowNodes(rawFieldValue interface{}) int {
	switch nodesValue := rawFieldValue.(type) {
	case []interface{}:
		return len(nodesValue)
	case map[string]interface{}:
		for _, textContent := range []string{"nodes", "steps", "flowNodes"} {
			if nodesList, ok := nodesValue[textContent].([]interface{}); ok {
				return len(nodesList)
			}
		}
	}
	return 0
}

func handleFcxWebScript(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	switch currentActionRequest.Action {
	case "GetScriptList", "ScriptList", "List":
		listTable(currentActionRequest, "fcxweb_script", nil)
	case "GetScript":
		var scriptRow map[string]interface{}
		_ = db.From("fcxweb_script").Filter("script_uuid = ?", currentActionRequest.Str("script_uuid", "uuid")).One(&scriptRow).Error
		dispatch.RespondOK(currentActionRequest.Controller, scriptRow)
	case "AddScript", "Add":
		currentScriptRow := sanitizeRow(currentActionRequest, "fcxweb_script", currentActionRequest.Params, true)
		currentScriptRow["script_uuid"] = newUUID()
		currentScriptRow["project_uuid"] = currentActionRequest.ProjectUUID()
		currentScriptRow["created_at"] = time.Now()
		currentScriptRow["updated_at"] = time.Now()
		_ = db.From("fcxweb_script").Insert(currentScriptRow).Error
		dispatch.RespondOK(currentActionRequest.Controller, currentScriptRow)
	case "EditScript", "Edit":
		replaceOrCreateByUUID(currentActionRequest, "fcxweb_script", "script_uuid")
	case "DelScript", "Delete", "Del":
		deleteByUUID(currentActionRequest, "fcxweb_script", "script_uuid")
	case "CheckScript", "Validate":
		content := currentActionRequest.Str("script_content", "content", "script")
		if strings.TrimSpace(content) == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "脚本内容不能为空")
			return
		}
		if strings.Count(content, "{") != strings.Count(content, "}") {
			dispatch.RespondErr(currentActionRequest.Controller, "脚本花括号不匹配")
			return
		}
		lines := strings.Count(content, "\n") + 1
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"valid": true, "lines": lines})
	case "DisableScript", "Disable":
		tx := db.From("fcxweb_script").Filter("script_uuid = ?", currentActionRequest.Str("script_uuid", "uuid")).Change("is_disable", 1)
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"updated": tx.RowsAffected, "is_disable": 1})
	case "EnableScript", "Enable":
		tx := db.From("fcxweb_script").Filter("script_uuid = ?", currentActionRequest.Str("script_uuid", "uuid")).Change("is_disable", 0)
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"updated": tx.RowsAffected, "is_disable": 0})
	default:
		handleGenericAction(currentActionRequest)
	}
}

func setScriptRealtimeValue(node, textContent string) error {
	if node == "" {
		return fmt.Errorf("缺少数据节点")
	}
	dev := service.ResolveRealDeviceUUID(node)
	numberValue, _ := strconv.ParseFloat(textContent, 64)
	common.SetRealPoint(dev, node, textContent, numberValue, common.QualityGood, time.Now(), true, 0)
	common.CommitVersionedRealData()
	return nil
}

func handleSystemData(currentActionRequest *dispatch.Request) {
	table := "system_data_interface"
	if currentActionRequest.ControllerName == "SystemDataTemplete" {
		table = "system_data_templete"
	}
	if currentActionRequest.Action == "ExecSQLQuery" {
		sqlText := strings.TrimSpace(currentActionRequest.Str("sql", "sql_script", "query", "sqlQuery"))
		up := strings.ToUpper(sqlText)
		if sqlText == "" || !(strings.HasPrefix(up, "SELECT") || strings.HasPrefix(up, "WITH")) {
			dispatch.RespondErr(currentActionRequest.Controller, "仅允许执行 SELECT 查询")
			return
		}
		var systemRows []map[string]interface{}
		if err := currentActionRequest.DB().RawQuery(sqlText).Read(&systemRows).Error; err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		dispatch.RespondList(currentActionRequest.Controller, systemRows, int64(len(systemRows)))
		return
	}
	switch currentActionRequest.Action {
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
		body := currentActionRequest.Controller.Ctx.Input.RequestBody
		if err := json.Unmarshal(body, &currentSystemRows); err == nil {
			for _, systemRow := range currentSystemRows {
				if hasColumn(currentActionRequest.DB(), table, "uuid") && systemRow["uuid"] == nil {
					systemRow["uuid"] = newUUID()
				}
				systemRow["created_at"] = time.Now()
				systemRow["updated_at"] = time.Now()
				_ = currentActionRequest.DB().From(table).Insert(systemRow).Error
			}
			dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"imported": len(currentSystemRows)})
			return
		}
		dispatch.RespondErr(currentActionRequest.Controller, "导入数据格式无效")
	default:
		handleGenericAction(currentActionRequest)
	}
}

func handleSystemImage(currentActionRequest *dispatch.Request) {
	switch currentActionRequest.Action {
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

func handleTaskPlan(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	switch currentActionRequest.Action {
	case "TaskPlanList", "List":
		listTable(currentActionRequest, "task_plan_list", nil)
	case "TaskPlanAdd", "Add", "Create":
		planRow := sanitizeRow(currentActionRequest, "task_plan_list", currentActionRequest.Params, true)
		planRow["task_uuid"] = newUUID()
		planRow["project_uuid"] = currentActionRequest.ProjectUUID()
		planRow["created_at"] = time.Now()
		planRow["updated_at"] = time.Now()
		_ = db.From("task_plan_list").Insert(planRow).Error
		dispatch.RespondOK(currentActionRequest.Controller, planRow)
	case "TaskPlanEdit", "Edit", "Update":
		replaceOrCreateByUUID(currentActionRequest, "task_plan_list", "task_uuid")
	case "TaskPlanDel", "Del", "Delete":
		deleteByUUID(currentActionRequest, "task_plan_list", "task_uuid")
	case "TaskPlanEnable", "Enable":
		tx := db.From("task_plan_list").Filter("task_uuid = ?", currentActionRequest.Str("task_uuid", "uuid")).Change("status", 1)
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"updated": tx.RowsAffected, "status": 1})
	case "TaskPlanDisable", "Disable":
		tx := db.From("task_plan_list").Filter("task_uuid = ?", currentActionRequest.Str("task_uuid", "uuid")).Change("status", 0)
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"updated": tx.RowsAffected, "status": 0})
	case "TaskPlanRunNow", "RunNow", "Execute":
		uuid := currentActionRequest.Str("task_uuid", "uuid")
		var tp map[string]interface{}
		_ = db.From("task_plan_list").Filter("task_uuid = ?", uuid).One(&tp).Error
		if len(tp) == 0 {
			dispatch.RespondErr(currentActionRequest.Controller, "任务计划不存在")
			return
		}
		now := time.Now()
		_ = db.From("task_plan_list").Filter("task_uuid = ?", uuid).Modify(map[string]interface{}{"prev_time": now, "execute_times": int64Of(tp["execute_times"]) + 1}).Error
		WriteSystemJournal(currentActionRequest.UserUUID(), "手动执行任务计划: "+fmt.Sprint(tp["task_name"]))
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"task_uuid": uuid, "executed": true, "executed_at": now})
	default:
		handleGenericAction(currentActionRequest)
	}
}

func handleMaintenance(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	switch currentActionRequest.Action {
	case "Options":
		var statuses []string
		_ = db.From("maintenance_work_order").DistinctBy("status").Values("status", &statuses).Error
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{
			"statuses":    []map[string]interface{}{{"value": 0, "label": "待派单"}, {"value": 1, "label": "已派单"}, {"value": 2, "label": "处理中"}, {"value": 3, "label": "已完成"}, {"value": 4, "label": "已关闭"}},
			"priorities":  []string{"low", "normal", "high", "urgent"},
			"targetTypes": []string{"device", "archive", "zone"},
		})
	case "Stats", "GetStats", "Statistics":
		maintenanceRows := []map[string]interface{}{}
		_ = db.RawQuery("SELECT status, COUNT(*) AS count FROM maintenance_work_order WHERE deleted_at IS NULL GROUP BY status").Read(&maintenanceRows).Error
		var pending int64
		db.From("maintenance_repair_request").Filter("deleted_at IS NULL AND status IN (0,1)").Total(&pending)
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"workOrders": maintenanceRows, "pendingRepairs": pending})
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
		uuid := currentActionRequest.Str("uuid", "repair_uuid")
		_ = db.From("maintenance_repair_request").Filter("uuid = ?", uuid).Modify(map[string]interface{}{"status": 1, "updated_at": time.Now()}).Error
		journalMaintenance(currentActionRequest, "受理维修申请", uuid)
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"uuid": uuid, "status": 1})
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
		repairUUID := currentActionRequest.Str("repair_uuid", "uuid")
		var rr map[string]interface{}
		if repairUUID != "" {
			_ = db.From("maintenance_repair_request").Filter("uuid = ?", repairUUID).One(&rr).Error
		}
		now := time.Now()
		wo := map[string]interface{}{
			"uuid": newUUID(), "project_uuid": currentActionRequest.ProjectUUID(), "repair_uuid": repairUUID,
			"title": currentActionRequest.Str("title"), "description": currentActionRequest.Str("description"),
			"device_uuid": currentActionRequest.Str("device_uuid"), "device_name": currentActionRequest.Str("device_name"),
			"assignee_uuid": currentActionRequest.Str("assignee_uuid"), "assignee_name": currentActionRequest.Str("assignee_name"),
			"status": 0, "scheduled_date": currentActionRequest.Str("scheduled_date"), "created_at": now, "updated_at": now,
		}
		if wo["title"] == "" && len(rr) > 0 {
			wo["title"] = rr["title"]
			wo["description"] = rr["description"]
			wo["device_uuid"] = rr["device_uuid"]
			wo["device_name"] = rr["device_name"]
		}
		_ = db.From("maintenance_work_order").Insert(wo).Error
		if repairUUID != "" {
			_ = db.From("maintenance_repair_request").Filter("uuid = ?", repairUUID).Modify(map[string]interface{}{"work_order_uuid": wo["uuid"], "status": 2}).Error
		}
		journalMaintenance(currentActionRequest, "创建维修工单", fmt.Sprint(wo["uuid"]))
		dispatch.RespondOK(currentActionRequest.Controller, wo)
	case "WorkOrderDispatch", "Dispatch":
		uuid := currentActionRequest.Str("uuid", "work_order_uuid")
		_ = db.From("maintenance_work_order").Filter("uuid = ?", uuid).Modify(map[string]interface{}{
			"dispatcher_uuid": currentActionRequest.UserUUID(), "dispatcher_name": currentActionRequest.Str("dispatcher_name", "user_name"),
			"assignee_uuid": currentActionRequest.Str("assignee_uuid"), "assignee_name": currentActionRequest.Str("assignee_name"),
			"status": 1, "updated_at": time.Now(),
		}).Error
		journalMaintenance(currentActionRequest, "派发维修工单", uuid)
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"uuid": uuid, "status": 1})
	case "WorkOrderComplete", "CompleteWorkOrder":
		uuid := currentActionRequest.Str("uuid", "work_order_uuid")
		_ = db.From("maintenance_work_order").Filter("uuid = ?", uuid).Modify(map[string]interface{}{
			"status": 3, "remark": currentActionRequest.Str("remark"), "updated_at": time.Now(),
		}).Error
		journalMaintenance(currentActionRequest, "完成维修工单", uuid)
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"uuid": uuid, "status": 3})
	case "WorkOrderClose", "CloseWorkOrder":
		uuid := currentActionRequest.Str("uuid", "work_order_uuid")
		_ = db.From("maintenance_work_order").Filter("uuid = ?", uuid).Modify(map[string]interface{}{"status": 4, "updated_at": time.Now()}).Error
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"uuid": uuid, "status": 4})
	case "MyWorkOrders", "AssigneeWorkOrders":
		listTable(currentActionRequest, "maintenance_work_order", map[string]interface{}{"assignee_uuid": currentActionRequest.UserUUID()})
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

func journalMaintenance(currentActionRequest *dispatch.Request, content, uuid string) {
	WriteSystemJournal(currentActionRequest.UserUUID(), content+": "+uuid)
}

func init() {
	dispatch.RegisterHandler("Flow", handleFlow)
	dispatch.RegisterHandler("FcxWebScript", handleFcxWebScript)
	dispatch.RegisterHandler("SystemDataInterface", handleSystemData)
	dispatch.RegisterHandler("SystemDataTemplete", handleSystemData)
	dispatch.RegisterHandler("SystemImage", handleSystemImage)
	dispatch.RegisterHandler("TaskPlan", handleTaskPlan)
	dispatch.RegisterHandler("Maintenance", handleMaintenance)
}
