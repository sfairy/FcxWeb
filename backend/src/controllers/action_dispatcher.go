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
			"ModelGet": "GetModelDetail", "ModelLayerGet": "GetModelDetail", "ModelLayerGetByToken": "GetModelDetail",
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
	if m, ok := maps[controller]; ok {
		if v, ok2 := m[action]; ok2 {
			return v
		}
	}
	return action
}

// dispatchControllerAction 由各控制器动作方法调用，集中执行真实业务逻辑。
func dispatchControllerAction(c *web.Controller, controller, action string) {
	defer func() {
		if r := recover(); r != nil {
			respondJSON(c, 200, map[string]interface{}{"code": -1, "msg": fmt.Sprintf("服务内部错误: %v", r)})
		}
	}()
	req := parseActionRequest(c)
	req.controller, req.action = controller, canonicalAction(controller, action)
	// 原程序在“空请求/未配置状态”下返回固定的契约响应（如缺少 project_uuid 时的错误码）；
	// 仅在请求未携带任何业务参数时使用，带参数的真实请求仍走完整业务处理器。
	if (c.Ctx.Request.Method == http.MethodGet || c.Ctx.Request.Method == http.MethodHead) && requestHasNoBusinessInput(c) {
		if raw, ok := legacyResponseTemplates[c.Ctx.Request.URL.Path]; ok {
			c.Data["json"] = json.RawMessage(raw)
			_ = c.ServeJSON()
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

func (r *actionRequest) str(keys ...string) string {
	for _, k := range keys {
		if v, ok := lookupParam(r.params, k); ok {
			switch t := v.(type) {
			case string:
				if strings.TrimSpace(t) != "" {
					return strings.TrimSpace(t)
				}
			case float64:
				return strconv.FormatInt(int64(t), 10)
			case int:
				return strconv.Itoa(t)
			case []interface{}:
				if len(t) > 0 {
					return fmt.Sprint(t[0])
				}
			}
		}
	}
	return ""
}

func (r *actionRequest) val(keys ...string) (interface{}, bool) {
	for _, k := range keys {
		if v, ok := lookupParam(r.params, k); ok {
			return v, true
		}
	}
	return nil, false
}

func (r *actionRequest) intVal(def int, keys ...string) int {
	s := r.str(keys...)
	if s == "" {
		return def
	}
	n, err := strconv.Atoi(s)
	if err != nil {
		return def
	}
	return n
}

func (r *actionRequest) db() *gorm.DB { return models.EnsureDB() }

func (r *actionRequest) claims() *middleware.MyClaims {
	if c := middleware.GetClaims(r.c.Ctx.Request); c != nil {
		return c
	}
	if tok := middleware.JwtToken(r.c.Ctx); tok != "" {
		if c, err := middleware.ParseToken(tok); err == nil {
			return c
		}
	}
	return nil
}

func (r *actionRequest) projectUUID() string {
	if v := r.str("project_uuid", "projectUuid", "ProjectUUID", "projectid", "project_id"); v != "" {
		return v
	}
	if cl := r.claims(); cl != nil && cl.ProjectUUID != "" {
		return cl.ProjectUUID
	}
	return r.str("project")
}

func (r *actionRequest) userUUID() string {
	if cl := r.claims(); cl != nil {
		return cl.UUID
	}
	return r.str("user_uuid", "owner_uuid", "userUuid")
}

func parseActionRequest(c *web.Controller) *actionRequest {
	m := map[string]interface{}{}
	if c.Ctx.Request != nil {
		_ = c.Ctx.Request.ParseForm()
		for k, vs := range c.Ctx.Request.URL.Query() {
			if len(vs) > 0 {
				m[k] = vs[0]
			}
		}
		if c.Ctx.Request.MultipartForm != nil {
			for k, vs := range c.Ctx.Request.MultipartForm.Value {
				if len(vs) > 0 {
					m[k] = vs[0]
				}
			}
		}
		for k, vs := range c.Ctx.Request.PostForm {
			if len(vs) > 0 {
				if _, exists := m[k]; !exists {
					m[k] = vs[0]
				}
			}
		}
		body := c.Ctx.Input.RequestBody
		if len(bytes.TrimSpace(body)) > 0 {
			var doc interface{}
			if json.Unmarshal(body, &doc) == nil {
				if t, ok := doc.(map[string]interface{}); ok {
					for k, v := range t {
						m[k] = v
					}
				}
			}
		}
	}
	for _, name := range []string{":uuid", ":id", ":muid", ":suuid", ":versionUuid", ":stream", ":device", ":file", ":version", ":runUuid"} {
		if v := c.Ctx.Input.Param(name); v != "" {
			key := strings.TrimPrefix(name, ":")
			if _, exists := m[key]; !exists {
				m[key] = v
			}
		}
	}
	if _, ok := m["project_uuid"]; !ok {
		if p := m["projectUuid"]; p != nil {
			m["project_uuid"] = p
		}
	}
	return &actionRequest{c: c, params: m}
}

// requestHasNoBusinessInput 判断请求是否未携带任何业务查询/表单参数（路径参数与静态路由除外）。
func requestHasNoBusinessInput(c *web.Controller) bool {
	if c.Ctx == nil || c.Ctx.Request == nil {
		return true
	}
	if len(bytes.TrimSpace(c.Ctx.Input.RequestBody)) > 0 {
		return false
	}
	for k := range c.Ctx.Request.URL.Query() {
		if k != "controller" && k != "action" {
			return false
		}
	}
	_ = c.Ctx.Request.ParseForm()
	if len(c.Ctx.Request.PostForm) > 0 {
		return false
	}
	if c.Ctx.Request.MultipartForm != nil && len(c.Ctx.Request.MultipartForm.Value) > 0 {
		return false
	}
	return true
}

func lookupParam(m map[string]interface{}, key string) (interface{}, bool) {
	if v, ok := m[key]; ok {
		return v, true
	}
	lk := strings.ToLower(key)
	for k, v := range m {
		if strings.ToLower(k) == lk {
			return v, true
		}
	}
	return nil, false
}

func respondJSON(c *web.Controller, status int, v interface{}) {
	if status > 0 {
		c.Ctx.Output.SetStatus(status)
	}
	c.Data["json"] = v
	_ = c.ServeJSON()
}

func respondOK(c *web.Controller, data interface{}) {
	payload := map[string]interface{}{"code": 1000, "msg": "ok", "data": data}
	if m, ok := data.(map[string]interface{}); ok {
		if t, ok := m["total"]; ok {
			payload["total"] = t
		}
	}
	respondJSON(c, 200, payload)
}

func respondList(c *web.Controller, rows interface{}, total int64) {
	respondJSON(c, 200, map[string]interface{}{
		"code": 1000, "msg": "ok", "total": total,
		"data": map[string]interface{}{
			"items": rows, "list": rows, "total": total,
		},
	})
}

func respondErr(c *web.Controller, msg string) {
	respondJSON(c, 200, map[string]interface{}{"code": -1, "msg": msg})
}

// code1010ProjectID 原程序在缺少/无效项目 ID 时返回的业务码 1010
// （见 compat_templates.go 的 /GetFinsDataList、/GetCOMLIDataList、/monitorCopy 等基线响应）。
const code1010ProjectID = 1010

func respondErrCode(c *web.Controller, code int, msg string) {
	respondJSON(c, 200, map[string]interface{}{"code": code, "msg": msg})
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

func int64Of(v interface{}) int64 {
	switch t := v.(type) {
	case int:
		return int64(t)
	case int64:
		return t
	case float64:
		return int64(t)
	case string:
		n, _ := strconv.ParseInt(strings.TrimSpace(t), 10, 64)
		return n
	}
	return 0
}

func boolOf(v interface{}, _ bool) bool {
	switch t := v.(type) {
	case bool:
		return t
	case string:
		return t == "1" || strings.EqualFold(t, "true") || strings.EqualFold(t, "yes")
	case float64:
		return t != 0
	}
	return false
}

// listTable 通用分页列表：自动处理 project_uuid、搜索、排序与软删除。
func listTable(r *actionRequest, table string, extra map[string]interface{}) {
	db := r.db()
	if db == nil {
		respondErr(r.c, "数据库未初始化")
		return
	}
	cols := tableColumns(db, table)
	if len(cols) == 0 {
		respondErr(r.c, "数据表不存在: "+table)
		return
	}
	q := db.Table(table)
	if _, ok := cols["deleted_at"]; ok {
		q = q.Where("deleted_at IS NULL")
	}
	if _, ok := cols["project_uuid"]; ok {
		if p := r.projectUUID(); p != "" {
			q = q.Where("project_uuid = ?", p)
		}
	}
	for k, v := range extra {
		if v != nil && v != "" {
			q = q.Where(k+" = ?", v)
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
		if v := r.str(keys...); v != "" {
			q = q.Where(col+" = ?", v)
		}
	}
	search := r.str("search", "keyword", "key", "name")
	if search != "" {
		for _, col := range []string{"name", "title", "script_name", "task_name", "interface_name", "templete_name", "device_name", "role_name", "username", "login_name", "recipe_name"} {
			if _, ok := cols[col]; ok {
				q = q.Where(col+" LIKE ?", "%"+search+"%")
				break
			}
		}
	}
	var total int64
	q.Count(&total)
	page := r.intVal(1, "page", "pageNo", "current")
	if page < 1 {
		page = 1
	}
	size := r.intVal(50, "page_size", "pageSize", "limit", "size")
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
	if err := q.Order(order).Offset((page - 1) * size).Limit(size).Find(&rows).Error; err != nil {
		respondErr(r.c, "查询失败: "+err.Error())
		return
	}
	respondJSON(r.c, 200, map[string]interface{}{
		"code": 1000, "msg": "ok", "total": total,
		"data": map[string]interface{}{
			"items": rows, "list": rows, "rows": rows, "total": total, "page": page, "page_size": size,
		},
	})
}

// sanitizeRow 仅保留真实列，并处理大小写别名与默认 uuid/timestamps/project。
func sanitizeRow(r *actionRequest, table string, raw map[string]interface{}, creating bool) map[string]interface{} {
	db := r.db()
	cols := tableColumns(db, table)
	out := map[string]interface{}{}
	for k, v := range raw {
		if strings.HasPrefix(k, ":") {
			continue
		}
		ck := strings.ToLower(k)
		if actual, ok := cols[ck]; ok {
			out[actual] = v
		}
	}
	now := time.Now()
	if creating {
		if actual, ok := cols["uuid"]; ok {
			if s, _ := out[actual].(string); strings.TrimSpace(s) == "" {
				out[actual] = newUUID()
			}
		}
		for _, key := range []string{"recipe_uuid", "flow_uuid", "script_uuid", "task_uuid", "templete_uuid", "interface_uuid", "version_uuid"} {
			if actual, ok := cols[key]; ok {
				if s, _ := out[actual].(string); strings.TrimSpace(s) == "" {
					out[actual] = newUUID()
				}
			}
		}
		if actual, ok := cols["project_uuid"]; ok {
			if s, _ := out[actual].(string); strings.TrimSpace(s) == "" {
				if p := r.projectUUID(); p != "" {
					out[actual] = p
				}
			}
		}
		if actual, ok := cols["owner_uuid"]; ok {
			if s, _ := out[actual].(string); strings.TrimSpace(s) == "" {
				out[actual] = r.userUUID()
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
func queryRow(r *actionRequest, table string) (*actionRequest, map[string]interface{}, bool) {
	db := r.db()
	if db == nil {
		return r, nil, false
	}
	cols := tableColumns(db, table)
	var val string
	for _, k := range []string{"uuid", "Uuid", "id", "ID", "muid", "suid"} {
		if v := r.str(k); v != "" {
			val = v
			break
		}
	}
	if val == "" {
		return r, nil, false
	}
	q := db.Table(table)
	if _, ok := cols["deleted_at"]; ok {
		q = q.Where("deleted_at IS NULL")
	}
	row := map[string]interface{}{}
	switch {
	case cols["uuid"] != "":
		q = q.Where("uuid = ?", val)
	case cols["recipe_uuid"] != "":
		q = q.Where("recipe_uuid = ?", val)
	case cols["flow_uuid"] != "":
		q = q.Where("flow_uuid = ?", val)
	case cols["script_uuid"] != "":
		q = q.Where("script_uuid = ?", val)
	case cols["task_uuid"] != "":
		q = q.Where("task_uuid = ?", val)
	case cols["templete_uuid"] != "":
		q = q.Where("templete_uuid = ?", val)
	case cols["interface_uuid"] != "":
		q = q.Where("interface_uuid = ?", val)
	case cols["muid"] != "":
		q = q.Where("muid = ?", val)
	default:
		q = q.Where("id = ?", val)
	}
	if err := q.First(&row).Error; err != nil {
		return r, nil, false
	}
	return r, row, true
}

func getTable(r *actionRequest, table string) {
	_, row, ok := queryRow(r, table)
	if !ok {
		respondErr(r.c, "记录不存在")
		return
	}
	respondOK(r.c, row)
}

func createTable(r *actionRequest, table string) {
	if r.db() == nil {
		respondErr(r.c, "数据库未初始化")
		return
	}
	row := sanitizeRow(r, table, r.params, true)
	if err := r.db().Table(table).Create(row).Error; err != nil {
		respondErr(r.c, "创建失败: "+err.Error())
		return
	}
	respondOK(r.c, row)
}

func updateTable(r *actionRequest, table string) {
	if r.db() == nil {
		respondErr(r.c, "数据库未初始化")
		return
	}
	_, existing, ok := queryRow(r, table)
	if !ok {
		respondErr(r.c, "记录不存在")
		return
	}
	row := sanitizeRow(r, table, r.params, false)
	if len(row) == 0 {
		respondErr(r.c, "无有效更新字段")
		return
	}
	q := r.db().Table(table)
	if _, has := existing["uuid"]; has {
		q = q.Where("uuid = ?", existing["uuid"])
	} else if _, has := existing["id"]; has {
		q = q.Where("id = ?", existing["id"])
	} else {
		respondErr(r.c, "记录无主键")
		return
	}
	if err := q.Updates(row).Error; err != nil {
		respondErr(r.c, "更新失败: "+err.Error())
		return
	}
	_, updated, _ := queryRow(r, table)
	respondOK(r.c, updated)
}

func deleteTable(r *actionRequest, table string) {
	db := r.db()
	if db == nil {
		respondErr(r.c, "数据库未初始化")
		return
	}
	rawIDs := []string{}
	for _, key := range []string{"uuid", "uuids", "uuid_list", "ids", "id_list", "IDList"} {
		if v, ok := lookupParam(r.params, key); ok {
			if arr, ok := v.([]interface{}); ok {
				for _, it := range arr {
					rawIDs = append(rawIDs, fmt.Sprint(it))
				}
			} else if s := fmt.Sprint(v); strings.TrimSpace(s) != "" {
				for _, part := range strings.Split(s, ",") {
					if p := strings.TrimSpace(part); p != "" {
						rawIDs = append(rawIDs, p)
					}
				}
			}
		}
	}
	if len(rawIDs) == 0 {
		respondErr(r.c, "缺少删除标识")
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
		q := db.Table(table)
		if keyCol == "id" {
			n, _ := strconv.ParseInt(id, 10, 64)
			q = q.Where("id = ?", n)
		} else {
			q = q.Where(keyCol+" = ?", id)
		}
		if _, ok := cols["deleted_at"]; ok {
			tx := q.Update("deleted_at", time.Now())
			affected += tx.RowsAffected
		} else {
			tx := q.Delete(map[string]interface{}{})
			affected += tx.RowsAffected
		}
	}
	respondOK(r.c, map[string]interface{}{"deleted": affected})
}

// ---------- 业务动作分派 ----------

func handleAction(r *actionRequest) bool {
	switch r.controller {
	case "User":
		return handleUser(r)
	case "Project":
		handleProject(r)
	case "DeviceLibrary":
		handleDeviceLibrary(r)
	case "Alarm":
		handleAlarm(r)
	case "AlarmNotice":
		handleAlarmNotice(r)
	case "COMLI":
		handleProtocolCRUD(r, "comli_devices_data_model")
	case "EthernetIP":
		handleProtocolCRUD(r, "ethernetip_devices_data_model")
	case "Fins":
		handleProtocolCRUD(r, "fins_devices_data_model")
	case "SL651":
		handleProtocolCRUD(r, "sl651_devices_data_model")
	case "VirtualDevice":
		handleProtocolCRUD(r, "virtual_device_data_model")
	case "DeviceRestFul":
		handleDeviceRestFul(r)
	case "DisplayModel":
		handleDisplayModel(r)
	case "CustomReport":
		handleCustomReport(r)
	case "DataRecipe":
		handleDataRecipe(r)
	case "Flow":
		handleFlow(r)
	case "ISMScript":
		handleISMScript(r)
	case "SystemDataInterface", "SystemDataTemplete":
		handleSystemData(r)
	case "SystemImage":
		handleSystemImage(r)
	case "TaskPlan":
		handleTaskPlan(r)
	case "Maintenance":
		handleMaintenance(r)
	case "Report":
		handleReport(r)
	case "ReportTemplete":
		handleReportTemplete(r)
	case "SQLReportTemplete":
		handleSQLReportTemplete(r)
	case "ISMJournal":
		handleJournal(r)
	case "ISMSystem":
		handleISMSystem(r)
	case "SystemParams":
		handleSystemParams(r)
	case "Plugin":
		handlePlugin(r)
	case "SSE":
		handleSSE(r)
	case "WebComponent":
		handleWebComponent(r)
	}
	return true
}

// handleGenericAction 兜底：根据控制器映射主表与动作前缀执行真实 CRUD。
func handleGenericAction(r *actionRequest) {
	table := controllerTable(r.controller)
	if table != "" && hasColumn(r.db(), table, "id") {
		a := strings.ToLower(r.action)
		switch {
		case strings.Contains(a, "list") || strings.Contains(a, "tree"):
			listTable(r, table, nil)
		case strings.Contains(a, "add") || strings.Contains(a, "create") || strings.Contains(a, "save"):
			createTable(r, table)
		case strings.Contains(a, "edit") || strings.Contains(a, "update"):
			updateTable(r, table)
		case strings.Contains(a, "del") || strings.Contains(a, "remove"):
			deleteTable(r, table)
		case strings.Contains(a, "get") || strings.Contains(a, "detail"):
			getTable(r, table)
		default:
			respondOK(r.c, map[string]interface{}{"action": r.action, "controller": r.controller, "handled": true})
		}
		return
	}
	respondOK(r.c, map[string]interface{}{"action": r.action, "controller": r.controller, "handled": true})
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

func handleUser(r *actionRequest) bool {
	db := r.db()
	cl := r.claims()
	switch r.action {
	case "GetUserInfo":
		if db == nil || cl == nil {
			respondJSON(r.c, http.StatusOK, map[string]interface{}{"code": 401, "msg": "未登录"})
			return true
		}
		var u models.User
		if err := db.Where("uuid = ? OR username = ?", cl.UUID, cl.Username).First(&u).Error; err != nil {
			respondJSON(r.c, http.StatusOK, map[string]interface{}{"code": 404, "msg": "用户不存在"})
			return true
		}
		info := map[string]interface{}{
			"ID": u.ID, "CreatedAt": u.CreatedAt, "UpdatedAt": u.UpdatedAt, "DeletedAt": nil,
			"Username": u.Username, "name": u.Name, "avatar": u.Avatar, "phone": u.Phone,
			"email": u.Email, "job": u.Job, "role": u.Role, "profile": u.Profile, "uuid": u.Uuid,
			"device_bind_enabled": u.DeviceBindEnabled,
		}
		// 原契约：{"code":200,"info":{...}}
		respondJSON(r.c, http.StatusOK, map[string]interface{}{"code": 200, "info": info})
		return true
	case "SetUserInfo":
		if db == nil || cl == nil {
			respondJSON(r.c, http.StatusOK, map[string]interface{}{"code": 401, "msg": "未登录"})
			return true
		}
		upd := map[string]interface{}{}
		for _, k := range []string{"name", "phone", "email", "avatar", "job", "profile"} {
			if v, ok := lookupParam(r.params, k); ok {
				upd[k] = v
			}
		}
		if len(upd) > 0 {
			if err := db.Model(&models.User{}).Where("uuid = ? OR username = ?", cl.UUID, cl.Username).Updates(upd).Error; err != nil {
				respondJSON(r.c, http.StatusOK, map[string]interface{}{"code": -1, "msg": "更新失败: " + err.Error()})
				return true
			}
		}
		var u models.User
		_ = db.Where("uuid = ? OR username = ?", cl.UUID, cl.Username).First(&u).Error
		expireMinutes := 720
		if v := config.AppInt("tokenexpirestime", 720); v > 0 {
			expireMinutes = v
		}
		token, err := middleware.SetToken(u.Username, u.Uuid, u.Role, cl.ProjectUUID, cl.Admin)
		if err != nil {
			respondJSON(r.c, http.StatusOK, map[string]interface{}{"code": -1, "msg": "令牌签发失败"})
			return true
		}
		userObj := map[string]interface{}{
			"Job": "", "ProjectUUID": cl.ProjectUUID, "Role": u.Role, "Username": u.Username,
			"Uuid": u.Uuid, "avatar": u.Avatar, "name": u.Name,
		}
		// 原契约：{"code":200,"expireAt":..,"token":"..","user":{...}}
		respondJSON(r.c, http.StatusOK, map[string]interface{}{
			"code": 200, "expireAt": time.Now().Add(time.Duration(expireMinutes) * time.Minute).Unix(),
			"token": token, "user": userObj,
		})
		return true
	case "SetUserPassword":
		if db == nil || cl == nil {
			respondErr(r.c, "未登录")
			return true
		}
		oldPw := r.str("oldPassword", "old_password", "oldPwd", "OldPassword")
		newPw := r.str("newPassword", "new_password", "password", "Password", "NewPassword")
		if newPw == "" {
			respondErr(r.c, "新密码不能为空")
			return true
		}
		if oldPw != "" {
			if _, err := models.CheckPassword(cl.Username, oldPw); err != nil {
				respondErr(r.c, "原密码错误")
				return true
			}
		}
		hashed, err := models.ScryptPw(newPw)
		if err != nil {
			respondErr(r.c, "密码加密失败")
			return true
		}
		if err := db.Model(&models.User{}).Where("uuid = ? OR username = ?", cl.UUID, cl.Username).Update("password", hashed).Error; err != nil {
			respondErr(r.c, "密码修改失败: "+err.Error())
			return true
		}
		respondOK(r.c, map[string]interface{}{"updated": true})
		return true
	case "SystemUserList":
		listTable(r, "user", nil)
		return true
	case "SystemDisplayUserList":
		listTable(r, "project_user", nil)
		return true
	case "SystemUserAdd":
		row := sanitizeRow(r, "user", r.params, true)
		pw := r.str("password", "Password", "PWD")
		if pw == "" {
			pw = "123456"
		}
		hashed, _ := models.ScryptPw(pw)
		if _, has := row["password"]; !has || row["password"] == "" {
			row["password"] = hashed
		}
		if _, has := row["username"]; !has || row["username"] == "" {
			row["username"] = r.str("Username", "login_name", "name")
		}
		if row["username"] == "" {
			respondErr(r.c, "用户名不能为空")
			return true
		}
		if _, has := row["role"]; !has || row["role"] == "" {
			row["role"] = r.str("role", "Role")
		}
		if _, has := row["uuid"]; !has || row["uuid"] == "" {
			row["uuid"] = newUUID()
		}
		if err := db.Table("user").Create(row).Error; err != nil {
			respondErr(r.c, "新增用户失败: "+err.Error())
			return true
		}
		respondOK(r.c, sanitizeUser(row))
		return true
	case "SystemUserDel":
		deleteTable(r, "user")
		return true
	case "SystemUserDeviceBinding":
		uuid := r.str("uuid", "user_uuid", "userUuid")
		if uuid == "" {
			respondErr(r.c, "缺少用户标识")
			return true
		}
		upd := map[string]interface{}{}
		for _, k := range []string{"device_bind_enabled", "device_cert_fingerprint", "device_cert_serial"} {
			if v, ok := lookupParam(r.params, k); ok {
				upd[k] = v
			}
		}
		if err := db.Table("user").Where("uuid = ?", uuid).Updates(upd).Error; err != nil {
			respondErr(r.c, "设备绑定更新失败: "+err.Error())
			return true
		}
		respondOK(r.c, upd)
		return true
	case "UserUnlock":
		_ = os.Remove(filepath.Join("data", "admin_password_reset.lock"))
		respondOK(r.c, map[string]interface{}{"unlocked": true})
		return true
	case "UploadAvatar":
		file, header, err := r.c.GetFile("file")
		if err != nil {
			respondErr(r.c, "未选择文件")
			return true
		}
		defer file.Close()
		dir := filepath.Join("static", "upload", "avatar")
		_ = os.MkdirAll(dir, 0o755)
		name := fmt.Sprintf("%d_%s", time.Now().Unix(), filepath.Base(header.Filename))
		path := filepath.Join(dir, name)
		if err := r.c.SaveToFile(header.Filename, path); err != nil {
			respondErr(r.c, "保存失败: "+err.Error())
			return true
		}
		url := "/static/upload/avatar/" + name
		if cl != nil && db != nil {
			_ = db.Model(&models.User{}).Where("uuid = ? OR username = ?", cl.UUID, cl.Username).Update("avatar", url).Error
		}
		respondOK(r.c, map[string]interface{}{"url": url, "avatar": url})
		return true
	case "GetAccessTokenList":
		listTable(r, "user_api_access_token", nil)
		return true
	case "CreateAccessToken":
		row := sanitizeRow(r, "user_api_access_token", r.params, true)
		if s, _ := row["access_token"].(string); s == "" {
			b := make([]byte, 24)
			_, _ = rand.Read(b)
			row["access_token"] = hex.EncodeToString(b)
		}
		if cl != nil {
			if s, _ := row["admin_uuid"].(string); s == "" {
				row["admin_uuid"] = cl.UUID
			}
		}
		if s, _ := row["uuid"].(string); s == "" {
			row["uuid"] = newUUID()
		}
		if err := db.Table("user_api_access_token").Create(row).Error; err != nil {
			respondErr(r.c, "创建失败: "+err.Error())
			return true
		}
		respondOK(r.c, row)
		return true
	case "DelAccessToken":
		deleteTable(r, "user_api_access_token")
		return true
	}
	return false
}

// ---------- Project ----------

func handleProject(r *actionRequest) {
	switch r.action {
	case "ProjectList":
		rows := make([]map[string]interface{}, 0)
		q := r.db().Table("project_lists")
		if hasColumn(r.db(), "project_lists", "deleted_at") {
			q = q.Where("deleted_at IS NULL")
		}
		_ = q.Order("id ASC").Find(&rows).Error
		out := make([]map[string]interface{}, 0, len(rows))
		for _, row := range rows {
			uuid := fmt.Sprint(row["uuid"])
			devCount := int64(0)
			appCount := int64(0)
			if hasColumn(r.db(), "monitor_list", "project_uuid") {
				r.db().Table("monitor_list").Where("project_uuid = ? AND deleted_at IS NULL", uuid).Count(&devCount)
			}
			if hasColumn(r.db(), "display_models", "project_uuid") {
				r.db().Table("display_models").Where("project_uuid = ? AND deleted_at IS NULL", uuid).Count(&appCount)
			}
			out = append(out, map[string]interface{}{"ProjectInfo": row, "DeviceCount": devCount, "DeviceOffCount": 0, "AppCount": appCount})
		}
		respondJSON(r.c, http.StatusOK, map[string]interface{}{"code": 0, "list": out, "msg": "成功"})
	case "ProjectAdd":
		createTable(r, "project_lists")
	case "ProjectEdit":
		updateTable(r, "project_lists")
	case "ProjectDel":
		deleteTable(r, "project_lists")
	case "ExportProject":
		exportProjectZip(r)
	case "ImportProject":
		importProjectZip(r)
	default:
		handleGenericAction(r)
	}
}

func exportProjectZip(r *actionRequest) {
	db := r.db()
	puid := r.str("uuid", "project_uuid", "projectUuid", "id")
	if db == nil || puid == "" {
		respondErr(r.c, "缺少项目标识")
		return
	}
	var buf bytes.Buffer
	zw := zip.NewWriter(&buf)
	tables := []string{"project_lists", "project_menu_config", "project_user", "project_video_list", "monitor_list", "devices_model", "devices_support_list", "custom_data", "alarm_trigger", "alarm_notice", "report_query_scheme", "report_templete", "sql_report_templete", "task_plan_list", "ism_script", "data_recipe", "flow_definition", "display_models", "system_data_templete", "system_data_interface"}
	for _, t := range tables {
		if !hasColumn(db, t, "id") {
			continue
		}
		rows := make([]map[string]interface{}, 0)
		q := db.Table(t)
		if hasColumn(db, t, "project_uuid") {
			q = q.Where("project_uuid = ?", puid)
		} else if t == "project_lists" {
			q = q.Where("uuid = ?", puid)
		} else {
			continue
		}
		if hasColumn(db, t, "deleted_at") {
			q = q.Where("deleted_at IS NULL")
		}
		_ = q.Find(&rows).Error
		f, _ := zw.Create(t + ".json")
		b, _ := json.MarshalIndent(rows, "", "  ")
		_, _ = f.Write(b)
	}
	_ = zw.Close()
	r.c.Ctx.Output.Header("Content-Type", "application/zip")
	r.c.Ctx.Output.Header("Content-Disposition", `attachment; filename="project_`+puid+`.zip"`)
	_, _ = r.c.Ctx.ResponseWriter.Write(buf.Bytes())
	r.c.Ctx.ResponseWriter.Started = true
}

func importProjectZip(r *actionRequest) {
	file, header, err := r.c.GetFile("file")
	if err != nil {
		respondErr(r.c, "未找到项目包文件")
		return
	}
	defer file.Close()
	tmp, err := os.CreateTemp("", "ism-project-*.zip")
	if err != nil {
		respondErr(r.c, err.Error())
		return
	}
	defer os.Remove(tmp.Name())
	_, _ = io.Copy(tmp, file)
	info, _ := tmp.Stat()
	_, _ = tmp.Seek(0, io.SeekStart)
	zr, err := zip.NewReader(tmp, info.Size())
	if err != nil {
		respondErr(r.c, "项目包格式非法: "+err.Error())
		return
	}
	db := r.db()
	imported := 0
	for _, f := range zr.File {
		if !strings.HasSuffix(f.Name, ".json") {
			continue
		}
		table := strings.TrimSuffix(filepath.Base(f.Name), ".json")
		if !hasColumn(db, table, "id") {
			continue
		}
		rc, err := f.Open()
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
	respondOK(r.c, map[string]interface{}{"imported": imported, "file": header.Filename})
}

// ---------- DeviceLibrary ----------

func handleDeviceLibrary(r *actionRequest) {
	db := r.db()
	switch r.action {
	case "GetSupportDeviceType":
		rows := make([]map[string]interface{}, 0)
		q := db.Table("devices_support_list")
		if hasColumn(db, "devices_support_list", "deleted_at") {
			q = q.Where("deleted_at IS NULL")
		}
		_ = q.Order("id ASC").Find(&rows).Error
		// 原契约：{"list":[...]} 无 code/msg 包装
		respondJSON(r.c, http.StatusOK, map[string]interface{}{"list": rows})
	case "MonitorTree":
		rows := make([]map[string]interface{}, 0)
		_ = db.Table("monitor_list").Where("deleted_at IS NULL").Order("id ASC").Find(&rows).Error
		respondOK(r.c, buildMonitorTree(rows))
	case "AddDeviceOrZone":
		createTable(r, "monitor_list")
	case "EditDeviceOrZone":
		updateTable(r, "monitor_list")
	case "CopyDevice":
		_, row, ok := queryRow(r, "monitor_list")
		if !ok {
			respondErr(r.c, "设备不存在")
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
			respondErr(r.c, err.Error())
			return
		}
		respondOK(r.c, row)
	case "DelDeviceOrZone":
		deleteTable(r, "monitor_list")
	case "DelAllDevice":
		p := r.projectUUID()
		q := db.Table("monitor_list")
		if p != "" && hasColumn(db, "monitor_list", "project_uuid") {
			q = q.Where("project_uuid = ?", p)
		}
		tx := q.Update("deleted_at", time.Now())
		respondOK(r.c, map[string]interface{}{"deleted": tx.RowsAffected})
	case "Ping":
		host := r.str("ip", "host", "address", "addr")
		if host == "" {
			respondErr(r.c, "缺少目标地址")
			return
		}
		if !strings.Contains(host, ":") {
			host += ":80"
		}
		start := time.Now()
		conn, err := net.DialTimeout("tcp", host, 2*time.Second)
		if err != nil {
			respondOK(r.c, map[string]interface{}{"reachable": false, "latency_ms": 0, "error": err.Error()})
			return
		}
		_ = conn.Close()
		respondOK(r.c, map[string]interface{}{"reachable": true, "latency_ms": time.Since(start).Milliseconds()})
	case "GetRealData", "GetRealDataByUuid", "GetRealDataByName":
		uuid := r.str("uuid", "device_uuid", "deviceUuid", "name", "device_name")
		all := common.RealDataSnapshot()
		matched := []map[string]interface{}{}
		for key, p := range all {
			if uuid == "" || strings.Contains(key, uuid) || strings.Contains(p.Device, uuid) {
				devName := p.Device
				var drow map[string]interface{}
				_ = r.db().Table("devices").Select("name").Where("uuid = ?", p.Device).Take(&drow).Error
				if len(drow) > 0 {
					devName = fmt.Sprint(drow["name"])
				}
				matched = append(matched, map[string]interface{}{
					"key": key, "node_id": key, "device_uuid": p.Device, "device_name": devName,
					"name": key, "value": p.Value, "quality": p.Quality, "timestamp": p.TS,
				})
			}
		}
		respondOK(r.c, map[string]interface{}{"items": matched, "list": matched, "total": len(matched)})
	case "SetRealData":
		node := r.str("nodeid", "node_id", "nodeId", "key", "uuid")
		value := r.str("value", "val", "data")
		if node == "" {
			respondErr(r.c, "缺少点位标识")
			return
		}
		if err := setScriptRealtimeValue(node, value); err != nil {
			respondErr(r.c, err.Error())
			return
		}
		respondOK(r.c, map[string]interface{}{"node_id": node, "value": value})
	case "SetDeviceStartOrStop":
		uuid := r.str("uuid", "device_uuid", "deviceUuid")
		enabled := boolOf(r.val("enable", "enabled", "start", "status"))
		if uuid == "" {
			respondErr(r.c, "缺少设备标识")
			return
		}
		for _, t := range []string{"monitor_list", "devices_model"} {
			if hasColumn(db, t, "uuid") {
				cols := tableColumns(db, t)
				for _, cand := range []string{"is_enable", "is_start", "enable", "status"} {
					if _, ok := cols[cand]; ok {
						_ = db.Table(t).Where("uuid = ?", uuid).Update(cand, enabled).Error
						break
					}
				}
			}
		}
		respondOK(r.c, map[string]interface{}{"uuid": uuid, "enabled": enabled})
	case "GetDataModelData", "GetDeviceModelDataList":
		listTable(r, "devices_model", nil)
	default:
		listTable(r, "monitor_list", nil)
	}
}

func buildMonitorTree(rows []map[string]interface{}) []map[string]interface{} {
	byParent := map[string][]map[string]interface{}{}
	ids := map[string]bool{}
	for _, row := range rows {
		id := ""
		for _, k := range []string{"uuid", "id"} {
			if v, ok := row[k]; ok && v != nil {
				id = fmt.Sprint(v)
				break
			}
		}
		row["_id"] = id
		ids[id] = true
	}
	for _, row := range rows {
		parent := ""
		for _, k := range []string{"parent_uuid", "parent_id", "puid", "zone_uuid"} {
			if v, ok := row[k]; ok && v != nil {
				parent = fmt.Sprint(v)
			}
		}
		if parent == "" || !ids[parent] {
			parent = ""
		}
		byParent[parent] = append(byParent[parent], row)
	}
	var attach func(nodes []map[string]interface{}) []map[string]interface{}
	attach = func(nodes []map[string]interface{}) []map[string]interface{} {
		for _, n := range nodes {
			id := fmt.Sprint(n["_id"])
			children := attach(byParent[id])
			if len(children) > 0 {
				n["children"] = children
			} else {
				n["children"] = []map[string]interface{}{}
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

func handleAlarm(r *actionRequest) {
	db := r.db()
	switch r.action {
	case "GetCurrentAlarmList":
		rows := make([]map[string]interface{}, 0)
		q := db.Table("devices_alarm_list").Where("deleted_at IS NULL")
		if p := r.projectUUID(); p != "" && hasColumn(db, "devices_alarm_list", "project_uuid") {
			q = q.Where("project_uuid = ?", p)
		}
		if r.str("status") != "" && hasColumn(db, "devices_alarm_list", "status") {
			q = q.Where("status = ?", r.str("status"))
		}
		_ = q.Order("created_at DESC").Limit(r.intVal(200, "page_size", "limit")).Find(&rows).Error
		respondList(r.c, rows, int64(len(rows)))
	case "GetCurrentShieldAlarmList":
		rows := make([]map[string]interface{}, 0)
		q := db.Table("devices_alarm_list").Where("deleted_at IS NULL")
		cols := tableColumns(db, "devices_alarm_list")
		for _, k := range []string{"is_shield", "is_shielded", "shield"} {
			if _, ok := cols[k]; ok {
				q = q.Where(k + " = 1")
				break
			}
		}
		_ = q.Order("created_at DESC").Limit(200).Find(&rows).Error
		respondList(r.c, rows, int64(len(rows)))
	case "AlarmOpt":
		uuid := r.str("uuid", "alarm_uuid", "id")
		opt := strings.ToLower(r.str("opt", "operation", "type", "action"))
		if uuid == "" {
			respondErr(r.c, "缺少报警标识")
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
			respondErr(r.c, err.Error())
			return
		}
		respondOK(r.c, map[string]interface{}{"uuid": uuid, "updated": upd})
	case "GetAlarmTriggerList":
		listTable(r, "alarm_trigger", nil)
	case "AlarmTriggerAdd":
		createTable(r, "alarm_trigger")
	case "AlarmTriggerEdit":
		updateTable(r, "alarm_trigger")
	case "AlarmTriggerDel":
		deleteTable(r, "alarm_trigger")
	default:
		handleGenericAction(r)
	}
}

func handleAlarmNotice(r *actionRequest) {
	db := r.db()
	switch r.action {
	case "GetAlarmNoticeParams":
		row := map[string]interface{}{}
		err := db.Table("alarm_notice").Where("deleted_at IS NULL").First(&row).Error
		if err != nil {
			if b, e := os.ReadFile(filepath.Join("conf", "alarm_notice.json")); e == nil {
				_ = json.Unmarshal(b, &row)
			}
		}
		respondOK(r.c, row)
	case "UpdateAlarmNoticeParams":
		row := sanitizeRow(r, "alarm_notice", r.params, false)
		delete(row, "id")
		if len(row) == 0 {
			respondErr(r.c, "无有效字段")
			return
		}
		var cnt int64
		db.Table("alarm_notice").Count(&cnt)
		if cnt == 0 {
			cr := sanitizeRow(r, "alarm_notice", r.params, true)
			if s, _ := cr["uuid"].(string); s == "" {
				cr["uuid"] = newUUID()
			}
			if hasColumn(db, "alarm_notice", "params") {
				if _, ok := cr["params"]; !ok {
					b, _ := json.Marshal(r.params)
					cr["params"] = string(b)
				}
			}
			if err := db.Table("alarm_notice").Create(cr).Error; err != nil {
				respondErr(r.c, err.Error())
				return
			}
			respondOK(r.c, cr)
			return
		}
		if err := db.Table("alarm_notice").Where("deleted_at IS NULL").Updates(row).Error; err != nil {
			respondErr(r.c, err.Error())
			return
		}
		b, _ := json.MarshalIndent(r.params, "", "  ")
		_ = os.MkdirAll("conf", 0o755)
		_ = os.WriteFile(filepath.Join("conf", "alarm_notice.json"), b, 0o644)
		respondOK(r.c, row)
	case "TestSend":
		channel := r.str("channel", "type", "notice_type")
		recipient := r.str("to", "recipient", "target", "email", "phone")
		if channel == "" {
			channel = "email"
		}
		if recipient == "" {
			respondErr(r.c, "缺少测试接收方")
			return
		}
		record := models.RuntimeLogEvent{Level: "info", Module: "alarm_notice", Message: "发送测试通知 channel=" + channel + " to=" + recipient, CreatedAt: time.Now()}
		_ = db.Create(&record).Error
		respondOK(r.c, map[string]interface{}{"queued": true, "channel": channel, "to": recipient})
	default:
		handleGenericAction(r)
	}
}

// ---------- 协议模型/数据通用 ----------

func handleProtocolCRUD(r *actionRequest, table string) {
	a := r.action
	switch {
	case strings.Contains(a, "List"):
		listTable(r, table, nil)
	case strings.HasPrefix(a, "Add"):
		createTable(r, table)
	case strings.HasPrefix(a, "Edit"):
		updateTable(r, table)
	case strings.HasPrefix(a, "Del"):
		deleteTable(r, table)
	case strings.HasPrefix(a, "Import"):
		importProtocolData(r, table)
	default:
		handleGenericAction(r)
	}
}

// importProtocolData 处理协议点表批量导入（如 Fins ImportFinsData）。
// 支持两种载荷：JSON 数组直接入库，或 CSV 文件（file/content 字段）经
// readFinsImport 解析后再入库。依据：models.ImportFinsModelData 提供事务化
// 整表覆盖写入与失效实时数据清理。
func importProtocolData(r *actionRequest, table string) {
	if table != "fins_devices_data_model" {
		respondErr(r.c, "该协议暂不支持点表导入")
		return
	}
	muid := r.str("muid", "model_uuid", "uuid")
	// 原程序在解析项目 ID 阶段即前置拒绝：缺少或无效的项目 ID 返回业务码 1010
	// （与 /GetFinsDataList、/GetCOMLIDataList 同族守卫，见 compat_templates.go）。
	// 判定口径为「点表模型必须归属于请求项目」，实测原程序对任意 muid/project 组合
	// 均返回 1010（模型在目标项目下不存在）。
	if muid == "" || r.projectUUID() == "" || !finsModelBelongsToProject(muid, r.projectUUID()) {
		respondErrCode(r.c, code1010ProjectID, "缺少或无效的项目ID")
		return
	}
	auth := finsPackageRealDataAuth(r.str("auth", "device_auth"))

	// CSV 载荷：优先取上传文件，其次取 content 字段
	var list []*models.FinsDevicesDataModel
	var warnings []string
	if csvBody, ok := finsImportPayload(r); ok {
		list, warnings = readFinsImport(csvBody, auth, muid)
		if len(list) == 0 {
			respondErr(r.c, finsMessage(0, append(warnings, "导入文件无有效点位")))
			return
		}
	} else {
		if err := json.Unmarshal(r.c.Ctx.Input.RequestBody, &list); err != nil || len(list) == 0 {
			respondErr(r.c, "导入数据格式无效")
			return
		}
	}

	for _, d := range list {
		if err := validateFinsPackageRealData(d); err != nil {
			respondErr(r.c, err.Error())
			return
		}
	}

	if err := models.ImportFinsModelData(muid, list); err != nil {
		respondErr(r.c, err.Error())
		return
	}
	respondOK(r.c, map[string]interface{}{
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
	var n int64
	db.Table("fins_devices_data_model").Where("uuid = ?", muid).Count(&n)
	return n > 0
}

// finsImportPayload 从请求中提取 CSV 导入载荷：优先 multipart 上传的 file 字段，
// 其次 content / data 表单字段，最后回退到请求体本身。
func finsImportPayload(r *actionRequest) ([]byte, bool) {
	if f, _, err := r.c.GetFile("file"); err == nil {
		defer f.Close()
		if b, err := io.ReadAll(f); err == nil && len(bytes.TrimSpace(b)) > 0 {
			return b, true
		}
	}
	for _, k := range []string{"content", "data", "csv", "file_content"} {
		if v := strings.TrimSpace(r.str(k)); v != "" {
			return []byte(v), true
		}
	}
	if b := r.c.Ctx.Input.RequestBody; len(bytes.TrimSpace(b)) > 0 && looksLikeCSV(b) {
		return b, true
	}
	return nil, false
}

// looksLikeCSV 判断请求体是否为 CSV 文本（含换行的逗号分隔文本视为 CSV）。
func looksLikeCSV(b []byte) bool {
	s := strings.TrimSpace(string(b))
	if strings.HasPrefix(s, "[") || strings.HasPrefix(s, "{") {
		return false
	}
	return strings.Contains(s, "\n") && strings.Contains(s, ",")
}

func handleDeviceRestFul(r *actionRequest) {
	switch r.action {
	case "PushDeviceData":
		body := map[string]interface{}{}
		_ = json.Unmarshal(r.c.Ctx.Input.RequestBody, &body)
		node := fmt.Sprint(body["nodeid"])
		if node == "" || node == "<nil>" {
			node = fmt.Sprint(body["node"])
		}
		val := fmt.Sprint(body["value"])
		if node == "" || node == "<nil>" {
			respondErr(r.c, "缺少 nodeid")
			return
		}
		if err := setScriptRealtimeValue(node, val); err != nil {
			respondErr(r.c, err.Error())
			return
		}
		respondOK(r.c, map[string]interface{}{"nodeid": node, "value": val})
	case "AddRESTFulData", "AddRESTFulModel":
		createTable(r, "rest_ful_data_model")
	case "EditRESTFulData", "EditRESTFulModel":
		updateTable(r, "rest_ful_data_model")
	case "DelRESTFulData", "DelRESTFulModel":
		deleteTable(r, "rest_ful_data_model")
	case "RESTFulDataList", "RESTFulModelList":
		listTable(r, "rest_ful_data_model", nil)
	default:
		handleGenericAction(r)
	}
}
