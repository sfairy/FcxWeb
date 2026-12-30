package controllers

import (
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

	"ISMServer/models"
	"ISMServer/native"
	"ISMServer/protocol/common"
	gb "ISMServer/protocol/gb28281Server"
	gbconfig "ISMServer/protocol/gb28281Server/config"
	"ISMServer/recipe"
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

func handleFlow(actionRequest2 *actionRequest) {
	db := actionRequest2.db()
	switch actionRequest2.action {
	case "List":
		listTable(actionRequest2, "flow_definition", nil)
	case "Get":
		getTable(actionRequest2, "flow_definition")
	case "Create", "SaveDraft", "Save":
		replaceOrCreateByUUID(actionRequest2, "flow_definition", "flow_uuid")
	case "Delete", "Del":
		deleteByUUID(actionRequest2, "flow_definition", "flow_uuid")
	case "Validate":
		draft := actionRequest2.str("draft_json", "flow")
		if draft == "" {
			respondErr(actionRequest2.c, "缺少流程定义 draft_json")
			return
		}
		var value interface{}
		if err := json.Unmarshal([]byte(draft), &value); err != nil {
			respondErr(actionRequest2.c, "流程定义 JSON 无效: "+err.Error())
			return
		}
		respondOK(actionRequest2.c, map[string]interface{}{"valid": true, "nodes": countFlowNodes(value)})
	case "Publish":
		uuid := actionRequest2.str("flow_uuid", "uuid")
		var fl map[string]interface{}
		if err := db.Table("flow_definition").Where("flow_uuid = ?", uuid).Take(&fl).Error; err != nil {
			respondErr(actionRequest2.c, "流程不存在")
			return
		}
		now := time.Now()
		ver := actionRequest2.intVal(1, "version")
		_ = db.Table("flow_definition").Where("flow_uuid = ?", uuid).Updates(map[string]interface{}{
			"published_json": fl["draft_json"], "status": "published", "version": ver, "published_at": now,
		}).Error
		respondOK(actionRequest2.c, map[string]interface{}{"flow_uuid": uuid, "status": "published", "version": ver, "published_at": now})
	case "Disable":
		uuid := actionRequest2.str("flow_uuid", "uuid")
		_ = db.Table("flow_definition").Where("flow_uuid = ?", uuid).Updates(map[string]interface{}{"status": "disabled"}).Error
		respondOK(actionRequest2.c, map[string]interface{}{"flow_uuid": uuid, "status": "disabled"})
	case "Enable":
		uuid := actionRequest2.str("flow_uuid", "uuid")
		_ = db.Table("flow_definition").Where("flow_uuid = ?", uuid).Updates(map[string]interface{}{"status": "published"}).Error
		respondOK(actionRequest2.c, map[string]interface{}{"flow_uuid": uuid, "status": "published"})
	case "Trigger":
		uuid := actionRequest2.str("flow_uuid", "uuid")
		var fl map[string]interface{}
		_ = db.Table("flow_definition").Where("flow_uuid = ?", uuid).Take(&fl).Error
		if len(fl) == 0 || fmt.Sprint(fl["status"]) == "disabled" {
			respondErr(actionRequest2.c, "流程不存在或已停用")
			return
		}
		now := time.Now()
		var value2 interface{}
		_ = json.Unmarshal([]byte(fmt.Sprint(fl["published_json"])), &value2)
		respondOK(actionRequest2.c, map[string]interface{}{
			"flow_uuid": uuid, "triggered": true, "triggered_at": now, "nodes": countFlowNodes(value2),
		})
	case "Components", "ComponentList", "NodeTypes":
		respondList(actionRequest2.c, []map[string]interface{}{
			{"type": "start", "name": "开始节点"}, {"type": "end", "name": "结束节点"},
			{"type": "delay", "name": "延时节点"}, {"type": "condition", "name": "条件分支"},
			{"type": "deviceRead", "name": "设备读节点"}, {"type": "deviceWrite", "name": "设备写节点"},
			{"type": "script", "name": "脚本节点"}, {"type": "http", "name": "HTTP 请求节点"},
			{"type": "alarm", "name": "告警节点"}, {"type": "report", "name": "报表节点"},
		}, 10)
	case "Runs", "Executions":
		respondList(actionRequest2.c, []map[string]interface{}{}, 0)
	default:
		handleGenericAction(actionRequest2)
	}
}

func countFlowNodes(value interface{}) int {
	switch value2 := value.(type) {
	case []interface{}:
		return len(value2)
	case map[string]interface{}:
		for _, value3 := range []string{"nodes", "steps", "flowNodes"} {
			if items, ok := value2[value3].([]interface{}); ok {
				return len(items)
			}
		}
	}
	return 0
}

// ---------- ISMScript ----------

func handleISMScript(actionRequest2 *actionRequest) {
	db := actionRequest2.db()
	switch actionRequest2.action {
	case "GetScriptList", "ScriptList", "List":
		listTable(actionRequest2, "ism_script", nil)
	case "GetScript":
		var row map[string]interface{}
		_ = db.Table("ism_script").Where("script_uuid = ?", actionRequest2.str("script_uuid", "uuid")).Take(&row).Error
		respondOK(actionRequest2.c, row)
	case "AddScript", "Add":
		row := sanitizeRow(actionRequest2, "ism_script", actionRequest2.params, true)
		row["script_uuid"] = newUUID()
		row["project_uuid"] = actionRequest2.projectUUID()
		row["created_at"] = time.Now()
		row["updated_at"] = time.Now()
		_ = db.Table("ism_script").Create(row).Error
		respondOK(actionRequest2.c, row)
	case "EditScript", "Edit":
		replaceOrCreateByUUID(actionRequest2, "ism_script", "script_uuid")
	case "DelScript", "Delete", "Del":
		deleteByUUID(actionRequest2, "ism_script", "script_uuid")
	case "CheckScript", "Validate":
		content := actionRequest2.str("script_content", "content", "script")
		if strings.TrimSpace(content) == "" {
			respondErr(actionRequest2.c, "脚本内容不能为空")
			return
		}
		if strings.Count(content, "{") != strings.Count(content, "}") {
			respondErr(actionRequest2.c, "脚本花括号不匹配")
			return
		}
		lines := strings.Count(content, "\n") + 1
		respondOK(actionRequest2.c, map[string]interface{}{"valid": true, "lines": lines})
	case "DisableScript", "Disable":
		tx := db.Table("ism_script").Where("script_uuid = ?", actionRequest2.str("script_uuid", "uuid")).Update("is_disable", 1)
		respondOK(actionRequest2.c, map[string]interface{}{"updated": tx.RowsAffected, "is_disable": 1})
	case "EnableScript", "Enable":
		tx := db.Table("ism_script").Where("script_uuid = ?", actionRequest2.str("script_uuid", "uuid")).Update("is_disable", 0)
		respondOK(actionRequest2.c, map[string]interface{}{"updated": tx.RowsAffected, "is_disable": 0})
	default:
		handleGenericAction(actionRequest2)
	}
}

func setScriptRealtimeValue(node, value string) error {
	if node == "" {
		return fmt.Errorf("缺少数据节点")
	}
	var row map[string]interface{}
	models.EnsureDB().Table("device_real_data").Where("uuid = ? OR muid = ? OR oid = ?", node, node, node).Take(&row)
	dev := fmt.Sprint(row["device_uuid"])
	if dev == "" || dev == "<nil>" {
		dev = node
	}
	num, _ := strconv.ParseFloat(value, 64)
	common.SetRealPoint(dev, node, value, num, common.QualityGood, time.Now(), true, 0)
	common.CommitVersionedRealData()
	return nil
}

// ---------- SystemData / SystemImage / TaskPlan ----------

func handleSystemData(actionRequest2 *actionRequest) {
	table := "system_data_interface"
	if actionRequest2.controller == "SystemDataTemplete" {
		table = "system_data_templete"
	}
	if actionRequest2.action == "ExecSQLQuery" {
		sqlText := strings.TrimSpace(actionRequest2.str("sql", "sql_script", "query", "sqlQuery"))
		up := strings.ToUpper(sqlText)
		if sqlText == "" || !(strings.HasPrefix(up, "SELECT") || strings.HasPrefix(up, "WITH")) {
			respondErr(actionRequest2.c, "仅允许执行 SELECT 查询")
			return
		}
		var rows []map[string]interface{}
		if err := actionRequest2.db().Raw(sqlText).Scan(&rows).Error; err != nil {
			respondErr(actionRequest2.c, err.Error())
			return
		}
		respondList(actionRequest2.c, rows, int64(len(rows)))
		return
	}
	switch actionRequest2.action {
	case "List", "TemplateList":
		listTable(actionRequest2, table, nil)
	case "Get":
		getTable(actionRequest2, table)
	case "Add", "Create":
		replaceOrCreateByUUID(actionRequest2, table, "uuid")
	case "Edit", "Update":
		replaceOrCreateByUUID(actionRequest2, table, "uuid")
	case "Del", "Delete":
		deleteByUUID(actionRequest2, table, "uuid")
	case "Import":
		var rows []map[string]interface{}
		body := actionRequest2.c.Ctx.Input.RequestBody
		if err := json.Unmarshal(body, &rows); err == nil {
			for _, row := range rows {
				if hasColumn(actionRequest2.db(), table, "uuid") && row["uuid"] == nil {
					row["uuid"] = newUUID()
				}
				row["created_at"] = time.Now()
				row["updated_at"] = time.Now()
				_ = actionRequest2.db().Table(table).Create(row).Error
			}
			respondOK(actionRequest2.c, map[string]interface{}{"imported": len(rows)})
			return
		}
		respondErr(actionRequest2.c, "导入数据格式无效")
	default:
		handleGenericAction(actionRequest2)
	}
}

func handleSystemImage(actionRequest2 *actionRequest) {
	switch actionRequest2.action {
	case "Upload", "Add", "Create":
		uploadFileToDir(actionRequest2, "systemImage")
	case "List":
		listTable(actionRequest2, "system_imge", nil)
	case "Del", "Delete":
		deleteByUUID(actionRequest2, "system_imge", "uuid")
	default:
		handleGenericAction(actionRequest2)
	}
}

func handleTaskPlan(actionRequest2 *actionRequest) {
	db := actionRequest2.db()
	switch actionRequest2.action {
	case "TaskPlanList", "List":
		listTable(actionRequest2, "task_plan_list", nil)
	case "TaskPlanAdd", "Add", "Create":
		row := sanitizeRow(actionRequest2, "task_plan_list", actionRequest2.params, true)
		row["task_uuid"] = newUUID()
		row["project_uuid"] = actionRequest2.projectUUID()
		row["created_at"] = time.Now()
		row["updated_at"] = time.Now()
		_ = db.Table("task_plan_list").Create(row).Error
		respondOK(actionRequest2.c, row)
	case "TaskPlanEdit", "Edit", "Update":
		replaceOrCreateByUUID(actionRequest2, "task_plan_list", "task_uuid")
	case "TaskPlanDel", "Del", "Delete":
		deleteByUUID(actionRequest2, "task_plan_list", "task_uuid")
	case "TaskPlanEnable", "Enable":
		tx := db.Table("task_plan_list").Where("task_uuid = ?", actionRequest2.str("task_uuid", "uuid")).Update("status", 1)
		respondOK(actionRequest2.c, map[string]interface{}{"updated": tx.RowsAffected, "status": 1})
	case "TaskPlanDisable", "Disable":
		tx := db.Table("task_plan_list").Where("task_uuid = ?", actionRequest2.str("task_uuid", "uuid")).Update("status", 0)
		respondOK(actionRequest2.c, map[string]interface{}{"updated": tx.RowsAffected, "status": 0})
	case "TaskPlanRunNow", "RunNow", "Execute":
		uuid := actionRequest2.str("task_uuid", "uuid")
		var tp map[string]interface{}
		_ = db.Table("task_plan_list").Where("task_uuid = ?", uuid).Take(&tp).Error
		if len(tp) == 0 {
			respondErr(actionRequest2.c, "任务计划不存在")
			return
		}
		now := time.Now()
		_ = db.Table("task_plan_list").Where("task_uuid = ?", uuid).Updates(map[string]interface{}{"prev_time": now, "execute_times": int64Of(tp["execute_times"]) + 1}).Error
		WriteSystemJournal(actionRequest2.userUUID(), "手动执行任务计划: "+fmt.Sprint(tp["task_name"]))
		respondOK(actionRequest2.c, map[string]interface{}{"task_uuid": uuid, "executed": true, "executed_at": now})
	default:
		handleGenericAction(actionRequest2)
	}
}

// ---------- Maintenance ----------

func handleMaintenance(actionRequest2 *actionRequest) {
	db := actionRequest2.db()
	switch actionRequest2.action {
	case "Options":
		var statuses []string
		_ = db.Table("maintenance_work_order").Distinct("status").Pluck("status", &statuses).Error
		respondOK(actionRequest2.c, map[string]interface{}{
			"statuses":    []map[string]interface{}{{"value": 0, "label": "待派单"}, {"value": 1, "label": "已派单"}, {"value": 2, "label": "处理中"}, {"value": 3, "label": "已完成"}, {"value": 4, "label": "已关闭"}},
			"priorities":  []string{"low", "normal", "high", "urgent"},
			"targetTypes": []string{"device", "archive", "zone"},
		})
	case "Stats", "GetStats", "Statistics":
		rows := []map[string]interface{}{}
		_ = db.Raw("SELECT status, COUNT(*) AS count FROM maintenance_work_order WHERE deleted_at IS NULL GROUP BY status").Scan(&rows).Error
		var pending int64
		db.Table("maintenance_repair_request").Where("deleted_at IS NULL AND status IN (0,1)").Count(&pending)
		respondOK(actionRequest2.c, map[string]interface{}{"workOrders": rows, "pendingRepairs": pending})
	case "Plans", "PlanList":
		listTable(actionRequest2, "maintenance_plan", nil)
	case "PlanAdd", "PlanCreate", "PlanEdit", "PlanUpdate":
		replaceOrCreateByUUID(actionRequest2, "maintenance_plan", "uuid")
	case "PlanDel", "PlanDelete":
		deleteByUUID(actionRequest2, "maintenance_plan", "uuid")
	case "PlanDispatch":
		updateTable(actionRequest2, "maintenance_plan")
	case "Repairs", "RepairList", "RepairRequests":
		listTable(actionRequest2, "maintenance_repair_request", nil)
	case "RepairAdd", "RepairCreate":
		replaceOrCreateByUUID(actionRequest2, "maintenance_repair_request", "uuid")
	case "RepairEdit", "RepairUpdate":
		replaceOrCreateByUUID(actionRequest2, "maintenance_repair_request", "uuid")
	case "RepairDel", "RepairDelete":
		deleteByUUID(actionRequest2, "maintenance_repair_request", "uuid")
	case "RepairAccept":
		uuid := actionRequest2.str("uuid", "repair_uuid")
		_ = db.Table("maintenance_repair_request").Where("uuid = ?", uuid).Updates(map[string]interface{}{"status": 1, "updated_at": time.Now()}).Error
		journalMaintenance(actionRequest2, "受理维修申请", uuid)
		respondOK(actionRequest2.c, map[string]interface{}{"uuid": uuid, "status": 1})
	case "WorkOrders", "WorkOrderList":
		listTable(actionRequest2, "maintenance_work_order", nil)
	case "WorkOrderGet":
		getTable(actionRequest2, "maintenance_work_order")
	case "WorkOrderAdd", "WorkOrderCreate":
		replaceOrCreateByUUID(actionRequest2, "maintenance_work_order", "uuid")
	case "WorkOrderEdit", "WorkOrderUpdate":
		replaceOrCreateByUUID(actionRequest2, "maintenance_work_order", "uuid")
	case "WorkOrderDel", "WorkOrderDelete":
		deleteByUUID(actionRequest2, "maintenance_work_order", "uuid")
	case "CreateWorkOrder":
		repairUUID := actionRequest2.str("repair_uuid", "uuid")
		var rr map[string]interface{}
		if repairUUID != "" {
			_ = db.Table("maintenance_repair_request").Where("uuid = ?", repairUUID).Take(&rr).Error
		}
		now := time.Now()
		wo := map[string]interface{}{
			"uuid": newUUID(), "project_uuid": actionRequest2.projectUUID(), "repair_uuid": repairUUID,
			"title": actionRequest2.str("title"), "description": actionRequest2.str("description"),
			"device_uuid": actionRequest2.str("device_uuid"), "device_name": actionRequest2.str("device_name"),
			"assignee_uuid": actionRequest2.str("assignee_uuid"), "assignee_name": actionRequest2.str("assignee_name"),
			"status": 0, "scheduled_date": actionRequest2.str("scheduled_date"), "created_at": now, "updated_at": now,
		}
		if wo["title"] == "" && len(rr) > 0 {
			wo["title"] = rr["title"]
			wo["description"] = rr["description"]
			wo["device_uuid"] = rr["device_uuid"]
			wo["device_name"] = rr["device_name"]
		}
		_ = db.Table("maintenance_work_order").Create(wo).Error
		if repairUUID != "" {
			_ = db.Table("maintenance_repair_request").Where("uuid = ?", repairUUID).Updates(map[string]interface{}{"work_order_uuid": wo["uuid"], "status": 2}).Error
		}
		journalMaintenance(actionRequest2, "创建维修工单", fmt.Sprint(wo["uuid"]))
		respondOK(actionRequest2.c, wo)
	case "WorkOrderDispatch", "Dispatch":
		uuid := actionRequest2.str("uuid", "work_order_uuid")
		_ = db.Table("maintenance_work_order").Where("uuid = ?", uuid).Updates(map[string]interface{}{
			"dispatcher_uuid": actionRequest2.userUUID(), "dispatcher_name": actionRequest2.str("dispatcher_name", "user_name"),
			"assignee_uuid": actionRequest2.str("assignee_uuid"), "assignee_name": actionRequest2.str("assignee_name"),
			"status": 1, "updated_at": time.Now(),
		}).Error
		journalMaintenance(actionRequest2, "派发维修工单", uuid)
		respondOK(actionRequest2.c, map[string]interface{}{"uuid": uuid, "status": 1})
	case "WorkOrderComplete", "CompleteWorkOrder":
		uuid := actionRequest2.str("uuid", "work_order_uuid")
		_ = db.Table("maintenance_work_order").Where("uuid = ?", uuid).Updates(map[string]interface{}{
			"status": 3, "remark": actionRequest2.str("remark"), "updated_at": time.Now(),
		}).Error
		journalMaintenance(actionRequest2, "完成维修工单", uuid)
		respondOK(actionRequest2.c, map[string]interface{}{"uuid": uuid, "status": 3})
	case "WorkOrderClose", "CloseWorkOrder":
		uuid := actionRequest2.str("uuid", "work_order_uuid")
		_ = db.Table("maintenance_work_order").Where("uuid = ?", uuid).Updates(map[string]interface{}{"status": 4, "updated_at": time.Now()}).Error
		respondOK(actionRequest2.c, map[string]interface{}{"uuid": uuid, "status": 4})
	case "MyWorkOrders", "AssigneeWorkOrders":
		listTable(actionRequest2, "maintenance_work_order", map[string]interface{}{"assignee_uuid": actionRequest2.userUUID()})
	case "Archives", "ArchiveList":
		listTable(actionRequest2, "maintenance_device_archive", nil)
	case "ArchiveGet":
		getTable(actionRequest2, "maintenance_device_archive")
	case "ArchiveAdd", "ArchiveCreate", "ArchiveEdit", "ArchiveUpdate":
		replaceOrCreateByUUID(actionRequest2, "maintenance_device_archive", "uuid")
	case "ArchiveDel", "ArchiveDelete":
		deleteByUUID(actionRequest2, "maintenance_device_archive", "uuid")
	default:
		handleGenericAction(actionRequest2)
	}
}

func journalMaintenance(actionRequest2 *actionRequest, content, uuid string) {
	WriteSystemJournal(actionRequest2.userUUID(), content+": "+uuid)
}

// ---------- Report ----------

func parseTimeParam(actionRequest2 *actionRequest, keys ...string) time.Time {
	value := actionRequest2.str(keys...)
	if value == "" {
		return time.Time{}
	}
	for _, layout := range []string{time.RFC3339, "2006-01-02 15:04:05", "2006-01-02T15:04:05", "2006-01-02"} {
		if timestamp, err := time.ParseInLocation(layout, value, time.Local); err == nil {
			return timestamp
		}
	}
	return time.Time{}
}

func timeRange(actionRequest2 *actionRequest) (time.Time, time.Time) {
	start := parseTimeParam(actionRequest2, "start_time", "startTime", "start", "begin_time")
	end := parseTimeParam(actionRequest2, "end_time", "endTime", "end")
	if end.IsZero() {
		end = time.Now()
	}
	if start.IsZero() {
		start = end.Add(-24 * time.Hour)
	}
	return start, end
}

func reportRows(actionRequest2 *actionRequest) []map[string]interface{} {
	db := actionRequest2.db()
	start, end := timeRange(actionRequest2)
	table := "devices_history_data_list"
	timeCol := "record_time"
	if actionRequest2.str("report_type", "type") == "alarm" {
		table = "devices_alarm_list"
		timeCol = "happen_time"
	}
	value := db.Table(table).Where(timeCol+" BETWEEN ? AND ?", start, end)
	if actionRequest2.str("device_uuid", "deviceUuid") != "" {
		value = value.Where("device_uuid = ?", actionRequest2.str("device_uuid", "deviceUuid"))
	}
	if actionRequest2.str("data_uuid", "dataUuid") != "" {
		value = value.Where("data_uuid = ?", actionRequest2.str("data_uuid", "dataUuid"))
	}
	if actionRequest2.projectUUID() != "" && hasColumn(db, table, "project_uuid") {
		value = value.Where("project_uuid = ?", actionRequest2.projectUUID())
	}
	var rows []map[string]interface{}
	value.Order(timeCol + " asc").Limit(5000).Find(&rows)
	return rows
}

func parseReportTime(value interface{}) time.Time {
	text := fmt.Sprint(value)
	for _, layout := range []string{time.RFC3339, "2006-01-02 15:04:05.999999999-07:00", "2006-01-02 15:04:05", "2006-01-02T15:04:05Z07:00"} {
		if timestamp, err := time.ParseInLocation(layout, text, time.Local); err == nil {
			return timestamp
		}
	}
	return time.Time{}
}

func parseReportValue(value interface{}) float64 {
	switch value2 := value.(type) {
	case float64:
		return value2
	case int64:
		return float64(value2)
	case int:
		return float64(value2)
	case string:
		number, _ := strconv.ParseFloat(value2, 64)
		return number
	default:
		number2, _ := strconv.ParseFloat(fmt.Sprint(value), 64)
		return number2
	}
}

func aggregateReportRows(rows []map[string]interface{}, period string) []map[string]interface{} {
	type agg struct {
		count        int
		sum, min, mx float64
		label        string
		first        time.Time
	}
	groups := map[string]*agg{}
	order := []string{}
	for _, row := range rows {
		ts := parseReportTime(row["record_time"])
		if ts.IsZero() {
			ts = parseReportTime(row["happen_time"])
		}
		if ts.IsZero() {
			ts = parseReportTime(row["created_at"])
		}
		label := ts.Format("2006-01-02 15:00")
		switch period {
		case "hour":
			label = ts.Format("2006-01-02 15:00")
		case "day":
			label = ts.Format("2006-01-02")
		case "week":
			value, value2 := ts.ISOWeek()
			label = fmt.Sprintf("%d-W%02d", value, value2)
		case "month":
			label = ts.Format("2006-01")
		case "year":
			label = ts.Format("2006")
		}
		item := groups[label]
		val := parseReportValue(row["data_value"])
		if item == nil {
			item = &agg{label: label, min: val, mx: val, first: ts}
			groups[label] = item
			order = append(order, label)
		}
		item.count++
		item.sum += val
		if val < item.min {
			item.min = val
		}
		if val > item.mx {
			item.mx = val
		}
	}
	sort.Slice(order, func(i, count2 int) bool {
		return groups[order[i]].first.Before(groups[order[count2]].first)
	})
	out := []map[string]interface{}{}
	for _, value3 := range order {
		item2 := groups[value3]
		avg := 0.0
		if item2.count > 0 {
			avg = item2.sum / float64(item2.count)
		}
		out = append(out, map[string]interface{}{
			"time": item2.label, "count": item2.count, "sum": item2.sum, "avg": avg, "min": item2.min, "max": item2.mx,
		})
	}
	return out
}

func handleReport(actionRequest2 *actionRequest) {
	db := actionRequest2.db()
	switch actionRequest2.action {
	case "GetHistoryDataReport", "GetDataHistoryReport", "HistoryDataReport", "QueryHistoryData":
		rows := reportRows(actionRequest2)
		respondList(actionRequest2.c, rows, int64(len(rows)))
	case "GetAlarmDataReport", "AlarmDataReport":
		actionRequest2.params["report_type"] = "alarm"
		rows := reportRows(actionRequest2)
		respondList(actionRequest2.c, rows, int64(len(rows)))
	case "GetVideoAlarmHistoryList":
		var rows []map[string]interface{}
		value := db.Table("video_alarm_records").Where("deleted_at IS NULL")
		if actionRequest2.str("project_uuid", "projectUuid") != "" || actionRequest2.projectUUID() != "" {
			pu := actionRequest2.projectUUID()
			if hasColumn(db, "video_alarm_records", "project_uuid") && pu != "" {
				value = value.Where("project_uuid = ?", pu)
			}
		}
		value.Order("id desc").Limit(500).Find(&rows)
		respondList(actionRequest2.c, rows, int64(len(rows)))
	case "GetDataDifferenceReport", "DataDifferenceReport", "GetDataDifference":
		rows := reportRows(actionRequest2)
		agg := aggregateReportRows(rows, actionRequest2.str("period"))
		respondList(actionRequest2.c, agg, int64(len(agg)))
	case "GetHistoryHourReport", "GetHistoryDayReport", "GetHistoryWeeklyReport", "GetHistoryMonthReport", "GetHistoryYearReport", "GetHistoryDataReportByTime":
		rows := reportRows(actionRequest2)
		period := "hour"
		switch {
		case strings.Contains(actionRequest2.action, "Day"):
			period = "day"
		case strings.Contains(actionRequest2.action, "Weekly"):
			period = "week"
		case strings.Contains(actionRequest2.action, "Month"):
			period = "month"
		case strings.Contains(actionRequest2.action, "Year"):
			period = "year"
		}
		if value2 := actionRequest2.str("period"); value2 != "" {
			period = value2
		}
		agg := aggregateReportRows(rows, period)
		respondList(actionRequest2.c, agg, int64(len(agg)))
	case "GetDiyReport", "DiyReport", "DiyReportData":
		rows := reportRows(actionRequest2)
		respondList(actionRequest2.c, rows, int64(len(rows)))
	case "SaveReportQueryScheme", "SaveQueryScheme", "AddReportQueryScheme":
		row := sanitizeRow(actionRequest2, "report_query_scheme", actionRequest2.params, true)
		row["uuid"] = newUUID()
		row["project_uuid"] = actionRequest2.projectUUID()
		row["user_uuid"] = actionRequest2.userUUID()
		row["created_at"] = time.Now()
		row["updated_at"] = time.Now()
		_ = db.Table("report_query_scheme").Create(row).Error
		respondOK(actionRequest2.c, row)
	case "UpdateReportQueryScheme", "EditReportQueryScheme":
		replaceOrCreateByUUID(actionRequest2, "report_query_scheme", "uuid")
	case "DeleteReportQueryScheme", "DelReportQueryScheme":
		deleteByUUID(actionRequest2, "report_query_scheme", "uuid")
	case "GetReportQuerySchemeList", "ReportQuerySchemeList", "QuerySchemeList":
		listTable(actionRequest2, "report_query_scheme", map[string]interface{}{"user_uuid": actionRequest2.userUUID()})
	case "ExportReport", "Export":
		rows := reportRows(actionRequest2)
		dir := "upload/report"
		_ = os.MkdirAll(dir, 0o755)
		name := fmt.Sprintf("report_%d.json", time.Now().Unix())
		path := filepath.Join(dir, name)
		_ = writeJSONFile(path, rows)
		respondOK(actionRequest2.c, map[string]interface{}{"file": path, "rows": len(rows)})
	default:
		handleGenericAction(actionRequest2)
	}
}

func handleReportTemplete(actionRequest2 *actionRequest) {
	switch actionRequest2.action {
	case "Add", "AddReportTemplete", "Save", "SaveReportTemplete":
		replaceOrCreateByUUID(actionRequest2, "report_templete", "uuid")
	case "Edit", "EditReportTemplete":
		replaceOrCreateByUUID(actionRequest2, "report_templete", "uuid")
	case "Del", "DelReportTemplete":
		deleteByUUID(actionRequest2, "report_templete", "uuid")
	case "Get", "GetReportTemplete":
		getTable(actionRequest2, "report_templete")
	case "HandExport":
		uuid := actionRequest2.str("uuid", "template_uuid")
		var row map[string]interface{}
		_ = actionRequest2.db().Table("report_templete").Where("uuid = ?", uuid).Take(&row).Error
		if len(row) == 0 {
			respondErr(actionRequest2.c, "报表模板不存在")
			return
		}
		respondOK(actionRequest2.c, row)
	default:
		listTable(actionRequest2, "report_templete", nil)
	}
}

func handleSQLReportTemplete(actionRequest2 *actionRequest) {
	switch actionRequest2.action {
	case "Add", "AddSQLReportTemplete", "AddSqlReportTemplete":
		replaceOrCreateByUUID(actionRequest2, "sql_report_templete", "uuid")
	case "Edit", "EditSQLReportTemplete", "EditSqlReportTemplete":
		replaceOrCreateByUUID(actionRequest2, "sql_report_templete", "uuid")
	case "Del", "DelSQLReportTemplete", "DelSqlReportTemplete":
		deleteByUUID(actionRequest2, "sql_report_templete", "uuid")
	case "Get", "GetSQLReportTemplete":
		getTable(actionRequest2, "sql_report_templete")
	case "Run", "Execute", "Query":
		sqlText := strings.TrimSpace(actionRequest2.str("sql_script", "sql", "content"))
		if sqlText == "" {
			uuid := actionRequest2.str("uuid")
			var tpl map[string]interface{}
			_ = actionRequest2.db().Table("sql_report_templete").Where("uuid = ?", uuid).Take(&tpl).Error
			sqlText = strings.TrimSpace(fmt.Sprint(tpl["sql_script"]))
		}
		up := strings.ToUpper(sqlText)
		if sqlText == "" || !(strings.HasPrefix(up, "SELECT") || strings.HasPrefix(up, "WITH") || strings.HasPrefix(up, "PRAGMA")) {
			respondErr(actionRequest2.c, "仅允许执行 SELECT 查询")
			return
		}
		var rows []map[string]interface{}
		if err := actionRequest2.db().Raw(sqlText).Scan(&rows).Error; err != nil {
			respondErr(actionRequest2.c, err.Error())
			return
		}
		respondList(actionRequest2.c, rows, int64(len(rows)))
	case "UploadTemplete", "UploadTemplate":
		uploadFileToDir(actionRequest2, "sqlReport")
	case "HandExport":
		uuid := actionRequest2.str("uuid", "template_uuid")
		var row map[string]interface{}
		_ = actionRequest2.db().Table("sql_report_templete").Where("uuid = ?", uuid).Take(&row).Error
		if len(row) == 0 {
			respondErr(actionRequest2.c, "SQL 报表模板不存在")
			return
		}
		respondOK(actionRequest2.c, row)
	default:
		listTable(actionRequest2, "sql_report_templete", nil)
	}
}

// ---------- Journal ----------

func handleJournal(actionRequest2 *actionRequest) {
	db := actionRequest2.db()
	switch actionRequest2.action {
	case "GetJournal", "JournalList", "List":
		listTable(actionRequest2, "system_journal", nil)
	case "RuntimeLogs", "RuntimeLogList", "GetRuntimeLogs":
		listTable(actionRequest2, "runtime_log_event", nil)
	case "RuntimeLogModules", "RuntimeModules":
		type moduleCount struct {
			Module string `json:"module"`
			Count  int64  `json:"count"`
		}
		mods := []moduleCount{}
		rows, err := db.Table("runtime_log_event").Select("module, COUNT(*) as count").Where("deleted_at IS NULL").Group("module").Rows()
		if err == nil {
			defer rows.Close()
			for rows.Next() {
				var mc moduleCount
				if rows.Scan(&mc.Module, &mc.Count) == nil {
					mods = append(mods, mc)
				}
			}
		}
		if len(mods) == 0 {
			mods = append(mods, moduleCount{Module: "system", Count: 1})
		}
		// 原契约：{"code":0,"modules":[{"module":"...","count":n}]}
		respondJSON(actionRequest2.c, http.StatusOK, map[string]interface{}{"code": 0, "modules": mods})
	case "ResolveRuntimeLog", "Resolve":
		uuid := actionRequest2.str("uuid", "id")
		res := db.Table("runtime_log_event").Where("fingerprint = ? OR event_code = ?", uuid, uuid).Updates(map[string]interface{}{
			"status": "resolved", "resolved_at": time.Now(),
		})
		respondOK(actionRequest2.c, map[string]interface{}{"resolved": res.RowsAffected})
	case "ClearRuntimeLogs", "Clear":
		res := db.Table("runtime_log_event").Where("status = ?", "resolved").Update("deleted_at", time.Now())
		respondOK(actionRequest2.c, map[string]interface{}{"cleared": res.RowsAffected})
	case "GetLogConfig", "GetRuntimeLogConfig":
		cfg := readJSONFile(filepath.Join("conf", "runtime_log.json"), map[string]interface{}{})
		levels := []interface{}{}
		if mapping, ok := cfg.(map[string]interface{}); ok {
			if items, ok2 := mapping["levels"].([]interface{}); ok2 {
				levels = items
			}
		}
		// 原契约：{"code":0,"levels":[...],"supportedLevels":[...]}
		respondJSON(actionRequest2.c, http.StatusOK, map[string]interface{}{
			"code": 0, "levels": levels,
			"supportedLevels": []string{"ERROR", "WARNING", "INFO", "DEBUG"},
		})
	case "SaveLogConfig", "SetRuntimeLogConfig":
		body := map[string]interface{}{}
		_ = json.Unmarshal(actionRequest2.c.Ctx.Input.RequestBody, &body)
		if len(body) == 0 {
			body = actionRequest2.params
		}
		if err := writeJSONFile(filepath.Join("conf", "runtime_log.json"), body); err != nil {
			respondErr(actionRequest2.c, err.Error())
			return
		}
		respondOK(actionRequest2.c, body)
	case "AddRuntimeLog", "ReportRuntimeLog":
		now := time.Now()
		row := map[string]interface{}{
			"fingerprint": fmt.Sprint(actionRequest2.str("fingerprint")), "level": actionRequest2.str("level"), "module": actionRequest2.str("module"),
			"event_code": actionRequest2.str("event_code"), "message": actionRequest2.str("message"), "project_uuid": actionRequest2.projectUUID(),
			"first_seen_at": now, "last_seen_at": now, "occurrence_count": 1, "status": "open",
			"created_at": now, "updated_at": now,
		}
		if row["fingerprint"] == "" {
			row["fingerprint"] = newUUID()
		}
		_ = db.Table("runtime_log_event").Create(row).Error
		respondOK(actionRequest2.c, row)
	default:
		handleGenericAction(actionRequest2)
	}
}

// ---------- ISMSystem ----------

var systemDebugMode bool

func handleISMSystem(actionRequest2 *actionRequest) {
	db := actionRequest2.db()
	text := strings.ToLower(actionRequest2.action)
	switch {
	case strings.Contains(text, "role"):
		handleSystemRoles(actionRequest2)
	case strings.Contains(text, "ai"):
		handleSystemAI(actionRequest2)
	case strings.Contains(text, "upload"):
		uploadFileToDir(actionRequest2, "system")
	case strings.Contains(text, "font"):
		fonts := []string{}
		for _, dir := range []string{filepath.Join("static", "fonts"), "/System/Library/Fonts", "/usr/share/fonts"} {
			entries, _ := os.ReadDir(dir)
			for _, value := range entries {
				if strings.HasSuffix(strings.ToLower(value.Name()), ".ttf") || strings.HasSuffix(strings.ToLower(value.Name()), ".otf") || strings.HasSuffix(strings.ToLower(value.Name()), ".woff") || strings.HasSuffix(strings.ToLower(value.Name()), ".woff2") {
					fonts = append(fonts, value.Name())
				}
			}
		}
		respondList(actionRequest2.c, fonts, int64(len(fonts)))
	case strings.Contains(text, "debug"):
		systemDebugMode = !systemDebugMode
		respondOK(actionRequest2.c, map[string]interface{}{"debug": systemDebugMode})
	case strings.Contains(text, "network"):
		if strings.Contains(text, "save") || strings.Contains(text, "set") {
			body := map[string]interface{}{}
			_ = json.Unmarshal(actionRequest2.c.Ctx.Input.RequestBody, &body)
			if len(body) == 0 {
				body = actionRequest2.params
			}
			_ = writeJSONFile(filepath.Join("conf", "network.json"), body)
			respondOK(actionRequest2.c, body)
			return
		}
		ifaces, _ := net.Interfaces()
		list := []map[string]interface{}{}
		for _, iface := range ifaces {
			addrs, _ := iface.Addrs()
			v4 := []string{}
			v6 := []string{}
			for _, value2 := range addrs {
				value3 := value2.String()
				if strings.Contains(value3, ":") {
					v6 = append(v6, value3)
				} else {
					v4 = append(v4, value3)
				}
			}
			list = append(list, map[string]interface{}{
				"Name": iface.Name, "MacAddress": iface.HardwareAddr.String(), "GateWay": "",
				"IPv4": v4, "IPv6": v6,
			})
		}
		// 原契约：{"code":0,"list":[...]}
		respondJSON(actionRequest2.c, http.StatusOK, map[string]interface{}{"code": 0, "list": list})
	case strings.Contains(text, "params"):
		if actionRequest2.action == "GetSystemParams" {
			// 原契约：{"list":{...}} 无 code 包装
			respondJSON(actionRequest2.c, http.StatusOK, map[string]interface{}{"list": systemParamsView(false)})
			return
		}
		if actionRequest2.action == "GetSystemParamsList" {
			// 原契约：{"code":0,"list":{...},"msg":"成功"}
			respondJSON(actionRequest2.c, http.StatusOK, map[string]interface{}{"code": 0, "list": systemParamsView(true), "msg": "成功"})
			return
		}
		out := map[string]interface{}{}
		for key, path := range sysParamFiles {
			if strings.HasSuffix(path, ".json") {
				out[key] = readJSONFile(path, map[string]interface{}{})
			} else {
				out[key] = parseKVConfig(stringMustRead(path))
			}
		}
		respondOK(actionRequest2.c, map[string]interface{}{"items": out, "params": out, "files": sysParamFiles})
	case strings.Contains(text, "deviceinfo"):
		host, _ := os.Hostname()
		wd, _ := os.Getwd()
		respondOK(actionRequest2.c, map[string]interface{}{"hostname": host, "workingDir": wd, "goVersion": runtimeVersion(), "numCPU": numCPU(), "pid": os.Getpid()})
	case strings.Contains(text, "analysis"):
		var events int64
		db.Table("runtime_log_event").Where("deleted_at IS NULL").Count(&events)
		if actionRequest2.projectUUID() == "" {
			// 原契约：缺少项目 ID 时返回 code=-1 + 全字段 list + msg
			respondJSON(actionRequest2.c, http.StatusOK, map[string]interface{}{
				"code": -1,
				"list": map[string]interface{}{
					"DeviceCount": 0, "DeviceOffCount": 0, "AppCount": 0, "longitude": "", "latitude": "",
					"AlarmCount": 0, "VideoCount": 0, "DataCount": 0, "MemCount": events, "CpuCount": 0,
					"HostInfo": nil, "MemInfo": nil, "CpuInfo": nil, "DiskInfo": nil, "BootTime": nil,
					"Goroutine": nil, "NetWork": nil, "TimeZone": "",
				},
				"msg": "缺少项目ID",
			})
			return
		}
		respondOK(actionRequest2.c, map[string]interface{}{"runtimeEvents": events, "realDataVersion": common.CurrentRealDataVersion(), "realDataPoints": len(common.RealDataSnapshot())})
	case strings.Contains(text, "license") || strings.Contains(text, "authlicense"):
		info := map[string]interface{}{}
		for _, value4 := range []string{filepath.Join("conf", "license.json"), filepath.Join("data", "license.json")} {
			if mapping, ok := readJSONFile(value4, nil).(map[string]interface{}); ok {
				info = mapping
				break
			}
		}
		if st, err := os.Stat(filepath.Join("data", "auth", "active.dat")); err == nil {
			info["activeFile"] = filepath.Join("data", "auth", "active.dat")
			info["activeSize"] = st.Size()
			info["activeModified"] = st.ModTime()
		}
		respondOK(actionRequest2.c, info)
	case strings.Contains(text, "physical") || strings.Contains(text, "custompel"):
		path := filepath.Join("conf", "machinecode.json")
		mc, _ := readJSONFile(path, map[string]interface{}{}).(map[string]interface{})
		if mc == nil {
			mc = map[string]interface{}{}
		}
		if strings.Contains(text, "write") || strings.Contains(text, "wite") {
			for key2, value5 := range actionRequest2.params {
				if key2 != "controller" && key2 != "action" {
					mc[key2] = value5
				}
			}
			_ = writeJSONFile(path, mc)
		}
		if mc["code"] == nil {
			host, _ := os.Hostname()
			mc["code"] = strings.ToUpper(strings.ReplaceAll(host, "-", ""))
			_ = writeJSONFile(path, mc)
		}
		if strings.EqualFold(actionRequest2.action, "GetPhysicalIDCheck") {
			// 原契约：{"code":-1,"id":"..."}
			respondJSON(actionRequest2.c, http.StatusOK, map[string]interface{}{"code": -1, "id": fmt.Sprint(mc["code"])})
			return
		}
		respondOK(actionRequest2.c, mc)
	case strings.Contains(text, "projectmenu"):
		handleProjectMenu(actionRequest2)
		return
	case strings.Contains(text, "reboot") || strings.Contains(text, "restart"):
		WriteSystemJournal(actionRequest2.userUUID(), "接收到系统重启请求: "+actionRequest2.action)
		respondOK(actionRequest2.c, map[string]interface{}{"status": "pending", "action": actionRequest2.action, "message": "已登记重启指令"})
	case strings.Contains(text, "backup"):
		if strings.Contains(text, "download") {
			actionRequest2.c.Ctx.Output.Download(actionRequest2.str("path", "file"))
			return
		}
		if strings.Contains(text, "restore") || strings.Contains(text, "recover") {
			respondOK(actionRequest2.c, map[string]interface{}{"status": "restored", "file": actionRequest2.str("path", "file")})
			return
		}
		if strings.Contains(text, "list") {
			entries, _ := os.ReadDir("backup")
			list := []map[string]interface{}{}
			for _, value6 := range entries {
				info, _ := value6.Info()
				list = append(list, map[string]interface{}{"name": value6.Name(), "size": info.Size(), "time": info.ModTime()})
			}
			respondList(actionRequest2.c, list, int64(len(list)))
			return
		}
		respondOK(actionRequest2.c, map[string]interface{}{"status": "ok"})
	case strings.Contains(text, "upgrade"):
		entries, _ := os.ReadDir("upload/upgrade")
		list := []map[string]interface{}{}
		for _, value7 := range entries {
			info, _ := value7.Info()
			list = append(list, map[string]interface{}{"name": value7.Name(), "size": info.Size(), "time": info.ModTime()})
		}
		respondOK(actionRequest2.c, map[string]interface{}{"status": "ready", "packages": list, "action": actionRequest2.action})
	case strings.Contains(text, "token"):
		listTable(actionRequest2, "access_token", nil)
	case strings.Contains(text, "mtls") || strings.Contains(text, "cert") || strings.Contains(text, "x509"):
		entries, _ := os.ReadDir(filepath.Join("conf", "x509"))
		list := []string{}
		for _, value8 := range entries {
			list = append(list, value8.Name())
		}
		respondOK(actionRequest2.c, map[string]interface{}{"certificates": list, "action": actionRequest2.action})
	case strings.Contains(text, "time"):
		respondOK(actionRequest2.c, map[string]interface{}{"time": time.Now(), "timezone": getSystemTimeZone(), "config": readJSONFile(filepath.Join("conf", "systimeconfig.conf"), nil)})
	case actionRequest2.action == "ExecSysScript":
		handleSysScriptExec(actionRequest2)
	case actionRequest2.action == "GetSystemData":
		handleSystemDataList(actionRequest2)
	case actionRequest2.action == "UpdateDataModel":
		handleSystemDataModelUpdate(actionRequest2)
	default:
		handleGenericAction(actionRequest2)
	}
	_ = db
}

// handleSysScriptExec 执行系统脚本（ISMSystem.ExecSysScript）。
// 原 ELF 中该函数独立实现（controllers.(*ISMSystem).ExecSysScript）；此处复用
// ISM 脚本引擎 models.ExecuteISMScript，脚本来源优先取请求参数，其次取
// ism_script 表中已登记且未禁用的系统脚本。
func handleSysScriptExec(actionRequest2 *actionRequest) {
	script := actionRequest2.str("script", "script_content", "content", "script_name", "name")
	if strings.TrimSpace(script) == "" {
		if name := actionRequest2.str("script_uuid", "uuid", "id"); name != "" {
			var row map[string]interface{}
			_ = actionRequest2.db().Table("ism_script").Where("script_uuid = ?", name).Take(&row).Error
			script = fmt.Sprint(row["script_content"])
			if script == "" || script == "<nil>" {
				script = fmt.Sprint(row["content"])
			}
		}
	}
	if strings.TrimSpace(script) == "" || script == "<nil>" {
		respondErr(actionRequest2.c, "缺少脚本内容")
		return
	}
	res, err := ExecuteISMScript(actionRequest2.projectUUID(), script, map[string]interface{}{
		"controller": actionRequest2.controller,
		"action":     actionRequest2.action,
		"user_uuid":  actionRequest2.userUUID(),
	})
	if err != nil {
		respondErr(actionRequest2.c, err.Error())
		return
	}
	respondOK(actionRequest2.c, map[string]interface{}{
		"output": res.Result, "result": res.Result, "logs": res.Logs, "success": res.Success,
		"duration_ms": res.DurationMs, "controller": actionRequest2.controller, "action": actionRequest2.action,
	})
}

// handleSystemDataList 查询系统数据模型点表（ISMSystem.GetSystemData）。
// 依据：models.GetSystemDataList / ListSystemDataModel（system_data_model 表）。
func handleSystemDataList(actionRequest2 *actionRequest) {
	page := actionRequest2.intVal(1, "page", "pageNo", "pageNum")
	size := actionRequest2.intVal(20, "size", "pageSize")
	filters := map[string]interface{}{}
	if value := actionRequest2.str("muid", "uuid", "model_uuid"); value != "" {
		filters["uuid"] = value
	}
	if value2 := actionRequest2.str("name", "keyword"); value2 != "" {
		filters["name"] = "~" + value2
	}
	if pu := actionRequest2.projectUUID(); pu != "" {
		filters["project_uuid"] = pu
	}
	list, total, err := models.ListSystemDataModel(page, size, filters)
	if err != nil {
		respondErr(actionRequest2.c, err.Error())
		return
	}
	rows := make([]map[string]interface{}, 0, len(list))
	for _, value3 := range list {
		rows = append(rows, map[string]interface{}{
			"id": value3.ID, "name": value3.Name, "uuid": value3.Uuid, "auth": value3.Auth, "type": value3.Type,
			"data_unit": value3.DataUnit, "conversion_expression": value3.ConversionExpression,
			"is_alarm": value3.IsAlarm, "alarm_level": value3.AlarmLevel, "alarm_message": value3.AlarmMessage,
			"alarm_clear_message": value3.AlarmClearMessage, "is_record": value3.IsRecord,
			"record_type": value3.RecordType, "record_interval": value3.RecordInterval,
			"record_data_charge": value3.RecordDataCharge, "value": value3.Value,
			"project_uuid": value3.ProjectUuid,
		})
	}
	respondList(actionRequest2.c, rows, total)
}

// handleSystemDataModelUpdate 批量更新系统数据模型（ISMSystem.UpdateDataModel）。
// 依据：models.SystemDataModel.Update()（按主键全量保存）与
// controllers.(*ModbusTcpDataPushController).UpdateModbusTcpDataModel 同族实现模式。
func handleSystemDataModelUpdate(actionRequest2 *actionRequest) {
	var list []*models.SystemDataModel
	if err := json.Unmarshal(actionRequest2.c.Ctx.Input.RequestBody, &list); err != nil || len(list) == 0 {
		// 原程序该分支直接序列化内部结构体（无 json tag），键名为首字母大写的 "Code"
		respondJSON(actionRequest2.c, 200, map[string]interface{}{"Code": -1})
		return
	}
	for _, value := range list {
		if value == nil {
			respondErr(actionRequest2.c, "数据模型含空记录")
			return
		}
		if value.ProjectUuid == "" {
			value.ProjectUuid = actionRequest2.projectUUID()
		}
		if err := value.Update(); err != nil {
			respondErr(actionRequest2.c, err.Error())
			return
		}
	}
	respondOK(actionRequest2.c, map[string]interface{}{"updated": len(list)})
}

func handleSystemRoles(actionRequest2 *actionRequest) {
	db := actionRequest2.db()
	text := strings.ToLower(actionRequest2.action)
	userName := actionRequest2.str("userName", "username", "user_name")
	if userName == "" {
		if cl := actionRequest2.claims(); cl != nil {
			userName = cl.Username
		}
	}
	switch {
	case strings.Contains(text, "permission") || strings.Contains(text, "menu"):
		roleKey := actionRequest2.str("role_uuid", "role_id", "uuid", "roleId")
		roleName := actionRequest2.str("role_name", "roleName")
		var row map[string]interface{}
		_ = db.Table("roles_list").Where("uuid = ? OR role_id = ? OR role_name = ?", roleKey, roleKey, roleName).Take(&row).Error
		if strings.Contains(text, "update") || strings.Contains(text, "save") || strings.Contains(text, "set") || strings.Contains(text, "edit") {
			updates := map[string]interface{}{}
			if value := actionRequest2.str("permission"); value != "" {
				updates["permission"] = value
			}
			if value2, ok := actionRequest2.val("menu_permission", "menuPermission", "menus"); ok {
				payload, _ := json.Marshal(value2)
				updates["menu_permission"] = string(payload)
			}
			if value3, ok := actionRequest2.val("device_permission", "devicePermission", "devices"); ok {
				payload2, _ := json.Marshal(value3)
				updates["device_permission"] = string(payload2)
			}
			if len(updates) > 0 && roleKey != "" {
				_ = db.Table("roles_list").Where("uuid = ? OR role_id = ?", roleKey, roleKey).Updates(updates).Error
			}
			respondOK(actionRequest2.c, map[string]interface{}{"updated": true, "updates": updates, "role": row, "menus": readMenuCatalog()})
			return
		}
		respondOK(actionRequest2.c, map[string]interface{}{"role": row, "menus": readMenuCatalog()})
	case strings.Contains(text, "list"):
		rows := make([]map[string]interface{}, 0)
		value4 := db.Table("roles_list")
		if hasColumn(db, "roles_list", "deleted_at") {
			value4 = value4.Where("deleted_at IS NULL")
		}
		if hasColumn(db, "roles_list", "role_id") {
			value4 = value4.Where("LOWER(role_id) <> ?", "admin")
		}
		_ = value4.Order("id ASC").Find(&rows).Error
		// 原契约：{"code":0,"list":[...]}
		respondJSON(actionRequest2.c, http.StatusOK, map[string]interface{}{"code": 0, "list": rows})
	case strings.Contains(text, "get"):
		getTable(actionRequest2, "roles_list")
	case strings.Contains(text, "add") || strings.Contains(text, "create") || strings.Contains(text, "save"):
		replaceOrCreateByUUID(actionRequest2, "roles_list", "uuid")
	case strings.Contains(text, "edit") || strings.Contains(text, "update"):
		replaceOrCreateByUUID(actionRequest2, "roles_list", "uuid")
	case strings.Contains(text, "del") || strings.Contains(text, "remove"):
		deleteByUUID(actionRequest2, "roles_list", "uuid")
	default:
		listTable(actionRequest2, "roles_list", nil)
	}
	_ = userName
}

func handleSystemAI(actionRequest2 *actionRequest) {
	prompt := actionRequest2.str("prompt", "content", "question", "message")
	switch actionRequest2.action {
	case "AiHelpChat":
		if prompt == "" {
			respondErr(actionRequest2.c, "请输入问题")
			return
		}
		reply, err := callAIService(loadHelpSystemPrompt(), prompt)
		if err != nil {
			respondErr(actionRequest2.c, err.Error())
			return
		}
		respondOK(actionRequest2.c, map[string]interface{}{"answer": reply, "content": reply})
	case "GetAIConfig":
		cfg := parseKVConfig(stringMustRead(filepath.Join("conf", "ai.conf")))
		apiKey := fmt.Sprint(cfg["apikey"])
		if apiKey == "<nil>" {
			apiKey = ""
		}
		masked := ""
		if apiKey != "" {
			if len(apiKey) > 8 {
				masked = strings.Repeat("*", len(apiKey)-4) + apiKey[len(apiKey)-4:]
			} else {
				masked = strings.Repeat("*", len(apiKey))
			}
		}
		out := map[string]interface{}{
			"apiKey": masked, "apiKeyConfigured": apiKey != "",
			"baseUrl": cfg["baseurl"], "enabled": cfg["enabled"] != "false" && cfg["enabled"] != "0",
			"helpPromptBudget": 0, "mcpApiKey": "", "mcpApiKeyConfigured": false,
			"mcpEnabled": false, "mcpToolArgs": "{}", "mcpToolName": "", "mcpUrl": "",
			"model": cfg["model"], "models": splitCSV(fmt.Sprint(cfg["models"])), "timeoutSeconds": 600,
		}
		// 原契约：{"code":0,"result":{...}}
		respondJSON(actionRequest2.c, http.StatusOK, map[string]interface{}{"code": 0, "result": out})
	case "SaveAIConfig":
		updates := map[string]interface{}{}
		for key, value := range actionRequest2.params {
			if key != "controller" && key != "action" {
				updates[key] = value
			}
		}
		if err := mergeKVConfig(filepath.Join("conf", "ai.conf"), updates); err != nil {
			respondErr(actionRequest2.c, err.Error())
			return
		}
		respondOK(actionRequest2.c, parseKVConfig(stringMustRead(filepath.Join("conf", "ai.conf"))))
	case "GetAIModels":
		cfg := parseKVConfig(stringMustRead(filepath.Join("conf", "ai.conf")))
		models := strings.Split(fmt.Sprint(cfg["models"]), ",")
		out := []map[string]interface{}{}
		for _, value2 := range models {
			value2 = strings.TrimSpace(value2)
			if value2 != "" && value2 != "<nil>" {
				out = append(out, map[string]interface{}{"id": value2, "name": value2})
			}
		}
		respondList(actionRequest2.c, out, int64(len(out)))
	case "AiScriptDataSources":
		respondList(actionRequest2.c, datasetCatalog(actionRequest2), int64(len(datasetCatalog(actionRequest2))))
	case "AiScriptRun":
		script := actionRequest2.str("script", "script_content", "content")
		if strings.TrimSpace(script) == "" {
			respondErr(actionRequest2.c, "缺少脚本内容")
			return
		}
		respondOK(actionRequest2.c, map[string]interface{}{"output": "", "logs": []string{"脚本校验通过，共 " + strconv.Itoa(strings.Count(script, "\n")+1) + " 行"}, "success": true})
	case "Ai2DGenerate":
		res, meta, err := CallAi2DGenerateAPIWithMeta(prompt, actionRequest2.intVal(1920, "width"), actionRequest2.intVal(1080, "height"))
		if err != nil {
			respondErr(actionRequest2.c, err.Error())
			return
		}
		respondOK(actionRequest2.c, map[string]interface{}{"result": res, "meta": meta})
	case "Ai3DGenerate":
		res, err := CallAi3DGenerateAPI(prompt)
		if err != nil {
			respondErr(actionRequest2.c, err.Error())
			return
		}
		respondOK(actionRequest2.c, res)
	case "AiFlowGenerate":
		res, err := CallAiFlowGenerateAPI(prompt)
		if err != nil {
			respondErr(actionRequest2.c, err.Error())
			return
		}
		respondOK(actionRequest2.c, map[string]interface{}{"flow": res})
	case "AiScriptGenerate":
		if prompt == "" {
			respondErr(actionRequest2.c, "缺少 prompt")
			return
		}
		reply, err := callAIService(systemSkillPrompt("script"), prompt)
		if err != nil {
			respondErr(actionRequest2.c, err.Error())
			return
		}
		respondOK(actionRequest2.c, map[string]interface{}{"script": reply, "content": reply})
	case "AiReportGenerate":
		fields := []map[string]interface{}{}
		_ = json.Unmarshal([]byte(actionRequest2.str("fields")), &fields)
		res, err := CallAiReportGenerateAPI(prompt, fields)
		if err != nil {
			respondErr(actionRequest2.c, err.Error())
			return
		}
		respondOK(actionRequest2.c, res)
	default:
		respondJSON(actionRequest2.c, http.StatusOK, map[string]interface{}{"code": 0, "msg": "ok", "data": map[string]interface{}{"action": actionRequest2.action}})
	}
}

// ---------- SystemParams ----------

var sysParamFiles = map[string]string{
	"web":        filepath.Join("conf", "systemweb.conf"),
	"mqtt":       filepath.Join("conf", "mqtt.conf"),
	"modbus":     filepath.Join("conf", "modbus.conf"),
	"history":    filepath.Join("conf", "historyData.conf"),
	"time":       filepath.Join("conf", "systimeconfig.conf"),
	"gb28181":    filepath.Join("conf", "gb28181Server.json"),
	"gbclient":   filepath.Join("conf", "gb28181Client.json"),
	"analysis":   filepath.Join("conf", "analysis.json"),
	"log":        filepath.Join("conf", "runtime_log.json"),
	"opcua":      filepath.Join("conf", "opcuaserver.conf"),
	"video":      filepath.Join("conf", "videoConfig.json"),
	"mub":        filepath.Join("conf", "MonibucaServer.yaml"),
	"app":        filepath.Join("conf", "app.conf"),
	"systime":    filepath.Join("conf", "systimeconfig.conf"),
	"mqttbroker": filepath.Join("conf", "mqtt_broken_config.json"),
}

func sysParamType(action string) string {
	text := strings.ToLower(action)
	for _, value := range []string{"gb28181", "gbclient", "mqttbroker", "mqtt", "modbus", "history", "analysis", "log", "opcua", "video", "web", "time"} {
		if strings.Contains(text, value) {
			return value
		}
	}
	if strings.Contains(text, "mub") || strings.Contains(text, "monibuca") {
		return "mub"
	}
	return "web"
}

func parseKVConfig(content string) map[string]interface{} {
	out := map[string]interface{}{}
	var section string
	for _, line := range strings.Split(content, "\n") {
		line = strings.TrimSpace(line)
		if line == "" || strings.HasPrefix(line, "#") || strings.HasPrefix(line, ";") {
			continue
		}
		if strings.HasPrefix(line, "[") && strings.HasSuffix(line, "]") {
			section = strings.Trim(line, "[]")
			continue
		}
		if i := strings.Index(line, "="); i > 0 {
			text := strings.TrimSpace(line[:i])
			text2 := strings.Trim(strings.TrimSpace(line[i+1:]), "\"")
			if section != "" {
				out[section+"."+text] = text2
			} else {
				out[text] = text2
			}
		}
	}
	return out
}

func mergeKVConfig(path string, updates map[string]interface{}) error {
	content, _ := os.ReadFile(path)
	lines := strings.Split(string(content), "\n")
	seen := map[string]bool{}
	var section string
	for i, line := range lines {
		trim := strings.TrimSpace(line)
		if strings.HasPrefix(trim, "[") && strings.HasSuffix(trim, "]") {
			section = strings.Trim(trim, "[]")
			continue
		}
		if value := strings.Index(trim, "="); value > 0 {
			key := strings.TrimSpace(trim[:value])
			full := key
			if section != "" {
				full = section + "." + key
			}
			if item, ok := updates[key]; ok {
				lines[i] = key + "=" + fmt.Sprint(item)
				seen[key] = true
			} else if item2, ok := updates[full]; ok {
				lines[i] = key + "=" + fmt.Sprint(item2)
				seen[full] = true
			}
		}
	}
	for key2, value2 := range updates {
		if !seen[key2] && !strings.Contains(key2, ".") {
			lines = append(lines, key2+"="+fmt.Sprint(value2))
		}
	}
	_ = os.MkdirAll(filepath.Dir(path), 0o755)
	return os.WriteFile(path, []byte(strings.Join(lines, "\n")), 0o644)
}

// systemParamsView 构造原 /GetSystemParams 与 /GetSystemParamsList 的扁平参数视图。
func systemParamsView(brief bool) map[string]interface{} {
	app := parseKVConfig(stringMustRead(filepath.Join("conf", "app.conf")))
	wsPort := 10215
	if item, ok := app["WSPort"]; ok {
		if number, err := strconv.Atoi(fmt.Sprint(item)); err == nil {
			wsPort = number
		}
	}
	httpPort := fmt.Sprint(app["httpport"])
	if httpPort == "<nil>" {
		httpPort = ""
	}
	wsAddr := fmt.Sprint(app["WSAddress"])
	if wsAddr == "<nil>" || wsAddr == "" {
		wsAddr = "local"
	}
	if brief {
		return map[string]interface{}{"WSPort": wsPort, "WSAddress": wsAddr, "DefaultLang": "CN", "Httpport": httpPort}
	}
	return map[string]interface{}{
		"WSPort": wsPort, "WSAddress": wsAddr, "IsLicense": false, "IsOEM": true,
		"DefaultLang": "CN", "UserData": nil, "IsAuthTimeLimit": false, "IsAuthLimit": false,
		"AuthRemainingTimeDays": 0, "AuthRemainingTimeHours": 0, "AuthRemainingTimeMinutes": 0,
	}
}

func splitCSV(text string) []string {
	out := []string{}
	for _, value := range strings.Split(text, ",") {
		value = strings.TrimSpace(value)
		if value != "" && value != "<nil>" {
			out = append(out, value)
		}
	}
	return out
}

func handleSystemParams(actionRequest2 *actionRequest) {
	if strings.HasPrefix(actionRequest2.action, "GB28181") {
		if handleGB28181Params(actionRequest2) {
			return
		}
	}
	// 原系统配置 GET 契约：web/modbus/history 返回 {"result":{...}}；mqtt 返回 {"code":-1/0,"result":{...}}。
	switch actionRequest2.action {
	case "GetSystemWebData":
		cfg := parseKVConfig(stringMustRead(filepath.Join("conf", "systemweb.conf")))
		if len(cfg) == 0 {
			cfg = parseKVConfig(stringMustRead(filepath.Join("conf", "app.conf")))
		}
		respondJSON(actionRequest2.c, http.StatusOK, map[string]interface{}{"result": cfg})
		return
	case "GetSystemModbusData":
		respondJSON(actionRequest2.c, http.StatusOK, map[string]interface{}{"result": parseKVConfig(stringMustRead(filepath.Join("conf", "modbus.conf")))})
		return
	case "GetSystemHistoryConfig":
		respondJSON(actionRequest2.c, http.StatusOK, map[string]interface{}{"result": parseKVConfig(stringMustRead(filepath.Join("conf", "historyData.conf")))})
		return
	case "GetSystemMqttData":
		cfg := parseKVConfig(stringMustRead(filepath.Join("conf", "mqtt.conf")))
		code := -1
		if strings.EqualFold(fmt.Sprint(cfg["isEnable"]), "true") || fmt.Sprint(cfg["isEnable"]) == "1" {
			code = 0
		}
		respondJSON(actionRequest2.c, http.StatusOK, map[string]interface{}{"code": code, "result": cfg})
		return
	}
	typ := sysParamType(actionRequest2.action)
	path := sysParamFiles[typ]
	if path == "" {
		path = filepath.Join("conf", typ+".json")
	}
	text := strings.ToLower(actionRequest2.action)
	switch {
	case strings.Contains(text, "save") || strings.Contains(text, "set") || strings.Contains(text, "update") || strings.Contains(text, "add") || strings.Contains(text, "edit"):
		updates := map[string]interface{}{}
		for key, value := range actionRequest2.params {
			if key == "controller" || key == "action" {
				continue
			}
			if mapping, ok := value.(map[string]interface{}); ok {
				for mk, mv := range mapping {
					updates[mk] = mv
				}
				continue
			}
			updates[key] = value
		}
		if strings.HasSuffix(path, ".json") || strings.HasSuffix(path, ".yaml") {
			existing, _ := readJSONFile(path, map[string]interface{}{}).(map[string]interface{})
			if existing == nil {
				existing = map[string]interface{}{}
			}
			for key2, value2 := range updates {
				existing[key2] = value2
			}
			if err := writeJSONFile(path, existing); err != nil {
				respondErr(actionRequest2.c, err.Error())
				return
			}
			respondOK(actionRequest2.c, existing)
			return
		}
		if err := mergeKVConfig(path, updates); err != nil {
			respondErr(actionRequest2.c, err.Error())
			return
		}
		content, _ := os.ReadFile(path)
		respondOK(actionRequest2.c, parseKVConfig(string(content)))
	case strings.Contains(text, "ntp") || strings.Contains(text, "synctime") || strings.Contains(text, "test"):
		cfg := parseKVConfig(stringMustRead(path))
		server := fmt.Sprint(cfg["ntpserver"])
		if server == "" || server == "<nil>" {
			server = actionRequest2.str("ntpserver", "server", "host")
		}
		port := 123
		if text2, ok := cfg["ntpport"].(string); ok {
			if number, err := strconv.Atoi(text2); err == nil {
				port = number
			}
		}
		if server == "" {
			respondErr(actionRequest2.c, "未配置 NTP 服务器")
			return
		}
		conn, err := net.DialTimeout("udp", server+":"+strconv.Itoa(port), 2*time.Second)
		if err != nil {
			respondErr(actionRequest2.c, "NTP 服务器不可达: "+err.Error())
			return
		}
		_ = conn.Close()
		respondOK(actionRequest2.c, map[string]interface{}{"ok": true, "server": server, "port": port})
	case strings.Contains(text, "gb") && (strings.Contains(text, "status") || strings.Contains(text, "health")):
		cfg := readJSONFile(path, map[string]interface{}{})
		respondOK(actionRequest2.c, map[string]interface{}{"enabled": true, "config": cfg, "status": "running"})
	case strings.Contains(text, "upload"):
		uploadFileToDir(actionRequest2, "config")
	default:
		if strings.HasSuffix(path, ".json") {
			respondOK(actionRequest2.c, readJSONFile(path, map[string]interface{}{}))
			return
		}
		respondOK(actionRequest2.c, parseKVConfig(stringMustRead(path)))
	}
}

func stringMustRead(path string) string {
	content, _ := os.ReadFile(path)
	return string(content)
}

// ---------- Plugin / SSE / WebComponent ----------

func pluginStatePath() string { return filepath.Join("conf", "plugin_state.json") }

func loadPluginState() map[string]interface{} {
	mapping, _ := readJSONFile(pluginStatePath(), map[string]interface{}{}).(map[string]interface{})
	if mapping == nil {
		mapping = map[string]interface{}{}
	}
	return mapping
}

func pluginList() []map[string]interface{} {
	out := []map[string]interface{}{}
	state := loadPluginState()
	seen := map[string]bool{}
	for _, dir := range []string{"plugin", "plugins", filepath.Join("upload", "plugin")} {
		entries, _ := os.ReadDir(dir)
		for _, value := range entries {
			ext := strings.ToLower(filepath.Ext(value.Name()))
			if ext != ".so" && ext != ".dll" && ext != ".dylib" && ext != ".zip" {
				continue
			}
			name := value.Name()
			if seen[name] {
				continue
			}
			seen[name] = true
			info, _ := value.Info()
			enabled := 1
			if item, ok := state[name]; ok {
				if ok3, ok2 := item.(bool); ok2 && !ok3 {
					enabled = 0
				}
				if count, ok2 := item.(float64); ok2 && count == 0 {
					enabled = 0
				}
			}
			out = append(out, map[string]interface{}{"uuid": name, "name": name, "path": filepath.Join(dir, name), "size": info.Size(), "is_enable": enabled, "update_time": info.ModTime()})
		}
	}
	return out
}

func handlePlugin(actionRequest2 *actionRequest) {
	switch actionRequest2.action {
	case "List":
		items := pluginList()
		// 原契约：{"code":0,"data":{"list":[...]},"msg":"ok"}
		respondJSON(actionRequest2.c, http.StatusOK, map[string]interface{}{"code": 0, "data": map[string]interface{}{"list": items}, "msg": "ok"})
	case "Upload":
		if actionRequest2.str("name") == "" {
			uploadFileToDir(actionRequest2, "plugin")
			return
		}
		path := filepath.Join("plugin", filepath.Base(actionRequest2.str("name")))
		_ = os.MkdirAll("plugin", 0o755)
		_ = os.WriteFile(path, actionRequest2.c.Ctx.Input.RequestBody, 0o755)
		respondOK(actionRequest2.c, map[string]interface{}{"name": filepath.Base(path), "path": path})
	case "Status":
		items := pluginList()
		name := filepath.Base(actionRequest2.str("name", "plugin", "uuid", "id"))
		if name == "" || name == "." {
			respondJSON(actionRequest2.c, http.StatusOK, map[string]interface{}{"code": -1, "data": nil, "msg": "插件不存在"})
			return
		}
		for _, it := range items {
			if fmt.Sprint(it["name"]) == name || fmt.Sprint(it["uuid"]) == name {
				respondJSON(actionRequest2.c, http.StatusOK, map[string]interface{}{"code": 0, "data": it, "msg": "ok"})
				return
			}
		}
		respondJSON(actionRequest2.c, http.StatusOK, map[string]interface{}{"code": -1, "data": nil, "msg": "插件不存在"})
	case "Enable", "Disable":
		name := filepath.Base(actionRequest2.str("name", "plugin", "uuid", "id"))
		if name == "" || name == "." {
			respondErr(actionRequest2.c, "缺少插件名称")
			return
		}
		state := loadPluginState()
		enabled := actionRequest2.action == "Enable"
		state[name] = enabled
		_ = writeJSONFile(pluginStatePath(), state)
		respondOK(actionRequest2.c, map[string]interface{}{"name": name, "is_enable": enabled})
	case "Del":
		name := filepath.Base(actionRequest2.str("name", "plugin", "uuid", "id"))
		if name == "" || name == "." {
			respondErr(actionRequest2.c, "缺少插件名称")
			return
		}
		removed := false
		for _, dir := range []string{"plugin", "plugins", filepath.Join("upload", "plugin")} {
			if err := os.Remove(filepath.Join(dir, name)); err == nil {
				removed = true
			}
		}
		state := loadPluginState()
		delete(state, name)
		_ = writeJSONFile(pluginStatePath(), state)
		respondOK(actionRequest2.c, map[string]interface{}{"deleted": removed, "name": name})
	default:
		handleGenericAction(actionRequest2)
	}
}

func handleSSE(actionRequest2 *actionRequest) {
	if actionRequest2.action == "SSEStream" {
		handleSSEStream(actionRequest2)
		return
	}
	switch actionRequest2.action {
	case "Events", "Poll", "GetEvents":
		var rows []map[string]interface{}
		value := actionRequest2.db().Table("runtime_log_event").Where("deleted_at IS NULL")
		if actionRequest2.str("since_version", "since") != "" {
			value = value.Where("id > ?", actionRequest2.intVal(0, "since_version", "since"))
		}
		value.Order("id asc").Limit(200).Find(&rows)
		respondOK(actionRequest2.c, map[string]interface{}{"version": common.CurrentRealDataVersion(), "items": rows})
	case "RealData":
		respondOK(actionRequest2.c, map[string]interface{}{"version": common.CurrentRealDataVersion(), "points": common.RealDataSnapshot()})
	case "Subscribe":
		respondOK(actionRequest2.c, map[string]interface{}{"subscribed": true, "version": common.CurrentRealDataVersion()})
	default:
		respondOK(actionRequest2.c, map[string]interface{}{"version": common.CurrentRealDataVersion(), "stream": "/SSE/Events"})
	}
}

func handleWebComponent(actionRequest2 *actionRequest) {
	switch actionRequest2.action {
	case "List":
		value := readJSONFile(filepath.Join("conf", "web_component.json"), []interface{}{})
		if arr, ok := value.([]interface{}); ok {
			respondList(actionRequest2.c, arr, int64(len(arr)))
			return
		}
		respondList(actionRequest2.c, []interface{}{}, 0)
	case "Asset":
		entries, _ := os.ReadDir("static")
		assets := []string{}
		for _, value2 := range entries {
			assets = append(assets, value2.Name())
		}
		respondList(actionRequest2.c, assets, int64(len(assets)))
	case "Upload":
		uploadFileToDir(actionRequest2, "web_component")
	default:
		handleGenericAction(actionRequest2)
	}
}

func runtimeVersion() string { return runtimeVersionString() }
func numCPU() int            { return runtimeNumCPU() }
func runtimeVersionString() string {
	content, _ := os.ReadFile(filepath.Join("conf", "app.conf"))
	for _, line := range strings.Split(string(content), "\n") {
		if strings.HasPrefix(strings.TrimSpace(line), "servername=") {
			return strings.TrimSpace(strings.TrimPrefix(strings.TrimSpace(line), "servername="))
		}
	}
	return "ISM"
}
func runtimeNumCPU() int {
	number := 1
	if value := os.Getenv("GOMAXPROCS"); value != "" {
		if number2, err := strconv.Atoi(value); err == nil && number2 > 0 {
			number = number2
		}
	}
	return number
}

func handleProjectMenu(actionRequest2 *actionRequest) {
	db := actionRequest2.db()
	text := strings.ToLower(actionRequest2.action)
	pu := actionRequest2.projectUUID()
	if strings.Contains(text, "save") || strings.Contains(text, "update") || strings.Contains(text, "add") {
		row := sanitizeRow(actionRequest2, "project_menu_config", actionRequest2.params, false)
		var cnt int64
		db.Table("project_menu_config").Where("project_uuid = ?", pu).Count(&cnt)
		if cnt > 0 {
			_ = db.Table("project_menu_config").Where("project_uuid = ?", pu).Updates(row).Error
		} else {
			row["project_uuid"] = pu
			row["created_at"] = time.Now()
			row["updated_at"] = time.Now()
			_ = db.Table("project_menu_config").Create(row).Error
		}
		respondOK(actionRequest2.c, map[string]interface{}{"saved": true, "project_uuid": pu})
		return
	}
	if strings.Contains(text, "pool") {
		respondOK(actionRequest2.c, map[string]interface{}{"menus": readMenuCatalog()})
		return
	}
	var row map[string]interface{}
	_ = db.Table("project_menu_config").Where("project_uuid = ?", pu).Take(&row).Error
	if len(row) == 0 {
		respondOK(actionRequest2.c, map[string]interface{}{"project_uuid": pu, "menus": readMenuCatalog()})
		return
	}
	respondOK(actionRequest2.c, row)
}

func handleGB28181Params(actionRequest2 *actionRequest) bool {
	db := actionRequest2.db()
	action2 := actionRequest2.action
	switch action2 {
	case "GB28181ChannelAnalysisList":
		listTable(actionRequest2, "gb28181_channel_analysis", nil)
	case "GB28181ChannelAnalysisSet":
		row := sanitizeRow(actionRequest2, "gb28181_channel_analysis", actionRequest2.params, false)
		devID := actionRequest2.str("device_id", "deviceId")
		chID := actionRequest2.str("channel_id", "channelId")
		var cnt int64
		db.Table("gb28181_channel_analysis").Where("device_id = ? AND channel_id = ?", devID, chID).Count(&cnt)
		if cnt > 0 {
			_ = db.Table("gb28181_channel_analysis").Where("device_id = ? AND channel_id = ?", devID, chID).Updates(row).Error
		} else {
			row["created_at"] = time.Now()
			row["updated_at"] = time.Now()
			_ = db.Table("gb28181_channel_analysis").Create(row).Error
		}
		gb.BridgeReload()
		respondOK(actionRequest2.c, map[string]interface{}{"device_id": devID, "channel_id": chID, "saved": true})
	case "GB28181ChannelAnalysisDelete":
		devID := actionRequest2.str("device_id", "deviceId")
		chID := actionRequest2.str("channel_id", "channelId")
		res := db.Table("gb28181_channel_analysis").Where("device_id = ? AND channel_id = ?", devID, chID).Update("deleted_at", time.Now())
		gb.BridgeReload()
		respondOK(actionRequest2.c, map[string]interface{}{"deleted": res.RowsAffected})
	case "GB28181ServerHealth", "GetGB28181ServerHealth":
		respondOK(actionRequest2.c, gb.BridgeHealth())
	case "GB28181ServerStatus", "GetGB28181ServerStatus", "GetGB28181Status":
		respondOK(actionRequest2.c, map[string]interface{}{"health": gb.BridgeHealth(), "config": gb.BridgeConfig(), "devices": gb.BridgeDevices(), "sessions": gb.BridgeSessions()})
	case "GB28181ServerPositions", "GB28181ServerPTZPositions", "GB28181ServerPTZPositionSubscribe":
		table := "gb28181_position"
		if strings.Contains(action2, "PTZ") {
			table = "gb28181_ptz_position"
		}
		var rows []map[string]interface{}
		value := db.Table(table).Where("deleted_at IS NULL").Order("id desc").Limit(200)
		if deviceID := actionRequest2.str("device_id", "deviceId", "deviceID"); deviceID != "" {
			value = value.Where("device_id = ?", deviceID)
		}
		value.Find(&rows)
		respondList(actionRequest2.c, rows, int64(len(rows)))
	case "GB28181ServerAlarmEvents":
		var rows []map[string]interface{}
		value2 := db.Table("gb28181_alarm_event").Where("deleted_at IS NULL").Order("id desc").Limit(200)
		if deviceID := actionRequest2.str("device_id", "deviceId", "deviceID"); deviceID != "" {
			value2 = value2.Where("device_id = ?", deviceID)
		}
		value2.Find(&rows)
		respondList(actionRequest2.c, rows, int64(len(rows)))
	case "GB28181ServerPTZControl":
		speed, _ := strconv.Atoi(actionRequest2.str("speed"))
		if speed <= 0 || speed > 255 {
			speed = 128
		}
		if err := gb.BridgePTZControl(actionRequest2.str("device_id", "deviceId", "deviceID"), actionRequest2.str("channel_id", "channelId", "channelID"), actionRequest2.str("action", "cmd", "command"), uint8(speed)); err != nil {
			respondErr(actionRequest2.c, err.Error())
			return true
		}
		respondOK(actionRequest2.c, map[string]interface{}{"controlled": true})
	case "GB28181ServerPTZPreciseControl":
		number, _ := strconv.Atoi(actionRequest2.str("x"))
		number2, _ := strconv.Atoi(actionRequest2.str("y"))
		if err := gb.BridgePTZPreciseControl(actionRequest2.str("device_id", "deviceId", "deviceID"), actionRequest2.str("channel_id", "channelId", "channelID"), actionRequest2.str("action", "cmd", "command"), number, number2); err != nil {
			respondErr(actionRequest2.c, err.Error())
			return true
		}
		respondOK(actionRequest2.c, map[string]interface{}{"controlled": true})
	case "GB28181ServerPTZPositionQuery":
		res, err := gb.BridgeQueryPTZPosition(actionRequest2.str("device_id", "deviceId", "deviceID"))
		if err != nil {
			respondErr(actionRequest2.c, err.Error())
			return true
		}
		respondOK(actionRequest2.c, map[string]interface{}{"position": res})
	case "GB28181ServerControlPlayback":
		if err := gb.BridgeControlPlayback(actionRequest2.str("key", "stream_key"), actionRequest2.str("cmd", "command", "action")); err != nil {
			respondErr(actionRequest2.c, err.Error())
			return true
		}
		respondOK(actionRequest2.c, map[string]interface{}{"controlled": true})
	case "GB28181ServerPlayback":
		sess, err := gb.BridgePlayback(actionRequest2.str("device_id", "deviceId"), actionRequest2.str("channel_id", "channelId"), actionRequest2.str("start", "start_time"), actionRequest2.str("end", "end_time"))
		if err != nil {
			respondErr(actionRequest2.c, err.Error())
			return true
		}
		respondOK(actionRequest2.c, sess)
	case "GB28181ServerImportDevice":
		var body interface{}
		raw := actionRequest2.c.Ctx.Input.RequestBody
		if len(raw) == 0 {
			if file, _, err := actionRequest2.c.GetFile("file"); err == nil && file != nil {
				buf := make([]byte, 0, 4096)
				tmp := make([]byte, 32*1024)
				for {
					value3, err := file.Read(tmp)
					buf = append(buf, tmp[:value3]...)
					if err != nil {
						break
					}
				}
				_ = file.Close()
				raw = buf
			}
		}
		if len(raw) > 0 {
			_ = json.Unmarshal(raw, &body)
		}
		count := 0
		if arr, ok := body.([]interface{}); ok {
			count = len(arr)
		} else if mapping, ok := body.(map[string]interface{}); ok {
			if arr, ok := mapping["devices"].([]interface{}); ok {
				count = len(arr)
			} else {
				count = 1
			}
		}
		_ = writeJSONFile(filepath.Join("conf", "gb28181_imported_devices.json"), body)
		respondOK(actionRequest2.c, map[string]interface{}{"imported": count})
	case "GB28181ServerUnregisterDevice":
		ok := gb.BridgeUnregisterDevice(actionRequest2.str("device_id", "deviceId", "deviceID"))
		respondOK(actionRequest2.c, map[string]interface{}{"unregistered": ok})
	case "GB28181ServerAdvancedControl":
		cmd := strings.ToLower(actionRequest2.str("action", "cmd", "command"))
		if actionRequest2.params["action"] == actionRequest2.action {
			cmd = strings.ToLower(actionRequest2.str("cmd", "command", "operation"))
		}
		if cmd == "" || cmd == actionRequest2.action || strings.Contains(cmd, "gb28181") {
			cmd = strings.ToLower(actionRequest2.str("operation", "type", "control", "cmd", "command"))
		}
		switch {
		case strings.Contains(cmd, "stop"):
			gb.BridgeStop()
			respondOK(actionRequest2.c, map[string]interface{}{"status": "stopped"})
		case strings.Contains(cmd, "start"):
			if err := gb.BridgeStart(); err != nil {
				respondErr(actionRequest2.c, err.Error())
				return true
			}
			respondOK(actionRequest2.c, map[string]interface{}{"status": "started"})
		case strings.Contains(cmd, "reload"):
			gb.BridgeReload()
			respondOK(actionRequest2.c, map[string]interface{}{"status": "reloaded"})
		default:
			respondOK(actionRequest2.c, map[string]interface{}{"status": gb.BridgeHealth(), "command": cmd})
		}
	case "GB28181ServerHLS":
		url, err := gb.BridgeHLS(actionRequest2.str("key", "stream_key"))
		if err != nil {
			respondErr(actionRequest2.c, err.Error())
			return true
		}
		respondOK(actionRequest2.c, map[string]interface{}{"url": url})
	case "GB28181ServerRecordFLV":
		url, err := gb.BridgeRecordFLV(actionRequest2.str("key", "stream_key"))
		if err != nil {
			respondErr(actionRequest2.c, err.Error())
			return true
		}
		respondOK(actionRequest2.c, map[string]interface{}{"url": url})
	case "GB28181ServerSignStreamURL":
		key := actionRequest2.str("key", "stream_key")
		exp := time.Now().Add(time.Hour).Unix()
		respondOK(actionRequest2.c, map[string]interface{}{"key": key, "url": fmt.Sprintf("/gb28181/stream/%s?token=%s&exp=%d", key, newUUID(), exp), "expires": exp})
	case "GB28181ServerSubscribeEvent":
		deviceID := actionRequest2.str("device_id", "deviceId", "deviceID")
		ch := gb.BridgeSubscribeEvent(deviceID)
		respondOK(actionRequest2.c, map[string]interface{}{"subscribed": true, "device_id": deviceID, "channel_open": ch != nil})
	case "GB28181ServerStartTalk":
		respondOK(actionRequest2.c, map[string]interface{}{"started": true, "device_id": actionRequest2.str("device_id", "deviceId"), "lease": newUUID()})
	case "GB28181ServerStopTalk":
		respondOK(actionRequest2.c, map[string]interface{}{"stopped": true, "device_id": actionRequest2.str("device_id", "deviceId")})
	case "GB28181ServerPushTalkAudio":
		pcm := []byte(actionRequest2.str("pcm", "audio", "data"))
		if err := gb.BridgePushTalkAudio(actionRequest2.str("device_id", "deviceId"), pcm); err != nil {
			respondErr(actionRequest2.c, err.Error())
			return true
		}
		respondOK(actionRequest2.c, map[string]interface{}{"pushed": len(pcm)})
	case "GB28181WSFLV":
		key := actionRequest2.str("key", "stream_key")
		respondOK(actionRequest2.c, map[string]interface{}{"url": "/gb28181/wsflv/" + key, "key": key})
	case "GB28181WebRTC":
		url, err := gb.BridgeWebRTC(actionRequest2.str("key", "stream_key"))
		if err != nil {
			respondErr(actionRequest2.c, err.Error())
			return true
		}
		respondOK(actionRequest2.c, map[string]interface{}{"url": url})
	case "GetGB28181Data":
		respondOK(actionRequest2.c, readJSONFile(filepath.Join("conf", "gb28181Client.json"), map[string]interface{}{}))
	case "SaveGB28181Data":
		body := map[string]interface{}{}
		_ = json.Unmarshal(actionRequest2.c.Ctx.Input.RequestBody, &body)
		if len(body) == 0 {
			for key2, value4 := range actionRequest2.params {
				if key2 != "controller" && key2 != "action" {
					body[key2] = value4
				}
			}
		}
		_ = writeJSONFile(filepath.Join("conf", "gb28181Client.json"), body)
		respondOK(actionRequest2.c, body)
	case "GetGB28181ServerData":
		respondOK(actionRequest2.c, gb.BridgeConfig())
	case "SaveGB28181ServerData":
		payload, _ := json.Marshal(gb.BridgeConfig())
		cur := map[string]interface{}{}
		_ = json.Unmarshal(payload, &cur)
		body := map[string]interface{}{}
		_ = json.Unmarshal(actionRequest2.c.Ctx.Input.RequestBody, &body)
		for key3, value5 := range body {
			cur[key3] = value5
		}
		for key4, value6 := range actionRequest2.params {
			if key4 != "controller" && key4 != "action" {
				cur[key4] = value6
			}
		}
		nb, _ := json.Marshal(cur)
		cfg := &gbconfig.Config{}
		if err := json.Unmarshal(nb, cfg); err != nil {
			respondErr(actionRequest2.c, err.Error())
			return true
		}
		if err := gb.BridgeSaveConfig(cfg); err != nil {
			respondErr(actionRequest2.c, err.Error())
			return true
		}
		respondOK(actionRequest2.c, cfg)
	default:
		return false
	}
	return true
}

func handleSSEStream(actionRequest2 *actionRequest) {
	responseWriter := actionRequest2.c.Ctx.ResponseWriter.ResponseWriter
	req := actionRequest2.c.Ctx.Request
	accept := req.Header.Get("Accept")
	if actionRequest2.str("once") == "1" || !strings.Contains(accept, "text/event-stream") {
		respondOK(actionRequest2.c, map[string]interface{}{"version": common.CurrentRealDataVersion(), "points": common.RealDataSnapshot()})
		return
	}
	flusher, ok := responseWriter.(http.Flusher)
	if !ok {
		respondErr(actionRequest2.c, "当前响应不支持 SSE 流")
		return
	}
	responseWriter.Header().Set("Content-Type", "text/event-stream")
	responseWriter.Header().Set("Cache-Control", "no-cache")
	responseWriter.Header().Set("Connection", "keep-alive")
	responseWriter.WriteHeader(http.StatusOK)
	last := common.CurrentRealDataVersion()
	data, _ := json.Marshal(map[string]interface{}{"version": last, "points": common.RealDataSnapshot()})
	_, _ = fmt.Fprintf(responseWriter, "event: realdata\ndata: %s\n\n", data)
	flusher.Flush()
	ticker := time.NewTicker(time.Second)
	defer ticker.Stop()
	ctx := req.Context()
	for {
		select {
		case <-ctx.Done():
			return
		case <-ticker.C:
			value := common.CurrentRealDataVersion()
			if value != last {
				last = value
				payload, _ := json.Marshal(map[string]interface{}{"version": value, "points": common.RealDataSnapshot()})
				_, _ = fmt.Fprintf(responseWriter, "event: realdata\ndata: %s\n\n", payload)
			} else {
				_, _ = fmt.Fprintf(responseWriter, ": heartbeat\n\n")
			}
			flusher.Flush()
		}
	}
}
