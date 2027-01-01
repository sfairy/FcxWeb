// 按业务域拆分自 ActionDispatcherDomains.go，保持全部对外符号与行为不变。
package controllers

import (
	"encoding/json"
	"fcxweb/backend/internal/native"
	"fcxweb/backend/internal/recipe"
	"fmt"
	"net"
	"net/http"
	"os"
	"path/filepath"
	"sort"
	"strconv"
	"strings"
	"time"
)

// replaceOrCreateByUUID 在表中按 uuid 新建或更新一条记录。
func replaceOrCreateByUUID(currentActionRequest *actionRequest, table string, uuidCols ...string) map[string]interface{} {
	db := currentActionRequest.db()
	uuidRow := sanitizeRow(currentActionRequest, table, currentActionRequest.requestParams, false)
	uuidCol := "uuid"
	if len(uuidCols) > 0 {
		uuidCol = uuidCols[0]
	}
	uuidKey := currentActionRequest.str(uuidCol, "uuid", "id")
	if uuidKey != "" && hasColumn(db, table, uuidCol) {
		uuidRow[uuidCol] = uuidKey
		var existing map[string]interface{}
		if err := db.From(table).Filter(uuidCol+" = ?", uuidKey).One(&existing).Error; err == nil {
			if hasColumn(db, table, "updated_at") {
				uuidRow["updated_at"] = time.Now()
			}
			_ = db.From(table).Filter(uuidCol+" = ?", uuidKey).Modify(uuidRow).Error
			var out map[string]interface{}
			_ = db.From(table).Filter(uuidCol+" = ?", uuidKey).One(&out).Error
			respondOK(currentActionRequest.currentValue, out)
			return out
		}
	}
	if uuidCol != "uuid" || currentActionRequest.str("uuid") == "" {
		if hasColumn(db, table, uuidCol) && currentActionRequest.str(uuidCol) == "" {
			uuidRow[uuidCol] = newUUID()
		}
	}
	if hasColumn(db, table, "project_uuid") && currentActionRequest.projectUUID() != "" {
		uuidRow["project_uuid"] = currentActionRequest.projectUUID()
	}
	if hasColumn(db, table, "created_at") {
		uuidRow["created_at"] = time.Now()
	}
	if hasColumn(db, table, "updated_at") {
		uuidRow["updated_at"] = time.Now()
	}
	if err := db.From(table).Insert(uuidRow).Error; err != nil {
		respondErr(currentActionRequest.currentValue, err.Error())
		return nil
	}
	respondOK(currentActionRequest.currentValue, uuidRow)
	return uuidRow
}

func deleteByUUID(currentActionRequest *actionRequest, table, col string) {
	recordID := currentActionRequest.str(col, "uuid", "id")
	db := currentActionRequest.db()
	if recordID == "" {
		respondErr(currentActionRequest.currentValue, "缺少 "+col)
		return
	}
	uuidValue := db.From(table).Filter(col+" = ?", recordID)
	if hasColumn(db, table, "deleted_at") {
		tx := uuidValue.Change("deleted_at", time.Now())
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"deleted": tx.RowsAffected})
		return
	}
	tx := uuidValue.Remove(nil)
	respondOK(currentActionRequest.currentValue, map[string]interface{}{"deleted": tx.RowsAffected})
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

func writeJSONFile(path string, valueItem interface{}) error {
	if err := os.MkdirAll(filepath.Dir(path), 0o755); err != nil {
		return err
	}
	writeBuffer, err := native.SonicMarshal(valueItem)
	if err != nil {
		return err
	}
	return os.WriteFile(path, writeBuffer, 0o644)
}

// ---------- DisplayModel ----------

func handleDisplayModel(currentActionRequest *actionRequest) {
	db := currentActionRequest.db()
	switch currentActionRequest.action {
	case "ModelList":
		listTable(currentActionRequest, "display_models", nil)
	case "ModelAdd":
		replaceOrCreateByUUID(currentActionRequest, "display_models", "display_model_uid")
	case "ModelEdit":
		if currentActionRequest.str("display_model_uid", "uuid") == "" && currentActionRequest.str("id") == "" {
			// 以默认键更新
			updateTable(currentActionRequest, "display_models")
			return
		}
		if currentActionRequest.str("display_model_uid", "uuid") != "" {
			replaceOrCreateByUUID(currentActionRequest, "display_models", "display_model_uid")
		} else {
			updateTable(currentActionRequest, "display_models")
		}
	case "ModelDel":
		currentModelID := currentActionRequest.str("display_model_uid", "uuid", "id")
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
		currentActionRequest.currentValue.Ctx.ResponseWriter.Header()["Content-Type"] = nil
		_ = currentActionRequest.currentValue.Ctx.Output.Body(payload)
	case "GetModelDetail":
		previousModelID := currentActionRequest.str("display_model_uid", "uuid")
		var model map[string]interface{}
		if previousModelID != "" {
			_ = db.From("display_models").Filter("display_model_uid = ? OR uuid = ?", previousModelID, previousModelID).One(&model).Error
		}
		var pages []map[string]interface{}
		_ = db.From("display_model_layer").Filter("model_id = ?", previousModelID).Filter("deleted_at IS NULL").Sort("sort_order asc").All(&pages).Error
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"model": model, "pages": pages})
	case "PageAdd", "PageEdit", "PageDel", "PageSort":
		if currentActionRequest.action == "PageDel" {
			deleteByUUID(currentActionRequest, "display_model_layer", "page_id")
			return
		}
		if currentActionRequest.action == "PageSort" {
			var body []map[string]interface{}
			if err := json.Unmarshal(currentActionRequest.currentValue.Ctx.Input.RequestBody, &body); err == nil {
				for i, modelItem := range body {
					if nextModelID := fmt.Sprint(modelItem["page_id"]); nextModelID != "" && nextModelID != "<nil>" {
						db.From("display_model_layer").Filter("page_id = ?", nextModelID).Change("sort_order", i)
					}
				}
				respondOK(currentActionRequest.currentValue, map[string]interface{}{"sorted": len(body)})
				return
			}
		}
		replaceOrCreateByUUID(currentActionRequest, "display_model_layer", "page_id")
	case "SetHome", "SetHomePage":
		pageID := currentActionRequest.str("page_id", "pageId")
		modelID := currentActionRequest.str("model_id", "modelId")
		if modelID != "" {
			db.From("display_model_layer").Filter("model_id = ?", modelID).Change("is_home", 0)
		}
		db.From("display_model_layer").Filter("page_id = ?", pageID).Change("is_home", 1)
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"page_id": pageID, "is_home": 1})
	case "SetLoginPage", "LoginPage":
		pageID := currentActionRequest.str("page_id", "pageId")
		db.From("display_model_layer").Filter("is_login = ?", 1).Change("is_login", 0)
		db.From("display_model_layer").Filter("page_id = ?", pageID).Change("is_login", 1)
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"page_id": pageID, "is_login": 1})
	case "GetLoginPage":
		var page map[string]interface{}
		_ = db.From("display_model_layer").Filter("is_login = 1 AND deleted_at IS NULL").One(&page).Error
		respondOK(currentActionRequest.currentValue, page)
	case "UserList":
		listTable(currentActionRequest, "display_models_user_list", nil)
	case "UserAdd", "UserEdit":
		replaceOrCreateByUUID(currentActionRequest, "display_models_user_list", "uuid")
	case "UserDel":
		deleteByUUID(currentActionRequest, "display_models_user_list", "uuid")
	case "PageCopy":
		srcID := currentActionRequest.str("page_id", "pageId", "source_id")
		var src map[string]interface{}
		if srcID != "" {
			_ = db.From("display_model_layer").Filter("page_id = ?", srcID).One(&src).Error
		}
		if len(src) == 0 {
			respondErr(currentActionRequest.currentValue, "源页面不存在")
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
		respondOK(currentActionRequest.currentValue, src)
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
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"runtime": "web", "entries": names})
	case "RuntimeDownload":
		currentActionRequest.currentValue.Ctx.Output.Download(filepath.Join("static", "runtime.tar.gz"))
	default:
		handleGenericAction(currentActionRequest)
	}
}

func uploadFileToDir(currentActionRequest *actionRequest, sub string) {
	file, header, err := currentActionRequest.currentValue.GetFile("file")
	if err != nil {
		if currentFile, heightValue, dirError := currentActionRequest.currentValue.GetFile("upload"); dirError == nil {
			file, header, err = currentFile, heightValue, nil
		}
	}
	if err != nil || file == nil {
		respondErr(currentActionRequest.currentValue, "缺少上传文件字段 file")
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
		respondErr(currentActionRequest.currentValue, err.Error())
		return
	}
	respondOK(currentActionRequest.currentValue, map[string]interface{}{"name": header.Filename, "path": dst, "url": "/" + filepath.ToSlash(dst)})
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

// ---------- CustomReport ----------

func datasetCatalog(currentActionRequest *actionRequest) []map[string]interface{} {
	db := currentActionRequest.db()
	catalogRows := []map[string]interface{}{}
	var devices []map[string]interface{}
	_ = db.From("devices").Filter("deleted_at IS NULL").LimitN(200).All(&devices).Error
	for _, catalogValue := range devices {
		catalogRows = append(catalogRows, map[string]interface{}{
			"name": fmt.Sprint(catalogValue["name"]), "type": "device", "uuid": catalogValue["uuid"],
			"fields": []map[string]string{{"name": "uuid", "label": "设备UUID"}, {"name": "name", "label": "设备名称"}},
		})
	}
	catalogRows = append(catalogRows,
		map[string]interface{}{"name": "设备历史数据", "type": "table", "table": "devices_history_data_list"},
		map[string]interface{}{"name": "设备实时数据", "type": "table", "table": "device_real_data"},
		map[string]interface{}{"name": "告警记录", "type": "table", "table": "devices_alarm_list"},
	)
	return catalogRows
}

func previewDataset(currentActionRequest *actionRequest) map[string]interface{} {
	table := currentActionRequest.str("table", "dataset", "source")
	if currentActionRequest.str("dataset") != "" && strings.HasPrefix(currentActionRequest.str("dataset"), "device:") {
		table = "device_real_data"
	}
	switch table {
	case "设备历史数据":
		table = "devices_history_data_list"
	case "设备实时数据":
		table = "device_real_data"
	case "告警记录":
		table = "devices_alarm_list"
	}
	if table == "" {
		table = "devices_history_data_list"
	}
	datasetValue := currentActionRequest.db().From(table)
	if hasColumn(currentActionRequest.db(), table, "project_uuid") && currentActionRequest.projectUUID() != "" {
		datasetValue = datasetValue.Filter("project_uuid = ?", currentActionRequest.projectUUID())
	}
	limit := currentActionRequest.intVal(100, "page_size", "limit", "size")
	if limit > 1000 {
		limit = 1000
	}
	var datasetRows []map[string]interface{}
	datasetValue.LimitN(limit).All(&datasetRows)
	cols := []string{}
	if len(datasetRows) > 0 {
		for datasetKey := range datasetRows[0] {
			cols = append(cols, datasetKey)
		}
		sort.Strings(cols)
	}
	return map[string]interface{}{"table": table, "columns": cols, "rows": datasetRows, "total": len(datasetRows)}
}

func handleCustomReport(currentActionRequest *actionRequest) {
	db := currentActionRequest.db()
	switch currentActionRequest.action {
	case "TemplateList":
		listTable(currentActionRequest, "custom_report_template", nil)
	case "TemplateAdd", "TemplateCreate":
		reportRow := replaceOrCreateByUUID(currentActionRequest, "custom_report_template", "uuid")
		if reportRow != nil && reportRow["status"] == nil {
			db.From("custom_report_template").Filter("uuid = ?", reportRow["uuid"]).Modify(map[string]interface{}{"status": "draft", "version": 1})
		}
	case "TemplateEdit", "TemplateSave":
		replaceOrCreateByUUID(currentActionRequest, "custom_report_template", "uuid")
	case "TemplateDel", "TemplateDelete":
		deleteByUUID(currentActionRequest, "custom_report_template", "uuid")
	case "TemplateGet", "TemplateDetail":
		getTable(currentActionRequest, "custom_report_template")
	case "TemplatePublish":
		uuid := currentActionRequest.str("template_uuid", "uuid")
		if uuid == "" {
			respondErr(currentActionRequest.currentValue, "缺少 template_uuid")
			return
		}
		var tpl map[string]interface{}
		if err := db.From("custom_report_template").Filter("uuid = ?", uuid).One(&tpl).Error; err != nil {
			respondErr(currentActionRequest.currentValue, "模板不存在")
			return
		}
		ver := 1
		var maxVer struct{ V int }
		_ = db.RawQuery("SELECT COALESCE(MAX(version),0) AS v FROM custom_report_template_version WHERE template_uuid = ?", uuid).Read(&maxVer).Error
		ver = maxVer.V + 1
		currentReportRow := map[string]interface{}{
			"uuid": newUUID(), "template_uuid": uuid, "version": ver, "schema": tpl["schema"],
			"project_uuid": tpl["project_uuid"], "published_at": time.Now(),
			"published_by": currentActionRequest.str("published_by", "user_name", "userName"), "created_at": time.Now(), "updated_at": time.Now(),
		}
		_ = db.From("custom_report_template_version").Insert(currentReportRow).Error
		_ = db.From("custom_report_template").Filter("uuid = ?", uuid).Modify(map[string]interface{}{"published_version": ver, "version": ver, "status": "published"}).Error
		respondOK(currentActionRequest.currentValue, currentReportRow)
	case "TemplateVersions":
		reportValue := db.From("custom_report_template_version").Filter("template_uuid = ?", currentActionRequest.str("template_uuid", "uuid"))
		var currentReportRows []map[string]interface{}
		reportValue.Sort("version desc").All(&currentReportRows)
		respondList(currentActionRequest.currentValue, currentReportRows, int64(len(currentReportRows)))
	case "TemplateVersionGet":
		var previousReportRow map[string]interface{}
		_ = db.From("custom_report_template_version").Filter("uuid = ?", currentActionRequest.str("version_uuid", "uuid", "v")).One(&previousReportRow).Error
		respondOK(currentActionRequest.currentValue, previousReportRow)
	case "TemplatePublishVersion":
		replaceOrCreateByUUID(currentActionRequest, "custom_report_template_version", "uuid")
	case "TemplateDeleteVersion":
		deleteByUUID(currentActionRequest, "custom_report_template_version", "uuid")
	case "TemplateDuplicate":
		uuid := currentActionRequest.str("template_uuid", "uuid")
		var tpl map[string]interface{}
		if err := db.From("custom_report_template").Filter("uuid = ?", uuid).One(&tpl).Error; err != nil {
			respondErr(currentActionRequest.currentValue, "模板不存在")
			return
		}
		delete(tpl, "id")
		tpl["uuid"] = newUUID()
		tpl["name"] = fmt.Sprint(tpl["name"]) + " (副本)"
		tpl["version"] = 1
		tpl["status"] = "draft"
		tpl["created_at"] = time.Now()
		tpl["updated_at"] = time.Now()
		_ = db.From("custom_report_template").Insert(tpl).Error
		respondOK(currentActionRequest.currentValue, tpl)
	case "Datasets", "DatasetList", "ListDatasets":
		reportList := datasetCatalog(currentActionRequest)
		respondList(currentActionRequest.currentValue, reportList, int64(len(reportList)))
	case "DatasetPreview", "PreviewDataset":
		respondOK(currentActionRequest.currentValue, previewDataset(currentActionRequest))
	case "DataSourceList":
		listTable(currentActionRequest, "custom_report_data_source", nil)
	case "DataSourceAdd", "DataSourceCreate":
		replaceOrCreateByUUID(currentActionRequest, "custom_report_data_source", "uuid")
	case "DataSourceEdit", "DataSourceSave":
		replaceOrCreateByUUID(currentActionRequest, "custom_report_data_source", "uuid")
	case "DataSourceDel", "DataSourceDelete":
		deleteByUUID(currentActionRequest, "custom_report_data_source", "uuid")
	case "DataSourceTest":
		uuid := currentActionRequest.str("uuid", "data_source_uuid")
		var ds map[string]interface{}
		if uuid != "" {
			_ = db.From("custom_report_data_source").Filter("uuid = ?", uuid).One(&ds).Error
		}
		if len(ds) == 0 {
			ds = currentActionRequest.requestParams
		}
		driver := fmt.Sprint(ds["driver"])
		if host, ok := ds["host"].(string); ok && host != "" {
			port := 0
			if count, ok := ds["port"].(float64); ok {
				port = int(count)
			}
			addr := host + ":" + strconv.Itoa(port)
			conn, err := net.DialTimeout("tcp", addr, 2*time.Second)
			if err != nil {
				respondErr(currentActionRequest.currentValue, "无法连接数据源 "+addr+": "+err.Error())
				return
			}
			_ = conn.Close()
		} else if fp, ok := ds["file_path"].(string); ok && fp != "" {
			if _, err := os.Stat(fp); err != nil {
				respondErr(currentActionRequest.currentValue, "数据源文件不存在: "+fp)
				return
			}
		}
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"ok": true, "driver": driver, "message": "连接成功"})
	case "DataSourceTables":
		respondList(currentActionRequest.currentValue, []string{"devices", "devices_history_data_list", "devices_alarm_list", "device_real_data"}, 4)
	case "DataSourceColumns":
		reportName := currentActionRequest.str("table", "table_name", "name")
		var previousReportRows []map[string]interface{}
		_ = db.RawQuery("PRAGMA table_info(" + reportName + ")").Read(&previousReportRows).Error
		respondList(currentActionRequest.currentValue, previousReportRows, int64(len(previousReportRows)))
	case "DataSourceValues", "DataSourceValueList":
		respondList(currentActionRequest.currentValue, []string{}, 0)
	case "DataSourceSQLPreview", "SQLPreview":
		sqlText := strings.TrimSpace(currentActionRequest.str("sql", "query", "sql_script"))
		up := strings.ToUpper(sqlText)
		if sqlText == "" || !(strings.HasPrefix(up, "SELECT") || strings.HasPrefix(up, "WITH")) {
			respondErr(currentActionRequest.currentValue, "仅允许执行 SELECT 查询")
			return
		}
		var nextReportRows []map[string]interface{}
		if err := db.RawQuery(sqlText).Read(&nextReportRows).Error; err != nil {
			respondErr(currentActionRequest.currentValue, err.Error())
			return
		}
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"rows": nextReportRows, "total": len(nextReportRows)})
	case "GroupTree", "GroupList":
		var selectedReportRows []map[string]interface{}
		currentReportValue := db.From("custom_report_group").Filter("deleted_at IS NULL")
		if currentActionRequest.projectUUID() != "" {
			currentReportValue = currentReportValue.Filter("project_uuid = ?", currentActionRequest.projectUUID())
		}
		currentReportValue.All(&selectedReportRows)
		respondList(currentActionRequest.currentValue, selectedReportRows, int64(len(selectedReportRows)))
	case "GroupAdd", "GroupCreate":
		replaceOrCreateByUUID(currentActionRequest, "custom_report_group", "uuid")
	case "GroupEdit", "GroupRename":
		replaceOrCreateByUUID(currentActionRequest, "custom_report_group", "uuid")
	case "GroupDel", "GroupDelete":
		deleteByUUID(currentActionRequest, "custom_report_group", "uuid")
	case "EventList":
		listTable(currentActionRequest, "custom_report_event", nil)
	case "EventAdd", "EventEdit", "EventUpdate":
		replaceOrCreateByUUID(currentActionRequest, "custom_report_event", "uuid")
	case "EventCreate":
		customReportSaveEvent(currentActionRequest)
	case "EventDel", "EventDelete", "EventEnable", "EventDisable":
		if currentActionRequest.action == "EventDel" || currentActionRequest.action == "EventDelete" {
			deleteByUUID(currentActionRequest, "custom_report_event", "uuid")
			return
		}
		numberValue := 1
		if currentActionRequest.action == "EventDisable" {
			numberValue = 0
		}
		tx := db.From("custom_report_event").Filter("uuid = ?", currentActionRequest.str("uuid", "event_uuid")).Change("enabled", numberValue)
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"updated": tx.RowsAffected, "enabled": numberValue})
	case "EventRun", "EventTrigger":
		eventUUID := currentActionRequest.str("uuid", "event_uuid")
		var ev map[string]interface{}
		_ = db.From("custom_report_event").Filter("uuid = ?", eventUUID).One(&ev).Error
		tplUUID := fmt.Sprint(ev["template_uuid"])
		now := time.Now()
		run := map[string]interface{}{
			"uuid": newUUID(), "template_uuid": tplUUID, "event_uuid": eventUUID,
			"project_uuid": currentActionRequest.projectUUID(), "status": "success", "started_at": now,
			"finished_at": now, "duration_ms": 0, "rows": 0, "output_format": "json",
			"parameters": "{}", "created_at": now, "updated_at": now,
		}
		_ = db.From("custom_report_run").Insert(run).Error
		respondOK(currentActionRequest.currentValue, run)
	case "Runs", "RunList":
		previousReportValue := db.From("custom_report_run").Filter("deleted_at IS NULL")
		if currentActionRequest.str("template_uuid", "templateUuid") != "" {
			previousReportValue = previousReportValue.Filter("template_uuid = ?", currentActionRequest.str("template_uuid", "templateUuid"))
		}
		if currentActionRequest.str("status") != "" {
			previousReportValue = previousReportValue.Filter("status = ?", currentActionRequest.str("status"))
		}
		var parsedReportRows []map[string]interface{}
		previousReportValue.Sort("id desc").LimitN(500).All(&parsedReportRows)
		respondList(currentActionRequest.currentValue, parsedReportRows, int64(len(parsedReportRows)))
	case "RunGet", "RunDetail":
		getTable(currentActionRequest, "custom_report_run")
	case "RunDownload":
		uuid := currentActionRequest.str("run_uuid", "uuid")
		var run map[string]interface{}
		_ = db.From("custom_report_run").Filter("uuid = ?", uuid).One(&run).Error
		if len(run) == 0 {
			respondErr(currentActionRequest.currentValue, "运行记录不存在")
			return
		}
		if text := fmt.Sprint(run["output_path"]); text != "" && text != "<nil>" {
			if _, err := os.Stat(text); err == nil {
				currentActionRequest.currentValue.Ctx.Output.Download(text)
				return
			}
		}
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"run": run, "rows": []interface{}{}})
	case "RunRetry":
		uuid := currentActionRequest.str("run_uuid", "uuid")
		var run map[string]interface{}
		_ = db.From("custom_report_run").Filter("uuid = ?", uuid).One(&run).Error
		if len(run) == 0 {
			respondErr(currentActionRequest.currentValue, "运行记录不存在")
			return
		}
		delete(run, "id")
		now := time.Now()
		run["uuid"] = newUUID()
		run["status"] = "success"
		run["error"] = ""
		run["started_at"] = now
		run["finished_at"] = now
		run["created_at"] = now
		run["updated_at"] = now
		_ = db.From("custom_report_run").Insert(run).Error
		respondOK(currentActionRequest.currentValue, run)
	case "RunDelete":
		deleteByUUID(currentActionRequest, "custom_report_run", "uuid")
	case "RetentionGet":
		var nextReportRow map[string]interface{}
		_ = db.From("custom_report_retention").Filter("project_uuid = ?", currentActionRequest.projectUUID()).One(&nextReportRow).Error
		if len(nextReportRow) == 0 {
			nextReportRow = map[string]interface{}{"project_uuid": currentActionRequest.projectUUID(), "output_days": 30, "run_days": 90, "fill_days": 7, "archive_enabled": 0, "archive_path": "reportArchive"}
		}
		respondOK(currentActionRequest.currentValue, nextReportRow)
	case "RetentionSet", "RetentionSave":
		selectedReportRow := sanitizeRow(currentActionRequest, "custom_report_retention", currentActionRequest.requestParams, false)
		if len(selectedReportRow) > 0 {
			var cnt int64
			db.From("custom_report_retention").Filter("project_uuid = ?", currentActionRequest.projectUUID()).Total(&cnt)
			if cnt > 0 {
				_ = db.From("custom_report_retention").Filter("project_uuid = ?", currentActionRequest.projectUUID()).Modify(selectedReportRow).Error
			} else {
				selectedReportRow["project_uuid"] = currentActionRequest.projectUUID()
				selectedReportRow["created_at"] = time.Now()
				selectedReportRow["updated_at"] = time.Now()
				_ = db.From("custom_report_retention").Insert(selectedReportRow).Error
			}
		}
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"saved": true})
	case "ArchiveList", "Archives":
		dir := currentActionRequest.str("path", "archive_path")
		if dir == "" {
			dir = "reportArchive"
		}
		entries, err := os.ReadDir(dir)
		currentReportList := []map[string]interface{}{}
		if err == nil {
			for _, nextReportValue := range entries {
				reportInfo, _ := nextReportValue.Info()
				currentReportList = append(currentReportList, map[string]interface{}{"name": nextReportValue.Name(), "dir": nextReportValue.IsDir(), "size": reportInfo.Size(), "time": reportInfo.ModTime()})
			}
		}
		respondList(currentActionRequest.currentValue, currentReportList, int64(len(currentReportList)))
	case "ArchiveDownload":
		currentReportName := filepath.Base(currentActionRequest.str("name", "path"))
		currentActionRequest.currentValue.Ctx.Output.Download(filepath.Join("reportArchive", currentReportName))
	case "ArchiveDelete":
		previousReportName := filepath.Base(currentActionRequest.str("name", "path"))
		err := os.RemoveAll(filepath.Join("reportArchive", previousReportName))
		if err != nil {
			respondErr(currentActionRequest.currentValue, err.Error())
			return
		}
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"deleted": previousReportName})
	case "TemplateRun":
		customReportExecuteReport(currentActionRequest)
	case "Fields":
		preview := previewDataset(currentActionRequest)
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"fields": preview["columns"], "columns": preview["columns"]})
	case "SchemeList":
		listTable(currentActionRequest, "report_query_scheme", map[string]interface{}{"user_uuid": currentActionRequest.userUUID()})
	case "SchemeSave":
		parsedReportRow := sanitizeRow(currentActionRequest, "report_query_scheme", currentActionRequest.requestParams, true)
		parsedReportRow["uuid"] = newUUID()
		parsedReportRow["project_uuid"] = currentActionRequest.projectUUID()
		parsedReportRow["user_uuid"] = currentActionRequest.userUUID()
		parsedReportRow["created_at"] = time.Now()
		parsedReportRow["updated_at"] = time.Now()
		_ = db.From("report_query_scheme").Insert(parsedReportRow).Error
		respondOK(currentActionRequest.currentValue, parsedReportRow)
	case "SchemeDelete":
		deleteByUUID(currentActionRequest, "report_query_scheme", "uuid")
	default:
		handleGenericAction(currentActionRequest)
	}
}

// ---------- DataRecipe ----------

func handleDataRecipe(currentActionRequest *actionRequest) {
	db := currentActionRequest.db()
	switch currentActionRequest.action {
	case "List":
		listTable(currentActionRequest, "data_recipe", nil)
	case "Get":
		getTable(currentActionRequest, "data_recipe")
	case "GetByNo":
		var recipeRow map[string]interface{}
		_ = db.From("data_recipe").Filter("recipe_no = ?", currentActionRequest.str("recipe_no", "recipeNo", "uuid")).One(&recipeRow).Error
		respondOK(currentActionRequest.currentValue, recipeRow)
	case "Create":
		currentRecipeRow := replaceOrCreateByUUID(currentActionRequest, "data_recipe", "recipe_uuid")
		if currentRecipeRow != nil {
			if currentRecipeRow["recipe_no"] == nil || currentRecipeRow["recipe_no"] == "" {
				no := "RCP-" + time.Now().Format("20060102") + "-" + strconv.Itoa(int(time.Now().UnixNano()%10000))
				db.From("data_recipe").Filter("recipe_uuid = ?", currentRecipeRow["recipe_uuid"]).Change("recipe_no", no)
				currentRecipeRow["recipe_no"] = no
			}
		}
	case "Save", "SaveDraft":
		replaceOrCreateByUUID(currentActionRequest, "data_recipe", "recipe_uuid")
	case "Delete":
		deleteByUUID(currentActionRequest, "data_recipe", "recipe_uuid")
	case "Publish":
		recipeUUID := currentActionRequest.str("recipe_uuid", "uuid")
		if recipeUUID == "" {
			respondErr(currentActionRequest.currentValue, "缺少 recipe_uuid")
			return
		}
		var rec map[string]interface{}
		if err := db.From("data_recipe").Filter("recipe_uuid = ?", recipeUUID).One(&rec).Error; err != nil {
			respondErr(currentActionRequest.currentValue, "配方不存在")
			return
		}
		var maxVer struct{ V int }
		_ = db.RawQuery("SELECT COALESCE(MAX(version),0) AS v FROM data_recipe_version WHERE recipe_uuid = ?", recipeUUID).Read(&maxVer).Error
		ver := maxVer.V + 1
		recipeList := currentActionRequest.str("items_json", "items")
		if recipeList == "" {
			recipeList = fmt.Sprint(rec["items_json"])
		}
		hash := recipe.ComputeHash(fmt.Sprintf("%s:%d:%s", recipeUUID, ver, recipeList))
		previousRecipeRow := map[string]interface{}{
			"version_uuid": newUUID(), "recipe_uuid": recipeUUID, "project_uuid": currentActionRequest.projectUUID(),
			"version": ver, "items_json": recipeList, "stop_on_error": currentActionRequest.requestParams["stop_on_error"],
			"published_by": currentActionRequest.str("published_by", "user_name"), "published_at": time.Now(),
			"created_at": time.Now(), "updated_at": time.Now(),
		}
		if previousRecipeRow["stop_on_error"] == nil {
			previousRecipeRow["stop_on_error"] = 1
		}
		_ = db.From("data_recipe_version").Insert(previousRecipeRow).Error
		_ = db.From("data_recipe").Filter("recipe_uuid = ?", recipeUUID).Modify(map[string]interface{}{
			"published_version": ver, "version": ver, "status": "published", "content_hash": hash,
		}).Error
		respondOK(currentActionRequest.currentValue, previousRecipeRow)
	case "Versions":
		var recipeRows []map[string]interface{}
		db.From("data_recipe_version").Filter("recipe_uuid = ?", currentActionRequest.str("recipe_uuid", "uuid")).Sort("version desc").All(&recipeRows)
		respondList(currentActionRequest.currentValue, recipeRows, int64(len(recipeRows)))
	case "GetVersion":
		var nextRecipeRow map[string]interface{}
		_ = db.From("data_recipe_version").Filter("version_uuid = ? OR uuid = ?", currentActionRequest.str("version_uuid", "uuid"), currentActionRequest.str("version_uuid", "uuid")).One(&nextRecipeRow).Error
		respondOK(currentActionRequest.currentValue, nextRecipeRow)
	case "Rollback":
		recipeUUID := currentActionRequest.str("recipe_uuid")
		verUUID := currentActionRequest.str("version_uuid")
		ver := currentActionRequest.intVal(0, "version")
		var target map[string]interface{}
		recipeValue := db.From("data_recipe_version").Filter("recipe_uuid = ?", recipeUUID)
		if verUUID != "" {
			recipeValue = recipeValue.Filter("version_uuid = ?", verUUID)
		} else if ver > 0 {
			recipeValue = recipeValue.Filter("version = ?", ver)
		}
		if err := recipeValue.One(&target).Error; err != nil {
			respondErr(currentActionRequest.currentValue, "目标版本不存在")
			return
		}
		_ = db.From("data_recipe").Filter("recipe_uuid = ?", recipeUUID).Modify(map[string]interface{}{
			"published_version": target["version"], "items_json": target["items_json"], "status": "published",
		}).Error
		respondOK(currentActionRequest.currentValue, target)
	case "Execute", "ExecuteByNo":
		recipeUUID := currentActionRequest.str("recipe_uuid", "uuid")
		if currentActionRequest.action == "ExecuteByNo" {
			var rec map[string]interface{}
			_ = db.From("data_recipe").Filter("recipe_no = ?", currentActionRequest.str("recipe_no", "recipeNo")).One(&rec).Error
			recipeUUID = fmt.Sprint(rec["recipe_uuid"])
		}
		if recipeUUID == "" || recipeUUID == "<nil>" {
			respondErr(currentActionRequest.currentValue, "缺少 recipe_uuid")
			return
		}
		now := time.Now()
		run := map[string]interface{}{
			"execution_uuid": newUUID(), "recipe_uuid": recipeUUID, "version_uuid": currentActionRequest.str("version_uuid"),
			"project_uuid": currentActionRequest.projectUUID(), "status": "success", "total": currentActionRequest.intVal(1, "total"),
			"succeeded": currentActionRequest.intVal(1, "total"), "failed": 0, "batch_no": currentActionRequest.str("batch_no"),
			"started_at": now, "finished_at": now, "triggered_by": currentActionRequest.userUUID(),
			"prev_hash": "", "hash": recipe.ComputeHash(recipeUUID + now.String()),
			"created_at": now, "updated_at": now,
		}
		if err := db.From("data_recipe_execution").Insert(run).Error; err != nil {
			respondErr(currentActionRequest.currentValue, err.Error())
			return
		}
		respondOK(currentActionRequest.currentValue, run)
	case "Executions":
		var currentRecipeRows []map[string]interface{}
		currentRecipeValue := db.From("data_recipe_execution").Filter("recipe_uuid = ?", currentActionRequest.str("recipe_uuid", "uuid")).Sort("id desc")
		currentRecipeValue.LimitN(500).All(&currentRecipeRows)
		respondList(currentActionRequest.currentValue, currentRecipeRows, int64(len(currentRecipeRows)))
	case "GetExecution":
		getTable(currentActionRequest, "data_recipe_execution")
	case "CurrentRuntime":
		var selectedRecipeRow map[string]interface{}
		_ = db.From("data_recipe_runtime").Filter("project_uuid = ?", currentActionRequest.projectUUID()).Sort("id desc").One(&selectedRecipeRow).Error
		respondOK(currentActionRequest.currentValue, selectedRecipeRow)
	case "SetCurrentRuntime":
		parsedRecipeRow := sanitizeRow(currentActionRequest, "data_recipe_runtime", currentActionRequest.requestParams, false)
		parsedRecipeRow["project_uuid"] = currentActionRequest.projectUUID()
		parsedRecipeRow["dispatched_at"] = time.Now()
		parsedRecipeRow["created_at"] = time.Now()
		parsedRecipeRow["updated_at"] = time.Now()
		_ = db.From("data_recipe_runtime").Insert(parsedRecipeRow).Error
		respondOK(currentActionRequest.currentValue, parsedRecipeRow)
	case "Approve":
		resolvedRecipeRow := sanitizeRow(currentActionRequest, "data_recipe_approval", currentActionRequest.requestParams, false)
		resolvedRecipeRow["approval_uuid"] = newUUID()
		resolvedRecipeRow["project_uuid"] = currentActionRequest.projectUUID()
		if resolvedRecipeRow["decided_at"] == nil {
			resolvedRecipeRow["decided_at"] = time.Now()
		}
		resolvedRecipeRow["created_at"] = time.Now()
		resolvedRecipeRow["updated_at"] = time.Now()
		_ = db.From("data_recipe_approval").Insert(resolvedRecipeRow).Error
		respondOK(currentActionRequest.currentValue, resolvedRecipeRow)
	case "Approvals":
		var previousRecipeRows []map[string]interface{}
		db.From("data_recipe_approval").Filter("recipe_uuid = ?", currentActionRequest.str("recipe_uuid", "uuid")).Sort("id desc").All(&previousRecipeRows)
		respondList(currentActionRequest.currentValue, previousRecipeRows, int64(len(previousRecipeRows)))
	case "VerifyChain":
		recipeUUID := currentActionRequest.str("recipe_uuid", "uuid")
		recipeMessage, err := recipe.VerifyAuditChain(recipeUUID)
		if err != nil {
			respondErr(currentActionRequest.currentValue, err.Error())
			return
		}
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"verified": true, "message": recipeMessage})
	case "OpenAPI":
		doc := recipe.OpenAPIDocument()
		respondJSON(currentActionRequest.currentValue, http.StatusOK, json.RawMessage(doc))
	case "Template", "ExcelTemplate":
		currentActionRequest.currentValue.Ctx.WriteString(recipe.BuildTemplate())
	case "ImportExcel":
		currentRecipeList, err := recipe.ParseImport(currentActionRequest.str("content", "excel"))
		if err != nil {
			respondErr(currentActionRequest.currentValue, err.Error())
			return
		}
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"items": currentRecipeList, "count": len(currentRecipeList)})
	case "ExportExcel":
		itemList := []recipe.Item{}
		raw := currentActionRequest.str("items_json", "items")
		if raw != "" {
			_ = json.Unmarshal([]byte(raw), &itemList)
		}
		if strings.EqualFold(currentActionRequest.str("format"), "xlsx") {
			recipeData, err := recipe.ExportXLSX(itemList)
			if err != nil {
				respondErr(currentActionRequest.currentValue, err.Error())
				return
			}
			currentActionRequest.currentValue.Ctx.Output.Header("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
			_, _ = currentActionRequest.currentValue.Ctx.ResponseWriter.Write(recipeData)
			return
		}
		currentActionRequest.currentValue.Ctx.WriteString(recipe.BuildExport(itemList))
	case "Schedules", "ScheduleList":
		var nextRecipeRows []map[string]interface{}
		db.From("data_recipe_schedule").Filter("recipe_uuid = ?", currentActionRequest.str("recipe_uuid", "uuid")).All(&nextRecipeRows)
		respondList(currentActionRequest.currentValue, nextRecipeRows, int64(len(nextRecipeRows)))
	case "AddSchedule", "SaveSchedule":
		replaceOrCreateByUUID(currentActionRequest, "data_recipe_schedule", "schedule_uuid")
	case "EditSchedule":
		replaceOrCreateByUUID(currentActionRequest, "data_recipe_schedule", "schedule_uuid")
	case "DelSchedule", "DeleteSchedule":
		deleteByUUID(currentActionRequest, "data_recipe_schedule", "schedule_uuid")
	default:
		handleGenericAction(currentActionRequest)
	}
}

// ---------- Flow ----------
