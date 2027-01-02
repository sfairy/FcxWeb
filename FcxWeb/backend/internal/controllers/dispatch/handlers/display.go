package handlers

import (
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"time"

	dispatch "fcxweb/backend/internal/controllers/dispatch"
	"fcxweb/backend/internal/service"
)

const (
	displayType2D = 1
	displayType3D = 2
)

func handleDisplayModel(currentActionRequest *dispatch.Request) {
	switch currentActionRequest.Action {
	case "ModelList":
		displayModelList(currentActionRequest)
	case "ModelAdd":
		displayModelAdd(currentActionRequest)
	case "ModelGet", "GetModelDetail":
		displayModelGet(currentActionRequest)
	case "ModelEdit":
		displayModelEdit(currentActionRequest)
	case "ModelDel":
		displayModelDel(currentActionRequest)
	case "ModelLayerGet", "ModelLayerPagerGet":
		displayModelLayerGet(currentActionRequest)
	case "ModelLayerGetByToken", "GetModelLayerByToken":
		displayModelLayerGetByToken(currentActionRequest)
	case "ModelLayerSave", "PageAdd":
		displayModelLayerSave(currentActionRequest)
	case "ModelPageAdd":
		displayModelPageAdd(currentActionRequest)
	case "ModelPageEdit", "PageEdit":
		displayModelPageEdit(currentActionRequest)
	case "ModelPageDel", "PageDel":
		displayModelPageDel(currentActionRequest)
	case "ModelPageSort", "PageSort":
		displayModelPageSort(currentActionRequest)
	case "ModelPageSetHome", "SetHome", "SetHomePage":
		displayModelPageSetHome(currentActionRequest)
	case "ModelLayerCopy", "PageCopy":
		displayModelPageCopy(currentActionRequest)
	case "ModelGetLoginPage", "GetLoginPage":
		displayModelGetLoginPage(currentActionRequest)
	case "GetUserModelList":
		displayGetUserModelList(currentActionRequest)
	case "GetModelUsers":
		displayGetModelUsers(currentActionRequest)
	case "ModelAddUser", "UserAdd", "UserEdit":
		displayAddModelUsers(currentActionRequest)
	case "ModelDelUser", "UserDel":
		displayDelModelUsers(currentActionRequest)
	case "DisplayImageUpload", "ImageUpload", "UploadImage":
		displayImageUpload(currentActionRequest)
	case "DisplayTempleteList", "TemplateList":
		listTable(currentActionRequest, "display_models", nil)
	case "DisplayTempleteGet", "TemplateGet":
		getTable(currentActionRequest, "display_models")
	case "DiscoverRuntimeDevices", "RuntimeDiscover":
		entries, _ := os.ReadDir("static")
		names := make([]string, 0, len(entries))
		for _, modelValue := range entries {
			names = append(names, modelValue.Name())
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{
			"runtime": "web",
			"entries": names,
			"devices": []interface{}{},
			"Devices": []interface{}{},
		})
	case "DownloadToRuntime", "RuntimeDownload":
		target := filepath.Join("static", "runtime.tar.gz")
		if _, err := os.Stat(target); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, "运行时包不存在")
			return
		}
		currentActionRequest.Controller.Ctx.Output.Download(target)
	default:
		handleGenericAction(currentActionRequest)
	}
}

// ---------------------------------------------------------------------------
// 应用/数字孪生模型基础 CRUD 与严格类型隔离
// ---------------------------------------------------------------------------

// displayModelList 返回当前项目下的应用列表（原前端契约：顶层 list，
// 字段 displayUid / DisplayImage / DisplayType 供 2D 应用与 3D 数字孪生共用）。
// 通过 display_type 严格隔离：1=2D 组态应用，2=3D 数字孪生；历史 NULL 记录归入 2D。
func displayModelList(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	query := db.From("display_models").Filter("deleted_at IS NULL")
	projectUUID := strings.TrimSpace(currentActionRequest.ProjectUUID())
	if projectUUID != "" {
		query = query.Filter("project_uuid = ?", projectUUID)
	}
	if displayType := currentActionRequest.Str("DisplayType", "display_type"); displayType != "" {
		if value, err := strconv.Atoi(displayType); err == nil && hasColumn(db, "display_models", "display_type") {
			if value == displayType2D {
				query = query.Filter("(display_type = ? OR display_type IS NULL)", displayType2D)
			} else {
				query = query.Filter("display_type = ?", value)
			}
		}
	}
	rows := make([]map[string]interface{}, 0)
	if err := query.Sort("id DESC").All(&rows).Error; err != nil {
		dispatch.RespondErr(currentActionRequest.Controller, "查询失败: "+err.Error())
		return
	}
	list := make([]map[string]interface{}, 0, len(rows))
	for _, row := range rows {
		list = append(list, displayModelSummary(row))
	}
	dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
		"code": 1000, "msg": "ok", "total": len(list), "list": list,
	})
}

func displayModelSummary(row map[string]interface{}) map[string]interface{} {
	uid := displayRowString(row, "display_model_uid")
	image := displayRowString(row, "display_image")
	displayType := displayRowInt(row, "display_type", displayType2D)
	if displayType != displayType3D {
		displayType = displayType2D
	}
	return map[string]interface{}{
		"ID":                row["id"],
		"id":                row["id"],
		"name":              row["name"],
		"description":       row["description"],
		"project_uuid":      row["project_uuid"],
		"displayUid":        uid,
		"uuid":              uid,
		"display_model_uid": uid,
		"DisplayImage":      image,
		"display_image":     image,
		"DisplayType":       displayType,
		"display_type":      displayType,
	}
}

// displayModelGet 读取单个应用/数字孪生模型基本信息。
func displayModelGet(currentActionRequest *dispatch.Request) {
	modelID := currentActionRequest.Str("display_model_uid", "uuid", "muid", "displayUid", "DisplayUID", "id")
	if modelID == "" {
		dispatch.RespondErr(currentActionRequest.Controller, "缺少应用ID")
		return
	}
	model, err := findDisplayModel(currentActionRequest.DB(), modelID)
	if err != nil || len(model) == 0 {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
			"code": 0, "msg": "应用不存在", "model": nil, "data": nil,
		})
		return
	}
	if !canAccessDisplayModel(currentActionRequest, model) {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusForbidden, map[string]interface{}{
			"status": 403, "msg": "无权访问其他项目的应用",
		})
		return
	}
	summary := displayModelSummary(model)
	dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
		"code": 0, "msg": "ok", "model": summary, "data": summary,
	})
}

// displayModelDel 删除应用，兼容 displayUid 参数；原前端契约：200 成功、2004 绑定中、其余失败。
func displayModelDel(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	uid := currentActionRequest.Str("displayUid", "display_model_uid", "uuid", "id")
	if uid == "" {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": 500, "msg": "缺少应用ID"})
		return
	}
	var existing map[string]interface{}
	if err := db.From("display_models").Filter("deleted_at IS NULL").Filter("display_model_uid = ?", uid).One(&existing).Error; err != nil || len(existing) == 0 {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": 500, "msg": "应用不存在"})
		return
	}
	if !canAccessDisplayModel(currentActionRequest, existing) {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusForbidden, map[string]interface{}{
			"status": 403, "msg": "无权删除其他项目的应用",
		})
		return
	}
	now := time.Now()
	_ = db.From("display_model_layer").Filter("model_id = ?", uid).Change("deleted_at", now)
	_ = db.From("display_models_user_list").Filter("display_model_uid = ?", uid).Change("deleted_at", now)
	if changeQuery := db.From("display_models").Filter("display_model_uid = ?", uid).Change("deleted_at", now); changeQuery.Error != nil {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": 500, "msg": changeQuery.Error.Error()})
		return
	}
	dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": 200, "msg": "删除成功"})
}

// displayModelAdd 创建组态/数字孪生应用，返回原前端契约业务码：
// 4002 成功、4001 应用已存在、4003 添加失败。
func displayModelAdd(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	name := strings.TrimSpace(currentActionRequest.Str("name"))
	description := currentActionRequest.Str("description")
	if name == "" {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": 4003, "msg": "应用名称不能为空"})
		return
	}
	projectUUID := strings.TrimSpace(currentActionRequest.ProjectUUID())
	if projectUUID == "" {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": 4003, "msg": "缺少项目ID"})
		return
	}
	displayType := currentActionRequest.IntVal(displayType2D, "DisplayType", "display_type")
	if displayType != displayType2D && displayType != displayType3D {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": 4003, "msg": "无效的应用类型"})
		return
	}
	existingQuery := db.From("display_models").Filter("deleted_at IS NULL").Filter("project_uuid = ?", projectUUID).Filter("name = ?", name)
	if hasColumn(db, "display_models", "display_type") {
		if displayType == displayType2D {
			existingQuery = existingQuery.Filter("(display_type = ? OR display_type IS NULL)", displayType2D)
		} else {
			existingQuery = existingQuery.Filter("display_type = ?", displayType)
		}
	}
	var existed int64
	_ = existingQuery.Total(&existed)
	if existed > 0 {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": 4001, "msg": "应用已经存在"})
		return
	}
	uid := strings.TrimSpace(currentActionRequest.Str("display_model_uid", "uuid"))
	if uid == "" {
		uid = newUUID()
	}
	now := time.Now()
	row := map[string]interface{}{
		"name":              name,
		"description":       description,
		"display_model_uid": uid,
		"project_uuid":      projectUUID,
		"display_type":      displayType,
		"display_image":     "",
		"created_at":        now,
		"updated_at":        now,
	}
	if err := db.From("display_models").Insert(row).Error; err != nil {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": 4003, "msg": err.Error()})
		return
	}
	// 创建默认页面，保证点击“设计”即可直接进入可编辑画布。
	_, _ = createDisplayDefaultPage(db, uid, displayType, "主页", "", nil)
	dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
		"code": 4002,
		"msg":  "应用添加成功",
		"data": map[string]interface{}{
			"DisplayModelUid":   uid,
			"display_model_uid": uid,
			"uuid":              uid,
			"name":              name,
			"description":       description,
			"DisplayType":       displayType,
		},
	})
}

// displayModelEdit 编辑应用，兼容 {uuid, updateData:{name,description}} 请求体；
// 原前端契约业务码：200 成功、4001 应用已存在、500 编辑失败。
func displayModelEdit(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	uid := currentActionRequest.Str("display_model_uid", "uuid", "id")
	if uid == "" {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": 500, "msg": "缺少应用ID"})
		return
	}
	var existing map[string]interface{}
	if err := db.From("display_models").Filter("deleted_at IS NULL").Filter("display_model_uid = ?", uid).One(&existing).Error; err != nil || len(existing) == 0 {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": 500, "msg": "应用不存在"})
		return
	}
	if !canAccessDisplayModel(currentActionRequest, existing) {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusForbidden, map[string]interface{}{
			"status": 403, "msg": "无权修改其他项目的应用",
		})
		return
	}
	update := map[string]interface{}{}
	if raw, ok := currentActionRequest.Params["updateData"].(map[string]interface{}); ok {
		for key, value := range raw {
			update[strings.ToLower(key)] = value
		}
	}
	name := strings.TrimSpace(fmt.Sprint(update["name"]))
	if name == "" || name == "<nil>" {
		name = strings.TrimSpace(currentActionRequest.Str("name"))
	}
	description := fmt.Sprint(update["description"])
	if description == "<nil>" || description == "" {
		description = currentActionRequest.Str("description")
	}
	if name == "" {
		name = displayRowString(existing, "name")
	}
	if description == "" {
		description = displayRowString(existing, "description")
	}
	projectUUID := displayRowString(existing, "project_uuid")
	displayType := displayRowInt(existing, "display_type", displayType2D)
	if displayType != displayType3D {
		displayType = displayType2D
	}
	var duplicated int64
	dupQuery := db.From("display_models").Filter("deleted_at IS NULL").Filter("project_uuid = ?", projectUUID).Filter("name = ?", name).Filter("display_model_uid <> ?", uid)
	if hasColumn(db, "display_models", "display_type") {
		if displayType == displayType2D {
			dupQuery = dupQuery.Filter("(display_type = ? OR display_type IS NULL)", displayType2D)
		} else {
			dupQuery = dupQuery.Filter("display_type = ?", displayType)
		}
	}
	_ = dupQuery.Total(&duplicated)
	if duplicated > 0 {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": 4001, "msg": "应用已经存在"})
		return
	}
	changes := map[string]interface{}{"name": name, "description": description}
	if hasColumn(db, "display_models", "updated_at") {
		changes["updated_at"] = time.Now()
	}
	if modifyQuery := db.From("display_models").Filter("display_model_uid = ?", uid).Modify(changes); modifyQuery.Error != nil {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": 500, "msg": modifyQuery.Error.Error()})
		return
	}
	dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
		"code": 200,
		"msg":  "编辑成功",
		"data": map[string]interface{}{"uuid": uid, "name": name, "description": description},
	})
}

// ---------------------------------------------------------------------------
// 页面与图层读写（2D/3D 共用）
// ---------------------------------------------------------------------------

// displayModelLayerGet 返回应用/数字孪生的全部页面及其 layer/components JSON，
// 兼容原前端契约：顶层 code=0、layer 为页面数组（PageId/PageName/PageType/modelId）。
func displayModelLayerGet(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	modelID := currentActionRequest.Str("muid", "model_id", "modelId", "display_model_uid", "uuid", "displayUid")
	pageID := currentActionRequest.Str("pageid", "pageId", "page_id")
	if modelID == "" {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
			"code": -1, "msg": "缺少应用ID", "layer": []interface{}{}, "pages": []interface{}{},
		})
		return
	}
	model, err := findDisplayModel(db, modelID)
	if err != nil || len(model) == 0 {
		// 原程序在模型不存在时仍返回 code=0 空页面，前端按空画布处理。
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
			"code": 0, "msg": "ok", "layer": []interface{}{}, "pages": []interface{}{}, "model": nil,
		})
		return
	}
	if !canAccessDisplayModel(currentActionRequest, model) {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusForbidden, map[string]interface{}{
			"status": 403, "msg": "无权访问其他项目的应用",
		})
		return
	}
	uid := displayRowString(model, "display_model_uid")
	displayType := displayRowInt(model, "display_type", displayType2D)
	if displayType != displayType3D {
		displayType = displayType2D
	}
	rows := loadDisplayPages(db, uid)
	if len(rows) == 0 {
		if created, createErr := createDisplayDefaultPage(db, uid, displayType, "主页", "", nil); createErr == nil && created != nil {
			rows = []map[string]interface{}{created}
		}
	}
	if pageID != "" {
		filtered := make([]map[string]interface{}, 0, 1)
		for _, row := range rows {
			if displayRowString(row, "page_id") == pageID {
				filtered = append(filtered, row)
			}
		}
		if len(filtered) > 0 {
			rows = filtered
		}
	}
	pages := make([]map[string]interface{}, 0, len(rows))
	for _, row := range rows {
		pages = append(pages, normalizeDisplayPage(row, uid, displayType))
	}
	summary := displayModelSummary(model)
	dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
		"code": 0, "msg": "ok", "layer": pages, "pages": pages, "model": summary,
	})
}

func displayModelLayerGetByToken(currentActionRequest *dispatch.Request) {
	// 分享令牌校验由专门的分享能力处理，此处保持未授权响应契约。
	dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
		"code": -1, "msg": "无效的分享令牌",
	})
}

// displayModelLayerSave 保存当前页面的 layer/components。兼容 AI 生成流程与编辑器：
//
//	{muid, pageid, saveData: {layer: {...}, components: {...}}}
func displayModelLayerSave(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	modelID := currentActionRequest.Str("muid", "model_id", "modelId", "display_model_uid", "uuid", "displayUid")
	pageID := currentActionRequest.Str("pageid", "pageId", "page_id")
	pageName := strings.TrimSpace(currentActionRequest.Str("pageName", "page_name", "name"))
	layerRaw, componentsRaw, hasPayload := extractDisplaySavePayload(currentActionRequest)

	var model map[string]interface{}
	var err error
	if modelID != "" {
		model, err = findDisplayModel(db, modelID)
		if err != nil || len(model) == 0 {
			dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": -1, "msg": "应用不存在"})
			return
		}
		if !canAccessDisplayModel(currentActionRequest, model) {
			dispatch.RespondJSON(currentActionRequest.Controller, http.StatusForbidden, map[string]interface{}{
				"status": 403, "msg": "无权修改其他项目的应用",
			})
			return
		}
	}

	var existing map[string]interface{}
	if pageID != "" {
		_ = db.From("display_model_layer").Filter("page_id = ?", pageID).Filter("deleted_at IS NULL").One(&existing).Error
		if len(existing) > 0 {
			existingModelID := displayRowString(existing, "model_id")
			if modelID == "" {
				modelID = existingModelID
				model, err = findDisplayModel(db, modelID)
				if err == nil && len(model) > 0 && !canAccessDisplayModel(currentActionRequest, model) {
					dispatch.RespondJSON(currentActionRequest.Controller, http.StatusForbidden, map[string]interface{}{
						"status": 403, "msg": "无权修改其他项目的应用",
					})
					return
				}
			}
			if existingModelID != "" && modelID != existingModelID {
				dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": -1, "msg": "页面不属于当前应用"})
				return
			}
		}
	}

	if modelID == "" {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": -1, "msg": "缺少应用ID"})
		return
	}
	if len(model) == 0 {
		model, err = findDisplayModel(db, modelID)
		if err != nil || len(model) == 0 {
			dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": -1, "msg": "应用不存在"})
			return
		}
		if !canAccessDisplayModel(currentActionRequest, model) {
			dispatch.RespondJSON(currentActionRequest.Controller, http.StatusForbidden, map[string]interface{}{
				"status": 403, "msg": "无权修改其他项目的应用",
			})
			return
		}
	}
	displayType := displayRowInt(model, "display_type", displayType2D)
	if displayType != displayType3D {
		displayType = displayType2D
	}

	if len(existing) > 0 {
		// 更新已有页面，未提供的 layer/components 保持原值。
		pageID = displayRowString(existing, "page_id")
		changes := map[string]interface{}{"updated_at": time.Now()}
		if hasPayload {
			if layerRaw != nil {
				changes["layer"] = encodeDisplayJSON(layerRaw, defaultDisplayLayerJSON(displayType))
			}
			if componentsRaw != nil {
				changes["components"] = encodeDisplayJSON(componentsRaw, defaultDisplayComponentsJSON(displayType))
			}
		}
		if pageName != "" {
			changes["page_name"] = pageName
		}
		if modifyErr := db.From("display_model_layer").Filter("page_id = ?", pageID).Modify(changes).Error; modifyErr != nil {
			dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": -1, "msg": "保存失败: " + modifyErr.Error()})
			return
		}
		touchDisplayModel(db, modelID)
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
			"code": 0, "msg": "保存成功",
			"pageId": pageID, "PageId": pageID, "page_id": pageID, "pageid": pageID,
			"data": map[string]interface{}{"PageId": pageID, "pageId": pageID, "page_id": pageID},
		})
		return
	}

	// 新建页面（pageID 为空时优先复用首页，若不存在则新建）。
	if pageID == "" {
		rows := loadDisplayPages(db, modelID)
		if len(rows) > 0 {
			pageID = displayRowString(rows[0], "page_id")
			changes := map[string]interface{}{"updated_at": time.Now()}
			if hasPayload {
				if layerRaw != nil {
					changes["layer"] = encodeDisplayJSON(layerRaw, defaultDisplayLayerJSON(displayType))
				}
				if componentsRaw != nil {
					changes["components"] = encodeDisplayJSON(componentsRaw, defaultDisplayComponentsJSON(displayType))
				}
			}
			if pageName != "" {
				changes["page_name"] = pageName
			}
			if modifyErr := db.From("display_model_layer").Filter("page_id = ?", pageID).Modify(changes).Error; modifyErr != nil {
				dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": -1, "msg": "保存失败: " + modifyErr.Error()})
				return
			}
			touchDisplayModel(db, modelID)
			dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
				"code": 0, "msg": "保存成功",
				"pageId": pageID, "PageId": pageID, "page_id": pageID, "pageid": pageID,
				"data": map[string]interface{}{"PageId": pageID, "pageId": pageID, "page_id": pageID},
			})
			return
		}
		pageID = newUUID()
	}
	if pageName == "" {
		pageName = "主页"
	}
	layerJSON := defaultDisplayLayerJSON(displayType)
	componentsJSON := defaultDisplayComponentsJSON(displayType)
	if hasPayload {
		if layerRaw != nil {
			layerJSON = encodeDisplayJSON(layerRaw, layerJSON)
		}
		if componentsRaw != nil {
			componentsJSON = encodeDisplayJSON(componentsRaw, componentsJSON)
		}
	}
	if _, createErr := createDisplayDefaultPage(db, modelID, displayType, pageName, pageID, map[string]string{"layer": layerJSON, "components": componentsJSON}); createErr != nil {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": -1, "msg": "保存失败: " + createErr.Error()})
		return
	}
	touchDisplayModel(db, modelID)
	dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
		"code": 0, "msg": "保存成功",
		"pageId": pageID, "PageId": pageID, "page_id": pageID, "pageid": pageID,
		"data": map[string]interface{}{"PageId": pageID, "pageId": pageID, "page_id": pageID},
	})
}

func displayModelPageAdd(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	modelID := currentActionRequest.Str("muid", "model_id", "modelId", "display_model_uid", "modelUid", "uuid")
	if modelID == "" {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": -1, "msg": "缺少应用ID"})
		return
	}
	model, err := findDisplayModel(db, modelID)
	if err != nil || len(model) == 0 {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": -1, "msg": "应用不存在"})
		return
	}
	if !canAccessDisplayModel(currentActionRequest, model) {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusForbidden, map[string]interface{}{
			"status": 403, "msg": "无权修改其他项目的应用",
		})
		return
	}
	uid := displayRowString(model, "display_model_uid")
	displayType := displayRowInt(model, "display_type", displayType2D)
	if displayType != displayType3D {
		displayType = displayType2D
	}
	pageName := strings.TrimSpace(currentActionRequest.Str("pageName", "page_name", "name"))
	if pageName == "" {
		pageName = fmt.Sprintf("页面 %d", len(loadDisplayPages(db, uid))+1)
	}
	pageID := strings.TrimSpace(currentActionRequest.Str("pageid", "pageId", "page_id"))
	if pageID == "" {
		pageID = newUUID()
	}
	pageType := currentActionRequest.IntVal(displayType, "pageType", "page_type")
	isHome := currentActionRequest.IntVal(0, "isHome", "is_home")
	if len(loadDisplayPages(db, uid)) == 0 {
		isHome = 1
	}
	layerRaw, componentsRaw, hasPayload := extractDisplaySavePayload(currentActionRequest)
	overrides := map[string]string{}
	if hasPayload {
		if layerRaw != nil {
			overrides["layer"] = encodeDisplayJSON(layerRaw, defaultDisplayLayerJSON(displayType))
		}
		if componentsRaw != nil {
			overrides["components"] = encodeDisplayJSON(componentsRaw, defaultDisplayComponentsJSON(displayType))
		}
	}
	row, createErr := createDisplayDefaultPage(db, uid, pageType, pageName, pageID, overrides)
	if createErr != nil {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": -1, "msg": "页面添加失败: " + createErr.Error()})
		return
	}
	if isHome == 1 {
		_ = db.From("display_model_layer").Filter("model_id = ?", uid).Change("is_home", 0)
		_ = db.From("display_model_layer").Filter("page_id = ?", pageID).Change("is_home", 1)
		row["is_home"] = 1
	}
	touchDisplayModel(db, uid)
	page := normalizeDisplayPage(row, uid, displayType)
	dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
		"code": 0, "msg": "页面添加成功",
		"data": page, "page": page,
		"PageId": page["PageId"], "pageId": page["PageId"], "page_id": page["PageId"],
		"PageName": page["PageName"], "page_name": page["PageName"],
		"Layer": page["Layer"], "Components": page["Components"],
	})
}

func displayModelPageEdit(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	pageID := currentActionRequest.Str("pageid", "pageId", "page_id", "id", "uuid")
	if pageID == "" {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": -1, "msg": "缺少页面ID"})
		return
	}
	var existing map[string]interface{}
	if err := db.From("display_model_layer").Filter("page_id = ?", pageID).Filter("deleted_at IS NULL").One(&existing).Error; err != nil || len(existing) == 0 {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": -1, "msg": "页面不存在"})
		return
	}
	modelID := displayRowString(existing, "model_id")
	model, _ := findDisplayModel(db, modelID)
	if len(model) > 0 && !canAccessDisplayModel(currentActionRequest, model) {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusForbidden, map[string]interface{}{
			"status": 403, "msg": "无权修改其他项目的应用",
		})
		return
	}
	changes := map[string]interface{}{"updated_at": time.Now()}
	if pageName := strings.TrimSpace(currentActionRequest.Str("pageName", "page_name", "name")); pageName != "" {
		changes["page_name"] = pageName
	}
	if _, ok := currentActionRequest.Val("isLogin", "is_login"); ok {
		changes["is_login"] = currentActionRequest.IntVal(0, "isLogin", "is_login")
	}
	if _, ok := currentActionRequest.Val("pageType", "page_type"); ok {
		changes["page_type"] = currentActionRequest.IntVal(displayType2D, "pageType", "page_type")
	}
	layerRaw, componentsRaw, hasPayload := extractDisplaySavePayload(currentActionRequest)
	if hasPayload {
		if layerRaw != nil {
			changes["layer"] = encodeDisplayJSON(layerRaw, "{}")
		}
		if componentsRaw != nil {
			changes["components"] = encodeDisplayJSON(componentsRaw, "{}")
		}
	}
	if isHomeRaw, ok := currentActionRequest.Val("isHome", "is_home"); ok {
		isHome := currentActionRequest.IntVal(0, "isHome", "is_home")
		if isHome == 1 {
			_ = db.From("display_model_layer").Filter("model_id = ?", modelID).Change("is_home", 0)
			changes["is_home"] = 1
		} else if fmt.Sprint(isHomeRaw) != "<nil>" {
			changes["is_home"] = isHome
		}
	}
	if modifyErr := db.From("display_model_layer").Filter("page_id = ?", pageID).Modify(changes).Error; modifyErr != nil {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": -1, "msg": "保存失败: " + modifyErr.Error()})
		return
	}
	touchDisplayModel(db, modelID)
	dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
		"code": 0, "msg": "保存成功", "pageId": pageID, "PageId": pageID, "page_id": pageID,
	})
}

func displayModelPageDel(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	pageID := currentActionRequest.Str("pageid", "pageId", "page_id", "id", "uuid")
	if pageID == "" {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": -1, "msg": "缺少页面ID"})
		return
	}
	var existing map[string]interface{}
	if err := db.From("display_model_layer").Filter("page_id = ?", pageID).Filter("deleted_at IS NULL").One(&existing).Error; err != nil || len(existing) == 0 {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": -1, "msg": "页面不存在"})
		return
	}
	modelID := displayRowString(existing, "model_id")
	model, _ := findDisplayModel(db, modelID)
	if len(model) > 0 && !canAccessDisplayModel(currentActionRequest, model) {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusForbidden, map[string]interface{}{
			"status": 403, "msg": "无权删除其他项目的应用页面",
		})
		return
	}
	rows := loadDisplayPages(db, modelID)
	if len(rows) <= 1 {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": -1, "msg": "至少保留一个页面"})
		return
	}
	wasHome := displayRowInt(existing, "is_home", 0) == 1
	_ = db.From("display_model_layer").Filter("page_id = ?", pageID).Change("deleted_at", time.Now())
	if wasHome {
		for _, row := range rows {
			nextID := displayRowString(row, "page_id")
			if nextID == pageID {
				continue
			}
			_ = db.From("display_model_layer").Filter("page_id = ?", nextID).Change("is_home", 1)
			break
		}
	}
	touchDisplayModel(db, modelID)
	dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
		"code": 0, "msg": "页面删除成功", "pageId": pageID, "page_id": pageID,
	})
}

func displayModelPageSort(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	type sortItem struct {
		PageID string
		Order  int
		HasOrd bool
	}
	items := make([]sortItem, 0)
	addItem := func(rawPageID string, order int, hasOrder bool) {
		if rawPageID == "" || rawPageID == "<nil>" {
			return
		}
		items = append(items, sortItem{PageID: rawPageID, Order: order, HasOrd: hasOrder})
	}
	parseList := func(raw interface{}) {
		list, ok := raw.([]interface{})
		if !ok {
			return
		}
		for index, entry := range list {
			entryMap, ok := entry.(map[string]interface{})
			if !ok {
				if text, ok := entry.(string); ok {
					addItem(text, index, true)
				}
				continue
			}
			pageID := displayMapString(entryMap, "page_id", "pageId", "pageid", "id")
			order := index
			hasOrder := true
			if rawOrder, ok := entryMap["sort_order"]; ok {
				if parsed, err := strconv.Atoi(fmt.Sprint(rawOrder)); err == nil {
					order = parsed
				}
			}
			addItem(pageID, order, hasOrder)
		}
	}
	if rawBody := currentActionRequest.Controller.Ctx.Input.RequestBody; len(rawBody) > 0 {
		var decoded interface{}
		if json.Unmarshal(rawBody, &decoded) == nil {
			switch value := decoded.(type) {
			case []interface{}:
				parseList(value)
			case map[string]interface{}:
				if list, ok := value["pages"]; ok {
					parseList(list)
				} else if list, ok := value["list"]; ok {
					parseList(list)
				}
			}
		}
	}
	if len(items) == 0 {
		if raw, ok := dispatch.LookupParam(currentActionRequest.Params, "pages"); ok {
			parseList(raw)
		}
	}
	if len(items) == 0 {
		if raw, ok := dispatch.LookupParam(currentActionRequest.Params, "pageIds"); ok {
			parseList(raw)
		}
	}
	for index, item := range items {
		var page map[string]interface{}
		if err := db.From("display_model_layer").Filter("page_id = ?", item.PageID).Filter("deleted_at IS NULL").One(&page).Error; err != nil || len(page) == 0 {
			continue
		}
		model, _ := findDisplayModel(db, displayRowString(page, "model_id"))
		if len(model) > 0 && !canAccessDisplayModel(currentActionRequest, model) {
			dispatch.RespondJSON(currentActionRequest.Controller, http.StatusForbidden, map[string]interface{}{
				"status": 403, "msg": "无权修改其他项目的应用页面",
			})
			return
		}
		order := index
		if item.HasOrd {
			order = item.Order
		}
		_ = db.From("display_model_layer").Filter("page_id = ?", item.PageID).Change("sort_order", order)
	}
	dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
		"code": 0, "msg": "排序成功", "sorted": len(items),
	})
}

func displayModelPageSetHome(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	pageID := currentActionRequest.Str("pageid", "pageId", "page_id", "id", "uuid")
	if pageID == "" {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": -1, "msg": "缺少页面ID"})
		return
	}
	var page map[string]interface{}
	if err := db.From("display_model_layer").Filter("page_id = ?", pageID).Filter("deleted_at IS NULL").One(&page).Error; err != nil || len(page) == 0 {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": -1, "msg": "页面不存在"})
		return
	}
	modelID := currentActionRequest.Str("model_id", "modelId", "muid")
	if modelID == "" {
		modelID = displayRowString(page, "model_id")
	}
	if displayRowString(page, "model_id") != modelID {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": -1, "msg": "页面不属于当前应用"})
		return
	}
	model, _ := findDisplayModel(db, modelID)
	if len(model) > 0 && !canAccessDisplayModel(currentActionRequest, model) {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusForbidden, map[string]interface{}{
			"status": 403, "msg": "无权修改其他项目的应用页面",
		})
		return
	}
	_ = db.From("display_model_layer").Filter("model_id = ?", modelID).Filter("deleted_at IS NULL").Change("is_home", 0)
	_ = db.From("display_model_layer").Filter("page_id = ?", pageID).Change("is_home", 1)
	dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
		"code": 0, "msg": "设置成功", "page_id": pageID, "pageId": pageID, "is_home": 1,
	})
}

func displayModelPageCopy(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	srcID := currentActionRequest.Str("page_id", "pageId", "pageid", "source_id", "id")
	if srcID == "" {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": -1, "msg": "缺少源页面ID"})
		return
	}
	var src map[string]interface{}
	if err := db.From("display_model_layer").Filter("page_id = ?", srcID).Filter("deleted_at IS NULL").One(&src).Error; err != nil || len(src) == 0 {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": -1, "msg": "源页面不存在"})
		return
	}
	modelID := displayRowString(src, "model_id")
	model, _ := findDisplayModel(db, modelID)
	if len(model) > 0 && !canAccessDisplayModel(currentActionRequest, model) {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusForbidden, map[string]interface{}{
			"status": 403, "msg": "无权复制其他项目的应用页面",
		})
		return
	}
	displayType := displayRowInt(model, "display_type", displayType2D)
	if displayType != displayType3D {
		displayType = displayType2D
	}
	rows := loadDisplayPages(db, modelID)
	maxOrder := -1
	for _, row := range rows {
		if order := displayRowInt(row, "sort_order", 0); order > maxOrder {
			maxOrder = order
		}
	}
	now := time.Now()
	pageID := newUUID()
	pageName := strings.TrimSpace(currentActionRequest.Str("pageName", "page_name", "name"))
	if pageName == "" {
		pageName = displayRowString(src, "page_name") + " (副本)"
	}
	row := map[string]interface{}{
		"created_at": now,
		"updated_at": now,
		"model_id":   modelID,
		"page_name":  pageName,
		"page_id":    pageID,
		"is_home":    0,
		"page_type":  displayRowInt(src, "page_type", displayType),
		"layer":      displayRowString(src, "layer"),
		"components": displayRowString(src, "components"),
		"is_login":   0,
		"sort_order": maxOrder + 1,
	}
	if row["layer"] == "" {
		row["layer"] = defaultDisplayLayerJSON(displayType)
	}
	if row["components"] == "" {
		row["components"] = defaultDisplayComponentsJSON(displayType)
	}
	if insertErr := db.From("display_model_layer").Insert(row).Error; insertErr != nil {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": -1, "msg": "页面复制失败: " + insertErr.Error()})
		return
	}
	touchDisplayModel(db, modelID)
	page := normalizeDisplayPage(row, modelID, displayType)
	dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
		"code": 0, "msg": "页面复制成功", "data": page, "page": page,
		"PageId": page["PageId"], "pageId": page["PageId"], "page_id": page["PageId"],
	})
}

func displayModelGetLoginPage(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	var page map[string]interface{}
	_ = db.From("display_model_layer").Filter("is_login = 1").Filter("deleted_at IS NULL").One(&page).Error
	if len(page) == 0 {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": -1, "msg": "未设置登录页"})
		return
	}
	dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
		"code": 0, "msg": "ok", "data": page, "page": page,
	})
}

// ---------------------------------------------------------------------------
// 用户可见应用列表与授权用户管理
// ---------------------------------------------------------------------------

func displayGetUserModelList(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	projectUUID := strings.TrimSpace(currentActionRequest.ProjectUUID())
	claims := currentActionRequest.Claims()
	if projectUUID == "" && claims != nil {
		projectUUID = strings.TrimSpace(claims.ProjectUUID)
	}
	if projectUUID == "" {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
			"code": 0, "msg": "缺少项目上下文", "list": []interface{}{}, "total": 0,
		})
		return
	}
	query := db.From("display_models").Filter("deleted_at IS NULL").Filter("project_uuid = ?", projectUUID)
	rows := make([]map[string]interface{}, 0)
	if err := query.Sort("id DESC").All(&rows).Error; err != nil {
		dispatch.RespondErr(currentActionRequest.Controller, "查询失败: "+err.Error())
		return
	}
	allowedUIDs := map[string]bool{}
	if claims != nil && !claims.Admin {
		targetUser := strings.TrimSpace(currentActionRequest.Str("uuid", "user_uuid", "userUuid"))
		if targetUser == "" {
			targetUser = claims.UUID
		}
		if targetUser != "" && targetUser != claims.UUID {
			// 普通用户只能查询自己的应用列表。
			dispatch.RespondJSON(currentActionRequest.Controller, http.StatusForbidden, map[string]interface{}{
				"status": 403, "msg": "无权查看其他用户的应用列表",
			})
			return
		}
		assignments := make([]map[string]interface{}, 0)
		_ = db.From("display_models_user_list").Filter("deleted_at IS NULL").Filter("project_uuid = ?", projectUUID).Filter("user_uuid = ?", targetUser).All(&assignments).Error
		for _, assignment := range assignments {
			allowedUIDs[displayRowString(assignment, "display_model_uid")] = true
		}
	}
	list := make([]map[string]interface{}, 0, len(rows))
	for _, row := range rows {
		uid := displayRowString(row, "display_model_uid")
		if claims != nil && !claims.Admin && !allowedUIDs[uid] {
			continue
		}
		list = append(list, displayModelSummary(row))
	}
	dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
		"code": 0, "msg": "ok", "total": len(list), "list": list,
	})
}

func displayGetModelUsers(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	displayUID := currentActionRequest.Str("displayuuid", "displayUid", "display_model_uid", "muid", "uuid")
	if displayUID == "" {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": -1, "msg": "缺少应用ID", "List": []interface{}{}})
		return
	}
	model, _ := findDisplayModel(db, displayUID)
	if len(model) > 0 && !canAccessDisplayModel(currentActionRequest, model) {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusForbidden, map[string]interface{}{
			"status": 403, "msg": "无权查看其他项目的应用授权",
		})
		return
	}
	rows := make([]map[string]interface{}, 0)
	_ = db.From("display_models_user_list").Filter("deleted_at IS NULL").Filter("display_model_uid = ?", displayUID).All(&rows).Error
	list := make([]map[string]interface{}, 0, len(rows))
	for _, row := range rows {
		userUUID := displayRowString(row, "user_uuid")
		list = append(list, map[string]interface{}{
			"suuid":             userUUID,
			"user_uuid":         userUUID,
			"uuid":              userUUID,
			"user":              row["user"],
			"user_name":         row["user_name"],
			"name":              row["user_name"],
			"display_model_uid": displayUID,
		})
	}
	dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
		"code": 200, "msg": "ok", "List": list, "list": list, "total": len(list),
	})
}

func displayAddModelUsers(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	displayUID := currentActionRequest.Str("displayuuid", "displayUid", "display_model_uid", "muid")
	if displayUID == "" {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": -1, "msg": "缺少应用ID"})
		return
	}
	model, err := findDisplayModel(db, displayUID)
	if err != nil || len(model) == 0 {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": -1, "msg": "应用不存在"})
		return
	}
	if !canAccessDisplayModel(currentActionRequest, model) {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusForbidden, map[string]interface{}{
			"status": 403, "msg": "无权修改其他项目的应用授权",
		})
		return
	}
	projectUUID := displayRowString(model, "project_uuid")
	usersRaw, ok := dispatch.LookupParam(currentActionRequest.Params, "users")
	if !ok {
		usersRaw = currentActionRequest.Params["users"]
	}
	usersList, _ := usersRaw.([]interface{})
	if len(usersList) == 0 {
		// 兼容单个用户对象或 uuid 字符串。
		if single, exists := dispatch.LookupParam(currentActionRequest.Params, "user"); exists {
			usersList = []interface{}{single}
		}
	}
	added := 0
	for _, entry := range usersList {
		userUUID := ""
		username := ""
		userName := ""
		switch value := entry.(type) {
		case string:
			userUUID = strings.TrimSpace(value)
		case map[string]interface{}:
			userUUID = displayMapString(value, "uuid", "suuid", "user_uuid", "userUuid", "key")
			username = displayMapString(value, "Username", "username", "user")
			userName = displayMapString(value, "title", "name", "user_name", "Name")
		}
		if userUUID == "" {
			continue
		}
		if username == "" || userName == "" {
			// 从用户表补全用户名与显示名。
			if userRow, userErr := findDisplayUser(db, userUUID); userErr == nil && len(userRow) > 0 {
				if username == "" {
					username = displayRowString(userRow, "username")
				}
				if userName == "" {
					userName = displayRowString(userRow, "name")
				}
			}
		}
		if username == "" {
			username = userUUID
		}
		if userName == "" {
			userName = username
		}
		var existed int64
		_ = db.From("display_models_user_list").Filter("deleted_at IS NULL").Filter("display_model_uid = ?", displayUID).Filter("user_uuid = ?", userUUID).Total(&existed)
		if existed > 0 {
			continue
		}
		now := time.Now()
		_ = db.From("display_models_user_list").Insert(map[string]interface{}{
			"created_at":        now,
			"updated_at":        now,
			"project_uuid":      projectUUID,
			"user_uuid":         userUUID,
			"user":              username,
			"user_name":         userName,
			"display_model_uid": displayUID,
		}).Error
		added++
	}
	dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
		"code": 200, "msg": "授权成功", "added": added,
	})
}

func displayDelModelUsers(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	displayUID := currentActionRequest.Str("displayuuid", "displayUid", "display_model_uid", "muid")
	if displayUID == "" {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": -1, "msg": "缺少应用ID"})
		return
	}
	model, err := findDisplayModel(db, displayUID)
	if err != nil || len(model) == 0 {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": -1, "msg": "应用不存在"})
		return
	}
	if !canAccessDisplayModel(currentActionRequest, model) {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusForbidden, map[string]interface{}{
			"status": 403, "msg": "无权修改其他项目的应用授权",
		})
		return
	}
	usersRaw, ok := dispatch.LookupParam(currentActionRequest.Params, "users")
	if !ok {
		usersRaw = currentActionRequest.Params["users"]
	}
	usersList, _ := usersRaw.([]interface{})
	if len(usersList) == 0 {
		if single, exists := dispatch.LookupParam(currentActionRequest.Params, "user"); exists {
			usersList = []interface{}{single}
		}
	}
	now := time.Now()
	removed := 0
	for _, entry := range usersList {
		userUUID := ""
		switch value := entry.(type) {
		case string:
			userUUID = strings.TrimSpace(value)
		case map[string]interface{}:
			userUUID = displayMapString(value, "uuid", "suuid", "user_uuid", "userUuid", "key")
		}
		if userUUID == "" {
			continue
		}
		tx := db.From("display_models_user_list").Filter("display_model_uid = ?", displayUID).Filter("user_uuid = ?", userUUID).Filter("deleted_at IS NULL").Change("deleted_at", now)
		removed += int(tx.RowsAffected)
	}
	dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
		"code": 200, "msg": "取消授权成功", "removed": removed,
	})
}

// ---------------------------------------------------------------------------
// 封面上传
// ---------------------------------------------------------------------------

func displayImageUpload(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	modelID := currentActionRequest.Str("suuid", "uuid", "display_model_uid", "displayUid", "muid")
	file, header, err := currentActionRequest.Controller.GetFile("file")
	if err != nil {
		if fallbackFile, fallbackHeader, fallbackErr := currentActionRequest.Controller.GetFile("upload"); fallbackErr == nil {
			file, header = fallbackFile, fallbackHeader
			err = nil
		}
	}
	if err != nil || file == nil {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
			"Code": 500, "code": 500, "msg": "缺少上传文件字段 file",
		})
		return
	}
	defer file.Close()
	model, findErr := findDisplayModel(db, modelID)
	if findErr != nil || len(model) == 0 {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
			"Code": 500, "code": 500, "msg": "应用不存在",
		})
		return
	}
	if !canAccessDisplayModel(currentActionRequest, model) {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusForbidden, map[string]interface{}{
			"status": 403, "msg": "无权修改其他项目的应用",
		})
		return
	}
	ext := strings.ToLower(filepath.Ext(header.Filename))
	allowedExt := map[string]bool{".png": true, ".jpg": true, ".jpeg": true, ".gif": true, ".webp": true, ".bmp": true, ".svg": true}
	if !allowedExt[ext] {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
			"Code": 500, "code": 500, "msg": "仅支持上传图片文件",
		})
		return
	}
	payload, readErr := io.ReadAll(file)
	if readErr != nil || len(payload) == 0 {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
			"Code": 500, "code": 500, "msg": "读取上传文件失败",
		})
		return
	}
	dir := filepath.Join("upload", "display_models")
	if mkdirErr := os.MkdirAll(dir, 0o755); mkdirErr != nil {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
			"Code": 500, "code": 500, "msg": "创建上传目录失败",
		})
		return
	}
	safeBase := filepath.Base(header.Filename)
	safeBase = strings.ReplaceAll(safeBase, " ", "_")
	fileName := fmt.Sprintf("%d_%s", time.Now().UnixNano(), safeBase)
	dst := filepath.Join(dir, fileName)
	if writeErr := os.WriteFile(dst, payload, 0o644); writeErr != nil {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
			"Code": 500, "code": 500, "msg": "保存上传文件失败",
		})
		return
	}
	webPath := "/upload/display_models/" + fileName
	_ = db.From("display_models").Filter("display_model_uid = ?", displayRowString(model, "display_model_uid")).Modify(map[string]interface{}{
		"display_image": webPath,
		"updated_at":    time.Now(),
	})
	dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
		"Code": 200, "code": 200, "msg": "上传成功",
		"Path": webPath, "path": webPath, "url": webPath,
		"data": map[string]interface{}{"path": webPath, "url": webPath},
	})
}

// ---------------------------------------------------------------------------
// 内部工具
// ---------------------------------------------------------------------------

func findDisplayModel(db *service.DispatchDB, modelID string) (map[string]interface{}, error) {
	model := map[string]interface{}{}
	if strings.TrimSpace(modelID) == "" {
		return model, nil
	}
	err := db.From("display_models").Filter("display_model_uid = ?", modelID).Filter("deleted_at IS NULL").One(&model).Error
	return model, err
}

func findDisplayUser(db *service.DispatchDB, userUUID string) (map[string]interface{}, error) {
	user := map[string]interface{}{}
	if strings.TrimSpace(userUUID) == "" {
		return user, nil
	}
	err := db.From("user").Filter("uuid = ?", userUUID).Filter("deleted_at IS NULL").One(&user).Error
	if err != nil || len(user) == 0 {
		alt := map[string]interface{}{}
		if altErr := db.From("project_user").Filter("uuid = ?", userUUID).Filter("deleted_at IS NULL").One(&alt).Error; altErr == nil {
			return alt, nil
		}
	}
	return user, err
}

func canAccessDisplayModel(req *dispatch.Request, model map[string]interface{}) bool {
	claims := req.Claims()
	if claims == nil {
		return true
	}
	if claims.Admin {
		return true
	}
	modelProject := displayRowString(model, "project_uuid")
	reqProject := strings.TrimSpace(req.ProjectUUID())
	if reqProject == "" {
		reqProject = strings.TrimSpace(claims.ProjectUUID)
	}
	if reqProject == "" {
		return false
	}
	if claims.ProjectUUID != "" && claims.ProjectUUID != reqProject {
		return false
	}
	return modelProject == reqProject
}

func loadDisplayPages(db *service.DispatchDB, modelID string) []map[string]interface{} {
	rows := make([]map[string]interface{}, 0)
	_ = db.From("display_model_layer").Filter("model_id = ?", modelID).Filter("deleted_at IS NULL").
		Sort("sort_order asc, id asc").All(&rows).Error
	return rows
}

func createDisplayDefaultPage(db *service.DispatchDB, modelID string, displayType int, pageName, pageID string, overrides map[string]string) (map[string]interface{}, error) {
	if pageID == "" {
		pageID = newUUID()
	}
	if pageName == "" {
		pageName = "主页"
	}
	if displayType != displayType3D {
		displayType = displayType2D
	}
	layerJSON := defaultDisplayLayerJSON(displayType)
	componentsJSON := defaultDisplayComponentsJSON(displayType)
	if overrides != nil {
		if value := strings.TrimSpace(overrides["layer"]); value != "" {
			layerJSON = value
		}
		if value := strings.TrimSpace(overrides["components"]); value != "" {
			componentsJSON = value
		}
	}
	isHome := 0
	if len(loadDisplayPages(db, modelID)) == 0 {
		isHome = 1
	}
	maxOrder := -1
	for _, row := range loadDisplayPages(db, modelID) {
		if order := displayRowInt(row, "sort_order", 0); order > maxOrder {
			maxOrder = order
		}
	}
	now := time.Now()
	row := map[string]interface{}{
		"created_at": now,
		"updated_at": now,
		"model_id":   modelID,
		"page_name":  pageName,
		"page_id":    pageID,
		"is_home":    isHome,
		"page_type":  displayType,
		"layer":      layerJSON,
		"components": componentsJSON,
		"is_login":   0,
		"sort_order": maxOrder + 1,
	}
	if err := db.From("display_model_layer").Insert(row).Error; err != nil {
		return nil, err
	}
	return row, nil
}

func normalizeDisplayPage(row map[string]interface{}, modelID string, displayType int) map[string]interface{} {
	pageID := displayRowString(row, "page_id")
	pageName := displayRowString(row, "page_name")
	if pageName == "" {
		pageName = "主页"
	}
	pageType := displayRowInt(row, "page_type", displayType)
	if pageType == 0 {
		pageType = displayType
	}
	layerData := decodeDisplayJSON(row["layer"], json.RawMessage(defaultDisplayLayerJSON(displayType)))
	componentsData := decodeDisplayJSON(row["components"], json.RawMessage(defaultDisplayComponentsJSON(displayType)))
	isHome := displayRowInt(row, "is_home", 0)
	isLogin := displayRowInt(row, "is_login", 0)
	sortOrder := displayRowInt(row, "sort_order", 0)
	page := map[string]interface{}{
		"ID":             row["id"],
		"id":             row["id"],
		"PageId":         pageID,
		"PageID":         pageID,
		"pageId":         pageID,
		"page_id":        pageID,
		"pageid":         pageID,
		"pageUuid":       pageID,
		"page_uuid":      pageID,
		"PageName":       pageName,
		"PageIDName":     pageName,
		"pageName":       pageName,
		"page_name":      pageName,
		"PageType":       pageType,
		"page_type":      pageType,
		"modelId":        modelID,
		"model_id":       modelID,
		"IsHome":         isHome,
		"is_home":        isHome,
		"isHome":         isHome,
		"IsLogin":        isLogin,
		"is_login":       isLogin,
		"isLogin":        isLogin,
		"SortOrder":      sortOrder,
		"sort_order":     sortOrder,
		"Layer":          layerData,
		"layer":          layerData,
		"layerData":      layerData,
		"Components":     componentsData,
		"components":     componentsData,
		"componentsData": componentsData,
	}
	if created, ok := row["created_at"]; ok {
		page["created_at"] = created
	}
	if updated, ok := row["updated_at"]; ok {
		page["updated_at"] = updated
	}
	return page
}

func extractDisplaySavePayload(req *dispatch.Request) (interface{}, interface{}, bool) {
	source := map[string]interface{}(req.Params)
	for _, key := range []string{"saveData", "save_data", "data"} {
		if raw, exists := dispatch.LookupParam(req.Params, key); exists {
			if mapping, ok := raw.(map[string]interface{}); ok {
				source = mapping
				break
			}
		}
	}
	layerRaw, layerOK := dispatch.LookupParam(source, "layer")
	componentsRaw, componentsOK := dispatch.LookupParam(source, "components")
	if !layerOK {
		if raw, ok := dispatch.LookupParam(source, "GraphElements"); ok {
			layerRaw, layerOK = raw, true
		} else if raw, ok := dispatch.LookupParam(source, "layerData"); ok {
			layerRaw, layerOK = raw, true
		}
	}
	if !componentsOK {
		if raw, ok := dispatch.LookupParam(source, "GraphView"); ok {
			componentsRaw, componentsOK = raw, true
		} else if raw, ok := dispatch.LookupParam(source, "componentsData"); ok {
			componentsRaw, componentsOK = raw, true
		}
	}
	if layerRaw == nil && layerOK {
		layerOK = false
	}
	if componentsRaw == nil && componentsOK {
		componentsOK = false
	}
	return layerRaw, componentsRaw, layerOK || componentsOK
}

func encodeDisplayJSON(raw interface{}, fallback string) string {
	switch value := raw.(type) {
	case string:
		trimmed := strings.TrimSpace(value)
		if trimmed == "" {
			return fallback
		}
		if json.Valid([]byte(trimmed)) {
			return trimmed
		}
		encoded, err := json.Marshal(trimmed)
		if err != nil {
			return fallback
		}
		return string(encoded)
	default:
		encoded, err := json.Marshal(value)
		if err != nil || len(encoded) == 0 || string(encoded) == "null" {
			return fallback
		}
		return string(encoded)
	}
}

func decodeDisplayJSON(raw interface{}, fallback json.RawMessage) interface{} {
	parse := func(payload []byte) (interface{}, bool) {
		trimmed := strings.TrimSpace(string(payload))
		if trimmed == "" {
			return nil, false
		}
		var out interface{}
		if err := json.Unmarshal([]byte(trimmed), &out); err != nil {
			return nil, false
		}
		if out == nil {
			return nil, false
		}
		return out, true
	}
	switch value := raw.(type) {
	case []byte:
		if out, ok := parse(value); ok {
			return out
		}
	case string:
		if out, ok := parse([]byte(value)); ok {
			return out
		}
	}
	var fallbackValue interface{}
	if err := json.Unmarshal(fallback, &fallbackValue); err == nil {
		return fallbackValue
	}
	return map[string]interface{}{}
}

func defaultDisplayLayerJSON(displayType int) string {
	if displayType == displayType3D {
		return `{"backColor":"#0b1a2b"}`
	}
	return `{"width":1920,"height":1080,"backColor":"#061321"}`
}

func defaultDisplayComponentsJSON(displayType int) string {
	if displayType == displayType3D {
		return `{"objects":[],"sceneSettings":{"size":260,"divisions":100,"colorCenterLine":"#74d9ef","colorGrid":"#4f7e89","backgroundColor":"#0b1a2b","backgroundColor2":"#162a44","groundEnabled":true,"lightSettings":{"envIntensity":1,"ambientColor":"#ffffff","ambientIntensity":1,"directionalColor":"#ffffff","directionalIntensity":0.9}}}`
	}
	return `{"cells":[]}`
}

func touchDisplayModel(db *service.DispatchDB, modelID string) {
	if modelID == "" || !hasColumn(db, "display_models", "updated_at") {
		return
	}
	_ = db.From("display_models").Filter("display_model_uid = ?", modelID).Change("updated_at", time.Now())
}

func displayRowString(row map[string]interface{}, key string) string {
	if row == nil {
		return ""
	}
	value, ok := row[key]
	if !ok || value == nil {
		return ""
	}
	switch typed := value.(type) {
	case []byte:
		return string(typed)
	case string:
		return strings.TrimSpace(typed)
	default:
		text := fmt.Sprint(typed)
		if text == "<nil>" {
			return ""
		}
		return strings.TrimSpace(text)
	}
}

func displayRowInt(row map[string]interface{}, key string, fallback int) int {
	if row == nil {
		return fallback
	}
	value, ok := row[key]
	if !ok || value == nil {
		return fallback
	}
	switch typed := value.(type) {
	case int:
		return typed
	case int64:
		return int(typed)
	case float64:
		return int(typed)
	case bool:
		if typed {
			return 1
		}
		return 0
	case []byte:
		if parsed, err := strconv.Atoi(strings.TrimSpace(string(typed))); err == nil {
			return parsed
		}
	case string:
		if parsed, err := strconv.Atoi(strings.TrimSpace(typed)); err == nil {
			return parsed
		}
	}
	return fallback
}

func displayMapString(row map[string]interface{}, keys ...string) string {
	for _, key := range keys {
		if value := displayRowString(row, key); value != "" {
			return value
		}
	}
	return ""
}

func init() {
	dispatch.RegisterHandler("DisplayModel", handleDisplayModel)
}
