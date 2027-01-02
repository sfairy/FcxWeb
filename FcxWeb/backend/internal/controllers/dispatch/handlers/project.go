package handlers

import (
	"fmt"
	"io"
	"net/http"
	"path/filepath"
	"strings"
	"time"

	dispatch "fcxweb/backend/internal/controllers/dispatch"
	"fcxweb/backend/internal/projectpackage"
	"fcxweb/backend/internal/service"
)

// projectParams 合并请求顶层参数与嵌套 data 对象（前端编辑项目提交 {uuid, data:{...}}）。
func projectParams(currentActionRequest *dispatch.Request) map[string]interface{} {
	params := make(map[string]interface{}, len(currentActionRequest.Params))
	for k, v := range currentActionRequest.Params {
		params[k] = v
	}
	if nested, ok := params["data"].(map[string]interface{}); ok {
		for k, v := range nested {
			if _, exists := params[k]; !exists {
				params[k] = v
			}
		}
		delete(params, "data")
	}
	return params
}

func respondProjectOK(currentActionRequest *dispatch.Request, code int, data interface{}, msg string) {
	if msg == "" {
		msg = "ok"
	}
	payload := map[string]interface{}{"code": code, "msg": msg}
	if data != nil {
		payload["data"] = data
	}
	dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, payload)
}

func projectActor(currentActionRequest *dispatch.Request) (string, string, bool) {
	claims := currentClaims(currentActionRequest)
	if claims == nil {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusUnauthorized, map[string]interface{}{"status": 401, "code": 401, "msg": "未登录或会话已失效"})
		return "", "", false
	}
	return claims.Username, claims.UUID, true
}

func requireProjectAccess(currentActionRequest *dispatch.Request, projectUUID string) bool {
	claims := currentClaims(currentActionRequest)
	if claims == nil {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusUnauthorized, map[string]interface{}{"status": 401, "code": 401, "msg": "未登录或会话已失效"})
		return false
	}
	if !service.UserCanAccessProject(claims.UUID, projectUUID, claims.Admin) {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusForbidden, map[string]interface{}{"status": 403, "code": 403, "msg": "无权访问该项目"})
		return false
	}
	return true
}

func init() {
	dispatch.RegisterHandler("Project", handleProject)
}

func handleProject(currentActionRequest *dispatch.Request) {
	switch currentActionRequest.Action {
	case "ProjectList":
		claims := currentClaims(currentActionRequest)
		if claims == nil {
			dispatch.RespondJSON(currentActionRequest.Controller, http.StatusUnauthorized, map[string]interface{}{"status": 401, "code": 401, "msg": "未登录或会话已失效"})
			return
		}
		projectRows := make([]map[string]interface{}, 0)
		projectValue := currentActionRequest.DB().From("project_lists")
		if hasColumn(currentActionRequest.DB(), "project_lists", "deleted_at") {
			projectValue = projectValue.Filter("deleted_at IS NULL")
		}
		_ = projectValue.Sort("id ASC").All(&projectRows).Error
		out := make([]map[string]interface{}, 0, len(projectRows))
		for _, projectRow := range projectRows {
			uuid := fmt.Sprint(projectRow["uuid"])
			if !claims.Admin && !service.UserCanAccessProject(claims.UUID, uuid, false) {
				continue
			}
			devCount := int64(0)
			appCount := int64(0)
			if hasColumn(currentActionRequest.DB(), "monitor_list", "project_uuid") {
				currentActionRequest.DB().From("monitor_list").Filter("project_uuid = ? AND deleted_at IS NULL", uuid).Total(&devCount)
			}
			if hasColumn(currentActionRequest.DB(), "display_models", "project_uuid") {
				currentActionRequest.DB().From("display_models").Filter("project_uuid = ? AND deleted_at IS NULL", uuid).Total(&appCount)
			}
			out = append(out, map[string]interface{}{
				"ProjectInfo":     projectInfoForAPI(projectRow),
				"DeviceCount":     devCount,
				"DeviceOffCount":  0,
				"AppCount":        appCount,
			})
		}
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": 0, "list": out, "msg": "成功"})
	case "ProjectAdd":
		actor, actorUUID, ok := projectActor(currentActionRequest)
		if !ok {
			return
		}
		db := currentActionRequest.DB()
		if db == nil {
			dispatch.RespondErr(currentActionRequest.Controller, "数据库未初始化")
			return
		}
		params := projectParams(currentActionRequest)
		if hasColumn(db, "project_lists", "creator") {
			params["creator"] = actor
		}
		if hasColumn(db, "project_lists", "creator_uuid") {
			params["creator_uuid"] = actorUUID
		}
		if hasColumn(db, "project_lists", "uuid") && strings.TrimSpace(fmt.Sprint(params["uuid"])) == "" {
			params["uuid"] = newUUID()
		}
		rowRequest := &dispatch.Request{
			Controller:     currentActionRequest.Controller,
			ControllerName: currentActionRequest.ControllerName,
			Action:         currentActionRequest.Action,
			Params:         params,
		}
		if _, ok := resolveWriteProject(rowRequest, "project_lists"); !ok {
			return
		}
		row := sanitizeRow(rowRequest, "project_lists", params, true)
		if err := db.From("project_lists").Insert(row).Error; err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, "创建失败: "+err.Error())
			return
		}
		// 前端 Project.vue 按业务码 4002 判定创建成功（与原版一致）。
		respondProjectOK(currentActionRequest, 4002, row, "")
	case "ProjectEdit":
		target := currentActionRequest.Str("uuid", "project_uuid", "projectUuid", "id")
		if target == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少项目标识")
			return
		}
		if !requireProjectAccess(currentActionRequest, target) {
			return
		}
		db := currentActionRequest.DB()
		if db == nil {
			dispatch.RespondErr(currentActionRequest.Controller, "数据库未初始化")
			return
		}
		params := projectParams(currentActionRequest)
		rowRequest := &dispatch.Request{
			Controller:     currentActionRequest.Controller,
			ControllerName: currentActionRequest.ControllerName,
			Action:         currentActionRequest.Action,
			Params:         params,
		}
		_, existing, operationOK := queryRow(rowRequest, "project_lists")
		if !operationOK {
			dispatch.RespondErr(currentActionRequest.Controller, "记录不存在")
			return
		}
		row := sanitizeRow(rowRequest, "project_lists", params, false)
		delete(row, "uuid")
		if len(row) == 0 {
			dispatch.RespondErr(currentActionRequest.Controller, "无有效更新字段")
			return
		}
		if err := db.From("project_lists").Filter("uuid = ?", existing["uuid"]).Modify(row).Error; err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, "更新失败: "+err.Error())
			return
		}
		_, updated, _ := queryRow(rowRequest, "project_lists")
		// 前端 Project.vue 按业务码 200 判定编辑成功（与原版一致）。
		respondProjectOK(currentActionRequest, 200, sanitizeOutputRow(updated), "")
	case "ProjectDel":
		target := currentActionRequest.Str("uuid", "project_uuid", "projectUuid", "id")
		if target == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少项目标识")
			return
		}
		if !requireProjectAccess(currentActionRequest, target) {
			return
		}
		db := currentActionRequest.DB()
		if db == nil {
			dispatch.RespondErr(currentActionRequest.Controller, "数据库未初始化")
			return
		}
		projectValue := db.From("project_lists").Filter("uuid = ?", target)
		var affected int64
		if hasColumn(db, "project_lists", "deleted_at") {
			affected = projectValue.Change("deleted_at", time.Now()).RowsAffected
		} else {
			affected = projectValue.Remove(map[string]interface{}{}).RowsAffected
		}
		// 前端 Project.vue 按业务码 200 判定删除成功（与原版一致）。
		respondProjectOK(currentActionRequest, 200, map[string]interface{}{"deleted": affected}, "")
	case "ExportProject":
		target := currentActionRequest.Str("uuid", "project_uuid", "projectUuid", "id")
		if target == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少项目标识")
			return
		}
		if !requireProjectAccess(currentActionRequest, target) {
			return
		}
		exportProjectZip(currentActionRequest, target)
	case "ImportProject":
		if _, _, ok := projectActor(currentActionRequest); !ok {
			return
		}
		importProjectZip(currentActionRequest)
	default:
		handleGenericAction(currentActionRequest)
	}
}

func projectInfoForAPI(row map[string]interface{}) map[string]interface{} {
	get := func(keys ...string) interface{} {
		for _, k := range keys {
			if v, ok := row[k]; ok {
				return v
			}
		}
		return nil
	}
	var createdAt, updatedAt interface{}
	if t, ok := row["created_at"]; ok {
		createdAt = t
	}
	if t, ok := row["updated_at"]; ok {
		updatedAt = t
	}
	var deletedAt interface{}
	if v, ok := row["deleted_at"]; ok && v != nil && fmt.Sprint(v) != "" {
		deletedAt = v
	}
	return map[string]interface{}{
		"ID":           get("id"),
		"CreatedAt":    createdAt,
		"UpdatedAt":    updatedAt,
		"DeletedAt":    deletedAt,
		"name":         get("name"),
		"description":  get("description"),
		"industry":     get("industry"),
		"uuid":         get("uuid"),
		"creator":      get("creator"),
		"creator_uuid": get("creator_uuid"),
		"source_uuid":  get("source_uuid"),
	}
}

func exportProjectZip(currentActionRequest *dispatch.Request, projectUUID string) {
	result, err := projectpackage.Export(projectUUID)
	if err != nil {
		if strings.Contains(err.Error(), "不存在") {
			dispatch.RespondJSON(currentActionRequest.Controller, http.StatusNotFound, map[string]interface{}{"status": 404, "code": 404, "msg": err.Error()})
			return
		}
		dispatch.RespondErr(currentActionRequest.Controller, err.Error())
		return
	}
	currentActionRequest.Controller.Ctx.Output.Header("Content-Type", "application/zip")
	currentActionRequest.Controller.Ctx.Output.Header("Content-Disposition", `attachment; filename="project_`+projectUUID+`.zip"`)
	_, _ = currentActionRequest.Controller.Ctx.ResponseWriter.Write(result.Zip)
	currentActionRequest.Controller.Ctx.ResponseWriter.Started = true
}

func importProjectZip(currentActionRequest *dispatch.Request) {
	file, header, err := currentActionRequest.Controller.GetFile("file")
	if err != nil {
		dispatch.RespondErr(currentActionRequest.Controller, "未找到项目包文件")
		return
	}
	defer file.Close()
	data, err := io.ReadAll(io.LimitReader(file, projectpackage.MaxZipBytes+1))
	if err != nil {
		dispatch.RespondErr(currentActionRequest.Controller, "读取项目包失败")
		return
	}
	if len(data) > projectpackage.MaxZipBytes {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusRequestEntityTooLarge, map[string]interface{}{"status": 413, "code": 413, "msg": "项目包超过大小限制"})
		return
	}
	actorName, actorUUID, ok := projectActor(currentActionRequest)
	if !ok {
		return
	}
	result, err := projectpackage.Import(data, actorName, actorUUID)
	if err != nil {
		dispatch.RespondErr(currentActionRequest.Controller, err.Error())
		return
	}
	dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{
		"imported": result.Imported,
		"tables":   result.Tables,
		"assets":   result.Assets,
		"warnings": result.Warnings,
		"projectUuid": result.ProjectUUID,
		"uuid": result.ProjectUUID,
		"file":     filepath.Base(header.Filename),
	})
}

// projectPackageWarnings 保持告警信息稳定输出。
var _ = projectPackageWarningsUnused

func projectPackageWarningsUnused() {}
