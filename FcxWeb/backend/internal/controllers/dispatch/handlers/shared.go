package handlers

import (
	"crypto/rand"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"time"

	dispatch "fcxweb/backend/internal/controllers/dispatch"
	"fcxweb/backend/internal/middleware"
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/native"
	"fcxweb/backend/internal/service"
	fcxwebscript "fcxweb/backend/internal/task/fcxwebscript"
)

// tableColumns 表结构列映射委托 service（Task 6 数据访问收口，语义一致）。
func tableColumns(db *service.DispatchDB, table string) map[string]string {
	if db == nil {
		return map[string]string{}
	}
	return service.TableColumns(table)
}

var protectedGenericTables = map[string]bool{
	"user": true, "project_user": true, "roles_list": true,
	"user_api_access_token": true, "user_sessions": true, "auth_audit_logs": true,
	"sqlite_sequence": true, "system_params": true, "system_config": true,
}

// isProtectedTable 认证/敏感表禁止通过通用 CRUD 直接读写。
func isProtectedTable(table string) bool {
	return protectedGenericTables[strings.ToLower(strings.TrimSpace(table))]
}

func rejectProtectedTable(currentActionRequest *dispatch.Request, table string) bool {
	if isProtectedTable(table) {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusForbidden, map[string]interface{}{"status": 403, "msg": "该数据表禁止通过通用接口访问"})
		return true
	}
	return false
}

// currentClaims 返回鉴权声明（请求上下文已由统一过滤器挂载）。
func currentClaims(currentActionRequest *dispatch.Request) *middleware.MyClaims {
	return currentActionRequest.Claims()
}

// canAccessProjectRow 非管理员必须携带当前项目且记录属于当前项目；管理员跨项目放行。
func canAccessProjectRow(currentActionRequest *dispatch.Request, row map[string]interface{}, table string) bool {
	cl := currentClaims(currentActionRequest)
	if cl == nil {
		return false
	}
	if cl.Admin {
		return true
	}
	cols := tableColumns(currentActionRequest.DB(), table)
	if _, has := cols["project_uuid"]; !has {
		return true
	}
	req := strings.TrimSpace(currentActionRequest.ProjectUUID())
	if req == "" {
		return false
	}
	if cl.ProjectUUID != "" && cl.ProjectUUID != req {
		return false
	}
	rowProject := fmt.Sprint(row["project_uuid"])
	return rowProject == req
}

func sanitizeOutputRow(row map[string]interface{}) map[string]interface{} {
	for k := range row {
		switch strings.ToLower(k) {
		case "password", "token_hash", "access_token", "device_cert_fingerprint", "device_cert_serial", "device_cert_expires_at", "secret", "auth_secret_key":
			delete(row, k)
		}
	}
	return row
}

func hasColumn(db *service.DispatchDB, table, col string) bool {
	return service.HasColumn(table, col)
}

func int64Of(rawFieldValue interface{}) int64 {
	return service.Int64(rawFieldValue)
}

func boolOf(rawFieldValue interface{}, _ bool) bool {
	return service.Bool(rawFieldValue)
}

// listTable 通用分页列表：自动处理 project_uuid、搜索、排序与软删除。
func listTable(currentActionRequest *dispatch.Request, table string, extra map[string]interface{}) {
	if rejectProtectedTable(currentActionRequest, table) {
		return
	}
	db := currentActionRequest.DB()
	if db == nil {
		dispatch.RespondErr(currentActionRequest.Controller, "数据库未初始化")
		return
	}
	cols := tableColumns(db, table)
	if len(cols) == 0 {
		dispatch.RespondErr(currentActionRequest.Controller, "数据表不存在: "+table)
		return
	}
	tableValue := db.From(table)
	if _, ok := cols["deleted_at"]; ok {
		tableValue = tableValue.Filter("deleted_at IS NULL")
	}
	if _, ok := cols["project_uuid"]; ok {
		cl := currentClaims(currentActionRequest)
		reqProject := strings.TrimSpace(currentActionRequest.ProjectUUID())
		if cl != nil && !cl.Admin {
			if reqProject == "" || (cl.ProjectUUID != "" && cl.ProjectUUID != reqProject) {
				dispatch.RespondJSON(currentActionRequest.Controller, http.StatusForbidden, map[string]interface{}{"status": 403, "msg": "缺少有效项目上下文"})
				return
			}
			tableValue = tableValue.Filter("project_uuid = ?", reqProject)
		} else if reqProject != "" {
			tableValue = tableValue.Filter("project_uuid = ?", reqProject)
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
		if nextTableValue := currentActionRequest.Str(keys...); nextTableValue != "" {
			tableValue = tableValue.Filter(col+" = ?", nextTableValue)
		}
	}
	listQuery := currentActionRequest.ListQuery()
	search := listQuery.Search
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
	page := listQuery.Page
	size := listQuery.PageSize
	order := "rowid DESC"
	if _, ok := cols["id"]; ok {
		order = "id DESC"
	}
	if _, ok := cols["created_at"]; ok {
		order = "created_at DESC"
	}
	tableRows := make([]map[string]interface{}, 0)
	if err := tableValue.Sort(order).Skip((page - 1) * size).LimitN(size).All(&tableRows).Error; err != nil {
		dispatch.RespondErr(currentActionRequest.Controller, "查询失败: "+err.Error())
		return
	}
	for i := range tableRows {
		tableRows[i] = sanitizeOutputRow(tableRows[i])
	}
	dispatch.RespondJSON(currentActionRequest.Controller, 200, map[string]interface{}{
		"code": 1000, "msg": "ok", "total": total,
		"data": map[string]interface{}{
			"items": tableRows, "list": tableRows, "rows": tableRows, "total": total, "page": page, "page_size": size,
		},
	})
}

// sanitizeRow 仅保留真实列，并处理大小写别名与默认 uuid/timestamps/project。
func sanitizeRow(currentActionRequest *dispatch.Request, table string, raw map[string]interface{}, creating bool) map[string]interface{} {
	db := currentActionRequest.DB()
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
				if observedText, _ := out[actual].(string); strings.TrimSpace(observedText) == "" {
					out[actual] = newUUID()
				}
			}
		}
		if actual, ok := cols["project_uuid"]; ok {
			cl := currentClaims(currentActionRequest)
			reqProject := strings.TrimSpace(currentActionRequest.ProjectUUID())
			if cl != nil && !cl.Admin {
				out[actual] = reqProject
			} else if previousText, _ := out[actual].(string); strings.TrimSpace(previousText) == "" && reqProject != "" {
				out[actual] = reqProject
			}
		}
		if actual, ok := cols["owner_uuid"]; ok {
			if nextText, _ := out[actual].(string); strings.TrimSpace(nextText) == "" {
				out[actual] = currentActionRequest.UserUUID()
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
func queryRow(currentActionRequest *dispatch.Request, table string) (*dispatch.Request, map[string]interface{}, bool) {
	db := currentActionRequest.DB()
	if db == nil {
		return currentActionRequest, nil, false
	}
	cols := tableColumns(db, table)
	var queryText string
	for _, currentQueryText := range []string{"uuid", "Uuid", "id", "ID", "muid", "suid"} {
		if rawFieldValue := currentActionRequest.Str(currentQueryText); rawFieldValue != "" {
			queryText = rawFieldValue
			break
		}
	}
	if queryText == "" {
		return currentActionRequest, nil, false
	}
	queryBuilder := db.From(table)
	if _, ok := cols["deleted_at"]; ok {
		queryBuilder = queryBuilder.Filter("deleted_at IS NULL")
	}
	cl := currentClaims(currentActionRequest)
	if _, hasProject := cols["project_uuid"]; hasProject && cl != nil && !cl.Admin {
		reqProject := strings.TrimSpace(currentActionRequest.ProjectUUID())
		if reqProject == "" || (cl.ProjectUUID != "" && cl.ProjectUUID != reqProject) {
			return currentActionRequest, nil, false
		}
		queryBuilder = queryBuilder.Filter("project_uuid = ?", reqProject)
	}
	databaseRow := map[string]interface{}{}
	switch {
	case cols["uuid"] != "":
		queryBuilder = queryBuilder.Filter("uuid = ?", queryText)
	case cols["recipe_uuid"] != "":
		queryBuilder = queryBuilder.Filter("recipe_uuid = ?", queryText)
	case cols["flow_uuid"] != "":
		queryBuilder = queryBuilder.Filter("flow_uuid = ?", queryText)
	case cols["script_uuid"] != "":
		queryBuilder = queryBuilder.Filter("script_uuid = ?", queryText)
	case cols["task_uuid"] != "":
		queryBuilder = queryBuilder.Filter("task_uuid = ?", queryText)
	case cols["templete_uuid"] != "":
		queryBuilder = queryBuilder.Filter("templete_uuid = ?", queryText)
	case cols["interface_uuid"] != "":
		queryBuilder = queryBuilder.Filter("interface_uuid = ?", queryText)
	case cols["muid"] != "":
		queryBuilder = queryBuilder.Filter("muid = ?", queryText)
	default:
		queryBuilder = queryBuilder.Filter("id = ?", queryText)
	}
	if err := queryBuilder.FirstOne(&databaseRow).Error; err != nil {
		return currentActionRequest, nil, false
	}
	return currentActionRequest, databaseRow, true
}

func getTable(currentActionRequest *dispatch.Request, table string) {
	if rejectProtectedTable(currentActionRequest, table) {
		return
	}
	_, tableRow, operationOK := queryRow(currentActionRequest, table)
	if !operationOK {
		dispatch.RespondErr(currentActionRequest.Controller, "记录不存在")
		return
	}
	dispatch.RespondOK(currentActionRequest.Controller, sanitizeOutputRow(tableRow))
}

// resolveWriteProject 校验并解析写入项目：显式传入项目必须属于当前用户；禁止缺失或跨项目写入。
func resolveWriteProject(currentActionRequest *dispatch.Request, table string) (string, bool) {
	cols := tableColumns(currentActionRequest.DB(), table)
	if _, hasProject := cols["project_uuid"]; !hasProject {
		return "", true
	}
	cl := currentClaims(currentActionRequest)
	if cl == nil {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusUnauthorized, map[string]interface{}{"status": 401, "code": 401, "msg": "未登录或会话已失效"})
		return "", false
	}
	explicit := currentActionRequest.Str("project_uuid", "projectUuid", "ProjectUUID", "projectid", "project_id")
	reqProject := strings.TrimSpace(currentActionRequest.ProjectUUID())
	target := reqProject
	if explicit != "" {
		if reqProject != "" && explicit != reqProject && !cl.Admin {
			dispatch.RespondJSON(currentActionRequest.Controller, http.StatusForbidden, map[string]interface{}{"status": 403, "code": 403, "msg": "请求项目与当前项目不一致"})
			return "", false
		}
		if cl.ProjectUUID != "" && explicit != cl.ProjectUUID && !cl.Admin {
			dispatch.RespondJSON(currentActionRequest.Controller, http.StatusForbidden, map[string]interface{}{"status": 403, "code": 403, "msg": "无权写入其他项目数据"})
			return "", false
		}
		if !service.UserCanAccessProject(cl.UUID, explicit, cl.Admin) {
			dispatch.RespondJSON(currentActionRequest.Controller, http.StatusForbidden, map[string]interface{}{"status": 403, "code": 403, "msg": "无权写入其他项目数据"})
			return "", false
		}
		target = explicit
	}
	if target == "" {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusBadRequest, map[string]interface{}{"status": 400, "code": 400, "msg": "缺少项目ID"})
		return "", false
	}
	if cl.ProjectUUID != "" && target != cl.ProjectUUID && !cl.Admin {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusForbidden, map[string]interface{}{"status": 403, "code": 403, "msg": "无权写入其他项目数据"})
		return "", false
	}
	if !cl.Admin && !service.UserCanAccessProject(cl.UUID, target, false) {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusForbidden, map[string]interface{}{"status": 403, "code": 403, "msg": "无权写入该项目数据"})
		return "", false
	}
	currentActionRequest.Params["project_uuid"] = target
	return target, true
}

func createTable(currentActionRequest *dispatch.Request, table string) {
	if rejectProtectedTable(currentActionRequest, table) {
		return
	}
	if currentActionRequest.DB() == nil {
		dispatch.RespondErr(currentActionRequest.Controller, "数据库未初始化")
		return
	}
	if _, ok := resolveWriteProject(currentActionRequest, table); !ok {
		return
	}
	tableRow := sanitizeRow(currentActionRequest, table, currentActionRequest.Params, true)
	if err := currentActionRequest.DB().From(table).Insert(tableRow).Error; err != nil {
		dispatch.RespondErr(currentActionRequest.Controller, "创建失败: "+err.Error())
		return
	}
	dispatch.RespondOK(currentActionRequest.Controller, tableRow)
}

func updateTable(currentActionRequest *dispatch.Request, table string) {
	if rejectProtectedTable(currentActionRequest, table) {
		return
	}
	if currentActionRequest.DB() == nil {
		dispatch.RespondErr(currentActionRequest.Controller, "数据库未初始化")
		return
	}
	_, existing, operationOK := queryRow(currentActionRequest, table)
	if !operationOK {
		dispatch.RespondErr(currentActionRequest.Controller, "记录不存在")
		return
	}
	tableRow := sanitizeRow(currentActionRequest, table, currentActionRequest.Params, false)
	if len(tableRow) == 0 {
		dispatch.RespondErr(currentActionRequest.Controller, "无有效更新字段")
		return
	}
	tableValue := currentActionRequest.DB().From(table)
	if _, has := existing["uuid"]; has {
		tableValue = tableValue.Filter("uuid = ?", existing["uuid"])
	} else if _, has := existing["id"]; has {
		tableValue = tableValue.Filter("id = ?", existing["id"])
	} else {
		dispatch.RespondErr(currentActionRequest.Controller, "记录无主键")
		return
	}
	if err := tableValue.Modify(tableRow).Error; err != nil {
		dispatch.RespondErr(currentActionRequest.Controller, "更新失败: "+err.Error())
		return
	}
	_, updated, _ := queryRow(currentActionRequest, table)
	dispatch.RespondOK(currentActionRequest.Controller, sanitizeOutputRow(updated))
}

func deleteTable(currentActionRequest *dispatch.Request, table string) {
	if rejectProtectedTable(currentActionRequest, table) {
		return
	}
	db := currentActionRequest.DB()
	if db == nil {
		dispatch.RespondErr(currentActionRequest.Controller, "数据库未初始化")
		return
	}
	rawIDs := []string{}
	for _, tableKey := range []string{"uuid", "uuids", "uuid_list", "ids", "id_list", "IDList"} {
		if tableValue, ok := dispatch.LookupParam(currentActionRequest.Params, tableKey); ok {
			if valueList, ok := tableValue.([]interface{}); ok {
				for _, it := range valueList {
					rawIDs = append(rawIDs, fmt.Sprint(it))
				}
			} else if text := fmt.Sprint(tableValue); strings.TrimSpace(text) != "" {
				for _, part := range strings.Split(text, ",") {
					if observedText := strings.TrimSpace(part); observedText != "" {
						rawIDs = append(rawIDs, observedText)
					}
				}
			}
		}
	}
	if len(rawIDs) == 0 {
		dispatch.RespondErr(currentActionRequest.Controller, "缺少删除标识")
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
	cl := currentClaims(currentActionRequest)
	for _, recordID := range rawIDs {
		currentTableValue := db.From(table)
		if _, hasProject := cols["project_uuid"]; hasProject && cl != nil && !cl.Admin {
			reqProject := strings.TrimSpace(currentActionRequest.ProjectUUID())
			if reqProject == "" || (cl.ProjectUUID != "" && cl.ProjectUUID != reqProject) {
				dispatch.RespondJSON(currentActionRequest.Controller, http.StatusForbidden, map[string]interface{}{"status": 403, "msg": "无权操作其他项目数据"})
				return
			}
			currentTableValue = currentTableValue.Filter("project_uuid = ?", reqProject)
		}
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
	dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"deleted": affected})
}

// replaceOrCreateByUUID 在表中按 uuid 新建或更新一条记录。
func replaceOrCreateByUUID(currentActionRequest *dispatch.Request, table string, uuidCols ...string) map[string]interface{} {
	if rejectProtectedTable(currentActionRequest, table) {
		return nil
	}
	db := currentActionRequest.DB()
	if _, ok := resolveWriteProject(currentActionRequest, table); !ok {
		return nil
	}
	uuidRow := sanitizeRow(currentActionRequest, table, currentActionRequest.Params, false)
	uuidCol := "uuid"
	if len(uuidCols) > 0 {
		uuidCol = uuidCols[0]
	}
	uuidKey := currentActionRequest.Str(uuidCol, "uuid", "id")
	if uuidKey != "" && hasColumn(db, table, uuidCol) {
		uuidRow[uuidCol] = uuidKey
		var existing map[string]interface{}
		if err := db.From(table).Filter(uuidCol+" = ?", uuidKey).One(&existing).Error; err == nil {
			if !canAccessProjectRow(currentActionRequest, existing, table) {
				dispatch.RespondJSON(currentActionRequest.Controller, http.StatusForbidden, map[string]interface{}{"status": 403, "msg": "无权修改其他项目数据"})
				return nil
			}
			if hasColumn(db, table, "updated_at") {
				uuidRow["updated_at"] = time.Now()
			}
			_ = db.From(table).Filter(uuidCol+" = ?", uuidKey).Modify(uuidRow).Error
			var out map[string]interface{}
			_ = db.From(table).Filter(uuidCol+" = ?", uuidKey).One(&out).Error
			dispatch.RespondOK(currentActionRequest.Controller, sanitizeOutputRow(out))
			return out
		}
	}
	if uuidCol != "uuid" || currentActionRequest.Str("uuid") == "" {
		if hasColumn(db, table, uuidCol) && currentActionRequest.Str(uuidCol) == "" {
			uuidRow[uuidCol] = newUUID()
		}
	}
	if hasColumn(db, table, "project_uuid") {
		if resolved, ok := resolveWriteProject(currentActionRequest, table); ok {
			uuidRow["project_uuid"] = resolved
		} else {
			return nil
		}
	}
	if hasColumn(db, table, "created_at") {
		uuidRow["created_at"] = time.Now()
	}
	if hasColumn(db, table, "updated_at") {
		uuidRow["updated_at"] = time.Now()
	}
	if err := db.From(table).Insert(uuidRow).Error; err != nil {
		dispatch.RespondErr(currentActionRequest.Controller, err.Error())
		return nil
	}
	dispatch.RespondOK(currentActionRequest.Controller, uuidRow)
	return uuidRow
}

func deleteByUUID(currentActionRequest *dispatch.Request, table, col string) {
	if rejectProtectedTable(currentActionRequest, table) {
		return
	}
	recordID := currentActionRequest.Str(col, "uuid", "id")
	db := currentActionRequest.DB()
	if recordID == "" {
		dispatch.RespondErr(currentActionRequest.Controller, "缺少 "+col)
		return
	}
	uuidValue := db.From(table).Filter(col+" = ?", recordID)
	if hasColumn(db, table, "project_uuid") {
		cl := currentClaims(currentActionRequest)
		if cl != nil && !cl.Admin {
			reqProject := strings.TrimSpace(currentActionRequest.ProjectUUID())
			if reqProject == "" || (cl.ProjectUUID != "" && cl.ProjectUUID != reqProject) {
				dispatch.RespondJSON(currentActionRequest.Controller, http.StatusForbidden, map[string]interface{}{"status": 403, "msg": "无权删除其他项目数据"})
				return
			}
			uuidValue = uuidValue.Filter("project_uuid = ?", reqProject)
		}
	}
	if hasColumn(db, table, "deleted_at") {
		tx := uuidValue.Change("deleted_at", time.Now())
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"deleted": tx.RowsAffected})
		return
	}
	tx := uuidValue.Remove(nil)
	dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"deleted": tx.RowsAffected})
}

func readJSONFile(path string, def interface{}) interface{} {
	content, err := os.ReadFile(path)
	if err != nil {
		return def
	}
	var fileValue interface{}
	if err := json.Unmarshal(content, &fileValue); err != nil {
		return def
	}
	return fileValue
}

func writeJSONFile(path string, rawFieldValue interface{}) error {
	if err := os.MkdirAll(filepath.Dir(path), 0o755); err != nil {
		return err
	}
	writeBuffer, err := native.SonicMarshal(rawFieldValue)
	if err != nil {
		return err
	}
	return os.WriteFile(path, writeBuffer, 0o644)
}

// WriteSystemJournal 写系统级日志（journal_type=1 系统）
func WriteSystemJournal(operator, content string) {
	systemJournal := &models.SystemJournal{
		Content:     content,
		Time:        time.Now(),
		JournalType: 1,
		Operator:    operator,
		UserName:    operator,
	}
	_ = service.WriteJournalModel(systemJournal)
}

// newUUID 生成去横线 UUID v4。
func newUUID() string {
	uuidList := make([]byte, 16)
	if _, err := rand.Read(uuidList); err != nil {
		return fmt.Sprintf("%d", time.Now().UnixNano())
	}
	uuidList[6] = (uuidList[6] & 0x0f) | 0x40
	uuidList[8] = (uuidList[8] & 0x3f) | 0x80
	return hex.EncodeToString(uuidList)
}

var (
	// CallAIService 由 controllers 包在初始化时接线到真实 AI 模型调用。
	CallAIService = func(system, user string) (string, error) {
		return "", errors.New("AI 服务未初始化")
	}
	// LoadHelpSystemPrompt 由 controllers 包在初始化时接线到帮助提示词加载器。
	LoadHelpSystemPrompt = func() string { return SystemSkillPrompt("help") }
	// SystemSkillPrompt 返回内置技能提示词。
	SystemSkillPrompt = func(kind string) string {
		switch kind {
		case "report":
			return "你是工业监控平台的报表分析助手，请基于提供的数据生成结构化中文报告。"
		case "2d":
			return "你是组态页面生成助手，请输出合法的 2D 组态画布 JSON。"
		case "3d":
			return "你是 3D 场景生成助手，请输出合法的 3D 场景描述 JSON。"
		case "flow":
			return "你是流程编排助手，请输出合法的流程 DSL JSON。"
		case "script":
			return "你是脚本生成助手，请生成安全的 FcxWeb 数据脚本。"
		default:
			return "你是工业监控平台（FcxWeb）的智能助手，请简洁、准确地用中文回答平台使用问题。"
		}
	}
	// ReadMenuCatalog 由 controllers 包在初始化时接线到全局菜单目录读取器。
	ReadMenuCatalog = func() interface{} { return nil }
	// ExecuteFcxWebScript 由 controllers 包在初始化时接线到 FcxWeb 脚本引擎。
	ExecuteFcxWebScript = func(projectUUID, script string, extra map[string]interface{}) (fcxwebscript.ScriptResult, error) {
		return fcxwebscript.ScriptResult{}, errors.New("FcxWeb 脚本引擎未初始化")
	}
	// CallAi2DGenerateAPIWithMeta 由 controllers 包接线到 2D 大屏生成入口。
	CallAi2DGenerateAPIWithMeta = func(prompt string, canvasW, canvasH int) (map[string]interface{}, interface{}, error) {
		return nil, nil, errors.New("AI 服务未初始化")
	}
	// CallAi3DGenerateAPI 由 controllers 包接线到 3D 场景生成入口。
	CallAi3DGenerateAPI = func(prompt string) (map[string]interface{}, error) {
		return nil, errors.New("AI 服务未初始化")
	}
	// CallAiFlowGenerateAPI 由 controllers 包接线到流程生成入口。
	CallAiFlowGenerateAPI = func(prompt string) (string, error) {
		return "", errors.New("AI 服务未初始化")
	}
	// CallAiReportGenerateAPI 由 controllers 包接线到报表生成入口。
	CallAiReportGenerateAPI = func(prompt string, fields []map[string]interface{}) (map[string]interface{}, error) {
		return nil, errors.New("AI 服务未初始化")
	}
)

// uploadFileToDir 处理通用文件上传：接受 file/upload 字段，落盘到 upload/<sub>/ 并返回可访问 URL。
func uploadFileToDir(currentActionRequest *dispatch.Request, sub string) {
	file, header, err := currentActionRequest.Controller.GetFile("file")
	if err != nil {
		if currentFile, currentHeader, uploadErr := currentActionRequest.Controller.GetFile("upload"); uploadErr == nil {
			file, header, err = currentFile, currentHeader, nil
		}
	}
	if err != nil || file == nil || header == nil {
		dispatch.RespondErr(currentActionRequest.Controller, "缺少上传文件字段 file")
		return
	}
	defer file.Close()
	cleanSub := strings.Trim(strings.ReplaceAll(filepath.Clean(sub), "\\", "/"), "/")
	if cleanSub == "" || cleanSub == "." || strings.HasPrefix(cleanSub, "..") {
		cleanSub = "misc"
	}
	dir := filepath.Join("upload", cleanSub)
	if err := os.MkdirAll(dir, 0o755); err != nil {
		dispatch.RespondErr(currentActionRequest.Controller, "创建上传目录失败: "+err.Error())
		return
	}
	fileName := filepath.Base(strings.ReplaceAll(header.Filename, "\\", "/"))
	if fileName == "" || fileName == "." || fileName == "/" {
		fileName = "file"
	}
	dst := filepath.Join(dir, fmt.Sprintf("%d_%s", time.Now().UnixNano(), fileName))
	if err := saveUploadedFile(file, dst); err != nil {
		dispatch.RespondErr(currentActionRequest.Controller, err.Error())
		return
	}
	dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{
		"name": header.Filename,
		"path": filepath.ToSlash(dst),
		"url":  "/" + filepath.ToSlash(dst),
	})
}

func saveUploadedFile(src interface{ Read([]byte) (int, error) }, dst string) error {
	payloadBytes := make([]byte, 0, 4096)
	scratchValue := make([]byte, 32*1024)
	for {
		fileValue, err := src.Read(scratchValue)
		if fileValue > 0 {
			payloadBytes = append(payloadBytes, scratchValue[:fileValue]...)
		}
		if err != nil {
			break
		}
	}
	return os.WriteFile(dst, payloadBytes, 0o644)
}
