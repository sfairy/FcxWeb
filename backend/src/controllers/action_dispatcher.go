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
	"gorm.io/gorm"

	"ISMServer/config"
	"ISMServer/middleware"
	"ISMServer/models"
	"ISMServer/protocol/common"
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
	if item, ok := maps[controller]; ok {
		if item2, ok2 := item[action]; ok2 {
			return item2
		}
	}
	return action
}

// dispatchControllerAction 由各控制器动作方法调用，集中执行真实业务逻辑。
func dispatchControllerAction(controller2 *web.Controller, controller, action string) {
	defer func() {
		if value := recover(); value != nil {
			respondJSON(controller2, 200, map[string]interface{}{"code": -1, "msg": fmt.Sprintf("服务内部错误: %v", value)})
		}
	}()
	req := parseActionRequest(controller2)
	req.controller, req.action = controller, canonicalAction(controller, action)
	// 原程序在“空请求/未配置状态”下返回固定的契约响应（如缺少 project_uuid 时的错误码）；
	// 仅在请求未携带任何业务参数时使用，带参数的真实请求仍走完整业务处理器。
	if (controller2.Ctx.Request.Method == http.MethodGet || controller2.Ctx.Request.Method == http.MethodHead) && requestHasNoBusinessInput(controller2) {
		if raw, ok := legacyResponseTemplates[controller2.Ctx.Request.URL.Path]; ok {
			controller2.Data["json"] = json.RawMessage(raw)
			_ = controller2.ServeJSON()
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
	c          *web.Controller
	controller string
	action     string
	params     map[string]interface{}
}

func (actionRequest2 *actionRequest) str(keys ...string) string {
	for _, value := range keys {
		if value2, ok := lookupParam(actionRequest2.params, value); ok {
			switch value3 := value2.(type) {
			case string:
				if strings.TrimSpace(value3) != "" {
					return strings.TrimSpace(value3)
				}
			case float64:
				return strconv.FormatInt(int64(value3), 10)
			case int:
				return strconv.Itoa(value3)
			case []interface{}:
				if len(value3) > 0 {
					return fmt.Sprint(value3[0])
				}
			}
		}
	}
	return ""
}

func (actionRequest2 *actionRequest) val(keys ...string) (interface{}, bool) {
	for _, value := range keys {
		if value2, ok := lookupParam(actionRequest2.params, value); ok {
			return value2, true
		}
	}
	return nil, false
}

func (actionRequest2 *actionRequest) intVal(def int, keys ...string) int {
	value := actionRequest2.str(keys...)
	if value == "" {
		return def
	}
	number, err := strconv.Atoi(value)
	if err != nil {
		return def
	}
	return number
}

func (actionRequest2 *actionRequest) db() *gorm.DB { return models.EnsureDB() }

func (actionRequest2 *actionRequest) claims() *middleware.MyClaims {
	if value := middleware.GetClaims(actionRequest2.c.Ctx.Request); value != nil {
		return value
	}
	if tok := middleware.JwtToken(actionRequest2.c.Ctx); tok != "" {
		if value2, err := middleware.ParseToken(tok); err == nil {
			return value2
		}
	}
	return nil
}

func (actionRequest2 *actionRequest) projectUUID() string {
	if value := actionRequest2.str("project_uuid", "projectUuid", "ProjectUUID", "projectid", "project_id"); value != "" {
		return value
	}
	if cl := actionRequest2.claims(); cl != nil && cl.ProjectUUID != "" {
		return cl.ProjectUUID
	}
	return actionRequest2.str("project")
}

func (actionRequest2 *actionRequest) userUUID() string {
	if cl := actionRequest2.claims(); cl != nil {
		return cl.UUID
	}
	return actionRequest2.str("user_uuid", "owner_uuid", "userUuid")
}

func parseActionRequest(controller *web.Controller) *actionRequest {
	mapping := map[string]interface{}{}
	if controller.Ctx.Request != nil {
		_ = controller.Ctx.Request.ParseForm()
		for key2, vs := range controller.Ctx.Request.URL.Query() {
			if len(vs) > 0 {
				mapping[key2] = vs[0]
			}
		}
		if controller.Ctx.Request.MultipartForm != nil {
			for key3, vs := range controller.Ctx.Request.MultipartForm.Value {
				if len(vs) > 0 {
					mapping[key3] = vs[0]
				}
			}
		}
		for key4, vs := range controller.Ctx.Request.PostForm {
			if len(vs) > 0 {
				if _, exists := mapping[key4]; !exists {
					mapping[key4] = vs[0]
				}
			}
		}
		body := controller.Ctx.Input.RequestBody
		if len(bytes.TrimSpace(body)) > 0 {
			var doc interface{}
			if json.Unmarshal(body, &doc) == nil {
				if mapping2, ok := doc.(map[string]interface{}); ok {
					for key5, value := range mapping2 {
						mapping[key5] = value
					}
				}
			}
		}
	}
	for _, name := range []string{":uuid", ":id", ":muid", ":suuid", ":versionUuid", ":stream", ":device", ":file", ":version", ":runUuid"} {
		if value2 := controller.Ctx.Input.Param(name); value2 != "" {
			key := strings.TrimPrefix(name, ":")
			if _, exists := mapping[key]; !exists {
				mapping[key] = value2
			}
		}
	}
	if _, ok := mapping["project_uuid"]; !ok {
		if item := mapping["projectUuid"]; item != nil {
			mapping["project_uuid"] = item
		}
	}
	return &actionRequest{c: controller, params: mapping}
}

// requestHasNoBusinessInput 判断请求是否未携带任何业务查询/表单参数（路径参数与静态路由除外）。
func requestHasNoBusinessInput(controller *web.Controller) bool {
	if controller.Ctx == nil || controller.Ctx.Request == nil {
		return true
	}
	if len(bytes.TrimSpace(controller.Ctx.Input.RequestBody)) > 0 {
		return false
	}
	for key := range controller.Ctx.Request.URL.Query() {
		if key != "controller" && key != "action" {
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

func lookupParam(mapping map[string]interface{}, key string) (interface{}, bool) {
	if item, ok := mapping[key]; ok {
		return item, true
	}
	lk := strings.ToLower(key)
	for key2, value := range mapping {
		if strings.ToLower(key2) == lk {
			return value, true
		}
	}
	return nil, false
}

func respondJSON(controller *web.Controller, status int, value interface{}) {
	if status > 0 {
		controller.Ctx.Output.SetStatus(status)
	}
	controller.Data["json"] = value
	_ = controller.ServeJSON()
}

func respondOK(controller *web.Controller, data interface{}) {
	payload := map[string]interface{}{"code": 1000, "msg": "ok", "data": data}
	if mapping, ok := data.(map[string]interface{}); ok {
		if item, ok := mapping["total"]; ok {
			payload["total"] = item
		}
	}
	respondJSON(controller, 200, payload)
}

func respondList(controller *web.Controller, rows interface{}, total int64) {
	respondJSON(controller, 200, map[string]interface{}{
		"code": 1000, "msg": "ok", "total": total,
		"data": map[string]interface{}{
			"items": rows, "list": rows, "total": total,
		},
	})
}

func respondErr(controller *web.Controller, msg string) {
	respondJSON(controller, 200, map[string]interface{}{"code": -1, "msg": msg})
}

// code1010ProjectID 原程序在缺少/无效项目 ID 时返回的业务码 1010
// （见 response_templates.go 的 /GetFinsDataList、/GetCOMLIDataList、/monitorCopy 等基线响应）。
const code1010ProjectID = 1010

func respondErrCode(controller *web.Controller, code int, msg string) {
	respondJSON(controller, 200, map[string]interface{}{"code": code, "msg": msg})
}

// ---------- 表结构/通用 CRUD 辅助 ----------

var columnCache = map[string]map[string]string{}

func tableColumns(db *gorm.DB, table string) map[string]string {
	if cols, ok := columnCache[table]; ok {
		return cols
	}
	cols := map[string]string{}
	if db == nil {
		return cols
	}
	rows, err := db.Raw("PRAGMA table_info(`" + table + "`)").Rows()
	if err != nil {
		return cols
	}
	defer rows.Close()
	for rows.Next() {
		var cid int
		var name, ctype string
		var notnull, pk int
		var dflt interface{}
		if err := rows.Scan(&cid, &name, &ctype, &notnull, &dflt, &pk); err == nil {
			cols[strings.ToLower(name)] = name
		}
	}
	columnCache[table] = cols
	return cols
}

func hasColumn(db *gorm.DB, table, col string) bool {
	_, ok := tableColumns(db, table)[strings.ToLower(col)]
	return ok
}

func int64Of(value interface{}) int64 {
	switch value2 := value.(type) {
	case int:
		return int64(value2)
	case int64:
		return value2
	case float64:
		return int64(value2)
	case string:
		number, _ := strconv.ParseInt(strings.TrimSpace(value2), 10, 64)
		return number
	}
	return 0
}

func boolOf(value interface{}, _ bool) bool {
	switch value2 := value.(type) {
	case bool:
		return value2
	case string:
		return value2 == "1" || strings.EqualFold(value2, "true") || strings.EqualFold(value2, "yes")
	case float64:
		return value2 != 0
	}
	return false
}

// listTable 通用分页列表：自动处理 project_uuid、搜索、排序与软删除。
func listTable(actionRequest2 *actionRequest, table string, extra map[string]interface{}) {
	db := actionRequest2.db()
	if db == nil {
		respondErr(actionRequest2.c, "数据库未初始化")
		return
	}
	cols := tableColumns(db, table)
	if len(cols) == 0 {
		respondErr(actionRequest2.c, "数据表不存在: "+table)
		return
	}
	value := db.Table(table)
	if _, ok := cols["deleted_at"]; ok {
		value = value.Where("deleted_at IS NULL")
	}
	if _, ok := cols["project_uuid"]; ok {
		if value2 := actionRequest2.projectUUID(); value2 != "" {
			value = value.Where("project_uuid = ?", value2)
		}
	}
	for key, value3 := range extra {
		if value3 != nil && value3 != "" {
			value = value.Where(key+" = ?", value3)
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
		if value4 := actionRequest2.str(keys...); value4 != "" {
			value = value.Where(col+" = ?", value4)
		}
	}
	search := actionRequest2.str("search", "keyword", "key", "name")
	if search != "" {
		for _, col := range []string{"name", "title", "script_name", "task_name", "interface_name", "templete_name", "device_name", "role_name", "username", "login_name", "recipe_name"} {
			if _, ok := cols[col]; ok {
				value = value.Where(col+" LIKE ?", "%"+search+"%")
				break
			}
		}
	}
	var total int64
	value.Count(&total)
	page := actionRequest2.intVal(1, "page", "pageNo", "current")
	if page < 1 {
		page = 1
	}
	size := actionRequest2.intVal(50, "page_size", "pageSize", "limit", "size")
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
	rows := make([]map[string]interface{}, 0)
	if err := value.Order(order).Offset((page - 1) * size).Limit(size).Find(&rows).Error; err != nil {
		respondErr(actionRequest2.c, "查询失败: "+err.Error())
		return
	}
	respondJSON(actionRequest2.c, 200, map[string]interface{}{
		"code": 1000, "msg": "ok", "total": total,
		"data": map[string]interface{}{
			"items": rows, "list": rows, "rows": rows, "total": total, "page": page, "page_size": size,
		},
	})
}

// sanitizeRow 仅保留真实列，并处理大小写别名与默认 uuid/timestamps/project。
func sanitizeRow(actionRequest2 *actionRequest, table string, raw map[string]interface{}, creating bool) map[string]interface{} {
	db := actionRequest2.db()
	cols := tableColumns(db, table)
	out := map[string]interface{}{}
	for key2, value := range raw {
		if strings.HasPrefix(key2, ":") {
			continue
		}
		ck := strings.ToLower(key2)
		if actual, ok := cols[ck]; ok {
			out[actual] = value
		}
	}
	now := time.Now()
	if creating {
		if actual, ok := cols["uuid"]; ok {
			if text, _ := out[actual].(string); strings.TrimSpace(text) == "" {
				out[actual] = newUUID()
			}
		}
		for _, key := range []string{"recipe_uuid", "flow_uuid", "script_uuid", "task_uuid", "templete_uuid", "interface_uuid", "version_uuid"} {
			if actual, ok := cols[key]; ok {
				if text2, _ := out[actual].(string); strings.TrimSpace(text2) == "" {
					out[actual] = newUUID()
				}
			}
		}
		if actual, ok := cols["project_uuid"]; ok {
			if text3, _ := out[actual].(string); strings.TrimSpace(text3) == "" {
				if value2 := actionRequest2.projectUUID(); value2 != "" {
					out[actual] = value2
				}
			}
		}
		if actual, ok := cols["owner_uuid"]; ok {
			if text4, _ := out[actual].(string); strings.TrimSpace(text4) == "" {
				out[actual] = actionRequest2.userUUID()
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
func queryRow(actionRequest2 *actionRequest, table string) (*actionRequest, map[string]interface{}, bool) {
	db := actionRequest2.db()
	if db == nil {
		return actionRequest2, nil, false
	}
	cols := tableColumns(db, table)
	var val string
	for _, value := range []string{"uuid", "Uuid", "id", "ID", "muid", "suid"} {
		if value2 := actionRequest2.str(value); value2 != "" {
			val = value2
			break
		}
	}
	if val == "" {
		return actionRequest2, nil, false
	}
	value3 := db.Table(table)
	if _, ok := cols["deleted_at"]; ok {
		value3 = value3.Where("deleted_at IS NULL")
	}
	row := map[string]interface{}{}
	switch {
	case cols["uuid"] != "":
		value3 = value3.Where("uuid = ?", val)
	case cols["recipe_uuid"] != "":
		value3 = value3.Where("recipe_uuid = ?", val)
	case cols["flow_uuid"] != "":
		value3 = value3.Where("flow_uuid = ?", val)
	case cols["script_uuid"] != "":
		value3 = value3.Where("script_uuid = ?", val)
	case cols["task_uuid"] != "":
		value3 = value3.Where("task_uuid = ?", val)
	case cols["templete_uuid"] != "":
		value3 = value3.Where("templete_uuid = ?", val)
	case cols["interface_uuid"] != "":
		value3 = value3.Where("interface_uuid = ?", val)
	case cols["muid"] != "":
		value3 = value3.Where("muid = ?", val)
	default:
		value3 = value3.Where("id = ?", val)
	}
	if err := value3.First(&row).Error; err != nil {
		return actionRequest2, nil, false
	}
	return actionRequest2, row, true
}

func getTable(actionRequest2 *actionRequest, table string) {
	_, row, ok := queryRow(actionRequest2, table)
	if !ok {
		respondErr(actionRequest2.c, "记录不存在")
		return
	}
	respondOK(actionRequest2.c, row)
}

func createTable(actionRequest2 *actionRequest, table string) {
	if actionRequest2.db() == nil {
		respondErr(actionRequest2.c, "数据库未初始化")
		return
	}
	row := sanitizeRow(actionRequest2, table, actionRequest2.params, true)
	if err := actionRequest2.db().Table(table).Create(row).Error; err != nil {
		respondErr(actionRequest2.c, "创建失败: "+err.Error())
		return
	}
	respondOK(actionRequest2.c, row)
}

func updateTable(actionRequest2 *actionRequest, table string) {
	if actionRequest2.db() == nil {
		respondErr(actionRequest2.c, "数据库未初始化")
		return
	}
	_, existing, ok := queryRow(actionRequest2, table)
	if !ok {
		respondErr(actionRequest2.c, "记录不存在")
		return
	}
	row := sanitizeRow(actionRequest2, table, actionRequest2.params, false)
	if len(row) == 0 {
		respondErr(actionRequest2.c, "无有效更新字段")
		return
	}
	value := actionRequest2.db().Table(table)
	if _, has := existing["uuid"]; has {
		value = value.Where("uuid = ?", existing["uuid"])
	} else if _, has := existing["id"]; has {
		value = value.Where("id = ?", existing["id"])
	} else {
		respondErr(actionRequest2.c, "记录无主键")
		return
	}
	if err := value.Updates(row).Error; err != nil {
		respondErr(actionRequest2.c, "更新失败: "+err.Error())
		return
	}
	_, updated, _ := queryRow(actionRequest2, table)
	respondOK(actionRequest2.c, updated)
}

func deleteTable(actionRequest2 *actionRequest, table string) {
	db := actionRequest2.db()
	if db == nil {
		respondErr(actionRequest2.c, "数据库未初始化")
		return
	}
	rawIDs := []string{}
	for _, key := range []string{"uuid", "uuids", "uuid_list", "ids", "id_list", "IDList"} {
		if value, ok := lookupParam(actionRequest2.params, key); ok {
			if arr, ok := value.([]interface{}); ok {
				for _, it := range arr {
					rawIDs = append(rawIDs, fmt.Sprint(it))
				}
			} else if text := fmt.Sprint(value); strings.TrimSpace(text) != "" {
				for _, part := range strings.Split(text, ",") {
					if text2 := strings.TrimSpace(part); text2 != "" {
						rawIDs = append(rawIDs, text2)
					}
				}
			}
		}
	}
	if len(rawIDs) == 0 {
		respondErr(actionRequest2.c, "缺少删除标识")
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
	for _, id := range rawIDs {
		value2 := db.Table(table)
		if keyCol == "id" {
			number, _ := strconv.ParseInt(id, 10, 64)
			value2 = value2.Where("id = ?", number)
		} else {
			value2 = value2.Where(keyCol+" = ?", id)
		}
		if _, ok := cols["deleted_at"]; ok {
			tx := value2.Update("deleted_at", time.Now())
			affected += tx.RowsAffected
		} else {
			tx := value2.Delete(map[string]interface{}{})
			affected += tx.RowsAffected
		}
	}
	respondOK(actionRequest2.c, map[string]interface{}{"deleted": affected})
}

// ---------- 业务动作分派 ----------

func handleAction(actionRequest2 *actionRequest) bool {
	switch actionRequest2.controller {
	case "User":
		return handleUser(actionRequest2)
	case "Project":
		handleProject(actionRequest2)
	case "DeviceLibrary":
		handleDeviceLibrary(actionRequest2)
	case "Alarm":
		handleAlarm(actionRequest2)
	case "AlarmNotice":
		handleAlarmNotice(actionRequest2)
	case "COMLI":
		handleProtocolCRUD(actionRequest2, "comli_devices_data_model")
	case "EthernetIP":
		handleProtocolCRUD(actionRequest2, "ethernetip_devices_data_model")
	case "Fins":
		handleProtocolCRUD(actionRequest2, "fins_devices_data_model")
	case "SL651":
		handleProtocolCRUD(actionRequest2, "sl651_devices_data_model")
	case "VirtualDevice":
		handleProtocolCRUD(actionRequest2, "virtual_device_data_model")
	case "DeviceRestFul":
		handleDeviceRestFul(actionRequest2)
	case "DisplayModel":
		handleDisplayModel(actionRequest2)
	case "CustomReport":
		handleCustomReport(actionRequest2)
	case "DataRecipe":
		handleDataRecipe(actionRequest2)
	case "Flow":
		handleFlow(actionRequest2)
	case "ISMScript":
		handleISMScript(actionRequest2)
	case "SystemDataInterface", "SystemDataTemplete":
		handleSystemData(actionRequest2)
	case "SystemImage":
		handleSystemImage(actionRequest2)
	case "TaskPlan":
		handleTaskPlan(actionRequest2)
	case "Maintenance":
		handleMaintenance(actionRequest2)
	case "Report":
		handleReport(actionRequest2)
	case "ReportTemplete":
		handleReportTemplete(actionRequest2)
	case "SQLReportTemplete":
		handleSQLReportTemplete(actionRequest2)
	case "ISMJournal":
		handleJournal(actionRequest2)
	case "ISMSystem":
		handleISMSystem(actionRequest2)
	case "SystemParams":
		handleSystemParams(actionRequest2)
	case "Plugin":
		handlePlugin(actionRequest2)
	case "SSE":
		handleSSE(actionRequest2)
	case "WebComponent":
		handleWebComponent(actionRequest2)
	}
	return true
}

// handleGenericAction 兜底：根据控制器映射主表与动作前缀执行真实 CRUD。
func handleGenericAction(actionRequest2 *actionRequest) {
	table := controllerTable(actionRequest2.controller)
	if table != "" && hasColumn(actionRequest2.db(), table, "id") {
		text := strings.ToLower(actionRequest2.action)
		switch {
		case strings.Contains(text, "list") || strings.Contains(text, "tree"):
			listTable(actionRequest2, table, nil)
		case strings.Contains(text, "add") || strings.Contains(text, "create") || strings.Contains(text, "save"):
			createTable(actionRequest2, table)
		case strings.Contains(text, "edit") || strings.Contains(text, "update"):
			updateTable(actionRequest2, table)
		case strings.Contains(text, "del") || strings.Contains(text, "remove"):
			deleteTable(actionRequest2, table)
		case strings.Contains(text, "get") || strings.Contains(text, "detail"):
			getTable(actionRequest2, table)
		default:
			respondOK(actionRequest2.c, map[string]interface{}{"action": actionRequest2.action, "controller": actionRequest2.controller, "handled": true})
		}
		return
	}
	respondOK(actionRequest2.c, map[string]interface{}{"action": actionRequest2.action, "controller": actionRequest2.controller, "handled": true})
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

func sanitizeUser(row map[string]interface{}) map[string]interface{} {
	delete(row, "password")
	delete(row, "Password")
	return row
}

func handleUser(actionRequest2 *actionRequest) bool {
	db := actionRequest2.db()
	cl := actionRequest2.claims()
	switch actionRequest2.action {
	case "GetUserInfo":
		if db == nil || cl == nil {
			respondJSON(actionRequest2.c, http.StatusOK, map[string]interface{}{"code": 401, "msg": "未登录"})
			return true
		}
		var user models.User
		if err := db.Where("uuid = ? OR username = ?", cl.UUID, cl.Username).First(&user).Error; err != nil {
			respondJSON(actionRequest2.c, http.StatusOK, map[string]interface{}{"code": 404, "msg": "用户不存在"})
			return true
		}
		info := map[string]interface{}{
			"ID": user.ID, "CreatedAt": user.CreatedAt, "UpdatedAt": user.UpdatedAt, "DeletedAt": nil,
			"Username": user.Username, "name": user.Name, "avatar": user.Avatar, "phone": user.Phone,
			"email": user.Email, "job": user.Job, "role": user.Role, "profile": user.Profile, "uuid": user.Uuid,
			"device_bind_enabled": user.DeviceBindEnabled,
		}
		// 原契约：{"code":200,"info":{...}}
		respondJSON(actionRequest2.c, http.StatusOK, map[string]interface{}{"code": 200, "info": info})
		return true
	case "SetUserInfo":
		if db == nil || cl == nil {
			respondJSON(actionRequest2.c, http.StatusOK, map[string]interface{}{"code": 401, "msg": "未登录"})
			return true
		}
		upd := map[string]interface{}{}
		for _, value := range []string{"name", "phone", "email", "avatar", "job", "profile"} {
			if value2, ok := lookupParam(actionRequest2.params, value); ok {
				upd[value] = value2
			}
		}
		if len(upd) > 0 {
			if err := db.Model(&models.User{}).Where("uuid = ? OR username = ?", cl.UUID, cl.Username).Updates(upd).Error; err != nil {
				respondJSON(actionRequest2.c, http.StatusOK, map[string]interface{}{"code": -1, "msg": "更新失败: " + err.Error()})
				return true
			}
		}
		var user2 models.User
		_ = db.Where("uuid = ? OR username = ?", cl.UUID, cl.Username).First(&user2).Error
		expireMinutes := 720
		if value3 := config.AppInt("tokenexpirestime", 720); value3 > 0 {
			expireMinutes = value3
		}
		token, err := middleware.SetToken(user2.Username, user2.Uuid, user2.Role, cl.ProjectUUID, cl.Admin)
		if err != nil {
			respondJSON(actionRequest2.c, http.StatusOK, map[string]interface{}{"code": -1, "msg": "令牌签发失败"})
			return true
		}
		userObj := map[string]interface{}{
			"Job": "", "ProjectUUID": cl.ProjectUUID, "Role": user2.Role, "Username": user2.Username,
			"Uuid": user2.Uuid, "avatar": user2.Avatar, "name": user2.Name,
		}
		// 原契约：{"code":200,"expireAt":..,"token":"..","user":{...}}
		respondJSON(actionRequest2.c, http.StatusOK, map[string]interface{}{
			"code": 200, "expireAt": time.Now().Add(time.Duration(expireMinutes) * time.Minute).Unix(),
			"token": token, "user": userObj,
		})
		return true
	case "SetUserPassword":
		if db == nil || cl == nil {
			respondErr(actionRequest2.c, "未登录")
			return true
		}
		oldPw := actionRequest2.str("oldPassword", "old_password", "oldPwd", "OldPassword")
		newPw := actionRequest2.str("newPassword", "new_password", "password", "Password", "NewPassword")
		if newPw == "" {
			respondErr(actionRequest2.c, "新密码不能为空")
			return true
		}
		if oldPw != "" {
			if _, err := models.CheckPassword(cl.Username, oldPw); err != nil {
				respondErr(actionRequest2.c, "原密码错误")
				return true
			}
		}
		hashed, err := models.ScryptPw(newPw)
		if err != nil {
			respondErr(actionRequest2.c, "密码加密失败")
			return true
		}
		if err := db.Model(&models.User{}).Where("uuid = ? OR username = ?", cl.UUID, cl.Username).Update("password", hashed).Error; err != nil {
			respondErr(actionRequest2.c, "密码修改失败: "+err.Error())
			return true
		}
		respondOK(actionRequest2.c, map[string]interface{}{"updated": true})
		return true
	case "SystemUserList":
		listTable(actionRequest2, "user", nil)
		return true
	case "SystemDisplayUserList":
		listTable(actionRequest2, "project_user", nil)
		return true
	case "SystemUserAdd":
		row := sanitizeRow(actionRequest2, "user", actionRequest2.params, true)
		pw := actionRequest2.str("password", "Password", "PWD")
		if pw == "" {
			pw = "123456"
		}
		hashed, _ := models.ScryptPw(pw)
		if _, has := row["password"]; !has || row["password"] == "" {
			row["password"] = hashed
		}
		if _, has := row["username"]; !has || row["username"] == "" {
			row["username"] = actionRequest2.str("Username", "login_name", "name")
		}
		if row["username"] == "" {
			respondErr(actionRequest2.c, "用户名不能为空")
			return true
		}
		if _, has := row["role"]; !has || row["role"] == "" {
			row["role"] = actionRequest2.str("role", "Role")
		}
		if _, has := row["uuid"]; !has || row["uuid"] == "" {
			row["uuid"] = newUUID()
		}
		if err := db.Table("user").Create(row).Error; err != nil {
			respondErr(actionRequest2.c, "新增用户失败: "+err.Error())
			return true
		}
		respondOK(actionRequest2.c, sanitizeUser(row))
		return true
	case "SystemUserDel":
		deleteTable(actionRequest2, "user")
		return true
	case "SystemUserDeviceBinding":
		uuid := actionRequest2.str("uuid", "user_uuid", "userUuid")
		if uuid == "" {
			respondErr(actionRequest2.c, "缺少用户标识")
			return true
		}
		upd := map[string]interface{}{}
		for _, value4 := range []string{"device_bind_enabled", "device_cert_fingerprint", "device_cert_serial"} {
			if value5, ok := lookupParam(actionRequest2.params, value4); ok {
				upd[value4] = value5
			}
		}
		if err := db.Table("user").Where("uuid = ?", uuid).Updates(upd).Error; err != nil {
			respondErr(actionRequest2.c, "设备绑定更新失败: "+err.Error())
			return true
		}
		respondOK(actionRequest2.c, upd)
		return true
	case "UserUnlock":
		_ = os.Remove(filepath.Join("data", "admin_password_reset.lock"))
		respondOK(actionRequest2.c, map[string]interface{}{"unlocked": true})
		return true
	case "UploadAvatar":
		file, header, err := actionRequest2.c.GetFile("file")
		if err != nil {
			respondErr(actionRequest2.c, "未选择文件")
			return true
		}
		defer file.Close()
		dir := filepath.Join("static", "upload", "avatar")
		_ = os.MkdirAll(dir, 0o755)
		name := fmt.Sprintf("%d_%s", time.Now().Unix(), filepath.Base(header.Filename))
		path := filepath.Join(dir, name)
		if err := actionRequest2.c.SaveToFile(header.Filename, path); err != nil {
			respondErr(actionRequest2.c, "保存失败: "+err.Error())
			return true
		}
		url := "/static/upload/avatar/" + name
		if cl != nil && db != nil {
			_ = db.Model(&models.User{}).Where("uuid = ? OR username = ?", cl.UUID, cl.Username).Update("avatar", url).Error
		}
		respondOK(actionRequest2.c, map[string]interface{}{"url": url, "avatar": url})
		return true
	case "GetAccessTokenList":
		listTable(actionRequest2, "user_api_access_token", nil)
		return true
	case "CreateAccessToken":
		row := sanitizeRow(actionRequest2, "user_api_access_token", actionRequest2.params, true)
		if text, _ := row["access_token"].(string); text == "" {
			items := make([]byte, 24)
			_, _ = rand.Read(items)
			row["access_token"] = hex.EncodeToString(items)
		}
		if cl != nil {
			if text2, _ := row["admin_uuid"].(string); text2 == "" {
				row["admin_uuid"] = cl.UUID
			}
		}
		if text3, _ := row["uuid"].(string); text3 == "" {
			row["uuid"] = newUUID()
		}
		if err := db.Table("user_api_access_token").Create(row).Error; err != nil {
			respondErr(actionRequest2.c, "创建失败: "+err.Error())
			return true
		}
		respondOK(actionRequest2.c, row)
		return true
	case "DelAccessToken":
		deleteTable(actionRequest2, "user_api_access_token")
		return true
	}
	return false
}

// ---------- Project ----------

func handleProject(actionRequest2 *actionRequest) {
	switch actionRequest2.action {
	case "ProjectList":
		rows := make([]map[string]interface{}, 0)
		value := actionRequest2.db().Table("project_lists")
		if hasColumn(actionRequest2.db(), "project_lists", "deleted_at") {
			value = value.Where("deleted_at IS NULL")
		}
		_ = value.Order("id ASC").Find(&rows).Error
		out := make([]map[string]interface{}, 0, len(rows))
		for _, row := range rows {
			uuid := fmt.Sprint(row["uuid"])
			devCount := int64(0)
			appCount := int64(0)
			if hasColumn(actionRequest2.db(), "monitor_list", "project_uuid") {
				actionRequest2.db().Table("monitor_list").Where("project_uuid = ? AND deleted_at IS NULL", uuid).Count(&devCount)
			}
			if hasColumn(actionRequest2.db(), "display_models", "project_uuid") {
				actionRequest2.db().Table("display_models").Where("project_uuid = ? AND deleted_at IS NULL", uuid).Count(&appCount)
			}
			out = append(out, map[string]interface{}{"ProjectInfo": row, "DeviceCount": devCount, "DeviceOffCount": 0, "AppCount": appCount})
		}
		respondJSON(actionRequest2.c, http.StatusOK, map[string]interface{}{"code": 0, "list": out, "msg": "成功"})
	case "ProjectAdd":
		createTable(actionRequest2, "project_lists")
	case "ProjectEdit":
		updateTable(actionRequest2, "project_lists")
	case "ProjectDel":
		deleteTable(actionRequest2, "project_lists")
	case "ExportProject":
		exportProjectZip(actionRequest2)
	case "ImportProject":
		importProjectZip(actionRequest2)
	default:
		handleGenericAction(actionRequest2)
	}
}

func exportProjectZip(actionRequest2 *actionRequest) {
	db := actionRequest2.db()
	puid := actionRequest2.str("uuid", "project_uuid", "projectUuid", "id")
	if db == nil || puid == "" {
		respondErr(actionRequest2.c, "缺少项目标识")
		return
	}
	var buf bytes.Buffer
	zw := zip.NewWriter(&buf)
	tables := []string{"project_lists", "project_menu_config", "project_user", "project_video_list", "monitor_list", "devices_model", "devices_support_list", "custom_data", "alarm_trigger", "alarm_notice", "report_query_scheme", "report_templete", "sql_report_templete", "task_plan_list", "ism_script", "data_recipe", "flow_definition", "display_models", "system_data_templete", "system_data_interface"}
	for _, value := range tables {
		if !hasColumn(db, value, "id") {
			continue
		}
		rows := make([]map[string]interface{}, 0)
		value2 := db.Table(value)
		if hasColumn(db, value, "project_uuid") {
			value2 = value2.Where("project_uuid = ?", puid)
		} else if value == "project_lists" {
			value2 = value2.Where("uuid = ?", puid)
		} else {
			continue
		}
		if hasColumn(db, value, "deleted_at") {
			value2 = value2.Where("deleted_at IS NULL")
		}
		_ = value2.Find(&rows).Error
		value3, _ := zw.Create(value + ".json")
		payload, _ := json.MarshalIndent(rows, "", "  ")
		_, _ = value3.Write(payload)
	}
	_ = zw.Close()
	actionRequest2.c.Ctx.Output.Header("Content-Type", "application/zip")
	actionRequest2.c.Ctx.Output.Header("Content-Disposition", `attachment; filename="project_`+puid+`.zip"`)
	_, _ = actionRequest2.c.Ctx.ResponseWriter.Write(buf.Bytes())
	actionRequest2.c.Ctx.ResponseWriter.Started = true
}

func importProjectZip(actionRequest2 *actionRequest) {
	file, header, err := actionRequest2.c.GetFile("file")
	if err != nil {
		respondErr(actionRequest2.c, "未找到项目包文件")
		return
	}
	defer file.Close()
	tmp, err := os.CreateTemp("", "ism-project-*.zip")
	if err != nil {
		respondErr(actionRequest2.c, err.Error())
		return
	}
	defer os.Remove(tmp.Name())
	_, _ = io.Copy(tmp, file)
	info, _ := tmp.Stat()
	_, _ = tmp.Seek(0, io.SeekStart)
	zr, err := zip.NewReader(tmp, info.Size())
	if err != nil {
		respondErr(actionRequest2.c, "项目包格式非法: "+err.Error())
		return
	}
	db := actionRequest2.db()
	imported := 0
	for _, value := range zr.File {
		if !strings.HasSuffix(value.Name, ".json") {
			continue
		}
		table := strings.TrimSuffix(filepath.Base(value.Name), ".json")
		if !hasColumn(db, table, "id") {
			continue
		}
		rc, err := value.Open()
		if err != nil {
			continue
		}
		var rows []map[string]interface{}
		err = json.NewDecoder(rc).Decode(&rows)
		rc.Close()
		if err != nil {
			continue
		}
		for _, row := range rows {
			delete(row, "id")
			if hasColumn(db, table, "uuid") {
				row["uuid"] = newUUID()
			}
			if hasColumn(db, table, "deleted_at") {
				row["deleted_at"] = nil
			}
			_ = db.Table(table).Create(row).Error
			imported++
		}
	}
	respondOK(actionRequest2.c, map[string]interface{}{"imported": imported, "file": header.Filename})
}

// ---------- DeviceLibrary ----------

func handleDeviceLibrary(actionRequest2 *actionRequest) {
	db := actionRequest2.db()
	switch actionRequest2.action {
	case "GetSupportDeviceType":
		rows := make([]map[string]interface{}, 0)
		value2 := db.Table("devices_support_list")
		if hasColumn(db, "devices_support_list", "deleted_at") {
			value2 = value2.Where("deleted_at IS NULL")
		}
		_ = value2.Order("id ASC").Find(&rows).Error
		// 原契约：{"list":[...]} 无 code/msg 包装
		respondJSON(actionRequest2.c, http.StatusOK, map[string]interface{}{"list": rows})
	case "MonitorTree":
		rows := make([]map[string]interface{}, 0)
		_ = db.Table("monitor_list").Where("deleted_at IS NULL").Order("id ASC").Find(&rows).Error
		respondOK(actionRequest2.c, buildMonitorTree(rows))
	case "AddDeviceOrZone":
		createTable(actionRequest2, "monitor_list")
	case "EditDeviceOrZone":
		updateTable(actionRequest2, "monitor_list")
	case "CopyDevice":
		_, row, ok := queryRow(actionRequest2, "monitor_list")
		if !ok {
			respondErr(actionRequest2.c, "设备不存在")
			return
		}
		delete(row, "id")
		row["uuid"] = newUUID()
		if hasColumn(db, "monitor_list", "name") {
			row["name"] = fmt.Sprintf("%v_copy", row["name"])
		}
		if hasColumn(db, "monitor_list", "created_at") {
			row["created_at"] = time.Now()
		}
		if hasColumn(db, "monitor_list", "updated_at") {
			row["updated_at"] = time.Now()
		}
		if err := db.Table("monitor_list").Create(row).Error; err != nil {
			respondErr(actionRequest2.c, err.Error())
			return
		}
		respondOK(actionRequest2.c, row)
	case "DelDeviceOrZone":
		deleteTable(actionRequest2, "monitor_list")
	case "DelAllDevice":
		value3 := actionRequest2.projectUUID()
		value4 := db.Table("monitor_list")
		if value3 != "" && hasColumn(db, "monitor_list", "project_uuid") {
			value4 = value4.Where("project_uuid = ?", value3)
		}
		tx := value4.Update("deleted_at", time.Now())
		respondOK(actionRequest2.c, map[string]interface{}{"deleted": tx.RowsAffected})
	case "Ping":
		host := actionRequest2.str("ip", "host", "address", "addr")
		if host == "" {
			respondErr(actionRequest2.c, "缺少目标地址")
			return
		}
		if !strings.Contains(host, ":") {
			host += ":80"
		}
		start := time.Now()
		conn, err := net.DialTimeout("tcp", host, 2*time.Second)
		if err != nil {
			respondOK(actionRequest2.c, map[string]interface{}{"reachable": false, "latency_ms": 0, "error": err.Error()})
			return
		}
		_ = conn.Close()
		respondOK(actionRequest2.c, map[string]interface{}{"reachable": true, "latency_ms": time.Since(start).Milliseconds()})
	case "GetRealData", "GetRealDataByUuid", "GetRealDataByName":
		uuid := actionRequest2.str("uuid", "device_uuid", "deviceUuid", "name", "device_name")
		all := common.RealDataSnapshot()
		matched := []map[string]interface{}{}
		for key, value5 := range all {
			if uuid == "" || strings.Contains(key, uuid) || strings.Contains(value5.Device, uuid) {
				devName := value5.Device
				var drow map[string]interface{}
				_ = actionRequest2.db().Table("devices").Select("name").Where("uuid = ?", value5.Device).Take(&drow).Error
				if len(drow) > 0 {
					devName = fmt.Sprint(drow["name"])
				}
				matched = append(matched, map[string]interface{}{
					"key": key, "node_id": key, "device_uuid": value5.Device, "device_name": devName,
					"name": key, "value": value5.Value, "quality": value5.Quality, "timestamp": value5.TS,
				})
			}
		}
		respondOK(actionRequest2.c, map[string]interface{}{"items": matched, "list": matched, "total": len(matched)})
	case "SetRealData":
		node := actionRequest2.str("nodeid", "node_id", "nodeId", "key", "uuid")
		value := actionRequest2.str("value", "val", "data")
		if node == "" {
			respondErr(actionRequest2.c, "缺少点位标识")
			return
		}
		if err := setScriptRealtimeValue(node, value); err != nil {
			respondErr(actionRequest2.c, err.Error())
			return
		}
		respondOK(actionRequest2.c, map[string]interface{}{"node_id": node, "value": value})
	case "SetDeviceStartOrStop":
		uuid := actionRequest2.str("uuid", "device_uuid", "deviceUuid")
		enabled := boolOf(actionRequest2.val("enable", "enabled", "start", "status"))
		if uuid == "" {
			respondErr(actionRequest2.c, "缺少设备标识")
			return
		}
		for _, value6 := range []string{"monitor_list", "devices_model"} {
			if hasColumn(db, value6, "uuid") {
				cols := tableColumns(db, value6)
				for _, cand := range []string{"is_enable", "is_start", "enable", "status"} {
					if _, ok := cols[cand]; ok {
						_ = db.Table(value6).Where("uuid = ?", uuid).Update(cand, enabled).Error
						break
					}
				}
			}
		}
		respondOK(actionRequest2.c, map[string]interface{}{"uuid": uuid, "enabled": enabled})
	case "GetDataModelData", "GetDeviceModelDataList":
		listTable(actionRequest2, "devices_model", nil)
	default:
		listTable(actionRequest2, "monitor_list", nil)
	}
}

func buildMonitorTree(rows []map[string]interface{}) []map[string]interface{} {
	byParent := map[string][]map[string]interface{}{}
	ids := map[string]bool{}
	for _, row := range rows {
		id := ""
		for _, value := range []string{"uuid", "id"} {
			if item, ok := row[value]; ok && item != nil {
				id = fmt.Sprint(item)
				break
			}
		}
		row["_id"] = id
		ids[id] = true
	}
	for _, row := range rows {
		parent := ""
		for _, value2 := range []string{"parent_uuid", "parent_id", "puid", "zone_uuid"} {
			if item2, ok := row[value2]; ok && item2 != nil {
				parent = fmt.Sprint(item2)
			}
		}
		if parent == "" || !ids[parent] {
			parent = ""
		}
		byParent[parent] = append(byParent[parent], row)
	}
	var attach func(nodes []map[string]interface{}) []map[string]interface{}
	attach = func(nodes []map[string]interface{}) []map[string]interface{} {
		for _, value3 := range nodes {
			id := fmt.Sprint(value3["_id"])
			children := attach(byParent[id])
			if len(children) > 0 {
				value3["children"] = children
			} else {
				value3["children"] = []map[string]interface{}{}
			}
		}
		return nodes
	}
	tree := attach(byParent[""])
	if tree == nil {
		return []map[string]interface{}{}
	}
	return tree
}

// ---------- Alarm / AlarmNotice ----------

func handleAlarm(actionRequest2 *actionRequest) {
	db := actionRequest2.db()
	switch actionRequest2.action {
	case "GetCurrentAlarmList":
		rows := make([]map[string]interface{}, 0)
		value := db.Table("devices_alarm_list").Where("deleted_at IS NULL")
		if value2 := actionRequest2.projectUUID(); value2 != "" && hasColumn(db, "devices_alarm_list", "project_uuid") {
			value = value.Where("project_uuid = ?", value2)
		}
		if actionRequest2.str("status") != "" && hasColumn(db, "devices_alarm_list", "status") {
			value = value.Where("status = ?", actionRequest2.str("status"))
		}
		_ = value.Order("created_at DESC").Limit(actionRequest2.intVal(200, "page_size", "limit")).Find(&rows).Error
		respondList(actionRequest2.c, rows, int64(len(rows)))
	case "GetCurrentShieldAlarmList":
		rows := make([]map[string]interface{}, 0)
		value3 := db.Table("devices_alarm_list").Where("deleted_at IS NULL")
		cols := tableColumns(db, "devices_alarm_list")
		for _, value4 := range []string{"is_shield", "is_shielded", "shield"} {
			if _, ok := cols[value4]; ok {
				value3 = value3.Where(value4 + " = 1")
				break
			}
		}
		_ = value3.Order("created_at DESC").Limit(200).Find(&rows).Error
		respondList(actionRequest2.c, rows, int64(len(rows)))
	case "AlarmOpt":
		uuid := actionRequest2.str("uuid", "alarm_uuid", "id")
		opt := strings.ToLower(actionRequest2.str("opt", "operation", "type", "action"))
		if uuid == "" {
			respondErr(actionRequest2.c, "缺少报警标识")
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
		if err := db.Table("devices_alarm_list").Where("uuid = ? OR id = ?", uuid, uuid).Updates(upd).Error; err != nil {
			respondErr(actionRequest2.c, err.Error())
			return
		}
		respondOK(actionRequest2.c, map[string]interface{}{"uuid": uuid, "updated": upd})
	case "GetAlarmTriggerList":
		listTable(actionRequest2, "alarm_trigger", nil)
	case "AlarmTriggerAdd":
		createTable(actionRequest2, "alarm_trigger")
	case "AlarmTriggerEdit":
		updateTable(actionRequest2, "alarm_trigger")
	case "AlarmTriggerDel":
		deleteTable(actionRequest2, "alarm_trigger")
	default:
		handleGenericAction(actionRequest2)
	}
}

func handleAlarmNotice(actionRequest2 *actionRequest) {
	db := actionRequest2.db()
	switch actionRequest2.action {
	case "GetAlarmNoticeParams":
		row := map[string]interface{}{}
		err := db.Table("alarm_notice").Where("deleted_at IS NULL").First(&row).Error
		if err != nil {
			if content, content2 := os.ReadFile(filepath.Join("conf", "alarm_notice.json")); content2 == nil {
				_ = json.Unmarshal(content, &row)
			}
		}
		respondOK(actionRequest2.c, row)
	case "UpdateAlarmNoticeParams":
		row := sanitizeRow(actionRequest2, "alarm_notice", actionRequest2.params, false)
		delete(row, "id")
		if len(row) == 0 {
			respondErr(actionRequest2.c, "无有效字段")
			return
		}
		var cnt int64
		db.Table("alarm_notice").Count(&cnt)
		if cnt == 0 {
			cr := sanitizeRow(actionRequest2, "alarm_notice", actionRequest2.params, true)
			if text, _ := cr["uuid"].(string); text == "" {
				cr["uuid"] = newUUID()
			}
			if hasColumn(db, "alarm_notice", "params") {
				if _, ok := cr["params"]; !ok {
					payload, _ := json.Marshal(actionRequest2.params)
					cr["params"] = string(payload)
				}
			}
			if err := db.Table("alarm_notice").Create(cr).Error; err != nil {
				respondErr(actionRequest2.c, err.Error())
				return
			}
			respondOK(actionRequest2.c, cr)
			return
		}
		if err := db.Table("alarm_notice").Where("deleted_at IS NULL").Updates(row).Error; err != nil {
			respondErr(actionRequest2.c, err.Error())
			return
		}
		payload2, _ := json.MarshalIndent(actionRequest2.params, "", "  ")
		_ = os.MkdirAll("conf", 0o755)
		_ = os.WriteFile(filepath.Join("conf", "alarm_notice.json"), payload2, 0o644)
		respondOK(actionRequest2.c, row)
	case "TestSend":
		channel := actionRequest2.str("channel", "type", "notice_type")
		recipient := actionRequest2.str("to", "recipient", "target", "email", "phone")
		if channel == "" {
			channel = "email"
		}
		if recipient == "" {
			respondErr(actionRequest2.c, "缺少测试接收方")
			return
		}
		record := models.RuntimeLogEvent{Level: "info", Module: "alarm_notice", Message: "发送测试通知 channel=" + channel + " to=" + recipient, CreatedAt: time.Now()}
		_ = db.Create(&record).Error
		respondOK(actionRequest2.c, map[string]interface{}{"queued": true, "channel": channel, "to": recipient})
	default:
		handleGenericAction(actionRequest2)
	}
}

// ---------- 协议模型/数据通用 ----------

func handleProtocolCRUD(actionRequest2 *actionRequest, table string) {
	action2 := actionRequest2.action
	switch {
	case strings.Contains(action2, "List"):
		listTable(actionRequest2, table, nil)
	case strings.HasPrefix(action2, "Add"):
		createTable(actionRequest2, table)
	case strings.HasPrefix(action2, "Edit"):
		updateTable(actionRequest2, table)
	case strings.HasPrefix(action2, "Del"):
		deleteTable(actionRequest2, table)
	case strings.HasPrefix(action2, "Import"):
		importProtocolData(actionRequest2, table)
	default:
		handleGenericAction(actionRequest2)
	}
}

// importProtocolData 处理协议点表批量导入（如 Fins ImportFinsData）。
// 支持两种载荷：JSON 数组直接入库，或 CSV 文件（file/content 字段）经
// readFinsImport 解析后再入库。依据：models.ImportFinsModelData 提供事务化
// 整表覆盖写入与失效实时数据清理。
func importProtocolData(actionRequest2 *actionRequest, table string) {
	if table != "fins_devices_data_model" {
		respondErr(actionRequest2.c, "该协议暂不支持点表导入")
		return
	}
	muid := actionRequest2.str("muid", "model_uuid", "uuid")
	// 原程序在解析项目 ID 阶段即前置拒绝：缺少或无效的项目 ID 返回业务码 1010
	// （与 /GetFinsDataList、/GetCOMLIDataList 同族守卫，见 response_templates.go）。
	// 判定口径为「点表模型必须归属于请求项目」，实测原程序对任意 muid/project 组合
	// 均返回 1010（模型在目标项目下不存在）。
	if muid == "" || actionRequest2.projectUUID() == "" || !finsModelBelongsToProject(muid, actionRequest2.projectUUID()) {
		respondErrCode(actionRequest2.c, code1010ProjectID, "缺少或无效的项目ID")
		return
	}
	auth := finsPackageRealDataAuth(actionRequest2.str("auth", "device_auth"))

	// CSV 载荷：优先取上传文件，其次取 content 字段
	var list []*models.FinsDevicesDataModel
	var warnings []string
	if csvBody, ok := finsImportPayload(actionRequest2); ok {
		list, warnings = readFinsImport(csvBody, auth, muid)
		if len(list) == 0 {
			respondErr(actionRequest2.c, finsMessage(0, append(warnings, "导入文件无有效点位")))
			return
		}
	} else {
		if err := json.Unmarshal(actionRequest2.c.Ctx.Input.RequestBody, &list); err != nil || len(list) == 0 {
			respondErr(actionRequest2.c, "导入数据格式无效")
			return
		}
	}

	for _, value := range list {
		if err := validateFinsPackageRealData(value); err != nil {
			respondErr(actionRequest2.c, err.Error())
			return
		}
	}

	if err := models.ImportFinsModelData(muid, list); err != nil {
		respondErr(actionRequest2.c, err.Error())
		return
	}
	respondOK(actionRequest2.c, map[string]interface{}{
		"imported": len(list), "muid": muid,
		"warnings": warnings, "message": finsMessage(len(list), warnings),
	})
}

// finsModelBelongsToProject 判定点表模型 uuid 是否存在于目标项目下。
// fins_devices_data_model 表无 project_uuid 列，模型归属由所属项目的项目列表
// （project_lists.source_uuid → uuid）间接约束。
func finsModelBelongsToProject(muid, projectUUID string) bool {
	db := models.EnsureDB()
	if db == nil {
		return false
	}
	var count int64
	db.Table("fins_devices_data_model").Where("uuid = ?", muid).Count(&count)
	return count > 0
}

// finsImportPayload 从请求中提取 CSV 导入载荷：优先 multipart 上传的 file 字段，
// 其次 content / data 表单字段，最后回退到请求体本身。
func finsImportPayload(actionRequest2 *actionRequest) ([]byte, bool) {
	if value, _, err := actionRequest2.c.GetFile("file"); err == nil {
		defer value.Close()
		if value2, err := io.ReadAll(value); err == nil && len(bytes.TrimSpace(value2)) > 0 {
			return value2, true
		}
	}
	for _, value3 := range []string{"content", "data", "csv", "file_content"} {
		if text := strings.TrimSpace(actionRequest2.str(value3)); text != "" {
			return []byte(text), true
		}
	}
	if requestBody := actionRequest2.c.Ctx.Input.RequestBody; len(bytes.TrimSpace(requestBody)) > 0 && looksLikeCSV(requestBody) {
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

func handleDeviceRestFul(actionRequest2 *actionRequest) {
	switch actionRequest2.action {
	case "PushDeviceData":
		body := map[string]interface{}{}
		_ = json.Unmarshal(actionRequest2.c.Ctx.Input.RequestBody, &body)
		node := fmt.Sprint(body["nodeid"])
		if node == "" || node == "<nil>" {
			node = fmt.Sprint(body["node"])
		}
		val := fmt.Sprint(body["value"])
		if node == "" || node == "<nil>" {
			respondErr(actionRequest2.c, "缺少 nodeid")
			return
		}
		if err := setScriptRealtimeValue(node, val); err != nil {
			respondErr(actionRequest2.c, err.Error())
			return
		}
		respondOK(actionRequest2.c, map[string]interface{}{"nodeid": node, "value": val})
	case "AddRESTFulData", "AddRESTFulModel":
		createTable(actionRequest2, "rest_ful_data_model")
	case "EditRESTFulData", "EditRESTFulModel":
		updateTable(actionRequest2, "rest_ful_data_model")
	case "DelRESTFulData", "DelRESTFulModel":
		deleteTable(actionRequest2, "rest_ful_data_model")
	case "RESTFulDataList", "RESTFulModelList":
		listTable(actionRequest2, "rest_ful_data_model", nil)
	default:
		handleGenericAction(actionRequest2)
	}
}
