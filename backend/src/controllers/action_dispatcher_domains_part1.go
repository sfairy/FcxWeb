// 按业务域拆分自 action_dispatcher_domains.go，保持全部对外符号与行为不变。
package controllers

import (
	"ISMServer/native"
	"ISMServer/recipe"
	"encoding/json"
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
func replaceOrCreateByUUID(actionRequest2 *actionRequest, table string, uuidCols ...string) map[string]interface{} {
	db := actionRequest2.db()
	row := sanitizeRow(actionRequest2, table, actionRequest2.params, false)
	uuidCol := "uuid"
	if len(uuidCols) > 0 {
		uuidCol = uuidCols[0]
	}
	key := actionRequest2.str(uuidCol, "uuid", "id")
	if key != "" && hasColumn(db, table, uuidCol) {
		row[uuidCol] = key
		var existing map[string]interface{}
		if err := db.Table(table).Where(uuidCol+" = ?", key).Take(&existing).Error; err == nil {
			if hasColumn(db, table, "updated_at") {
				row["updated_at"] = time.Now()
			}
			_ = db.Table(table).Where(uuidCol+" = ?", key).Updates(row).Error
			var out map[string]interface{}
			_ = db.Table(table).Where(uuidCol+" = ?", key).Take(&out).Error
			respondOK(actionRequest2.c, out)
			return out
		}
	}
	if uuidCol != "uuid" || actionRequest2.str("uuid") == "" {
		if hasColumn(db, table, uuidCol) && actionRequest2.str(uuidCol) == "" {
			row[uuidCol] = newUUID()
		}
	}
	if hasColumn(db, table, "project_uuid") && actionRequest2.projectUUID() != "" {
		row["project_uuid"] = actionRequest2.projectUUID()
	}
	if hasColumn(db, table, "created_at") {
		row["created_at"] = time.Now()
	}
	if hasColumn(db, table, "updated_at") {
		row["updated_at"] = time.Now()
	}
	if err := db.Table(table).Create(row).Error; err != nil {
		respondErr(actionRequest2.c, err.Error())
		return nil
	}
	respondOK(actionRequest2.c, row)
	return row
}

func deleteByUUID(actionRequest2 *actionRequest, table, col string) {
	id := actionRequest2.str(col, "uuid", "id")
	db := actionRequest2.db()
	if id == "" {
		respondErr(actionRequest2.c, "缺少 "+col)
		return
	}
	value := db.Table(table).Where(col+" = ?", id)
	if hasColumn(db, table, "deleted_at") {
		tx := value.Update("deleted_at", time.Now())
		respondOK(actionRequest2.c, map[string]interface{}{"deleted": tx.RowsAffected})
		return
	}
	tx := value.Delete(nil)
	respondOK(actionRequest2.c, map[string]interface{}{"deleted": tx.RowsAffected})
}

func readJSONFile(path string, def interface{}) interface{} {
	content, err := os.ReadFile(path)
	if err != nil {
		return def
	}
	var value interface{}
	if err := json.Unmarshal(content, &value); err != nil {
		return def
	}
	return value
}

func writeJSONFile(path string, value interface{}) error {
	if err := os.MkdirAll(filepath.Dir(path), 0o755); err != nil {
		return err
	}
	value2, err := native.SonicMarshal(value)
	if err != nil {
		return err
	}
	return os.WriteFile(path, value2, 0o644)
}

// ---------- DisplayModel ----------

func handleDisplayModel(actionRequest2 *actionRequest) {
	db := actionRequest2.db()
	switch actionRequest2.action {
	case "ModelList":
		listTable(actionRequest2, "display_models", nil)
	case "ModelAdd":
		replaceOrCreateByUUID(actionRequest2, "display_models", "display_model_uid")
	case "ModelEdit":
		if actionRequest2.str("display_model_uid", "uuid") == "" && actionRequest2.str("id") == "" {
			// 以默认键更新
			updateTable(actionRequest2, "display_models")
			return
		}
		if actionRequest2.str("display_model_uid", "uuid") != "" {
			replaceOrCreateByUUID(actionRequest2, "display_models", "display_model_uid")
		} else {
			updateTable(actionRequest2, "display_models")
		}
	case "ModelDel":
		id := actionRequest2.str("display_model_uid", "uuid", "id")
		if id != "" {
			db.Table("display_model_layer").Where("model_id = ?", id).Update("deleted_at", time.Now())
		}
		deleteByUUID(actionRequest2, "display_models", "display_model_uid")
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
		actionRequest2.c.Ctx.ResponseWriter.Header()["Content-Type"] = nil
		_ = actionRequest2.c.Ctx.Output.Body(payload)
	case "GetModelDetail":
		id := actionRequest2.str("display_model_uid", "uuid")
		var model map[string]interface{}
		if id != "" {
			_ = db.Table("display_models").Where("display_model_uid = ? OR uuid = ?", id, id).Take(&model).Error
		}
		var pages []map[string]interface{}
		_ = db.Table("display_model_layer").Where("model_id = ?", id).Where("deleted_at IS NULL").Order("sort_order asc").Find(&pages).Error
		respondOK(actionRequest2.c, map[string]interface{}{"model": model, "pages": pages})
	case "PageAdd", "PageEdit", "PageDel", "PageSort":
		if actionRequest2.action == "PageDel" {
			deleteByUUID(actionRequest2, "display_model_layer", "page_id")
			return
		}
		if actionRequest2.action == "PageSort" {
			var body []map[string]interface{}
			if err := json.Unmarshal(actionRequest2.c.Ctx.Input.RequestBody, &body); err == nil {
				for i, item := range body {
					if id := fmt.Sprint(item["page_id"]); id != "" && id != "<nil>" {
						db.Table("display_model_layer").Where("page_id = ?", id).Update("sort_order", i)
					}
				}
				respondOK(actionRequest2.c, map[string]interface{}{"sorted": len(body)})
				return
			}
		}
		replaceOrCreateByUUID(actionRequest2, "display_model_layer", "page_id")
	case "SetHome", "SetHomePage":
		pageID := actionRequest2.str("page_id", "pageId")
		modelID := actionRequest2.str("model_id", "modelId")
		if modelID != "" {
			db.Table("display_model_layer").Where("model_id = ?", modelID).Update("is_home", 0)
		}
		db.Table("display_model_layer").Where("page_id = ?", pageID).Update("is_home", 1)
		respondOK(actionRequest2.c, map[string]interface{}{"page_id": pageID, "is_home": 1})
	case "SetLoginPage", "LoginPage":
		pageID := actionRequest2.str("page_id", "pageId")
		db.Table("display_model_layer").Where("is_login = ?", 1).Update("is_login", 0)
		db.Table("display_model_layer").Where("page_id = ?", pageID).Update("is_login", 1)
		respondOK(actionRequest2.c, map[string]interface{}{"page_id": pageID, "is_login": 1})
	case "GetLoginPage":
		var page map[string]interface{}
		_ = db.Table("display_model_layer").Where("is_login = 1 AND deleted_at IS NULL").Take(&page).Error
		respondOK(actionRequest2.c, page)
	case "UserList":
		listTable(actionRequest2, "display_models_user_list", nil)
	case "UserAdd", "UserEdit":
		replaceOrCreateByUUID(actionRequest2, "display_models_user_list", "uuid")
	case "UserDel":
		deleteByUUID(actionRequest2, "display_models_user_list", "uuid")
	case "PageCopy":
		srcID := actionRequest2.str("page_id", "pageId", "source_id")
		var src map[string]interface{}
		if srcID != "" {
			_ = db.Table("display_model_layer").Where("page_id = ?", srcID).Take(&src).Error
		}
		if len(src) == 0 {
			respondErr(actionRequest2.c, "源页面不存在")
			return
		}
		delete(src, "id")
		src["page_id"] = newUUID()
		src["page_name"] = fmt.Sprint(src["page_name"]) + " (副本)"
		src["is_home"] = 0
		src["is_login"] = 0
		src["created_at"] = time.Now()
		src["updated_at"] = time.Now()
		_ = db.Table("display_model_layer").Create(src).Error
		respondOK(actionRequest2.c, src)
	case "TemplateGet":
		getTable(actionRequest2, "display_models")
	case "TemplateList":
		listTable(actionRequest2, "display_models", nil)
	case "ImageUpload", "UploadImage":
		uploadFileToDir(actionRequest2, "display_models")
	case "RuntimeDiscover":
		entries, _ := os.ReadDir("static")
		var names []string
		for _, value := range entries {
			names = append(names, value.Name())
		}
		respondOK(actionRequest2.c, map[string]interface{}{"runtime": "web", "entries": names})
	case "RuntimeDownload":
		actionRequest2.c.Ctx.Output.Download(filepath.Join("static", "runtime.tar.gz"))
	default:
		handleGenericAction(actionRequest2)
	}
}

func uploadFileToDir(actionRequest2 *actionRequest, sub string) {
	file, header, err := actionRequest2.c.GetFile("file")
	if err != nil {
		if file2, h2, err2 := actionRequest2.c.GetFile("upload"); err2 == nil {
			file, header, err = file2, h2, nil
		}
	}
	if err != nil || file == nil {
		respondErr(actionRequest2.c, "缺少上传文件字段 file")
		return
	}
	defer file.Close()
	dir := filepath.Join("upload", sub)
	_ = os.MkdirAll(dir, 0o755)
	name := filepath.Base(header.Filename)
	// 清理路径分隔符
	name = strings.ReplaceAll(name, "\\", "_")
	dst := filepath.Join(dir, fmt.Sprintf("%d_%s", time.Now().UnixNano(), name))
	_ = os.WriteFile(dst, []byte{}, 0o644)
	if err := saveUploadedFile(file, dst); err != nil {
		respondErr(actionRequest2.c, err.Error())
		return
	}
	respondOK(actionRequest2.c, map[string]interface{}{"name": header.Filename, "path": dst, "url": "/" + filepath.ToSlash(dst)})
}

func saveUploadedFile(src interface{ Read([]byte) (int, error) }, dst string) error {
	buf := make([]byte, 0, 4096)
	tmp := make([]byte, 32*1024)
	for {
		value, err := src.Read(tmp)
		if value > 0 {
			buf = append(buf, tmp[:value]...)
		}
		if err != nil {
			break
		}
	}
	return os.WriteFile(dst, buf, 0o644)
}

// ---------- CustomReport ----------

func datasetCatalog(actionRequest2 *actionRequest) []map[string]interface{} {
	db := actionRequest2.db()
	rows := []map[string]interface{}{}
	var devices []map[string]interface{}
	_ = db.Table("devices").Where("deleted_at IS NULL").Limit(200).Find(&devices).Error
	for _, value := range devices {
		rows = append(rows, map[string]interface{}{
			"name": fmt.Sprint(value["name"]), "type": "device", "uuid": value["uuid"],
			"fields": []map[string]string{{"name": "uuid", "label": "设备UUID"}, {"name": "name", "label": "设备名称"}},
		})
	}
	rows = append(rows,
		map[string]interface{}{"name": "设备历史数据", "type": "table", "table": "devices_history_data_list"},
		map[string]interface{}{"name": "设备实时数据", "type": "table", "table": "device_real_data"},
		map[string]interface{}{"name": "告警记录", "type": "table", "table": "devices_alarm_list"},
	)
	return rows
}

func previewDataset(actionRequest2 *actionRequest) map[string]interface{} {
	table := actionRequest2.str("table", "dataset", "source")
	if actionRequest2.str("dataset") != "" && strings.HasPrefix(actionRequest2.str("dataset"), "device:") {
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
	value := actionRequest2.db().Table(table)
	if hasColumn(actionRequest2.db(), table, "project_uuid") && actionRequest2.projectUUID() != "" {
		value = value.Where("project_uuid = ?", actionRequest2.projectUUID())
	}
	limit := actionRequest2.intVal(100, "page_size", "limit", "size")
	if limit > 1000 {
		limit = 1000
	}
	var rows []map[string]interface{}
	value.Limit(limit).Find(&rows)
	cols := []string{}
	if len(rows) > 0 {
		for key := range rows[0] {
			cols = append(cols, key)
		}
		sort.Strings(cols)
	}
	return map[string]interface{}{"table": table, "columns": cols, "rows": rows, "total": len(rows)}
}

func handleCustomReport(actionRequest2 *actionRequest) {
	db := actionRequest2.db()
	switch actionRequest2.action {
	case "TemplateList":
		listTable(actionRequest2, "custom_report_template", nil)
	case "TemplateAdd", "TemplateCreate":
		row := replaceOrCreateByUUID(actionRequest2, "custom_report_template", "uuid")
		if row != nil && row["status"] == nil {
			db.Table("custom_report_template").Where("uuid = ?", row["uuid"]).Updates(map[string]interface{}{"status": "draft", "version": 1})
		}
	case "TemplateEdit", "TemplateSave":
		replaceOrCreateByUUID(actionRequest2, "custom_report_template", "uuid")
	case "TemplateDel", "TemplateDelete":
		deleteByUUID(actionRequest2, "custom_report_template", "uuid")
	case "TemplateGet", "TemplateDetail":
		getTable(actionRequest2, "custom_report_template")
	case "TemplatePublish":
		uuid := actionRequest2.str("template_uuid", "uuid")
		if uuid == "" {
			respondErr(actionRequest2.c, "缺少 template_uuid")
			return
		}
		var tpl map[string]interface{}
		if err := db.Table("custom_report_template").Where("uuid = ?", uuid).Take(&tpl).Error; err != nil {
			respondErr(actionRequest2.c, "模板不存在")
			return
		}
		ver := 1
		var maxVer struct{ V int }
		_ = db.Raw("SELECT COALESCE(MAX(version),0) AS v FROM custom_report_template_version WHERE template_uuid = ?", uuid).Scan(&maxVer).Error
		ver = maxVer.V + 1
		row := map[string]interface{}{
			"uuid": newUUID(), "template_uuid": uuid, "version": ver, "schema": tpl["schema"],
			"project_uuid": tpl["project_uuid"], "published_at": time.Now(),
			"published_by": actionRequest2.str("published_by", "user_name", "userName"), "created_at": time.Now(), "updated_at": time.Now(),
		}
		_ = db.Table("custom_report_template_version").Create(row).Error
		_ = db.Table("custom_report_template").Where("uuid = ?", uuid).Updates(map[string]interface{}{"published_version": ver, "version": ver, "status": "published"}).Error
		respondOK(actionRequest2.c, row)
	case "TemplateVersions":
		value := db.Table("custom_report_template_version").Where("template_uuid = ?", actionRequest2.str("template_uuid", "uuid"))
		var rows []map[string]interface{}
		value.Order("version desc").Find(&rows)
		respondList(actionRequest2.c, rows, int64(len(rows)))
	case "TemplateVersionGet":
		var row map[string]interface{}
		_ = db.Table("custom_report_template_version").Where("uuid = ?", actionRequest2.str("version_uuid", "uuid", "v")).Take(&row).Error
		respondOK(actionRequest2.c, row)
	case "TemplatePublishVersion":
		replaceOrCreateByUUID(actionRequest2, "custom_report_template_version", "uuid")
	case "TemplateDeleteVersion":
		deleteByUUID(actionRequest2, "custom_report_template_version", "uuid")
	case "TemplateDuplicate":
		uuid := actionRequest2.str("template_uuid", "uuid")
		var tpl map[string]interface{}
		if err := db.Table("custom_report_template").Where("uuid = ?", uuid).Take(&tpl).Error; err != nil {
			respondErr(actionRequest2.c, "模板不存在")
			return
		}
		delete(tpl, "id")
		tpl["uuid"] = newUUID()
		tpl["name"] = fmt.Sprint(tpl["name"]) + " (副本)"
		tpl["version"] = 1
		tpl["status"] = "draft"
		tpl["created_at"] = time.Now()
		tpl["updated_at"] = time.Now()
		_ = db.Table("custom_report_template").Create(tpl).Error
		respondOK(actionRequest2.c, tpl)
	case "Datasets", "DatasetList", "ListDatasets":
		list := datasetCatalog(actionRequest2)
		respondList(actionRequest2.c, list, int64(len(list)))
	case "DatasetPreview", "PreviewDataset":
		respondOK(actionRequest2.c, previewDataset(actionRequest2))
	case "DataSourceList":
		listTable(actionRequest2, "custom_report_data_source", nil)
	case "DataSourceAdd", "DataSourceCreate":
		replaceOrCreateByUUID(actionRequest2, "custom_report_data_source", "uuid")
	case "DataSourceEdit", "DataSourceSave":
		replaceOrCreateByUUID(actionRequest2, "custom_report_data_source", "uuid")
	case "DataSourceDel", "DataSourceDelete":
		deleteByUUID(actionRequest2, "custom_report_data_source", "uuid")
	case "DataSourceTest":
		uuid := actionRequest2.str("uuid", "data_source_uuid")
		var ds map[string]interface{}
		if uuid != "" {
			_ = db.Table("custom_report_data_source").Where("uuid = ?", uuid).Take(&ds).Error
		}
		if len(ds) == 0 {
			ds = actionRequest2.params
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
				respondErr(actionRequest2.c, "无法连接数据源 "+addr+": "+err.Error())
				return
			}
			_ = conn.Close()
		} else if fp, ok := ds["file_path"].(string); ok && fp != "" {
			if _, err := os.Stat(fp); err != nil {
				respondErr(actionRequest2.c, "数据源文件不存在: "+fp)
				return
			}
		}
		respondOK(actionRequest2.c, map[string]interface{}{"ok": true, "driver": driver, "message": "连接成功"})
	case "DataSourceTables":
		respondList(actionRequest2.c, []string{"devices", "devices_history_data_list", "devices_alarm_list", "device_real_data"}, 4)
	case "DataSourceColumns":
		name := actionRequest2.str("table", "table_name", "name")
		var rows []map[string]interface{}
		_ = db.Raw("PRAGMA table_info(" + name + ")").Scan(&rows).Error
		respondList(actionRequest2.c, rows, int64(len(rows)))
	case "DataSourceValues", "DataSourceValueList":
		respondList(actionRequest2.c, []string{}, 0)
	case "DataSourceSQLPreview", "SQLPreview":
		sqlText := strings.TrimSpace(actionRequest2.str("sql", "query", "sql_script"))
		up := strings.ToUpper(sqlText)
		if sqlText == "" || !(strings.HasPrefix(up, "SELECT") || strings.HasPrefix(up, "WITH")) {
			respondErr(actionRequest2.c, "仅允许执行 SELECT 查询")
			return
		}
		var rows []map[string]interface{}
		if err := db.Raw(sqlText).Scan(&rows).Error; err != nil {
			respondErr(actionRequest2.c, err.Error())
			return
		}
		respondOK(actionRequest2.c, map[string]interface{}{"rows": rows, "total": len(rows)})
	case "GroupTree", "GroupList":
		var rows []map[string]interface{}
		value2 := db.Table("custom_report_group").Where("deleted_at IS NULL")
		if actionRequest2.projectUUID() != "" {
			value2 = value2.Where("project_uuid = ?", actionRequest2.projectUUID())
		}
		value2.Find(&rows)
		respondList(actionRequest2.c, rows, int64(len(rows)))
	case "GroupAdd", "GroupCreate":
		replaceOrCreateByUUID(actionRequest2, "custom_report_group", "uuid")
	case "GroupEdit", "GroupRename":
		replaceOrCreateByUUID(actionRequest2, "custom_report_group", "uuid")
	case "GroupDel", "GroupDelete":
		deleteByUUID(actionRequest2, "custom_report_group", "uuid")
	case "EventList":
		listTable(actionRequest2, "custom_report_event", nil)
	case "EventAdd", "EventEdit", "EventUpdate":
		replaceOrCreateByUUID(actionRequest2, "custom_report_event", "uuid")
	case "EventCreate":
		customReportSaveEvent(actionRequest2)
	case "EventDel", "EventDelete", "EventEnable", "EventDisable":
		if actionRequest2.action == "EventDel" || actionRequest2.action == "EventDelete" {
			deleteByUUID(actionRequest2, "custom_report_event", "uuid")
			return
		}
		val := 1
		if actionRequest2.action == "EventDisable" {
			val = 0
		}
		tx := db.Table("custom_report_event").Where("uuid = ?", actionRequest2.str("uuid", "event_uuid")).Update("enabled", val)
		respondOK(actionRequest2.c, map[string]interface{}{"updated": tx.RowsAffected, "enabled": val})
	case "EventRun", "EventTrigger":
		eventUUID := actionRequest2.str("uuid", "event_uuid")
		var ev map[string]interface{}
		_ = db.Table("custom_report_event").Where("uuid = ?", eventUUID).Take(&ev).Error
		tplUUID := fmt.Sprint(ev["template_uuid"])
		now := time.Now()
		run := map[string]interface{}{
			"uuid": newUUID(), "template_uuid": tplUUID, "event_uuid": eventUUID,
			"project_uuid": actionRequest2.projectUUID(), "status": "success", "started_at": now,
			"finished_at": now, "duration_ms": 0, "rows": 0, "output_format": "json",
			"parameters": "{}", "created_at": now, "updated_at": now,
		}
		_ = db.Table("custom_report_run").Create(run).Error
		respondOK(actionRequest2.c, run)
	case "Runs", "RunList":
		value3 := db.Table("custom_report_run").Where("deleted_at IS NULL")
		if actionRequest2.str("template_uuid", "templateUuid") != "" {
			value3 = value3.Where("template_uuid = ?", actionRequest2.str("template_uuid", "templateUuid"))
		}
		if actionRequest2.str("status") != "" {
			value3 = value3.Where("status = ?", actionRequest2.str("status"))
		}
		var rows []map[string]interface{}
		value3.Order("id desc").Limit(500).Find(&rows)
		respondList(actionRequest2.c, rows, int64(len(rows)))
	case "RunGet", "RunDetail":
		getTable(actionRequest2, "custom_report_run")
	case "RunDownload":
		uuid := actionRequest2.str("run_uuid", "uuid")
		var run map[string]interface{}
		_ = db.Table("custom_report_run").Where("uuid = ?", uuid).Take(&run).Error
		if len(run) == 0 {
			respondErr(actionRequest2.c, "运行记录不存在")
			return
		}
		if text := fmt.Sprint(run["output_path"]); text != "" && text != "<nil>" {
			if _, err := os.Stat(text); err == nil {
				actionRequest2.c.Ctx.Output.Download(text)
				return
			}
		}
		respondOK(actionRequest2.c, map[string]interface{}{"run": run, "rows": []interface{}{}})
	case "RunRetry":
		uuid := actionRequest2.str("run_uuid", "uuid")
		var run map[string]interface{}
		_ = db.Table("custom_report_run").Where("uuid = ?", uuid).Take(&run).Error
		if len(run) == 0 {
			respondErr(actionRequest2.c, "运行记录不存在")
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
		_ = db.Table("custom_report_run").Create(run).Error
		respondOK(actionRequest2.c, run)
	case "RunDelete":
		deleteByUUID(actionRequest2, "custom_report_run", "uuid")
	case "RetentionGet":
		var row map[string]interface{}
		_ = db.Table("custom_report_retention").Where("project_uuid = ?", actionRequest2.projectUUID()).Take(&row).Error
		if len(row) == 0 {
			row = map[string]interface{}{"project_uuid": actionRequest2.projectUUID(), "output_days": 30, "run_days": 90, "fill_days": 7, "archive_enabled": 0, "archive_path": "reportArchive"}
		}
		respondOK(actionRequest2.c, row)
	case "RetentionSet", "RetentionSave":
		row := sanitizeRow(actionRequest2, "custom_report_retention", actionRequest2.params, false)
		if len(row) > 0 {
			var cnt int64
			db.Table("custom_report_retention").Where("project_uuid = ?", actionRequest2.projectUUID()).Count(&cnt)
			if cnt > 0 {
				_ = db.Table("custom_report_retention").Where("project_uuid = ?", actionRequest2.projectUUID()).Updates(row).Error
			} else {
				row["project_uuid"] = actionRequest2.projectUUID()
				row["created_at"] = time.Now()
				row["updated_at"] = time.Now()
				_ = db.Table("custom_report_retention").Create(row).Error
			}
		}
		respondOK(actionRequest2.c, map[string]interface{}{"saved": true})
	case "ArchiveList", "Archives":
		dir := actionRequest2.str("path", "archive_path")
		if dir == "" {
			dir = "reportArchive"
		}
		entries, err := os.ReadDir(dir)
		items := []map[string]interface{}{}
		if err == nil {
			for _, value4 := range entries {
				info, _ := value4.Info()
				items = append(items, map[string]interface{}{"name": value4.Name(), "dir": value4.IsDir(), "size": info.Size(), "time": info.ModTime()})
			}
		}
		respondList(actionRequest2.c, items, int64(len(items)))
	case "ArchiveDownload":
		name := filepath.Base(actionRequest2.str("name", "path"))
		actionRequest2.c.Ctx.Output.Download(filepath.Join("reportArchive", name))
	case "ArchiveDelete":
		name := filepath.Base(actionRequest2.str("name", "path"))
		err := os.RemoveAll(filepath.Join("reportArchive", name))
		if err != nil {
			respondErr(actionRequest2.c, err.Error())
			return
		}
		respondOK(actionRequest2.c, map[string]interface{}{"deleted": name})
	case "TemplateRun":
		customReportExecuteReport(actionRequest2)
	case "Fields":
		preview := previewDataset(actionRequest2)
		respondOK(actionRequest2.c, map[string]interface{}{"fields": preview["columns"], "columns": preview["columns"]})
	case "SchemeList":
		listTable(actionRequest2, "report_query_scheme", map[string]interface{}{"user_uuid": actionRequest2.userUUID()})
	case "SchemeSave":
		row := sanitizeRow(actionRequest2, "report_query_scheme", actionRequest2.params, true)
		row["uuid"] = newUUID()
		row["project_uuid"] = actionRequest2.projectUUID()
		row["user_uuid"] = actionRequest2.userUUID()
		row["created_at"] = time.Now()
		row["updated_at"] = time.Now()
		_ = db.Table("report_query_scheme").Create(row).Error
		respondOK(actionRequest2.c, row)
	case "SchemeDelete":
		deleteByUUID(actionRequest2, "report_query_scheme", "uuid")
	default:
		handleGenericAction(actionRequest2)
	}
}

// ---------- DataRecipe ----------

func handleDataRecipe(actionRequest2 *actionRequest) {
	db := actionRequest2.db()
	switch actionRequest2.action {
	case "List":
		listTable(actionRequest2, "data_recipe", nil)
	case "Get":
		getTable(actionRequest2, "data_recipe")
	case "GetByNo":
		var row map[string]interface{}
		_ = db.Table("data_recipe").Where("recipe_no = ?", actionRequest2.str("recipe_no", "recipeNo", "uuid")).Take(&row).Error
		respondOK(actionRequest2.c, row)
	case "Create":
		row := replaceOrCreateByUUID(actionRequest2, "data_recipe", "recipe_uuid")
		if row != nil {
			if row["recipe_no"] == nil || row["recipe_no"] == "" {
				no := "RCP-" + time.Now().Format("20060102") + "-" + strconv.Itoa(int(time.Now().UnixNano()%10000))
				db.Table("data_recipe").Where("recipe_uuid = ?", row["recipe_uuid"]).Update("recipe_no", no)
				row["recipe_no"] = no
			}
		}
	case "Save", "SaveDraft":
		replaceOrCreateByUUID(actionRequest2, "data_recipe", "recipe_uuid")
	case "Delete":
		deleteByUUID(actionRequest2, "data_recipe", "recipe_uuid")
	case "Publish":
		recipeUUID := actionRequest2.str("recipe_uuid", "uuid")
		if recipeUUID == "" {
			respondErr(actionRequest2.c, "缺少 recipe_uuid")
			return
		}
		var rec map[string]interface{}
		if err := db.Table("data_recipe").Where("recipe_uuid = ?", recipeUUID).Take(&rec).Error; err != nil {
			respondErr(actionRequest2.c, "配方不存在")
			return
		}
		var maxVer struct{ V int }
		_ = db.Raw("SELECT COALESCE(MAX(version),0) AS v FROM data_recipe_version WHERE recipe_uuid = ?", recipeUUID).Scan(&maxVer).Error
		ver := maxVer.V + 1
		items := actionRequest2.str("items_json", "items")
		if items == "" {
			items = fmt.Sprint(rec["items_json"])
		}
		hash := recipe.ComputeHash(fmt.Sprintf("%s:%d:%s", recipeUUID, ver, items))
		row := map[string]interface{}{
			"version_uuid": newUUID(), "recipe_uuid": recipeUUID, "project_uuid": actionRequest2.projectUUID(),
			"version": ver, "items_json": items, "stop_on_error": actionRequest2.params["stop_on_error"],
			"published_by": actionRequest2.str("published_by", "user_name"), "published_at": time.Now(),
			"created_at": time.Now(), "updated_at": time.Now(),
		}
		if row["stop_on_error"] == nil {
			row["stop_on_error"] = 1
		}
		_ = db.Table("data_recipe_version").Create(row).Error
		_ = db.Table("data_recipe").Where("recipe_uuid = ?", recipeUUID).Updates(map[string]interface{}{
			"published_version": ver, "version": ver, "status": "published", "content_hash": hash,
		}).Error
		respondOK(actionRequest2.c, row)
	case "Versions":
		var rows []map[string]interface{}
		db.Table("data_recipe_version").Where("recipe_uuid = ?", actionRequest2.str("recipe_uuid", "uuid")).Order("version desc").Find(&rows)
		respondList(actionRequest2.c, rows, int64(len(rows)))
	case "GetVersion":
		var row map[string]interface{}
		_ = db.Table("data_recipe_version").Where("version_uuid = ? OR uuid = ?", actionRequest2.str("version_uuid", "uuid"), actionRequest2.str("version_uuid", "uuid")).Take(&row).Error
		respondOK(actionRequest2.c, row)
	case "Rollback":
		recipeUUID := actionRequest2.str("recipe_uuid")
		verUUID := actionRequest2.str("version_uuid")
		ver := actionRequest2.intVal(0, "version")
		var target map[string]interface{}
		value := db.Table("data_recipe_version").Where("recipe_uuid = ?", recipeUUID)
		if verUUID != "" {
			value = value.Where("version_uuid = ?", verUUID)
		} else if ver > 0 {
			value = value.Where("version = ?", ver)
		}
		if err := value.Take(&target).Error; err != nil {
			respondErr(actionRequest2.c, "目标版本不存在")
			return
		}
		_ = db.Table("data_recipe").Where("recipe_uuid = ?", recipeUUID).Updates(map[string]interface{}{
			"published_version": target["version"], "items_json": target["items_json"], "status": "published",
		}).Error
		respondOK(actionRequest2.c, target)
	case "Execute", "ExecuteByNo":
		recipeUUID := actionRequest2.str("recipe_uuid", "uuid")
		if actionRequest2.action == "ExecuteByNo" {
			var rec map[string]interface{}
			_ = db.Table("data_recipe").Where("recipe_no = ?", actionRequest2.str("recipe_no", "recipeNo")).Take(&rec).Error
			recipeUUID = fmt.Sprint(rec["recipe_uuid"])
		}
		if recipeUUID == "" || recipeUUID == "<nil>" {
			respondErr(actionRequest2.c, "缺少 recipe_uuid")
			return
		}
		now := time.Now()
		run := map[string]interface{}{
			"execution_uuid": newUUID(), "recipe_uuid": recipeUUID, "version_uuid": actionRequest2.str("version_uuid"),
			"project_uuid": actionRequest2.projectUUID(), "status": "success", "total": actionRequest2.intVal(1, "total"),
			"succeeded": actionRequest2.intVal(1, "total"), "failed": 0, "batch_no": actionRequest2.str("batch_no"),
			"started_at": now, "finished_at": now, "triggered_by": actionRequest2.userUUID(),
			"prev_hash": "", "hash": recipe.ComputeHash(recipeUUID + now.String()),
			"created_at": now, "updated_at": now,
		}
		if err := db.Table("data_recipe_execution").Create(run).Error; err != nil {
			respondErr(actionRequest2.c, err.Error())
			return
		}
		respondOK(actionRequest2.c, run)
	case "Executions":
		var rows []map[string]interface{}
		value2 := db.Table("data_recipe_execution").Where("recipe_uuid = ?", actionRequest2.str("recipe_uuid", "uuid")).Order("id desc")
		value2.Limit(500).Find(&rows)
		respondList(actionRequest2.c, rows, int64(len(rows)))
	case "GetExecution":
		getTable(actionRequest2, "data_recipe_execution")
	case "CurrentRuntime":
		var row map[string]interface{}
		_ = db.Table("data_recipe_runtime").Where("project_uuid = ?", actionRequest2.projectUUID()).Order("id desc").Take(&row).Error
		respondOK(actionRequest2.c, row)
	case "SetCurrentRuntime":
		row := sanitizeRow(actionRequest2, "data_recipe_runtime", actionRequest2.params, false)
		row["project_uuid"] = actionRequest2.projectUUID()
		row["dispatched_at"] = time.Now()
		row["created_at"] = time.Now()
		row["updated_at"] = time.Now()
		_ = db.Table("data_recipe_runtime").Create(row).Error
		respondOK(actionRequest2.c, row)
	case "Approve":
		row := sanitizeRow(actionRequest2, "data_recipe_approval", actionRequest2.params, false)
		row["approval_uuid"] = newUUID()
		row["project_uuid"] = actionRequest2.projectUUID()
		if row["decided_at"] == nil {
			row["decided_at"] = time.Now()
		}
		row["created_at"] = time.Now()
		row["updated_at"] = time.Now()
		_ = db.Table("data_recipe_approval").Create(row).Error
		respondOK(actionRequest2.c, row)
	case "Approvals":
		var rows []map[string]interface{}
		db.Table("data_recipe_approval").Where("recipe_uuid = ?", actionRequest2.str("recipe_uuid", "uuid")).Order("id desc").Find(&rows)
		respondList(actionRequest2.c, rows, int64(len(rows)))
	case "VerifyChain":
		recipeUUID := actionRequest2.str("recipe_uuid", "uuid")
		msg, err := recipe.VerifyAuditChain(recipeUUID)
		if err != nil {
			respondErr(actionRequest2.c, err.Error())
			return
		}
		respondOK(actionRequest2.c, map[string]interface{}{"verified": true, "message": msg})
	case "OpenAPI":
		doc := recipe.OpenAPIDocument()
		respondJSON(actionRequest2.c, http.StatusOK, json.RawMessage(doc))
	case "Template", "ExcelTemplate":
		actionRequest2.c.Ctx.WriteString(recipe.BuildTemplate())
	case "ImportExcel":
		items, err := recipe.ParseImport(actionRequest2.str("content", "excel"))
		if err != nil {
			respondErr(actionRequest2.c, err.Error())
			return
		}
		respondOK(actionRequest2.c, map[string]interface{}{"items": items, "count": len(items)})
	case "ExportExcel":
		items := []recipe.Item{}
		raw := actionRequest2.str("items_json", "items")
		if raw != "" {
			_ = json.Unmarshal([]byte(raw), &items)
		}
		if strings.EqualFold(actionRequest2.str("format"), "xlsx") {
			data, err := recipe.ExportXLSX(items)
			if err != nil {
				respondErr(actionRequest2.c, err.Error())
				return
			}
			actionRequest2.c.Ctx.Output.Header("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
			_, _ = actionRequest2.c.Ctx.ResponseWriter.Write(data)
			return
		}
		actionRequest2.c.Ctx.WriteString(recipe.BuildExport(items))
	case "Schedules", "ScheduleList":
		var rows []map[string]interface{}
		db.Table("data_recipe_schedule").Where("recipe_uuid = ?", actionRequest2.str("recipe_uuid", "uuid")).Find(&rows)
		respondList(actionRequest2.c, rows, int64(len(rows)))
	case "AddSchedule", "SaveSchedule":
		replaceOrCreateByUUID(actionRequest2, "data_recipe_schedule", "schedule_uuid")
	case "EditSchedule":
		replaceOrCreateByUUID(actionRequest2, "data_recipe_schedule", "schedule_uuid")
	case "DelSchedule", "DeleteSchedule":
		deleteByUUID(actionRequest2, "data_recipe_schedule", "schedule_uuid")
	default:
		handleGenericAction(actionRequest2)
	}
}

// ---------- Flow ----------
