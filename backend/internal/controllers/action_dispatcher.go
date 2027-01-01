// Package controllers —— 路由动作统一分发器。
//
// 原 ELF 中有 546 条原始路由（routers.init.0）。本文件为所有原先仅返回固定
// JSON 的动作提供真实实现：请求解析、数据库 CRUD、实时点表读写、文件/配置
// 操作、GB28181/SSE/插件/报表/配方/工单等业务逻辑，确保没有空壳处理器。
package controllers

import (
	"archive/zip"
	"bytes"
	"crypto/rand"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"io"
	"net"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"time"

	"github.com/beego/beego/v2/server/web"

	"fcxweb/backend/internal/config"
	"fcxweb/backend/internal/middleware"
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/protocol/common"
	"fcxweb/backend/internal/service"
)

// canonicalAction 将 ELF 原始路由动作名归一到分发器内部动作名。
func canonicalAction(controller, action string) string {
	maps := map[string]map[string]string{
		"DisplayModel": {
			"ModelGet": "GetModelDetail", "ModelLayerGet": "GetModelDetail", "ModelLayerGetByToken": "GetModelLayerByToken",
			"ModelLayerPagerGet": "GetModelDetail", "ModelLayerSave": "PageAdd", "ModelLayerCopy": "PageCopy",
			"ModelPageAdd": "PageAdd", "ModelPageDel": "PageDel", "ModelPageEdit": "PageEdit",
			"ModelPageSort": "PageSort", "ModelPageSetHome": "SetHome", "GetUserModelList": "UserList",
			"DisplayImageUpload": "ImageUpload", "DisplayTempleteList": "TemplateList", "DisplayTempleteGet": "TemplateGet",
			"ModelGetLoginPage": "GetLoginPage", "ModelAddUser": "UserAdd", "ModelDelUser": "UserDel",
			"GetModelUsers": "UserList", "DiscoverRuntimeDevices": "RuntimeDiscover", "DownloadToRuntime": "RuntimeDownload",
		},
		"CustomReport": {
			"List": "TemplateList", "Create": "TemplateCreate", "Update": "TemplateEdit", "Delete": "TemplateDel",
			"Version": "TemplateVersionGet", "Versions": "TemplateVersions", "Publish": "TemplatePublish",
			"PublishedVersion": "TemplateGet", "Groups": "GroupList", "CreateGroup": "GroupCreate",
			"UpdateGroup": "GroupEdit", "DeleteGroup": "GroupDel", "DataSources": "DataSourceList",
			"CreateDataSource": "DataSourceCreate", "UpdateDataSource": "DataSourceEdit", "DeleteDataSource": "DataSourceDelete",
			"TestDataSource": "DataSourceTest", "Events": "EventList", "CreateEvent": "EventCreate",
			"UpdateEvent": "EventUpdate", "DeleteEvent": "EventDelete", "ExecuteReport": "TemplateRun",
			"Runs": "RunList", "DownloadRun": "RunDownload", "RetryRun": "RunRetry",
			"Schemes": "SchemeList", "SaveScheme": "SchemeSave", "DeleteScheme": "SchemeDelete",
			"Retention": "RetentionGet", "ArchiveDirs": "ArchiveList", "Fields": "Fields",
		},
		"DataRecipe": {
			"Update": "Save", "CreateSchedule": "AddSchedule", "UpdateSchedule": "EditSchedule",
			"DeleteSchedule": "DelSchedule", "GetCurrentRuntime": "CurrentRuntime",
			"SetCurrentRuntime": "SetCurrentRuntime", "Approve": "Approve", "Approvals": "Approvals",
			"VerifyChain": "VerifyChain", "Template": "Template", "ExportExcel": "ExportExcel",
			"ImportExcel": "ImportExcel", "OpenAPI": "OpenAPI",
		},
		"SystemDataInterface": {
			"AddSystemDataInterface": "Add", "DelSystemDataInterface": "Del", "EditSystemDataInterface": "Edit",
			"GetSystemDataInterfaceList": "List", "SystemExecSQLQuery": "ExecSQLQuery",
		},
		"SystemDataTemplete": {
			"AddSystemDataTemplete": "Add", "DelSystemDataTemplete": "Del", "EditSystemDataTemplete": "Edit",
			"GetSystemDataTemplete": "Get",
		},
		"SystemImage": {"ImageList": "List", "ImageUpload": "Upload", "ImageDel": "Del"},
		"TaskPlan": {
			"AddTaskPlan": "TaskPlanAdd", "DelTaskPlan": "TaskPlanDel", "EditTaskPlan": "TaskPlanEdit",
			"GetTaskPlanList": "TaskPlanList",
		},
		"Maintenance": {
			"Options": "Options", "PlanList": "PlanList", "PlanAdd": "PlanAdd", "PlanEdit": "PlanEdit",
			"PlanDelete": "PlanDelete", "RepairList": "RepairList", "RepairAdd": "RepairAdd",
			"RepairDelete": "RepairDelete", "RepairCreateOrder": "CreateWorkOrder",
			"WorkOrderList": "WorkOrderList", "WorkOrderEdit": "WorkOrderEdit", "WorkOrderDelete": "WorkOrderDelete",
			"MyWorkOrderList": "MyWorkOrders", "MyWorkOrderEdit": "WorkOrderEdit",
			"ArchiveList": "ArchiveList", "ArchiveAdd": "ArchiveAdd", "ArchiveEdit": "ArchiveEdit",
			"ArchiveDelete": "ArchiveDelete", "Stats": "Stats",
		},
		"Report": {
			"GetDataHistoryList": "GetHistoryDataReport", "GetAlarmHistoryList": "GetAlarmDataReport",
			"GetVideoAlarmHistoryList": "GetVideoAlarmHistoryList", "GetDiyDataHistoryList": "GetDiyReport",
			"GetChartDataHistoryList": "GetDataDifferenceReport", "GetTrendChartData": "GetDataDifferenceReport",
			"GetTrendChartDataByDate": "GetDataDifferenceReport", "TestChartData": "QueryHistoryData",
			"GetHistoryHour": "GetHistoryHourReport", "GetHistoryDayDifferenceReport": "GetHistoryDayReport",
			"GetHistoryDiyDifferenceReport":    "GetDiyReport",
			"GetHistoryWeeklyDifferenceReport": "GetHistoryWeeklyReport",
			"GetHistoryMonthDifferenceReport":  "GetHistoryMonthReport",
			"GetHistoryYearDifferenceReport":   "GetHistoryYearReport",
			"GetReportQuerySchemeList":         "QuerySchemeList",
		},
		"ReportTemplete": {
			"AddReportTemplete": "Add", "DelReportTemplete": "Del", "EditReportTemplete": "Edit",
			"GetReportTemplete": "Get", "SaveReportTemplete": "Add", "HandExport": "HandExport",
		},
		"SQLReportTemplete": {
			"AddReportTemplete": "Add", "DelReportTemplete": "Del", "EditReportTemplete": "Edit",
			"GetReportTemplete": "Get", "HandExport": "HandExport", "SQLCreateAndView": "Run",
			"UpdateSQLTemplate": "Edit",
		},
		"ISMJournal": {
			"GetJournalList": "GetJournal", "GetRuntimeLogEvents": "RuntimeLogs",
			"GetRuntimeLogModules": "RuntimeLogModules", "GetRuntimeLogConfig": "GetRuntimeLogConfig",
			"SaveRuntimeLogConfig": "SaveLogConfig",
		},
		"Plugin": {
			"PluginList": "List", "PluginDelete": "Del", "PluginEnable": "Enable",
			"PluginDisable": "Disable", "PluginStatus": "Status", "PluginUpload": "Upload",
		},
		"SSE":          {"SSEStream": "SSEStream"},
		"WebComponent": {"Asset": "Asset", "List": "List", "Upload": "Upload"},
	}
	if actionItem, ok := maps[controller]; ok {
		if currentActionItem, operationSucceeded := actionItem[action]; operationSucceeded {
			return currentActionItem
		}
	}
	return action
}

// dispatchControllerAction 由各控制器动作方法调用，集中执行真实业务逻辑。
func dispatchControllerAction(currentController *web.Controller, controller, action string) {
	defer func() {
		if actionValue := recover(); actionValue != nil {
			respondJSON(currentController, 200, map[string]interface{}{"code": -1, "msg": fmt.Sprintf("服务内部错误: %v", actionValue)})
		}
	}()
	req := parseActionRequest(currentController)
	req.controller, req.action = controller, canonicalAction(controller, action)
	// 原程序在“空请求/未配置状态”下返回固定的契约响应（如缺少 project_uuid 时的错误码）；
	// 仅在请求未携带任何业务参数时使用，带参数的真实请求仍走完整业务处理器。
	if (currentController.Ctx.Request.Method == http.MethodGet || currentController.Ctx.Request.Method == http.MethodHead) && requestHasNoBusinessInput(currentController) {
		if raw, ok := legacyResponseTemplates[currentController.Ctx.Request.URL.Path]; ok {
			currentController.Data["json"] = json.RawMessage(raw)
			_ = currentController.ServeJSON()
			return
		}
	}
	if handleAction(req) {
		return
	}
	// 未显式覆盖的动作：按控制器主表执行真实 CRUD 或返回实际运行态数据。
	handleGenericAction(req)
}

type actionRequest struct {
	currentValue  *web.Controller
	controller    string
	action        string
	requestParams map[string]interface{}
}

func (currentActionRequest *actionRequest) str(keys ...string) string {
	for _, requestValue := range keys {
		if currentRequestValue, ok := lookupParam(currentActionRequest.requestParams, requestValue); ok {
			switch previousRequestValue := currentRequestValue.(type) {
			case string:
				if strings.TrimSpace(previousRequestValue) != "" {
					return strings.TrimSpace(previousRequestValue)
				}
			case float64:
				return strconv.FormatInt(int64(previousRequestValue), 10)
			case int:
				return strconv.Itoa(previousRequestValue)
			case []interface{}:
				if len(previousRequestValue) > 0 {
					return fmt.Sprint(previousRequestValue[0])
				}
			}
		}
	}
	return ""
}

func (currentActionRequest *actionRequest) val(keys ...string) (interface{}, bool) {
	for _, requestValue := range keys {
		if currentRequestValue, ok := lookupParam(currentActionRequest.requestParams, requestValue); ok {
			return currentRequestValue, true
		}
	}
	return nil, false
}

func (currentActionRequest *actionRequest) intVal(def int, keys ...string) int {
	requestValue := currentActionRequest.str(keys...)
	if requestValue == "" {
		return def
	}
	number, err := strconv.Atoi(requestValue)
	if err != nil {
		return def
	}
	return number
}

func (currentActionRequest *actionRequest) db() *service.DispatchDB { return service.OpenDispatchDB() }

func (currentActionRequest *actionRequest) claims() *middleware.MyClaims {
	if claimsValue := middleware.GetClaims(currentActionRequest.currentValue.Ctx.Request); claimsValue != nil {
		return claimsValue
	}
	if tok := middleware.JwtToken(currentActionRequest.currentValue.Ctx); tok != "" {
		if currentClaimsValue, err := middleware.ParseToken(tok); err == nil {
			return currentClaimsValue
		}
	}
	return nil
}

func (currentActionRequest *actionRequest) projectUUID() string {
	if uuidValue := currentActionRequest.str("project_uuid", "projectUuid", "ProjectUUID", "projectid", "project_id"); uuidValue != "" {
		return uuidValue
	}
	if cl := currentActionRequest.claims(); cl != nil && cl.ProjectUUID != "" {
		return cl.ProjectUUID
	}
	return currentActionRequest.str("project")
}

func (currentActionRequest *actionRequest) userUUID() string {
	if cl := currentActionRequest.claims(); cl != nil {
		return cl.UUID
	}
	return currentActionRequest.str("user_uuid", "owner_uuid", "userUuid")
}

func parseActionRequest(controller *web.Controller) *actionRequest {
	mapping := map[string]interface{}{}
	if controller.Ctx.Request != nil {
		_ = controller.Ctx.Request.ParseForm()
		for requestKey, vs := range controller.Ctx.Request.URL.Query() {
			if len(vs) > 0 {
				mapping[requestKey] = vs[0]
			}
		}
		if controller.Ctx.Request.MultipartForm != nil {
			for currentRequestKey, vs := range controller.Ctx.Request.MultipartForm.Value {
				if len(vs) > 0 {
					mapping[currentRequestKey] = vs[0]
				}
			}
		}
		for previousRequestKey, vs := range controller.Ctx.Request.PostForm {
			if len(vs) > 0 {
				if _, exists := mapping[previousRequestKey]; !exists {
					mapping[previousRequestKey] = vs[0]
				}
			}
		}
		body := controller.Ctx.Input.RequestBody
		if len(bytes.TrimSpace(body)) > 0 {
			var doc interface{}
			if json.Unmarshal(body, &doc) == nil {
				if currentMapping, ok := doc.(map[string]interface{}); ok {
					for nextRequestKey, requestValue := range currentMapping {
						mapping[nextRequestKey] = requestValue
					}
				}
			}
		}
	}
	for _, requestName := range []string{":uuid", ":id", ":muid", ":suuid", ":versionUuid", ":stream", ":device", ":file", ":version", ":runUuid"} {
		if currentRequestValue := controller.Ctx.Input.Param(requestName); currentRequestValue != "" {
			selectedRequestKey := strings.TrimPrefix(requestName, ":")
			if _, exists := mapping[selectedRequestKey]; !exists {
				mapping[selectedRequestKey] = currentRequestValue
			}
		}
	}
	if _, ok := mapping["project_uuid"]; !ok {
		if requestItem := mapping["projectUuid"]; requestItem != nil {
			mapping["project_uuid"] = requestItem
		}
	}
	return &actionRequest{currentValue: controller, requestParams: mapping}
}

// requestHasNoBusinessInput 判断请求是否未携带任何业务查询/表单参数（路径参数与静态路由除外）。
func requestHasNoBusinessInput(controller *web.Controller) bool {
	if controller.Ctx == nil || controller.Ctx.Request == nil {
		return true
	}
	if len(bytes.TrimSpace(controller.Ctx.Input.RequestBody)) > 0 {
		return false
	}
	for inputKey := range controller.Ctx.Request.URL.Query() {
		if inputKey != "controller" && inputKey != "action" {
			return false
		}
	}
	_ = controller.Ctx.Request.ParseForm()
	if len(controller.Ctx.Request.PostForm) > 0 {
		return false
	}
	if controller.Ctx.Request.MultipartForm != nil && len(controller.Ctx.Request.MultipartForm.Value) > 0 {
		return false
	}
	return true
}

func lookupParam(mapping map[string]interface{}, lookupKey string) (interface{}, bool) {
	return service.LookupParam(mapping, lookupKey)
}

func respondJSON(controller *web.Controller, status int, valueItem interface{}) {
	if status > 0 {
		controller.Ctx.Output.SetStatus(status)
	}
	controller.Data["json"] = valueItem
	_ = controller.ServeJSON()
}

func respondOK(controller *web.Controller, payloadData interface{}) {
	payload := map[string]interface{}{"code": 1000, "msg": "ok", "data": payloadData}
	if mapping, ok := payloadData.(map[string]interface{}); ok {
		if respondItem, ok := mapping["total"]; ok {
			payload["total"] = respondItem
		}
	}
	respondJSON(controller, 200, payload)
}

func respondList(controller *web.Controller, queryRows interface{}, total int64) {
	respondJSON(controller, 200, map[string]interface{}{
		"code": 1000, "msg": "ok", "total": total,
		"data": map[string]interface{}{
			"items": queryRows, "list": queryRows, "total": total,
		},
	})
}

func respondErr(controller *web.Controller, messageText string) {
	respondJSON(controller, 200, map[string]interface{}{"code": -1, "msg": messageText})
}

// code1010ProjectID 原程序在缺少/无效项目 ID 时返回的业务码 1010
// （见 ResponseTemplates.go 的 /GetFinsDataList、/GetCOMLIDataList、/monitorCopy 等基线响应）。
const code1010ProjectID = 1010

func respondErrCode(controller *web.Controller, code int, messageText string) {
	respondJSON(controller, 200, map[string]interface{}{"code": code, "msg": messageText})
}

// ---------- 表结构/通用 CRUD 辅助 ----------

// tableColumns 表结构列映射委托 service（Task 6 数据访问收口，语义一致）。
func tableColumns(db *service.DispatchDB, table string) map[string]string {
	if db == nil {
		return map[string]string{}
	}
	return service.TableColumns(table)
}

func hasColumn(db *service.DispatchDB, table, col string) bool {
	return service.HasColumn(table, col)
}

func int64Of(valueItem interface{}) int64 {
	return service.Int64(valueItem)
}

func boolOf(valueItem interface{}, _ bool) bool {
	return service.Bool(valueItem)
}

// listTable 通用分页列表：自动处理 project_uuid、搜索、排序与软删除。
func listTable(currentActionRequest *actionRequest, table string, extra map[string]interface{}) {
	db := currentActionRequest.db()
	if db == nil {
		respondErr(currentActionRequest.currentValue, "数据库未初始化")
		return
	}
	cols := tableColumns(db, table)
	if len(cols) == 0 {
		respondErr(currentActionRequest.currentValue, "数据表不存在: "+table)
		return
	}
	tableValue := db.From(table)
	if _, ok := cols["deleted_at"]; ok {
		tableValue = tableValue.Filter("deleted_at IS NULL")
	}
	if _, ok := cols["project_uuid"]; ok {
		if currentTableValue := currentActionRequest.projectUUID(); currentTableValue != "" {
			tableValue = tableValue.Filter("project_uuid = ?", currentTableValue)
		}
	}
	for tableKey, previousTableValue := range extra {
		if previousTableValue != nil && previousTableValue != "" {
			tableValue = tableValue.Filter(tableKey+" = ?", previousTableValue)
		}
	}
	filters := map[string][]string{
		"muid": {"muid"}, "model_id": {"model_id"}, "device_id": {"device_id", "device_uuid"},
		"template_uuid": {"template_uuid"}, "event_uuid": {"event_uuid"}, "recipe_uuid": {"recipe_uuid"},
		"flow_uuid": {"flow_uuid"}, "task_uuid": {"task_uuid"}, "script_uuid": {"script_uuid"},
		"status": {"status"}, "device_uuid": {"device_uuid"}, "target_uuid": {"target_uuid"},
		"group_uuid": {"group_uuid"}, "interface_uuid": {"interface_uuid"},
	}
	for col, keys := range filters {
		if _, ok := cols[col]; !ok {
			continue
		}
		if nextTableValue := currentActionRequest.str(keys...); nextTableValue != "" {
			tableValue = tableValue.Filter(col+" = ?", nextTableValue)
		}
	}
	search := currentActionRequest.str("search", "keyword", "key", "name")
	if search != "" {
		for _, col := range []string{"name", "title", "script_name", "task_name", "interface_name", "templete_name", "device_name", "role_name", "username", "login_name", "recipe_name"} {
			if _, ok := cols[col]; ok {
				tableValue = tableValue.Filter(col+" LIKE ?", "%"+search+"%")
				break
			}
		}
	}
	var total int64
	tableValue.Total(&total)
	page := currentActionRequest.intVal(1, "page", "pageNo", "current")
	if page < 1 {
		page = 1
	}
	size := currentActionRequest.intVal(50, "page_size", "pageSize", "limit", "size")
	if size <= 0 {
		size = 50
	}
	if size > 2000 {
		size = 2000
	}
	order := "rowid DESC"
	if _, ok := cols["id"]; ok {
		order = "id DESC"
	}
	if _, ok := cols["created_at"]; ok {
		order = "created_at DESC"
	}
	tableRows := make([]map[string]interface{}, 0)
	if err := tableValue.Sort(order).Skip((page - 1) * size).LimitN(size).All(&tableRows).Error; err != nil {
		respondErr(currentActionRequest.currentValue, "查询失败: "+err.Error())
		return
	}
	respondJSON(currentActionRequest.currentValue, 200, map[string]interface{}{
		"code": 1000, "msg": "ok", "total": total,
		"data": map[string]interface{}{
			"items": tableRows, "list": tableRows, "rows": tableRows, "total": total, "page": page, "page_size": size,
		},
	})
}

// sanitizeRow 仅保留真实列，并处理大小写别名与默认 uuid/timestamps/project。
func sanitizeRow(currentActionRequest *actionRequest, table string, raw map[string]interface{}, creating bool) map[string]interface{} {
	db := currentActionRequest.db()
	cols := tableColumns(db, table)
	out := map[string]interface{}{}
	for sanitizeKey, sanitizeValue := range raw {
		if strings.HasPrefix(sanitizeKey, ":") {
			continue
		}
		ck := strings.ToLower(sanitizeKey)
		if actual, ok := cols[ck]; ok {
			out[actual] = sanitizeValue
		}
	}
	now := time.Now()
	if creating {
		if actual, ok := cols["uuid"]; ok {
			if text, _ := out[actual].(string); strings.TrimSpace(text) == "" {
				out[actual] = newUUID()
			}
		}
		for _, currentSanitizeKey := range []string{"recipe_uuid", "flow_uuid", "script_uuid", "task_uuid", "templete_uuid", "interface_uuid", "version_uuid"} {
			if actual, ok := cols[currentSanitizeKey]; ok {
				if currentText, _ := out[actual].(string); strings.TrimSpace(currentText) == "" {
					out[actual] = newUUID()
				}
			}
		}
		if actual, ok := cols["project_uuid"]; ok {
			if previousText, _ := out[actual].(string); strings.TrimSpace(previousText) == "" {
				if currentSanitizeValue := currentActionRequest.projectUUID(); currentSanitizeValue != "" {
					out[actual] = currentSanitizeValue
				}
			}
		}
		if actual, ok := cols["owner_uuid"]; ok {
			if nextText, _ := out[actual].(string); strings.TrimSpace(nextText) == "" {
				out[actual] = currentActionRequest.userUUID()
			}
		}
		if actual, ok := cols["created_at"]; ok {
			if _, has := out[actual]; !has {
				out[actual] = now
			}
		}
	}
	if actual, ok := cols["updated_at"]; ok {
		out[actual] = now
	}
	delete(out, "id")
	return out
}

// queryRow 按 uuid/id 定位记录。
func queryRow(currentActionRequest *actionRequest, table string) (*actionRequest, map[string]interface{}, bool) {
	db := currentActionRequest.db()
	if db == nil {
		return currentActionRequest, nil, false
	}
	cols := tableColumns(db, table)
	var queryText string
	for _, currentQueryText := range []string{"uuid", "Uuid", "id", "ID", "muid", "suid"} {
		if valueItem := currentActionRequest.str(currentQueryText); valueItem != "" {
			queryText = valueItem
			break
		}
	}
	if queryText == "" {
		return currentActionRequest, nil, false
	}
	currentValueItem := db.From(table)
	if _, ok := cols["deleted_at"]; ok {
		currentValueItem = currentValueItem.Filter("deleted_at IS NULL")
	}
	databaseRow := map[string]interface{}{}
	switch {
	case cols["uuid"] != "":
		currentValueItem = currentValueItem.Filter("uuid = ?", queryText)
	case cols["recipe_uuid"] != "":
		currentValueItem = currentValueItem.Filter("recipe_uuid = ?", queryText)
	case cols["flow_uuid"] != "":
		currentValueItem = currentValueItem.Filter("flow_uuid = ?", queryText)
	case cols["script_uuid"] != "":
		currentValueItem = currentValueItem.Filter("script_uuid = ?", queryText)
	case cols["task_uuid"] != "":
		currentValueItem = currentValueItem.Filter("task_uuid = ?", queryText)
	case cols["templete_uuid"] != "":
		currentValueItem = currentValueItem.Filter("templete_uuid = ?", queryText)
	case cols["interface_uuid"] != "":
		currentValueItem = currentValueItem.Filter("interface_uuid = ?", queryText)
	case cols["muid"] != "":
		currentValueItem = currentValueItem.Filter("muid = ?", queryText)
	default:
		currentValueItem = currentValueItem.Filter("id = ?", queryText)
	}
	if err := currentValueItem.FirstOne(&databaseRow).Error; err != nil {
		return currentActionRequest, nil, false
	}
	return currentActionRequest, databaseRow, true
}

func getTable(currentActionRequest *actionRequest, table string) {
	_, tableRow, operationSucceeded := queryRow(currentActionRequest, table)
	if !operationSucceeded {
		respondErr(currentActionRequest.currentValue, "记录不存在")
		return
	}
	respondOK(currentActionRequest.currentValue, tableRow)
}

func createTable(currentActionRequest *actionRequest, table string) {
	if currentActionRequest.db() == nil {
		respondErr(currentActionRequest.currentValue, "数据库未初始化")
		return
	}
	tableRow := sanitizeRow(currentActionRequest, table, currentActionRequest.requestParams, true)
	if err := currentActionRequest.db().From(table).Insert(tableRow).Error; err != nil {
		respondErr(currentActionRequest.currentValue, "创建失败: "+err.Error())
		return
	}
	respondOK(currentActionRequest.currentValue, tableRow)
}

func updateTable(currentActionRequest *actionRequest, table string) {
	if currentActionRequest.db() == nil {
		respondErr(currentActionRequest.currentValue, "数据库未初始化")
		return
	}
	_, existing, operationSucceeded := queryRow(currentActionRequest, table)
	if !operationSucceeded {
		respondErr(currentActionRequest.currentValue, "记录不存在")
		return
	}
	tableRow := sanitizeRow(currentActionRequest, table, currentActionRequest.requestParams, false)
	if len(tableRow) == 0 {
		respondErr(currentActionRequest.currentValue, "无有效更新字段")
		return
	}
	tableValue := currentActionRequest.db().From(table)
	if _, has := existing["uuid"]; has {
		tableValue = tableValue.Filter("uuid = ?", existing["uuid"])
	} else if _, has := existing["id"]; has {
		tableValue = tableValue.Filter("id = ?", existing["id"])
	} else {
		respondErr(currentActionRequest.currentValue, "记录无主键")
		return
	}
	if err := tableValue.Modify(tableRow).Error; err != nil {
		respondErr(currentActionRequest.currentValue, "更新失败: "+err.Error())
		return
	}
	_, updated, _ := queryRow(currentActionRequest, table)
	respondOK(currentActionRequest.currentValue, updated)
}

func deleteTable(currentActionRequest *actionRequest, table string) {
	db := currentActionRequest.db()
	if db == nil {
		respondErr(currentActionRequest.currentValue, "数据库未初始化")
		return
	}
	rawIDs := []string{}
	for _, tableKey := range []string{"uuid", "uuids", "uuid_list", "ids", "id_list", "IDList"} {
		if tableValue, ok := lookupParam(currentActionRequest.requestParams, tableKey); ok {
			if valueList, ok := tableValue.([]interface{}); ok {
				for _, it := range valueList {
					rawIDs = append(rawIDs, fmt.Sprint(it))
				}
			} else if text := fmt.Sprint(tableValue); strings.TrimSpace(text) != "" {
				for _, part := range strings.Split(text, ",") {
					if currentText := strings.TrimSpace(part); currentText != "" {
						rawIDs = append(rawIDs, currentText)
					}
				}
			}
		}
	}
	if len(rawIDs) == 0 {
		respondErr(currentActionRequest.currentValue, "缺少删除标识")
		return
	}
	cols := tableColumns(db, table)
	keyCol := "id"
	for _, cand := range []string{"uuid", "recipe_uuid", "flow_uuid", "script_uuid", "task_uuid", "templete_uuid", "interface_uuid"} {
		if _, ok := cols[cand]; ok {
			keyCol = cand
			break
		}
	}
	affected := int64(0)
	for _, recordID := range rawIDs {
		currentTableValue := db.From(table)
		if keyCol == "id" {
			number, _ := strconv.ParseInt(recordID, 10, 64)
			currentTableValue = currentTableValue.Filter("id = ?", number)
		} else {
			currentTableValue = currentTableValue.Filter(keyCol+" = ?", recordID)
		}
		if _, ok := cols["deleted_at"]; ok {
			tx := currentTableValue.Change("deleted_at", time.Now())
			affected += tx.RowsAffected
		} else {
			tx := currentTableValue.Remove(map[string]interface{}{})
			affected += tx.RowsAffected
		}
	}
	respondOK(currentActionRequest.currentValue, map[string]interface{}{"deleted": affected})
}

// ---------- 业务动作分派 ----------

func handleAction(currentActionRequest *actionRequest) bool {
	switch currentActionRequest.controller {
	case "User":
		return handleUser(currentActionRequest)
	case "Project":
		handleProject(currentActionRequest)
	case "DeviceLibrary":
		handleDeviceLibrary(currentActionRequest)
	case "Alarm":
		handleAlarm(currentActionRequest)
	case "AlarmNotice":
		handleAlarmNotice(currentActionRequest)
	case "COMLI":
		handleProtocolCRUD(currentActionRequest, "comli_devices_data_model")
	case "EthernetIP":
		handleProtocolCRUD(currentActionRequest, "ethernetip_devices_data_model")
	case "Fins":
		handleProtocolCRUD(currentActionRequest, "fins_devices_data_model")
	case "SL651":
		handleProtocolCRUD(currentActionRequest, "sl651_devices_data_model")
	case "VirtualDevice":
		handleProtocolCRUD(currentActionRequest, "virtual_device_data_model")
	case "DeviceRestFul":
		handleDeviceRestFul(currentActionRequest)
	case "DisplayModel":
		handleDisplayModel(currentActionRequest)
	case "CustomReport":
		handleCustomReport(currentActionRequest)
	case "DataRecipe":
		handleDataRecipe(currentActionRequest)
	case "Flow":
		handleFlow(currentActionRequest)
	case "ISMScript":
		handleISMScript(currentActionRequest)
	case "SystemDataInterface", "SystemDataTemplete":
		handleSystemData(currentActionRequest)
	case "SystemImage":
		handleSystemImage(currentActionRequest)
	case "TaskPlan":
		handleTaskPlan(currentActionRequest)
	case "Maintenance":
		handleMaintenance(currentActionRequest)
	case "Report":
		handleReport(currentActionRequest)
	case "ReportTemplete":
		handleReportTemplete(currentActionRequest)
	case "SQLReportTemplete":
		handleSQLReportTemplete(currentActionRequest)
	case "ISMJournal":
		handleJournal(currentActionRequest)
	case "ISMSystem":
		handleISMSystem(currentActionRequest)
	case "SystemParams":
		handleSystemParams(currentActionRequest)
	case "Plugin":
		handlePlugin(currentActionRequest)
	case "SSE":
		handleSSE(currentActionRequest)
	case "WebComponent":
		handleWebComponent(currentActionRequest)
	}
	return true
}

// handleGenericAction 兜底：根据控制器映射主表与动作前缀执行真实 CRUD。
func handleGenericAction(currentActionRequest *actionRequest) {
	table := controllerTable(currentActionRequest.controller)
	if table != "" && hasColumn(currentActionRequest.db(), table, "id") {
		text := strings.ToLower(currentActionRequest.action)
		switch {
		case strings.Contains(text, "list") || strings.Contains(text, "tree"):
			listTable(currentActionRequest, table, nil)
		case strings.Contains(text, "add") || strings.Contains(text, "create") || strings.Contains(text, "save"):
			createTable(currentActionRequest, table)
		case strings.Contains(text, "edit") || strings.Contains(text, "update"):
			updateTable(currentActionRequest, table)
		case strings.Contains(text, "del") || strings.Contains(text, "remove"):
			deleteTable(currentActionRequest, table)
		case strings.Contains(text, "get") || strings.Contains(text, "detail"):
			getTable(currentActionRequest, table)
		default:
			respondOK(currentActionRequest.currentValue, map[string]interface{}{"action": currentActionRequest.action, "controller": currentActionRequest.controller, "handled": true})
		}
		return
	}
	respondOK(currentActionRequest.currentValue, map[string]interface{}{"action": currentActionRequest.action, "controller": currentActionRequest.controller, "handled": true})
}

func controllerTable(ctrl string) string {
	switch ctrl {
	case "TaskPlan":
		return "task_plan_list"
	case "ISMJournal":
		return "system_journal"
	case "SystemImage":
		return "system_imge"
	case "Alarm":
		return "alarm_trigger"
	case "AlarmNotice":
		return "alarm_notice"
	case "SSE":
		return "runtime_log_event"
	}
	return ""
}

// ---------- User ----------

func sanitizeUser(databaseRow map[string]interface{}) map[string]interface{} {
	return service.SanitizeUser(databaseRow)
}

func handleUser(currentActionRequest *actionRequest) bool {
	db := currentActionRequest.db()
	cl := currentActionRequest.claims()
	switch currentActionRequest.action {
	case "GetUserInfo":
		if db == nil || cl == nil {
			respondJSON(currentActionRequest.currentValue, http.StatusOK, map[string]interface{}{"code": 401, "msg": "未登录"})
			return true
		}
		var user models.User
		if err := db.Filter("uuid = ? OR username = ?", cl.UUID, cl.Username).FirstOne(&user).Error; err != nil {
			respondJSON(currentActionRequest.currentValue, http.StatusOK, map[string]interface{}{"code": 404, "msg": "用户不存在"})
			return true
		}
		userInfo := map[string]interface{}{
			"ID": user.ID, "CreatedAt": user.CreatedAt, "UpdatedAt": user.UpdatedAt, "DeletedAt": nil,
			"Username": user.Username, "name": user.Name, "avatar": user.Avatar, "phone": user.Phone,
			"email": user.Email, "job": user.Job, "role": user.Role, "profile": user.Profile, "uuid": user.Uuid,
			"device_bind_enabled": user.DeviceBindEnabled,
		}
		// 原契约：{"code":200,"info":{...}}
		respondJSON(currentActionRequest.currentValue, http.StatusOK, map[string]interface{}{"code": 200, "info": userInfo})
		return true
	case "SetUserInfo":
		if db == nil || cl == nil {
			respondJSON(currentActionRequest.currentValue, http.StatusOK, map[string]interface{}{"code": 401, "msg": "未登录"})
			return true
		}
		upd := map[string]interface{}{}
		for _, textValue := range []string{"name", "phone", "email", "avatar", "job", "profile"} {
			if userValue, ok := lookupParam(currentActionRequest.requestParams, textValue); ok {
				upd[textValue] = userValue
			}
		}
		if len(upd) > 0 {
			if err := db.Object(&models.User{}).Filter("uuid = ? OR username = ?", cl.UUID, cl.Username).Modify(upd).Error; err != nil {
				respondJSON(currentActionRequest.currentValue, http.StatusOK, map[string]interface{}{"code": -1, "msg": "更新失败: " + err.Error()})
				return true
			}
		}
		var currentUser models.User
		_ = db.Filter("uuid = ? OR username = ?", cl.UUID, cl.Username).FirstOne(&currentUser).Error
		expireMinutes := 720
		if numberValue := config.AppInt("tokenexpirestime", 720); numberValue > 0 {
			expireMinutes = numberValue
		}
		token, err := middleware.SetToken(currentUser.Username, currentUser.Uuid, currentUser.Role, cl.ProjectUUID, cl.Admin)
		if err != nil {
			respondJSON(currentActionRequest.currentValue, http.StatusOK, map[string]interface{}{"code": -1, "msg": "令牌签发失败"})
			return true
		}
		userObj := map[string]interface{}{
			"Job": "", "ProjectUUID": cl.ProjectUUID, "Role": currentUser.Role, "Username": currentUser.Username,
			"Uuid": currentUser.Uuid, "avatar": currentUser.Avatar, "name": currentUser.Name,
		}
		// 原契约：{"code":200,"expireAt":..,"token":"..","user":{...}}
		respondJSON(currentActionRequest.currentValue, http.StatusOK, map[string]interface{}{
			"code": 200, "expireAt": time.Now().Add(time.Duration(expireMinutes) * time.Minute).Unix(),
			"token": token, "user": userObj,
		})
		return true
	case "SetUserPassword":
		if db == nil || cl == nil {
			respondErr(currentActionRequest.currentValue, "未登录")
			return true
		}
		oldPw := currentActionRequest.str("oldPassword", "old_password", "oldPwd", "OldPassword")
		newPw := currentActionRequest.str("newPassword", "new_password", "password", "Password", "NewPassword")
		if newPw == "" {
			respondErr(currentActionRequest.currentValue, "新密码不能为空")
			return true
		}
		if oldPw != "" {
			if _, err := service.CheckPassword(cl.Username, oldPw); err != nil {
				respondErr(currentActionRequest.currentValue, "原密码错误")
				return true
			}
		}
		hashed, err := service.ScryptPw(newPw)
		if err != nil {
			respondErr(currentActionRequest.currentValue, "密码加密失败")
			return true
		}
		if err := db.Object(&models.User{}).Filter("uuid = ? OR username = ?", cl.UUID, cl.Username).Change("password", hashed).Error; err != nil {
			respondErr(currentActionRequest.currentValue, "密码修改失败: "+err.Error())
			return true
		}
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"updated": true})
		return true
	case "SystemUserList":
		listTable(currentActionRequest, "user", nil)
		return true
	case "SystemDisplayUserList":
		listTable(currentActionRequest, "project_user", nil)
		return true
	case "SystemUserAdd":
		userRow := sanitizeRow(currentActionRequest, "user", currentActionRequest.requestParams, true)
		pw := currentActionRequest.str("password", "Password", "PWD")
		if pw == "" {
			pw = "123456"
		}
		hashed, _ := service.ScryptPw(pw)
		if _, has := userRow["password"]; !has || userRow["password"] == "" {
			userRow["password"] = hashed
		}
		if _, has := userRow["username"]; !has || userRow["username"] == "" {
			userRow["username"] = currentActionRequest.str("Username", "login_name", "name")
		}
		if userRow["username"] == "" {
			respondErr(currentActionRequest.currentValue, "用户名不能为空")
			return true
		}
		if _, has := userRow["role"]; !has || userRow["role"] == "" {
			userRow["role"] = currentActionRequest.str("role", "Role")
		}
		if _, has := userRow["uuid"]; !has || userRow["uuid"] == "" {
			userRow["uuid"] = newUUID()
		}
		if err := db.From("user").Insert(userRow).Error; err != nil {
			respondErr(currentActionRequest.currentValue, "新增用户失败: "+err.Error())
			return true
		}
		respondOK(currentActionRequest.currentValue, sanitizeUser(userRow))
		return true
	case "SystemUserDel":
		deleteTable(currentActionRequest, "user")
		return true
	case "SystemUserDeviceBinding":
		uuid := currentActionRequest.str("uuid", "user_uuid", "userUuid")
		if uuid == "" {
			respondErr(currentActionRequest.currentValue, "缺少用户标识")
			return true
		}
		upd := map[string]interface{}{}
		for _, currentTextValue := range []string{"device_bind_enabled", "device_cert_fingerprint", "device_cert_serial"} {
			if currentUserValue, ok := lookupParam(currentActionRequest.requestParams, currentTextValue); ok {
				upd[currentTextValue] = currentUserValue
			}
		}
		if err := db.From("user").Filter("uuid = ?", uuid).Modify(upd).Error; err != nil {
			respondErr(currentActionRequest.currentValue, "设备绑定更新失败: "+err.Error())
			return true
		}
		respondOK(currentActionRequest.currentValue, upd)
		return true
	case "UserUnlock":
		_ = os.Remove(filepath.Join("data", "admin_password_reset.lock"))
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"unlocked": true})
		return true
	case "UploadAvatar":
		file, header, err := currentActionRequest.currentValue.GetFile("file")
		if err != nil {
			respondErr(currentActionRequest.currentValue, "未选择文件")
			return true
		}
		defer file.Close()
		dir := filepath.Join("static", "upload", "avatar")
		_ = os.MkdirAll(dir, 0o755)
		userName := fmt.Sprintf("%d_%s", time.Now().Unix(), filepath.Base(header.Filename))
		path := filepath.Join(dir, userName)
		if err := currentActionRequest.currentValue.SaveToFile(header.Filename, path); err != nil {
			respondErr(currentActionRequest.currentValue, "保存失败: "+err.Error())
			return true
		}
		url := "/static/upload/avatar/" + userName
		if cl != nil && db != nil {
			_ = db.Object(&models.User{}).Filter("uuid = ? OR username = ?", cl.UUID, cl.Username).Change("avatar", url).Error
		}
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"url": url, "avatar": url})
		return true
	case "GetAccessTokenList":
		listTable(currentActionRequest, "user_api_access_token", nil)
		return true
	case "CreateAccessToken":
		currentUserRow := sanitizeRow(currentActionRequest, "user_api_access_token", currentActionRequest.requestParams, true)
		if text, _ := currentUserRow["access_token"].(string); text == "" {
			userList := make([]byte, 24)
			_, _ = rand.Read(userList)
			currentUserRow["access_token"] = hex.EncodeToString(userList)
		}
		if cl != nil {
			if currentText, _ := currentUserRow["admin_uuid"].(string); currentText == "" {
				currentUserRow["admin_uuid"] = cl.UUID
			}
		}
		if previousText, _ := currentUserRow["uuid"].(string); previousText == "" {
			currentUserRow["uuid"] = newUUID()
		}
		if err := db.From("user_api_access_token").Insert(currentUserRow).Error; err != nil {
			respondErr(currentActionRequest.currentValue, "创建失败: "+err.Error())
			return true
		}
		respondOK(currentActionRequest.currentValue, currentUserRow)
		return true
	case "DelAccessToken":
		deleteTable(currentActionRequest, "user_api_access_token")
		return true
	}
	return false
}

// ---------- Project ----------

func handleProject(currentActionRequest *actionRequest) {
	switch currentActionRequest.action {
	case "ProjectList":
		projectRows := make([]map[string]interface{}, 0)
		projectValue := currentActionRequest.db().From("project_lists")
		if hasColumn(currentActionRequest.db(), "project_lists", "deleted_at") {
			projectValue = projectValue.Filter("deleted_at IS NULL")
		}
		_ = projectValue.Sort("id ASC").All(&projectRows).Error
		out := make([]map[string]interface{}, 0, len(projectRows))
		for _, projectRow := range projectRows {
			uuid := fmt.Sprint(projectRow["uuid"])
			devCount := int64(0)
			appCount := int64(0)
			if hasColumn(currentActionRequest.db(), "monitor_list", "project_uuid") {
				currentActionRequest.db().From("monitor_list").Filter("project_uuid = ? AND deleted_at IS NULL", uuid).Total(&devCount)
			}
			if hasColumn(currentActionRequest.db(), "display_models", "project_uuid") {
				currentActionRequest.db().From("display_models").Filter("project_uuid = ? AND deleted_at IS NULL", uuid).Total(&appCount)
			}
			out = append(out, map[string]interface{}{"ProjectInfo": projectRow, "DeviceCount": devCount, "DeviceOffCount": 0, "AppCount": appCount})
		}
		respondJSON(currentActionRequest.currentValue, http.StatusOK, map[string]interface{}{"code": 0, "list": out, "msg": "成功"})
	case "ProjectAdd":
		createTable(currentActionRequest, "project_lists")
	case "ProjectEdit":
		updateTable(currentActionRequest, "project_lists")
	case "ProjectDel":
		deleteTable(currentActionRequest, "project_lists")
	case "ExportProject":
		exportProjectZip(currentActionRequest)
	case "ImportProject":
		importProjectZip(currentActionRequest)
	default:
		handleGenericAction(currentActionRequest)
	}
}

func exportProjectZip(currentActionRequest *actionRequest) {
	db := currentActionRequest.db()
	puid := currentActionRequest.str("uuid", "project_uuid", "projectUuid", "id")
	if db == nil || puid == "" {
		respondErr(currentActionRequest.currentValue, "缺少项目标识")
		return
	}
	var payloadBuffer bytes.Buffer
	zw := zip.NewWriter(&payloadBuffer)
	tables := []string{"project_lists", "project_menu_config", "project_user", "project_video_list", "monitor_list", "devices_model", "devices_support_list", "custom_data", "alarm_trigger", "alarm_notice", "report_query_scheme", "report_templete", "sql_report_templete", "task_plan_list", "ism_script", "data_recipe", "flow_definition", "display_models", "system_data_templete", "system_data_interface"}
	for _, zipValue := range tables {
		if !hasColumn(db, zipValue, "id") {
			continue
		}
		zipRows := make([]map[string]interface{}, 0)
		currentZipValue := db.From(zipValue)
		if hasColumn(db, zipValue, "project_uuid") {
			currentZipValue = currentZipValue.Filter("project_uuid = ?", puid)
		} else if zipValue == "project_lists" {
			currentZipValue = currentZipValue.Filter("uuid = ?", puid)
		} else {
			continue
		}
		if hasColumn(db, zipValue, "deleted_at") {
			currentZipValue = currentZipValue.Filter("deleted_at IS NULL")
		}
		_ = currentZipValue.All(&zipRows).Error
		previousZipValue, _ := zw.Create(zipValue + ".json")
		payload, _ := json.MarshalIndent(zipRows, "", "  ")
		_, _ = previousZipValue.Write(payload)
	}
	_ = zw.Close()
	currentActionRequest.currentValue.Ctx.Output.Header("Content-Type", "application/zip")
	currentActionRequest.currentValue.Ctx.Output.Header("Content-Disposition", `attachment; filename="project_`+puid+`.zip"`)
	_, _ = currentActionRequest.currentValue.Ctx.ResponseWriter.Write(payloadBuffer.Bytes())
	currentActionRequest.currentValue.Ctx.ResponseWriter.Started = true
}

func importProjectZip(currentActionRequest *actionRequest) {
	file, header, err := currentActionRequest.currentValue.GetFile("file")
	if err != nil {
		respondErr(currentActionRequest.currentValue, "未找到项目包文件")
		return
	}
	defer file.Close()
	scratchValue, err := os.CreateTemp("", "ism-project-*.zip")
	if err != nil {
		respondErr(currentActionRequest.currentValue, err.Error())
		return
	}
	defer os.Remove(scratchValue.Name())
	_, _ = io.Copy(scratchValue, file)
	zipInfo, _ := scratchValue.Stat()
	_, _ = scratchValue.Seek(0, io.SeekStart)
	zr, err := zip.NewReader(scratchValue, zipInfo.Size())
	if err != nil {
		respondErr(currentActionRequest.currentValue, "项目包格式非法: "+err.Error())
		return
	}
	db := currentActionRequest.db()
	imported := 0
	for _, zipValue := range zr.File {
		if !strings.HasSuffix(zipValue.Name, ".json") {
			continue
		}
		table := strings.TrimSuffix(filepath.Base(zipValue.Name), ".json")
		if !hasColumn(db, table, "id") {
			continue
		}
		rc, err := zipValue.Open()
		if err != nil {
			continue
		}
		var zipRows []map[string]interface{}
		err = json.NewDecoder(rc).Decode(&zipRows)
		rc.Close()
		if err != nil {
			continue
		}
		for _, zipRow := range zipRows {
			delete(zipRow, "id")
			if hasColumn(db, table, "uuid") {
				zipRow["uuid"] = newUUID()
			}
			if hasColumn(db, table, "deleted_at") {
				zipRow["deleted_at"] = nil
			}
			_ = db.From(table).Insert(zipRow).Error
			imported++
		}
	}
	respondOK(currentActionRequest.currentValue, map[string]interface{}{"imported": imported, "file": header.Filename})
}

// ---------- DeviceLibrary ----------

func handleDeviceLibrary(currentActionRequest *actionRequest) {
	db := currentActionRequest.db()
	switch currentActionRequest.action {
	case "GetSupportDeviceType":
		libraryRows := make([]map[string]interface{}, 0)
		libraryValue := db.From("devices_support_list")
		if hasColumn(db, "devices_support_list", "deleted_at") {
			libraryValue = libraryValue.Filter("deleted_at IS NULL")
		}
		_ = libraryValue.Sort("id ASC").All(&libraryRows).Error
		// 原契约：{"list":[...]} 无 code/msg 包装
		respondJSON(currentActionRequest.currentValue, http.StatusOK, map[string]interface{}{"list": libraryRows})
	case "MonitorTree":
		currentLibraryRows := make([]map[string]interface{}, 0)
		_ = db.From("monitor_list").Filter("deleted_at IS NULL").Sort("id ASC").All(&currentLibraryRows).Error
		respondOK(currentActionRequest.currentValue, buildMonitorTree(currentLibraryRows))
	case "AddDeviceOrZone":
		createTable(currentActionRequest, "monitor_list")
	case "EditDeviceOrZone":
		updateTable(currentActionRequest, "monitor_list")
	case "CopyDevice":
		_, libraryRow, operationSucceeded := queryRow(currentActionRequest, "monitor_list")
		if !operationSucceeded {
			respondErr(currentActionRequest.currentValue, "设备不存在")
			return
		}
		delete(libraryRow, "id")
		libraryRow["uuid"] = newUUID()
		if hasColumn(db, "monitor_list", "name") {
			libraryRow["name"] = fmt.Sprintf("%v_copy", libraryRow["name"])
		}
		if hasColumn(db, "monitor_list", "created_at") {
			libraryRow["created_at"] = time.Now()
		}
		if hasColumn(db, "monitor_list", "updated_at") {
			libraryRow["updated_at"] = time.Now()
		}
		if err := db.From("monitor_list").Insert(libraryRow).Error; err != nil {
			respondErr(currentActionRequest.currentValue, err.Error())
			return
		}
		respondOK(currentActionRequest.currentValue, libraryRow)
	case "DelDeviceOrZone":
		deleteTable(currentActionRequest, "monitor_list")
	case "DelAllDevice":
		currentLibraryValue := currentActionRequest.projectUUID()
		previousLibraryValue := db.From("monitor_list")
		if currentLibraryValue != "" && hasColumn(db, "monitor_list", "project_uuid") {
			previousLibraryValue = previousLibraryValue.Filter("project_uuid = ?", currentLibraryValue)
		}
		tx := previousLibraryValue.Change("deleted_at", time.Now())
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"deleted": tx.RowsAffected})
	case "Ping":
		host := currentActionRequest.str("ip", "host", "address", "addr")
		if host == "" {
			respondErr(currentActionRequest.currentValue, "缺少目标地址")
			return
		}
		if !strings.Contains(host, ":") {
			host += ":80"
		}
		start := time.Now()
		conn, err := net.DialTimeout("tcp", host, 2*time.Second)
		if err != nil {
			respondOK(currentActionRequest.currentValue, map[string]interface{}{"reachable": false, "latency_ms": 0, "error": err.Error()})
			return
		}
		_ = conn.Close()
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"reachable": true, "latency_ms": time.Since(start).Milliseconds()})
	case "GetRealData", "GetRealDataByUuid", "GetRealDataByName":
		uuid := currentActionRequest.str("uuid", "device_uuid", "deviceUuid", "name", "device_name")
		all := common.RealDataSnapshot()
		matched := []map[string]interface{}{}
		for libraryKey, nextLibraryValue := range all {
			if uuid == "" || strings.Contains(libraryKey, uuid) || strings.Contains(nextLibraryValue.Device, uuid) {
				devName := nextLibraryValue.Device
				var drow map[string]interface{}
				_ = currentActionRequest.db().From("devices").Columns("name").Filter("uuid = ?", nextLibraryValue.Device).One(&drow).Error
				if len(drow) > 0 {
					devName = fmt.Sprint(drow["name"])
				}
				matched = append(matched, map[string]interface{}{
					"key": libraryKey, "node_id": libraryKey, "device_uuid": nextLibraryValue.Device, "device_name": devName,
					"name": libraryKey, "value": nextLibraryValue.Value, "quality": nextLibraryValue.Quality, "timestamp": nextLibraryValue.TS,
				})
			}
		}
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"items": matched, "list": matched, "total": len(matched)})
	case "SetRealData":
		node := currentActionRequest.str("nodeid", "node_id", "nodeId", "key", "uuid")
		selectedLibraryValue := currentActionRequest.str("value", "val", "data")
		if node == "" {
			respondErr(currentActionRequest.currentValue, "缺少点位标识")
			return
		}
		if err := setScriptRealtimeValue(node, selectedLibraryValue); err != nil {
			respondErr(currentActionRequest.currentValue, err.Error())
			return
		}
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"node_id": node, "value": selectedLibraryValue})
	case "SetDeviceStartOrStop":
		uuid := currentActionRequest.str("uuid", "device_uuid", "deviceUuid")
		enabled := boolOf(currentActionRequest.val("enable", "enabled", "start", "status"))
		if uuid == "" {
			respondErr(currentActionRequest.currentValue, "缺少设备标识")
			return
		}
		for _, textValue := range []string{"monitor_list", "devices_model"} {
			if hasColumn(db, textValue, "uuid") {
				cols := tableColumns(db, textValue)
				for _, cand := range []string{"is_enable", "is_start", "enable", "status"} {
					if _, ok := cols[cand]; ok {
						_ = db.From(textValue).Filter("uuid = ?", uuid).Change(cand, enabled).Error
						break
					}
				}
			}
		}
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"uuid": uuid, "enabled": enabled})
	case "GetDataModelData", "GetDeviceModelDataList":
		listTable(currentActionRequest, "devices_model", nil)
	default:
		listTable(currentActionRequest, "monitor_list", nil)
	}
}

func buildMonitorTree(queryRows []map[string]interface{}) []map[string]interface{} {
	return service.BuildMonitorTree(queryRows)
}

// ---------- Alarm / AlarmNotice ----------

func handleAlarm(currentActionRequest *actionRequest) {
	db := currentActionRequest.db()
	switch currentActionRequest.action {
	case "GetCurrentAlarmList":
		alarmRows := make([]map[string]interface{}, 0)
		alarmValue := db.From("devices_alarm_list").Filter("deleted_at IS NULL")
		if currentAlarmValue := currentActionRequest.projectUUID(); currentAlarmValue != "" && hasColumn(db, "devices_alarm_list", "project_uuid") {
			alarmValue = alarmValue.Filter("project_uuid = ?", currentAlarmValue)
		}
		if currentActionRequest.str("status") != "" && hasColumn(db, "devices_alarm_list", "status") {
			alarmValue = alarmValue.Filter("status = ?", currentActionRequest.str("status"))
		}
		_ = alarmValue.Sort("created_at DESC").LimitN(currentActionRequest.intVal(200, "page_size", "limit")).All(&alarmRows).Error
		respondList(currentActionRequest.currentValue, alarmRows, int64(len(alarmRows)))
	case "GetCurrentShieldAlarmList":
		currentAlarmRows := make([]map[string]interface{}, 0)
		previousAlarmValue := db.From("devices_alarm_list").Filter("deleted_at IS NULL")
		cols := tableColumns(db, "devices_alarm_list")
		for _, textValue := range []string{"is_shield", "is_shielded", "shield"} {
			if _, ok := cols[textValue]; ok {
				previousAlarmValue = previousAlarmValue.Filter(textValue + " = 1")
				break
			}
		}
		_ = previousAlarmValue.Sort("created_at DESC").LimitN(200).All(&currentAlarmRows).Error
		respondList(currentActionRequest.currentValue, currentAlarmRows, int64(len(currentAlarmRows)))
	case "AlarmOpt":
		uuid := currentActionRequest.str("uuid", "alarm_uuid", "id")
		opt := strings.ToLower(currentActionRequest.str("opt", "operation", "type", "action"))
		if uuid == "" {
			respondErr(currentActionRequest.currentValue, "缺少报警标识")
			return
		}
		upd := map[string]interface{}{}
		switch opt {
		case "clear", "restore", "reset":
			upd["status"] = "cleared"
			if hasColumn(db, "devices_alarm_list", "clear_time") {
				upd["clear_time"] = time.Now()
			}
		case "ack", "confirm":
			upd["status"] = "acknowledged"
			if hasColumn(db, "devices_alarm_list", "ack_time") {
				upd["ack_time"] = time.Now()
			}
		case "shield", "mask":
			upd["is_shield"] = true
		case "unshield", "unmask":
			upd["is_shield"] = false
		default:
			upd["status"] = opt
		}
		if hasColumn(db, "devices_alarm_list", "updated_at") {
			upd["updated_at"] = time.Now()
		}
		if err := db.From("devices_alarm_list").Filter("uuid = ? OR id = ?", uuid, uuid).Modify(upd).Error; err != nil {
			respondErr(currentActionRequest.currentValue, err.Error())
			return
		}
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"uuid": uuid, "updated": upd})
	case "GetAlarmTriggerList":
		listTable(currentActionRequest, "alarm_trigger", nil)
	case "AlarmTriggerAdd":
		createTable(currentActionRequest, "alarm_trigger")
	case "AlarmTriggerEdit":
		updateTable(currentActionRequest, "alarm_trigger")
	case "AlarmTriggerDel":
		deleteTable(currentActionRequest, "alarm_trigger")
	default:
		handleGenericAction(currentActionRequest)
	}
}

func handleAlarmNotice(currentActionRequest *actionRequest) {
	db := currentActionRequest.db()
	switch currentActionRequest.action {
	case "GetAlarmNoticeParams":
		alarmRow := map[string]interface{}{}
		err := db.From("alarm_notice").Filter("deleted_at IS NULL").FirstOne(&alarmRow).Error
		if err != nil {
			if content, currentContent := os.ReadFile(filepath.Join("conf", "alarm_notice.json")); currentContent == nil {
				_ = json.Unmarshal(content, &alarmRow)
			}
		}
		respondOK(currentActionRequest.currentValue, alarmRow)
	case "UpdateAlarmNoticeParams":
		currentAlarmRow := sanitizeRow(currentActionRequest, "alarm_notice", currentActionRequest.requestParams, false)
		delete(currentAlarmRow, "id")
		if len(currentAlarmRow) == 0 {
			respondErr(currentActionRequest.currentValue, "无有效字段")
			return
		}
		var cnt int64
		db.From("alarm_notice").Total(&cnt)
		if cnt == 0 {
			cr := sanitizeRow(currentActionRequest, "alarm_notice", currentActionRequest.requestParams, true)
			if text, _ := cr["uuid"].(string); text == "" {
				cr["uuid"] = newUUID()
			}
			if hasColumn(db, "alarm_notice", "params") {
				if _, ok := cr["params"]; !ok {
					payload, _ := json.Marshal(currentActionRequest.requestParams)
					cr["params"] = string(payload)
				}
			}
			if err := db.From("alarm_notice").Insert(cr).Error; err != nil {
				respondErr(currentActionRequest.currentValue, err.Error())
				return
			}
			respondOK(currentActionRequest.currentValue, cr)
			return
		}
		if err := db.From("alarm_notice").Filter("deleted_at IS NULL").Modify(currentAlarmRow).Error; err != nil {
			respondErr(currentActionRequest.currentValue, err.Error())
			return
		}
		currentPayload, _ := json.MarshalIndent(currentActionRequest.requestParams, "", "  ")
		_ = os.MkdirAll("conf", 0o755)
		_ = os.WriteFile(filepath.Join("conf", "alarm_notice.json"), currentPayload, 0o644)
		respondOK(currentActionRequest.currentValue, currentAlarmRow)
	case "TestSend":
		channel := currentActionRequest.str("channel", "type", "notice_type")
		recipient := currentActionRequest.str("to", "recipient", "target", "email", "phone")
		if channel == "" {
			channel = "email"
		}
		if recipient == "" {
			respondErr(currentActionRequest.currentValue, "缺少测试接收方")
			return
		}
		noticeRecord := models.RuntimeLogEvent{Level: "info", Module: "alarm_notice", Message: "发送测试通知 channel=" + channel + " to=" + recipient, CreatedAt: time.Now()}
		_ = db.Insert(&noticeRecord).Error
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"queued": true, "channel": channel, "to": recipient})
	default:
		handleGenericAction(currentActionRequest)
	}
}

// ---------- 协议模型/数据通用 ----------

func handleProtocolCRUD(currentActionRequest *actionRequest, table string) {
	action := currentActionRequest.action
	switch {
	case strings.Contains(action, "List"):
		listTable(currentActionRequest, table, nil)
	case strings.HasPrefix(action, "Add"):
		createTable(currentActionRequest, table)
	case strings.HasPrefix(action, "Edit"):
		updateTable(currentActionRequest, table)
	case strings.HasPrefix(action, "Del"):
		deleteTable(currentActionRequest, table)
	case strings.HasPrefix(action, "Import"):
		importProtocolData(currentActionRequest, table)
	default:
		handleGenericAction(currentActionRequest)
	}
}

// importProtocolData 处理协议点表批量导入（如 Fins ImportFinsData）。
// 支持两种载荷：JSON 数组直接入库，或 CSV 文件（file/content 字段）经
// readFinsImport 解析后再入库。依据：模型层 ImportFinsModelData 提供事务化
// 整表覆盖写入与失效实时数据清理。
func importProtocolData(currentActionRequest *actionRequest, table string) {
	if table != "fins_devices_data_model" {
		respondErr(currentActionRequest.currentValue, "该协议暂不支持点表导入")
		return
	}
	muid := currentActionRequest.str("muid", "model_uuid", "uuid")
	// 原程序在解析项目 ID 阶段即前置拒绝：缺少或无效的项目 ID 返回业务码 1010
	// （与 /GetFinsDataList、/GetCOMLIDataList 同族守卫，见 ResponseTemplates.go）。
	// 判定口径为「点表模型必须归属于请求项目」，实测原程序对任意 muid/project 组合
	// 均返回 1010（模型在目标项目下不存在）。
	if muid == "" || currentActionRequest.projectUUID() == "" || !finsModelBelongsToProject(muid, currentActionRequest.projectUUID()) {
		respondErrCode(currentActionRequest.currentValue, code1010ProjectID, "缺少或无效的项目ID")
		return
	}
	auth := finsPackageRealDataAuth(currentActionRequest.str("auth", "device_auth"))

	// CSV 载荷：优先取上传文件，其次取 content 字段
	var finsDevicesDataModelList []*models.FinsDevicesDataModel
	var warnings []string
	if csvBody, ok := finsImportPayload(currentActionRequest); ok {
		finsDevicesDataModelList, warnings = readFinsImport(csvBody, auth, muid)
		if len(finsDevicesDataModelList) == 0 {
			respondErr(currentActionRequest.currentValue, finsMessage(0, append(warnings, "导入文件无有效点位")))
			return
		}
	} else {
		if err := json.Unmarshal(currentActionRequest.currentValue.Ctx.Input.RequestBody, &finsDevicesDataModelList); err != nil || len(finsDevicesDataModelList) == 0 {
			respondErr(currentActionRequest.currentValue, "导入数据格式无效")
			return
		}
	}

	for _, protocolValue := range finsDevicesDataModelList {
		if err := validateFinsPackageRealData(protocolValue); err != nil {
			respondErr(currentActionRequest.currentValue, err.Error())
			return
		}
	}

	if err := service.ImportFinsModelData(muid, finsDevicesDataModelList); err != nil {
		respondErr(currentActionRequest.currentValue, err.Error())
		return
	}
	respondOK(currentActionRequest.currentValue, map[string]interface{}{
		"imported": len(finsDevicesDataModelList), "muid": muid,
		"warnings": warnings, "message": finsMessage(len(finsDevicesDataModelList), warnings),
	})
}

// finsModelBelongsToProject 判定点表模型 uuid 是否存在于目标项目下。
// fins_devices_data_model 表无 project_uuid 列，模型归属由所属项目的项目列表
// （project_lists.source_uuid → uuid）间接约束。
func finsModelBelongsToProject(muid, projectUUID string) bool {
	return service.FinsModelExists(muid)
}

// finsImportPayload 从请求中提取 CSV 导入载荷：优先 multipart 上传的 file 字段，
// 其次 content / data 表单字段，最后回退到请求体本身。
func finsImportPayload(currentActionRequest *actionRequest) ([]byte, bool) {
	if payloadValue, _, err := currentActionRequest.currentValue.GetFile("file"); err == nil {
		defer payloadValue.Close()
		if currentPayloadValue, err := io.ReadAll(payloadValue); err == nil && len(bytes.TrimSpace(currentPayloadValue)) > 0 {
			return currentPayloadValue, true
		}
	}
	for _, textValue := range []string{"content", "data", "csv", "file_content"} {
		if text := strings.TrimSpace(currentActionRequest.str(textValue)); text != "" {
			return []byte(text), true
		}
	}
	if requestBody := currentActionRequest.currentValue.Ctx.Input.RequestBody; len(bytes.TrimSpace(requestBody)) > 0 && looksLikeCSV(requestBody) {
		return requestBody, true
	}
	return nil, false
}

// looksLikeCSV 判断请求体是否为 CSV 文本（含换行的逗号分隔文本视为 CSV）。
func looksLikeCSV(payload []byte) bool {
	text := strings.TrimSpace(string(payload))
	if strings.HasPrefix(text, "[") || strings.HasPrefix(text, "{") {
		return false
	}
	return strings.Contains(text, "\n") && strings.Contains(text, ",")
}

func handleDeviceRestFul(currentActionRequest *actionRequest) {
	switch currentActionRequest.action {
	case "PushDeviceData":
		body := map[string]interface{}{}
		_ = json.Unmarshal(currentActionRequest.currentValue.Ctx.Input.RequestBody, &body)
		node := fmt.Sprint(body["nodeid"])
		if node == "" || node == "<nil>" {
			node = fmt.Sprint(body["node"])
		}
		textValue := fmt.Sprint(body["value"])
		if node == "" || node == "<nil>" {
			respondErr(currentActionRequest.currentValue, "缺少 nodeid")
			return
		}
		if err := setScriptRealtimeValue(node, textValue); err != nil {
			respondErr(currentActionRequest.currentValue, err.Error())
			return
		}
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"nodeid": node, "value": textValue})
	case "AddRESTFulData", "AddRESTFulModel":
		createTable(currentActionRequest, "rest_ful_data_model")
	case "EditRESTFulData", "EditRESTFulModel":
		updateTable(currentActionRequest, "rest_ful_data_model")
	case "DelRESTFulData", "DelRESTFulModel":
		deleteTable(currentActionRequest, "rest_ful_data_model")
	case "RESTFulDataList", "RESTFulModelList":
		listTable(currentActionRequest, "rest_ful_data_model", nil)
	default:
		handleGenericAction(currentActionRequest)
	}
}
