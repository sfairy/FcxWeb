package handlers

import (
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"time"

	dispatch "fcxweb/backend/internal/controllers/dispatch"
)

func handleDisplayModel(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	switch currentActionRequest.Action {
	case "ModelList":
		listTable(currentActionRequest, "display_models", nil)
	case "ModelAdd":
		replaceOrCreateByUUID(currentActionRequest, "display_models", "display_model_uid")
	case "ModelEdit":
		if currentActionRequest.Str("display_model_uid", "uuid") == "" && currentActionRequest.Str("id") == "" {
			// 以默认键更新
			updateTable(currentActionRequest, "display_models")
			return
		}
		if currentActionRequest.Str("display_model_uid", "uuid") != "" {
			replaceOrCreateByUUID(currentActionRequest, "display_models", "display_model_uid")
		} else {
			updateTable(currentActionRequest, "display_models")
		}
	case "ModelDel":
		currentModelID := currentActionRequest.Str("display_model_uid", "uuid", "id")
		if currentModelID != "" {
			db.From("display_model_layer").Filter("model_id = ?", currentModelID).Change("deleted_at", time.Now())
		}
		deleteByUUID(currentActionRequest, "display_models", "display_model_uid")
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
	payloadBuffer := make([]byte, 0, 4096)
	scratchValue := make([]byte, 32*1024)
	for {
		fileValue, err := src.Read(scratchValue)
		if fileValue > 0 {
			payloadBuffer = append(payloadBuffer, scratchValue[:fileValue]...)
		}
		if err != nil {
			break
		}
	}
	return os.WriteFile(dst, payloadBuffer, 0o644)
}

func init() {
	dispatch.RegisterHandler("DisplayModel", handleDisplayModel)
}
