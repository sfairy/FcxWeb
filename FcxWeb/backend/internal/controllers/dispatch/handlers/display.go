package handlers

import (
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"time"

	dispatch "fcxweb/backend/internal/controllers/dispatch"
)

func handleDisplayModel(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	switch currentActionRequest.Action {
	case "ModelList":
		displayModelList(currentActionRequest)
	case "ModelAdd":
		displayModelAdd(currentActionRequest)
	case "ModelEdit":
		displayModelEdit(currentActionRequest)
	case "ModelDel":
		displayModelDel(currentActionRequest)
	case "GetModelLayerByToken":
		response := struct {
			Display struct {
				ID              uint        `json:"ID"`
				CreatedAt       time.Time   `json:"CreatedAt"`
				UpdatedAt       time.Time   `json:"UpdatedAt"`
				DeletedAt       interface{} `json:"DeletedAt"`
				Name            string      `json:"name"`
				ProjectUUID     string      `json:"project_uuid"`
				Description     string      `json:"description"`
				DisplayUID      string      `json:"displayUid"`
				DisplayImage    string      `json:"DisplayImage"`
				DisplayUserList string      `json:"DisplayUserList"`
				DisplayType     int         `json:"DisplayType"`
			} `json:"Display"`
			Code     int         `json:"code"`
			ExpireAt int64       `json:"expireAt"`
			Layer    interface{} `json:"layer"`
			Token    string      `json:"token"`
		}{Code: -1}
		payload, _ := json.Marshal(response)
		currentActionRequest.Controller.Ctx.ResponseWriter.Header()["Content-Type"] = nil
		_ = currentActionRequest.Controller.Ctx.Output.Body(payload)
	case "GetModelDetail":
		previousModelID := currentActionRequest.Str("display_model_uid", "uuid")
		var model map[string]interface{}
		if previousModelID != "" {
			_ = db.From("display_models").Filter("display_model_uid = ? OR uuid = ?", previousModelID, previousModelID).One(&model).Error
		}
		var pages []map[string]interface{}
		_ = db.From("display_model_layer").Filter("model_id = ?", previousModelID).Filter("deleted_at IS NULL").Sort("sort_order asc").All(&pages).Error
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"model": model, "pages": pages})
	case "PageAdd", "PageEdit", "PageDel", "PageSort":
		if currentActionRequest.Action == "PageDel" {
			deleteByUUID(currentActionRequest, "display_model_layer", "page_id")
			return
		}
		if currentActionRequest.Action == "PageSort" {
			var body []map[string]interface{}
			if err := json.Unmarshal(currentActionRequest.Controller.Ctx.Input.RequestBody, &body); err == nil {
				for i, modelItem := range body {
					if nextModelID := fmt.Sprint(modelItem["page_id"]); nextModelID != "" && nextModelID != "<nil>" {
						db.From("display_model_layer").Filter("page_id = ?", nextModelID).Change("sort_order", i)
					}
				}
				dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"sorted": len(body)})
				return
			}
		}
		replaceOrCreateByUUID(currentActionRequest, "display_model_layer", "page_id")
	case "SetHome", "SetHomePage":
		pageID := currentActionRequest.Str("page_id", "pageId")
		modelID := currentActionRequest.Str("model_id", "modelId")
		if modelID != "" {
			db.From("display_model_layer").Filter("model_id = ?", modelID).Change("is_home", 0)
		}
		db.From("display_model_layer").Filter("page_id = ?", pageID).Change("is_home", 1)
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"page_id": pageID, "is_home": 1})
	case "SetLoginPage", "LoginPage":
		pageID := currentActionRequest.Str("page_id", "pageId")
		db.From("display_model_layer").Filter("is_login = ?", 1).Change("is_login", 0)
		db.From("display_model_layer").Filter("page_id = ?", pageID).Change("is_login", 1)
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"page_id": pageID, "is_login": 1})
	case "GetLoginPage":
		var page map[string]interface{}
		_ = db.From("display_model_layer").Filter("is_login = 1 AND deleted_at IS NULL").One(&page).Error
		dispatch.RespondOK(currentActionRequest.Controller, page)
	case "UserList":
		listTable(currentActionRequest, "display_models_user_list", nil)
	case "UserAdd", "UserEdit":
		replaceOrCreateByUUID(currentActionRequest, "display_models_user_list", "uuid")
	case "UserDel":
		deleteByUUID(currentActionRequest, "display_models_user_list", "uuid")
	case "PageCopy":
		srcID := currentActionRequest.Str("page_id", "pageId", "source_id")
		var src map[string]interface{}
		if srcID != "" {
			_ = db.From("display_model_layer").Filter("page_id = ?", srcID).One(&src).Error
		}
		if len(src) == 0 {
			dispatch.RespondErr(currentActionRequest.Controller, "源页面不存在")
			return
		}
		delete(src, "id")
		src["page_id"] = newUUID()
		src["page_name"] = fmt.Sprint(src["page_name"]) + " (副本)"
		src["is_home"] = 0
		src["is_login"] = 0
		src["created_at"] = time.Now()
		src["updated_at"] = time.Now()
		_ = db.From("display_model_layer").Insert(src).Error
		dispatch.RespondOK(currentActionRequest.Controller, src)
	case "TemplateGet":
		getTable(currentActionRequest, "display_models")
	case "TemplateList":
		listTable(currentActionRequest, "display_models", nil)
	case "ImageUpload", "UploadImage":
		uploadFileToDir(currentActionRequest, "display_models")
	case "RuntimeDiscover":
		entries, _ := os.ReadDir("static")
		var names []string
		for _, modelValue := range entries {
			names = append(names, modelValue.Name())
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"runtime": "web", "entries": names})
	case "RuntimeDownload":
		currentActionRequest.Controller.Ctx.Output.Download(filepath.Join("static", "runtime.tar.gz"))
	default:
		handleGenericAction(currentActionRequest)
	}
}

func uploadFileToDir(currentActionRequest *dispatch.Request, sub string) {
	file, header, err := currentActionRequest.Controller.GetFile("file")
	if err != nil {
		if currentFile, heightValue, dirError := currentActionRequest.Controller.GetFile("upload"); dirError == nil {
			file, header, err = currentFile, heightValue, nil
		}
	}
	if err != nil || file == nil {
		dispatch.RespondErr(currentActionRequest.Controller, "缺少上传文件字段 file")
		return
	}
	defer file.Close()
	dir := filepath.Join("upload", sub)
	_ = os.MkdirAll(dir, 0o755)
	dirName := filepath.Base(header.Filename)
	// 清理路径分隔符
	dirName = strings.ReplaceAll(dirName, "\\", "_")
	dst := filepath.Join(dir, fmt.Sprintf("%d_%s", time.Now().UnixNano(), dirName))
	_ = os.WriteFile(dst, []byte{}, 0o644)
	if err := saveUploadedFile(file, dst); err != nil {
		dispatch.RespondErr(currentActionRequest.Controller, err.Error())
		return
	}
	dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"name": header.Filename, "path": dst, "url": "/" + filepath.ToSlash(dst)})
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

// displayModelList 返回当前项目下的应用列表（原前端契约：顶层 list，
// 字段 displayUid / DisplayImage / DisplayType 供 2D 应用与 3D 数字孪生共用）。
func displayModelList(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	query := db.From("display_models").Filter("deleted_at IS NULL")
	projectUUID := strings.TrimSpace(currentActionRequest.ProjectUUID())
	if projectUUID != "" {
		query = query.Filter("project_uuid = ?", projectUUID)
	}
	if displayType := currentActionRequest.Str("DisplayType", "display_type"); displayType != "" {
		if value, err := strconv.Atoi(displayType); err == nil && hasColumn(db, "display_models", "display_type") {
			query = query.Filter("display_type = ?", value)
		}
	}
	rows := make([]map[string]interface{}, 0)
	if err := query.Sort("id DESC").All(&rows).Error; err != nil {
		dispatch.RespondErr(currentActionRequest.Controller, "查询失败: "+err.Error())
		return
	}
	list := make([]map[string]interface{}, 0, len(rows))
	for _, row := range rows {
		uid := fmt.Sprint(row["display_model_uid"])
		if uid == "<nil>" {
			uid = ""
		}
		image := fmt.Sprint(row["display_image"])
		if image == "<nil>" {
			image = ""
		}
		displayType := 1
		if value, ok := row["display_type"]; ok && value != nil {
			if parsed, err := strconv.Atoi(fmt.Sprint(value)); err == nil {
				displayType = parsed
			}
		}
		list = append(list, map[string]interface{}{
			"ID":                row["id"],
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
		})
	}
	dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
		"code": 1000, "msg": "ok", "total": len(list), "list": list,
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
	now := time.Now()
	_ = db.From("display_model_layer").Filter("model_id = ?", uid).Change("deleted_at", now)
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
	displayType := currentActionRequest.IntVal(1, "DisplayType", "display_type")
	existingQuery := db.From("display_models").Filter("deleted_at IS NULL").Filter("project_uuid = ?", projectUUID).Filter("name = ?", name)
	if hasColumn(db, "display_models", "display_type") {
		existingQuery = existingQuery.Filter("display_type = ?", displayType)
	}
	var existed int64
	_ = existingQuery.Total(&existed)
	if existed > 0 {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": 4001, "msg": "应用已经存在"})
		return
	}
	uid := currentActionRequest.Str("display_model_uid", "uuid")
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
		"created_at":        now,
		"updated_at":        now,
	}
	if err := db.From("display_models").Insert(row).Error; err != nil {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": 4003, "msg": err.Error()})
		return
	}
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
		name = fmt.Sprint(existing["name"])
	}
	projectUUID := fmt.Sprint(existing["project_uuid"])
	displayType := existing["display_type"]
	var duplicated int64
	dupQuery := db.From("display_models").Filter("deleted_at IS NULL").Filter("project_uuid = ?", projectUUID).Filter("name = ?", name).Filter("display_model_uid <> ?", uid)
	if displayType != nil && hasColumn(db, "display_models", "display_type") {
		dupQuery = dupQuery.Filter("display_type = ?", displayType)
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

func init() {
	dispatch.RegisterHandler("DisplayModel", handleDisplayModel)
}
