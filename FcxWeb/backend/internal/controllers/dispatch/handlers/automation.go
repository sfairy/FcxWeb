package handlers

import (
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"strconv"
	"strings"
	"time"

	dispatch "fcxweb/backend/internal/controllers/dispatch"
	"fcxweb/backend/internal/flow/devicewriter"
	"fcxweb/backend/internal/flow/manager"
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/service"
	"fcxweb/backend/internal/task/fcxwebscript"
	"fcxweb/backend/internal/task/maintenance"
	"fcxweb/backend/internal/task/taskplan"
)

func handleFlow(currentActionRequest *dispatch.Request) {
	switch currentActionRequest.Action {
	case "List":
		listTable(currentActionRequest, "flow_definition", nil)
	case "Get":
		getTable(currentActionRequest, "flow_definition")
	case "Create", "SaveDraft", "Save":
		normalizeFlowDraftParam(currentActionRequest)
		row := replaceOrCreateByUUID(currentActionRequest, "flow_definition", "flow_uuid")
		if row != nil {
			syncFlowRuntimeAfterWrite(row)
		}
	case "Delete", "Del":
		uuid := currentActionRequest.Str("flow_uuid", "uuid")
		if row, ok := lookupFlowRow(currentActionRequest, uuid); !ok {
			dispatch.RespondErr(currentActionRequest.Controller, "流程不存在")
			return
		} else if !authorizeFlowRow(currentActionRequest, row) {
			return
		}
		deleteByUUID(currentActionRequest, "flow_definition", "flow_uuid")
		flowManager := manager.Default()
		flowManager.Stop(uuid)
	case "Validate":
		draft := flowDraftString(currentActionRequest)
		if draft == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少流程定义 draft_json")
			return
		}
		projectUUID := strings.TrimSpace(currentActionRequest.ProjectUUID())
		if uuid := currentActionRequest.Str("flow_uuid", "uuid"); uuid != "" {
			if row, ok := lookupFlowRow(currentActionRequest, uuid); ok {
				if !authorizeFlowRow(currentActionRequest, row) {
					return
				}
				if projectUUID == "" {
					projectUUID = fmt.Sprint(row["project_uuid"])
				}
			}
		} else if projectUUID != "" {
			if !authorizeFlowProject(currentActionRequest, projectUUID) {
				return
			}
		}
		flowManager := manager.Default()
		if err := flowManager.ValidateFlowDefinition(projectUUID, draft); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		var flowValue interface{}
		_ = json.Unmarshal([]byte(draft), &flowValue)
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"valid": true, "nodes": countFlowNodes(flowValue)})
	case "Publish":
		uuid := currentActionRequest.Str("flow_uuid", "uuid")
		row, ok := lookupFlowRow(currentActionRequest, uuid)
		if !ok {
			dispatch.RespondErr(currentActionRequest.Controller, "流程不存在")
			return
		}
		if !authorizeFlowRow(currentActionRequest, row) {
			return
		}
		flowManager := manager.Default()
		if err := flowManager.Publish(uuid); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		updated, _ := lookupFlowRow(currentActionRequest, uuid)
		var version interface{}
		var publishedAt interface{}
		if updated != nil {
			version = updated["version"]
			publishedAt = updated["published_at"]
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{
			"flow_uuid": uuid, "status": "published", "version": version, "published_at": publishedAt,
		})
	case "Disable":
		uuid := currentActionRequest.Str("flow_uuid", "uuid")
		row, ok := lookupFlowRow(currentActionRequest, uuid)
		if !ok {
			dispatch.RespondErr(currentActionRequest.Controller, "流程不存在")
			return
		}
		if !authorizeFlowRow(currentActionRequest, row) {
			return
		}
		if err := manager.Default().Disable(uuid); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"flow_uuid": uuid, "status": "disabled"})
	case "Enable":
		uuid := currentActionRequest.Str("flow_uuid", "uuid")
		row, ok := lookupFlowRow(currentActionRequest, uuid)
		if !ok {
			dispatch.RespondErr(currentActionRequest.Controller, "流程不存在")
			return
		}
		if !authorizeFlowRow(currentActionRequest, row) {
			return
		}
		if err := manager.Default().Enable(uuid); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"flow_uuid": uuid, "status": "published"})
	case "Trigger":
		uuid := currentActionRequest.Str("flow_uuid", "uuid")
		row, ok := lookupFlowRow(currentActionRequest, uuid)
		if !ok || fmt.Sprint(row["status"]) == "disabled" {
			dispatch.RespondErr(currentActionRequest.Controller, "流程不存在或已停用")
			return
		}
		if !authorizeFlowRow(currentActionRequest, row) {
			return
		}
		projectUUID := fmt.Sprint(row["project_uuid"])
		input := flowTriggerInput(currentActionRequest)
		triggerType := currentActionRequest.Str("trigger_type", "triggerType")
		if triggerType == "" {
			triggerType = "manual"
		}
		async := false
		if rawAsync, exists := currentActionRequest.Val("async", "async_trigger", "is_async"); exists {
			switch typed := rawAsync.(type) {
			case bool:
				async = typed
			default:
				text := strings.ToLower(strings.TrimSpace(fmt.Sprint(typed)))
				async = text == "true" || text == "1" || text == "yes"
			}
		}
		flowManager := manager.Default()
		result, err := flowManager.TriggerFlow(context.Background(), projectUUID, uuid, input, triggerType, async)
		if err != nil {
			message := err.Error()
			if result != nil {
				payload := flowRunResultPayload(result, row)
				payload["triggered"] = false
				dispatch.RespondJSON(currentActionRequest.Controller, 200, map[string]interface{}{"code": -1, "msg": message, "data": payload})
				return
			}
			dispatch.RespondErr(currentActionRequest.Controller, message)
			return
		}
		now := time.Now()
		var currentFlowValue interface{}
		_ = json.Unmarshal([]byte(fmt.Sprint(row["published_json"])), &currentFlowValue)
		payload := flowRunResultPayload(result, row)
		payload["triggered"] = true
		payload["triggered_at"] = now
		payload["nodes"] = countFlowNodes(currentFlowValue)
		dispatch.RespondOK(currentActionRequest.Controller, payload)
	case "Components", "ComponentList", "NodeTypes":
		currentActionRequest.Controller.Data["json"] = json.RawMessage(service.FlowComponentsCatalog())
		_ = currentActionRequest.Controller.ServeJSON()
	case "Runs", "Executions":
		projectUUID := strings.TrimSpace(currentActionRequest.ProjectUUID())
		claims := currentClaims(currentActionRequest)
		if projectUUID != "" && claims != nil {
			if !authorizeFlowProject(currentActionRequest, projectUUID) {
				return
			}
		}
		if projectUUID == "" && (claims == nil || !claims.Admin) {
			dispatch.RespondJSON(currentActionRequest.Controller, http.StatusForbidden, map[string]interface{}{"status": 403, "code": 403, "msg": "缺少有效项目上下文"})
			return
		}
		flowUUID := currentActionRequest.Str("flow_uuid", "flowUuid", "uuid")
		runUUID := currentActionRequest.Str("run_uuid", "runUuid", "run_id", "runId")
		limit := currentActionRequest.IntVal(100, "limit", "page_size", "pageSize")
		runs, logs, err := manager.Default().FlowRuns(projectUUID, flowUUID, runUUID, limit)
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		items := make([]map[string]interface{}, 0, len(runs))
		for _, run := range runs {
			item := map[string]interface{}{
				"run_uuid": run.RunUuid, "run_id": run.RunUuid, "runUuid": run.RunUuid,
				"flow_uuid": run.FlowUuid, "project_uuid": run.ProjectUuid,
				"trigger_type": run.TriggerType, "status": run.Status, "success": run.Success,
				"error": run.Error, "started_at": run.StartedAt, "finished_at": run.FinishedAt,
				"duration_ms": run.DurationMs,
			}
			if run.Outputs != "" {
				var outputs interface{}
				if json.Unmarshal([]byte(run.Outputs), &outputs) == nil {
					item["outputs"] = outputs
				}
			}
			if runUUID != "" {
				nodeLogs := make([]map[string]interface{}, 0, len(logs))
				for _, logRow := range logs {
					nodeLogs = append(nodeLogs, map[string]interface{}{
						"run_uuid": logRow.RunUuid, "flow_uuid": logRow.FlowUuid,
						"node_id": logRow.NodeId, "node_type": logRow.NodeType,
						"phase": logRow.Phase, "status": logRow.Status, "message": logRow.Message,
						"error": logRow.Error, "duration_ms": logRow.DurationMs,
						"started_at": logRow.StartedAt, "finished_at": logRow.FinishedAt,
					})
				}
				item["logs"] = nodeLogs
				item["node_logs"] = nodeLogs
			}
			items = append(items, item)
		}
		dispatch.RespondList(currentActionRequest.Controller, items, int64(len(items)))
	default:
		handleGenericAction(currentActionRequest)
	}
}

func normalizeFlowDraftParam(currentActionRequest *dispatch.Request) {
	if _, exists := currentActionRequest.Params["draft_json"]; exists {
		if raw := currentActionRequest.Params["draft_json"]; raw != nil {
			switch typed := raw.(type) {
			case string:
			case map[string]interface{}, []interface{}:
				if encoded, err := json.Marshal(typed); err == nil {
					currentActionRequest.Params["draft_json"] = string(encoded)
				}
			}
		}
		return
	}
	for _, key := range []string{"flow", "definition", "flow_json", "content"} {
		if raw, exists := currentActionRequest.Params[key]; exists && raw != nil {
			switch typed := raw.(type) {
			case string:
				if strings.TrimSpace(typed) != "" {
					currentActionRequest.Params["draft_json"] = typed
					return
				}
			case map[string]interface{}, []interface{}:
				if encoded, err := json.Marshal(typed); err == nil {
					currentActionRequest.Params["draft_json"] = string(encoded)
					return
				}
			}
		}
	}
}

func flowDraftString(currentActionRequest *dispatch.Request) string {
	if raw, exists := currentActionRequest.Params["draft_json"]; exists && raw != nil {
		switch typed := raw.(type) {
		case string:
			return strings.TrimSpace(typed)
		case map[string]interface{}, []interface{}:
			if encoded, err := json.Marshal(typed); err == nil {
				return string(encoded)
			}
		}
	}
	for _, key := range []string{"flow", "definition", "flow_json", "content"} {
		if raw, exists := currentActionRequest.Params[key]; exists && raw != nil {
			switch typed := raw.(type) {
			case string:
				return strings.TrimSpace(typed)
			case map[string]interface{}, []interface{}:
				if encoded, err := json.Marshal(typed); err == nil {
					return string(encoded)
				}
			}
		}
	}
	return ""
}

func lookupFlowRow(currentActionRequest *dispatch.Request, flowUUID string) (map[string]interface{}, bool) {
	if strings.TrimSpace(flowUUID) == "" {
		return nil, false
	}
	var row map[string]interface{}
	if err := currentActionRequest.DB().From("flow_definition").Filter("flow_uuid = ?", flowUUID).One(&row).Error; err != nil || len(row) == 0 {
		return nil, false
	}
	return row, true
}

func authorizeFlowProject(currentActionRequest *dispatch.Request, projectUUID string) bool {
	claims := currentClaims(currentActionRequest)
	if claims == nil {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusUnauthorized, map[string]interface{}{"status": 401, "code": 401, "msg": "未登录或会话已失效"})
		return false
	}
	resolved := strings.TrimSpace(projectUUID)
	reqProject := strings.TrimSpace(currentActionRequest.ProjectUUID())
	if reqProject != "" && resolved != "" && reqProject != resolved && !claims.Admin {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusForbidden, map[string]interface{}{"status": 403, "code": 403, "msg": "无权访问该项目流程"})
		return false
	}
	if !claims.Admin && !service.UserCanAccessProject(claims.UUID, resolved, false) {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusForbidden, map[string]interface{}{"status": 403, "code": 403, "msg": "无权访问该项目流程"})
		return false
	}
	return true
}

func authorizeFlowRow(currentActionRequest *dispatch.Request, row map[string]interface{}) bool {
	rowProject := strings.TrimSpace(fmt.Sprint(row["project_uuid"]))
	if rowProject == "" {
		return authorizeFlowProject(currentActionRequest, "")
	}
	return authorizeFlowProject(currentActionRequest, rowProject)
}

func syncFlowRuntimeAfterWrite(row map[string]interface{}) {
	flowUUID := strings.TrimSpace(fmt.Sprint(row["flow_uuid"]))
	if flowUUID == "" || flowUUID == "<nil>" {
		return
	}
	flowManager := manager.Default()
	status := fmt.Sprint(row["status"])
	flowManager.Stop(flowUUID)
	if status == "1" || strings.EqualFold(status, "published") {
		publishedJSON := strings.TrimSpace(fmt.Sprint(row["published_json"]))
		if publishedJSON != "" && publishedJSON != "<nil>" {
			_ = flowManager.StartFlow(context.Background(), flowUUID, publishedJSON)
		}
	}
}

func flowTriggerInput(currentActionRequest *dispatch.Request) map[string]interface{} {
	input := map[string]interface{}{}
	for _, key := range []string{"input", "payload", "params", "data", "trigger_input", "trigger_params"} {
		raw, exists := currentActionRequest.Params[key]
		if !exists || raw == nil {
			continue
		}
		switch typed := raw.(type) {
		case map[string]interface{}:
			for k, v := range typed {
				if _, set := input[k]; !set {
					input[k] = v
				}
			}
		case string:
			var parsed map[string]interface{}
			if json.Unmarshal([]byte(typed), &parsed) == nil {
				for k, v := range parsed {
					if _, set := input[k]; !set {
						input[k] = v
					}
				}
			}
		}
	}
	for _, key := range []string{"value", "val", "device_uuid", "deviceUuid", "device_key", "deviceKey", "point_uuid", "pointUuid", "data_uuid", "dataUuid", "point_key", "pointKey", "key", "data_type"} {
		if raw, exists := currentActionRequest.Params[key]; exists && raw != nil {
			if _, set := input[key]; !set {
				input[key] = raw
			}
		}
	}
	return input
}

func flowRunResultPayload(result *manager.FlowRunResult, row map[string]interface{}) map[string]interface{} {
	if result == nil {
		return map[string]interface{}{}
	}
	payload := map[string]interface{}{
		"flow_uuid": result.FlowUUID, "run_id": result.RunUUID, "run_uuid": result.RunUUID,
		"status": result.Status, "success": result.Success, "error": result.Error,
		"started_at": result.StartedAt, "finished_at": result.FinishedAt, "duration_ms": result.DurationMs,
		"outputs": result.Outputs,
	}
	if row != nil {
		payload["project_uuid"] = fmt.Sprint(row["project_uuid"])
	}
	return payload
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

// nestedParamMap 合并顶层参数与编辑接口的 data 嵌套对象（不覆盖顶层显式字段）。
func nestedParamMap(currentActionRequest *dispatch.Request) map[string]interface{} {
	merged := map[string]interface{}{}
	if dataMap, ok := currentActionRequest.Params["data"].(map[string]interface{}); ok {
		for key, value := range dataMap {
			merged[key] = value
		}
	}
	for key, value := range currentActionRequest.Params {
		if key == "data" {
			continue
		}
		merged[key] = value
	}
	return merged
}

func lookupParamFrom(mapping map[string]interface{}, keys ...string) (interface{}, bool) {
	for _, key := range keys {
		if value, ok := dispatch.LookupParam(mapping, key); ok && value != nil {
			if text, isString := value.(string); isString && strings.TrimSpace(text) == "" {
				continue
			}
			return value, true
		}
	}
	return nil, false
}

func paramStringFrom(mapping map[string]interface{}, keys ...string) (string, bool) {
	value, ok := lookupParamFrom(mapping, keys...)
	if !ok {
		return "", false
	}
	switch typed := value.(type) {
	case string:
		return strings.TrimSpace(typed), true
	case []interface{}, map[string]interface{}:
		raw, err := json.Marshal(typed)
		if err != nil {
			return "", true
		}
		return string(raw), true
	default:
		return strings.TrimSpace(fmt.Sprint(typed)), true
	}
}

func paramIntFrom(mapping map[string]interface{}, keys ...string) (int, bool) {
	value, ok := lookupParamFrom(mapping, keys...)
	if !ok {
		return 0, false
	}
	switch typed := value.(type) {
	case float64:
		return int(typed), true
	case int:
		return typed, true
	case int64:
		return int(typed), true
	case json.Number:
		if num, err := typed.Int64(); err == nil {
			return int(num), true
		}
	}
	parsed, err := strconv.Atoi(strings.TrimSpace(fmt.Sprint(value)))
	if err != nil {
		return 0, true
	}
	return parsed, true
}

func validateScriptFields(content string, scriptType, delay int) error {
	if strings.TrimSpace(content) == "" {
		return fmt.Errorf("脚本内容不能为空")
	}
	if len(content) > fcxwebscript.MaxScriptContentSize {
		return fmt.Errorf("脚本内容超过大小上限 %d 字节", fcxwebscript.MaxScriptContentSize)
	}
	if scriptType != 0 && scriptType != 1 {
		return fmt.Errorf("非法执行方式 script_type=%d（0=自动执行，1=手动执行）", scriptType)
	}
	if delay < 0 {
		return fmt.Errorf("执行间隔 delay 不能为负数")
	}
	return fcxwebscript.ValidateScript(content)
}

func handleFcxWebScript(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	switch currentActionRequest.Action {
	case "GetScriptList", "ScriptList", "List":
		listTable(currentActionRequest, "fcxweb_script", nil)
	case "GetScript":
		var scriptRow map[string]interface{}
		_ = db.From("fcxweb_script").Filter("script_uuid = ? AND deleted_at IS NULL", currentActionRequest.Str("script_uuid", "ScriptUuid", "uuid", "Uuid")).One(&scriptRow).Error
		if len(scriptRow) > 0 && !canAccessProjectRow(currentActionRequest, scriptRow, "fcxweb_script") {
			dispatch.RespondJSON(currentActionRequest.Controller, 403, map[string]interface{}{"status": 403, "code": 403, "msg": "无权查看其他项目数据"})
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, scriptRow)
	case "AddScript", "Add":
		paramsMap := nestedParamMap(currentActionRequest)
		currentScriptRow := sanitizeRow(currentActionRequest, "fcxweb_script", paramsMap, true)
		if value, ok := paramStringFrom(paramsMap, "script_name", "ScriptName", "name"); ok {
			currentScriptRow["script_name"] = value
		}
		if value, ok := paramStringFrom(paramsMap, "script_content", "ScriptContent", "script", "content"); ok {
			currentScriptRow["script_content"] = value
		}
		if value, ok := paramStringFrom(paramsMap, "description", "Description", "script_des", "ScriptDes"); ok {
			currentScriptRow["description"] = value
		}
		scriptType, hasType := paramIntFrom(paramsMap, "script_type", "ScriptType")
		if !hasType {
			scriptType = 0
		}
		delay, hasDelay := paramIntFrom(paramsMap, "delay", "Delay", "script_delay", "ScriptDelay")
		if !hasDelay {
			delay = 0
		}
		if disable, ok := paramIntFrom(paramsMap, "is_disable", "IsDisable"); ok {
			currentScriptRow["is_disable"] = disable
		} else {
			currentScriptRow["is_disable"] = 0
		}
		currentScriptRow["script_type"] = scriptType
		currentScriptRow["delay"] = delay
		content := fmt.Sprint(currentScriptRow["script_content"])
		if err := validateScriptFields(content, scriptType, delay); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		resolvedProject, ok := resolveWriteProject(currentActionRequest, "fcxweb_script")
		if !ok {
			return
		}
		currentScriptRow["project_uuid"] = resolvedProject
		if name, _ := currentScriptRow["script_name"].(string); strings.TrimSpace(name) == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "脚本名称不能为空")
			return
		}
		currentScriptRow["script_uuid"] = newUUID()
		currentScriptRow["created_at"] = time.Now()
		currentScriptRow["updated_at"] = time.Now()
		if err := db.From("fcxweb_script").Insert(currentScriptRow).Error; err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, currentScriptRow)
	case "EditScript", "Edit":
		paramsMap := nestedParamMap(currentActionRequest)
		scriptUUID := currentActionRequest.Str("script_uuid", "ScriptUuid", "uuid", "Uuid")
		if scriptUUID == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少脚本 UUID")
			return
		}
		var existing map[string]interface{}
		if err := db.From("fcxweb_script").Filter("script_uuid = ? AND deleted_at IS NULL", scriptUUID).One(&existing).Error; err != nil || len(existing) == 0 {
			dispatch.RespondErr(currentActionRequest.Controller, "脚本不存在")
			return
		}
		if !canAccessProjectRow(currentActionRequest, existing, "fcxweb_script") {
			dispatch.RespondJSON(currentActionRequest.Controller, 403, map[string]interface{}{"status": 403, "code": 403, "msg": "无权修改其他项目数据"})
			return
		}
		currentScriptRow := sanitizeRow(currentActionRequest, "fcxweb_script", paramsMap, false)
		delete(currentScriptRow, "script_uuid")
		delete(currentScriptRow, "project_uuid")
		if value, ok := paramStringFrom(paramsMap, "script_name", "ScriptName", "name"); ok {
			currentScriptRow["script_name"] = value
		}
		if value, ok := paramStringFrom(paramsMap, "script_content", "ScriptContent", "script", "content"); ok {
			currentScriptRow["script_content"] = value
		}
		if value, ok := paramStringFrom(paramsMap, "description", "Description", "script_des", "ScriptDes"); ok {
			currentScriptRow["description"] = value
		}
		if scriptType, ok := paramIntFrom(paramsMap, "script_type", "ScriptType"); ok {
			currentScriptRow["script_type"] = scriptType
		}
		if delay, ok := paramIntFrom(paramsMap, "delay", "Delay", "script_delay", "ScriptDelay"); ok {
			currentScriptRow["delay"] = delay
		}
		if disable, ok := paramIntFrom(paramsMap, "is_disable", "IsDisable"); ok {
			currentScriptRow["is_disable"] = disable
		}
		merged := map[string]interface{}{}
		for key, value := range existing {
			merged[key] = value
		}
		for key, value := range currentScriptRow {
			merged[key] = value
		}
		content := fmt.Sprint(merged["script_content"])
		if content == "<nil>" {
			content = ""
		}
		scriptType := intFieldOf(merged["script_type"])
		delay := intFieldOf(merged["delay"])
		if err := validateScriptFields(content, scriptType, delay); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		delete(currentScriptRow, "created_at")
		currentScriptRow["updated_at"] = time.Now()
		if err := db.From("fcxweb_script").Filter("script_uuid = ?", scriptUUID).Modify(currentScriptRow).Error; err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		var outRow map[string]interface{}
		_ = db.From("fcxweb_script").Filter("script_uuid = ?", scriptUUID).One(&outRow).Error
		dispatch.RespondOK(currentActionRequest.Controller, outRow)
	case "DelScript", "Delete", "Del":
		deleteByUUID(currentActionRequest, "fcxweb_script", "script_uuid")
	case "CheckScript", "Validate":
		paramsMap := nestedParamMap(currentActionRequest)
		content, _ := paramStringFrom(paramsMap, "script_content", "ScriptContent", "content", "script", "Script")
		if err := fcxwebscript.ValidateScript(content); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		lines := strings.Count(content, "\n") + 1
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"valid": true, "lines": lines, "msg": "脚本内容无错误"})
	case "DisableScript", "Disable":
		scriptUUID := currentActionRequest.Str("script_uuid", "ScriptUuid", "uuid", "Uuid")
		cl := currentClaims(currentActionRequest)
		if cl == nil || scriptUUID == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少脚本 UUID 或未登录")
			return
		}
		query := db.From("fcxweb_script").Filter("script_uuid = ? AND deleted_at IS NULL", scriptUUID)
		if !cl.Admin {
			query = query.Filter("project_uuid = ?", currentActionRequest.ProjectUUID())
		}
		tx := query.Change("is_disable", 1)
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"updated": tx.RowsAffected, "is_disable": 1})
	case "EnableScript", "Enable":
		scriptUUID := currentActionRequest.Str("script_uuid", "ScriptUuid", "uuid", "Uuid")
		cl := currentClaims(currentActionRequest)
		if cl == nil || scriptUUID == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少脚本 UUID 或未登录")
			return
		}
		query := db.From("fcxweb_script").Filter("script_uuid = ? AND deleted_at IS NULL", scriptUUID)
		if !cl.Admin {
			query = query.Filter("project_uuid = ?", currentActionRequest.ProjectUUID())
		}
		tx := query.Change("is_disable", 0)
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"updated": tx.RowsAffected, "is_disable": 0})
	default:
		handleGenericAction(currentActionRequest)
	}
}

func setScriptRealtimeValue(node, textContent string) error {
	return setScriptRealtimeValueForProject("", node, textContent)
}

// setScriptRealtimeValueForProject 经统一 DeviceWriter 写值（协议写+回读+总线/落库）。
func setScriptRealtimeValueForProject(projectUUID, node, textContent string) error {
	if strings.TrimSpace(node) == "" {
		return fmt.Errorf("缺少数据节点")
	}
	project, device, point := resolveWriteTarget(projectUUID, node)
	if project == "" || device == "" || point == "" {
		return fmt.Errorf("无法解析写值作用域: project=%q device=%q point=%q", project, device, point)
	}
	if _, err := devicewriter.WritePoint(context.Background(), project, device, point, textContent, "http-device"); err != nil {
		return err
	}
	return nil
}

// resolveWriteTarget 解析写值目标（点位 uuid/muid/oid 或 device/point 键）。
func resolveWriteTarget(projectUUID, node string) (string, string, string) {
	node = strings.TrimSpace(node)
	projectUUID = strings.TrimSpace(projectUUID)
	if db := models.EnsureDB(); db != nil && db.Migrator().HasTable("device_real_data") {
		var row struct {
			Uuid        string
			DeviceUuid  string
			ProjectUuid string
		}
		if err := db.Table("device_real_data").
			Select("uuid, device_uuid, project_uuid").
			Where("uuid = ? OR muid = ? OR oid = ?", node, node, node).
			Take(&row).Error; err == nil {
			if projectUUID == "" {
				projectUUID = strings.TrimSpace(row.ProjectUuid)
			}
			return projectUUID, strings.TrimSpace(row.DeviceUuid), strings.TrimSpace(row.Uuid)
		}
	}
	device := service.ResolveRealDeviceUUID(node)
	point := node
	if idx := strings.Index(node, "/"); idx > 0 {
		device = strings.TrimSpace(node[:idx])
		point = strings.TrimSpace(node[idx+1:])
	}
	if projectUUID == "" && device != "" {
		if db := models.EnsureDB(); db != nil && db.Migrator().HasTable("monitor_list") {
			var prow struct{ ProjectUuid string }
			if err := db.Table("monitor_list").Select("project_uuid").Where("uuid = ?", device).Take(&prow).Error; err == nil {
				projectUUID = strings.TrimSpace(prow.ProjectUuid)
			}
		}
	}
	return projectUUID, device, point
}

func handleSystemData(currentActionRequest *dispatch.Request) {
	table := "system_data_interface"
	if currentActionRequest.ControllerName == "SystemDataTemplete" {
		table = "system_data_templete"
	}
	if currentActionRequest.Action == "ExecSQLQuery" {
		if !guardAdminOnly(currentActionRequest) {
			return
		}
		sqlText := strings.TrimSpace(currentActionRequest.Str("sql", "sql_script", "query", "sqlQuery"))
		if err := validateReadOnlySQL(sqlText); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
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

func intFieldOf(rawFieldValue interface{}) int {
	return int(int64Of(rawFieldValue))
}

// applyTaskPlanParams 将请求参数（支持 camelCase 别名与 data 嵌套）合并到计划对象。
func applyTaskPlanParams(plan *models.TaskPlanList, paramsMap map[string]interface{}, creating bool) {
	if value, ok := paramStringFrom(paramsMap, "task_name", "TaskName", "name"); ok {
		plan.TaskName = value
	}
	if value, ok := paramIntFrom(paramsMap, "task_content", "TaskContent"); ok {
		plan.TaskContent = value
	}
	if value, ok := paramStringFrom(paramsMap, "description", "Description", "task_des", "TaskDes"); ok {
		plan.Description = value
	}
	if value, ok := paramStringFrom(paramsMap, "cron_expression", "CronExpression", "cron"); ok {
		plan.CronExpression = value
	}
	if value, ok := paramIntFrom(paramsMap, "status", "Status"); ok {
		plan.Status = value
	} else if creating {
		plan.Status = 1
	}
	if value, ok := paramIntFrom(paramsMap, "is_notify", "IsNotify"); ok {
		plan.IsNotify = value
	}
	if value, ok := paramIntFrom(paramsMap, "keep_history_day", "KeepHistoryDay", "keep_history_days"); ok {
		plan.KeepHistoryDay = value
	}
	if value, ok := paramStringFrom(paramsMap, "set_device_list", "SetDeviceList"); ok {
		plan.SetDeviceList = value
	}
	if value, ok := paramStringFrom(paramsMap, "report_templete_list", "ReportTempleteList"); ok {
		plan.ReportTempleteList = value
	}
	if value, ok := paramStringFrom(paramsMap, "script_list", "ScriptList"); ok {
		plan.ScriptList = value
	}
	if value, ok := paramIntFrom(paramsMap, "max_dir_size", "MaxDirSize"); ok {
		plan.MaxDirSize = value
	}
	if value, ok := paramIntFrom(paramsMap, "min_file_age", "MinFileAge"); ok {
		plan.MinFileAge = value
	}
	if value, ok := paramStringFrom(paramsMap, "sql_report_templete_list", "SqlReportTempleteList", "SQLReportTempleteList"); ok {
		plan.SqlReportTempleteList = value
	}
	if value, ok := paramIntFrom(paramsMap, "task_type", "TaskType"); ok {
		plan.TaskType = value
	}
}

func taskPlanUpdateMap(plan *models.TaskPlanList) map[string]interface{} {
	return map[string]interface{}{
		"task_name":                plan.TaskName,
		"task_content":             plan.TaskContent,
		"description":              plan.Description,
		"cron_expression":          plan.CronExpression,
		"status":                   plan.Status,
		"is_notify":                plan.IsNotify,
		"keep_history_day":         plan.KeepHistoryDay,
		"set_device_list":          plan.SetDeviceList,
		"report_templete_list":     plan.ReportTempleteList,
		"script_list":              plan.ScriptList,
		"max_dir_size":             plan.MaxDirSize,
		"min_file_age":             plan.MinFileAge,
		"sql_report_templete_list": plan.SqlReportTempleteList,
		"task_type":                plan.TaskType,
		"updated_at":               time.Now(),
	}
}

func handleTaskPlan(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	switch currentActionRequest.Action {
	case "TaskPlanList", "List":
		listTable(currentActionRequest, "task_plan_list", nil)
	case "TaskPlanAdd", "Add", "Create":
		paramsMap := nestedParamMap(currentActionRequest)
		plan := &models.TaskPlanList{}
		applyTaskPlanParams(plan, paramsMap, true)
		resolvedProject, ok := resolveWriteProject(currentActionRequest, "task_plan_list")
		if !ok {
			return
		}
		plan.ProjectUuid = resolvedProject
		if strings.TrimSpace(plan.TaskName) == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "任务名称不能为空")
			return
		}
		if err := taskplan.ValidateTaskPlan(plan, db.Gorm()); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		plan.TaskUuid = newUUID()
		now := time.Now()
		plan.CreatedAt = now
		plan.UpdatedAt = now
		if err := db.Gorm().Create(plan).Error; err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, taskPlanUpdateMap(plan))
	case "TaskPlanEdit", "Edit", "Update":
		paramsMap := nestedParamMap(currentActionRequest)
		uuid := currentActionRequest.Str("task_uuid", "TaskUuid", "uuid", "Uuid")
		if uuid == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少任务计划 UUID")
			return
		}
		var existing models.TaskPlanList
		if err := db.Gorm().Where("task_uuid = ?", uuid).First(&existing).Error; err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, "任务计划不存在")
			return
		}
		existingMap := map[string]interface{}{"project_uuid": existing.ProjectUuid, "owner_uuid": ""}
		if !canAccessProjectRow(currentActionRequest, existingMap, "task_plan_list") {
			dispatch.RespondJSON(currentActionRequest.Controller, 403, map[string]interface{}{"status": 403, "code": 403, "msg": "无权修改其他项目数据"})
			return
		}
		updated := existing
		applyTaskPlanParams(&updated, paramsMap, false)
		if strings.TrimSpace(updated.TaskName) == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "任务名称不能为空")
			return
		}
		if err := taskplan.ValidateTaskPlan(&updated, db.Gorm()); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		updates := taskPlanUpdateMap(&updated)
		if err := db.From("task_plan_list").Filter("task_uuid = ?", uuid).Modify(updates).Error; err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, updates)
	case "TaskPlanDel", "Del", "Delete":
		deleteByUUID(currentActionRequest, "task_plan_list", "task_uuid")
	case "TaskPlanEnable", "Enable":
		tx := db.From("task_plan_list").Filter("task_uuid = ?", currentActionRequest.Str("task_uuid", "TaskUuid", "uuid")).Change("status", 1)
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"updated": tx.RowsAffected, "status": 1})
	case "TaskPlanDisable", "Disable":
		tx := db.From("task_plan_list").Filter("task_uuid = ?", currentActionRequest.Str("task_uuid", "TaskUuid", "uuid")).Change("status", 0)
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"updated": tx.RowsAffected, "status": 0})
	case "TaskPlanRunNow", "RunNow", "Execute":
		uuid := currentActionRequest.Str("task_uuid", "TaskUuid", "uuid", "Uuid")
		var plan models.TaskPlanList
		if err := db.Gorm().Where("task_uuid = ?", uuid).First(&plan).Error; err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, "任务计划不存在")
			return
		}
		if !canAccessProjectRow(currentActionRequest, map[string]interface{}{"project_uuid": plan.ProjectUuid}, "task_plan_list") {
			dispatch.RespondJSON(currentActionRequest.Controller, 403, map[string]interface{}{"status": 403, "code": 403, "msg": "无权执行其他项目任务"})
			return
		}
		run, err := taskplan.RunTaskPlanNow(context.Background(), &plan, currentActionRequest.UserUUID())
		WriteSystemJournal(currentActionRequest.UserUUID(), "手动执行任务计划: "+plan.TaskName)
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{
			"task_uuid": uuid, "executed": true, "executed_at": run.FinishedAt,
			"run_uuid": run.RunUuid, "status": run.Status, "duration_ms": run.DurationMs,
		})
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
		uuid := currentActionRequest.Str("uuid", "plan_uuid")
		if uuid == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少计划 uuid")
			return
		}
		var plan map[string]interface{}
		if err := db.From("maintenance_plan").Filter("uuid = ?", uuid).One(&plan).Error; err != nil || len(plan) == 0 {
			dispatch.RespondErr(currentActionRequest.Controller, "保养计划不存在")
			return
		}
		if !canAccessProjectRow(currentActionRequest, plan, "maintenance_plan") {
			dispatch.RespondJSON(currentActionRequest.Controller, 403, map[string]interface{}{"status": 403, "code": 403, "msg": "无权操作其他项目保养计划"})
			return
		}
		projectUUID := fmt.Sprint(plan["project_uuid"])
		updated, err := maintenance.DispatchPlan(projectUUID, uuid)
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{
			"uuid": uuid, "dispatched": true, "next_date": updated.NextDate,
			"last_reminder_date": updated.LastReminderDate,
		})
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
