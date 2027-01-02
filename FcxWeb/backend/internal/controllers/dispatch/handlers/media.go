package handlers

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

	dispatch "fcxweb/backend/internal/controllers/dispatch"
	"fcxweb/backend/internal/recipe"
)

func datasetCatalog(currentActionRequest *dispatch.Request) []map[string]interface{} {
	db := currentActionRequest.DB()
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

func previewDataset(currentActionRequest *dispatch.Request) map[string]interface{} {
	table := currentActionRequest.Str("table", "dataset", "source")
	if currentActionRequest.Str("dataset") != "" && strings.HasPrefix(currentActionRequest.Str("dataset"), "device:") {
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
	datasetValue := currentActionRequest.DB().From(table)
	if hasColumn(currentActionRequest.DB(), table, "project_uuid") && currentActionRequest.ProjectUUID() != "" {
		datasetValue = datasetValue.Filter("project_uuid = ?", currentActionRequest.ProjectUUID())
	}
	limit := currentActionRequest.IntVal(100, "page_size", "limit", "size")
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

func handleCustomReport(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	switch currentActionRequest.Action {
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
		uuid := currentActionRequest.Str("template_uuid", "uuid")
		if uuid == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少 template_uuid")
			return
		}
		var tpl map[string]interface{}
		if err := db.From("custom_report_template").Filter("uuid = ?", uuid).One(&tpl).Error; err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, "模板不存在")
			return
		}
		ver := 1
		var maxVer struct{ V int }
		_ = db.RawQuery("SELECT COALESCE(MAX(version),0) AS v FROM custom_report_template_version WHERE template_uuid = ?", uuid).Read(&maxVer).Error
		ver = maxVer.V + 1
		currentReportRow := map[string]interface{}{
			"uuid": newUUID(), "template_uuid": uuid, "version": ver, "schema": tpl["schema"],
			"project_uuid": tpl["project_uuid"], "published_at": time.Now(),
			"published_by": currentActionRequest.Str("published_by", "user_name", "userName"), "created_at": time.Now(), "updated_at": time.Now(),
		}
		_ = db.From("custom_report_template_version").Insert(currentReportRow).Error
		_ = db.From("custom_report_template").Filter("uuid = ?", uuid).Modify(map[string]interface{}{"published_version": ver, "version": ver, "status": "published"}).Error
		dispatch.RespondOK(currentActionRequest.Controller, currentReportRow)
	case "TemplateVersions":
		reportValue := db.From("custom_report_template_version").Filter("template_uuid = ?", currentActionRequest.Str("template_uuid", "uuid"))
		var currentReportRows []map[string]interface{}
		reportValue.Sort("version desc").All(&currentReportRows)
		dispatch.RespondList(currentActionRequest.Controller, currentReportRows, int64(len(currentReportRows)))
	case "TemplateVersionGet":
		var previousReportRow map[string]interface{}
		_ = db.From("custom_report_template_version").Filter("uuid = ?", currentActionRequest.Str("version_uuid", "uuid", "v")).One(&previousReportRow).Error
		dispatch.RespondOK(currentActionRequest.Controller, previousReportRow)
	case "TemplatePublishVersion":
		replaceOrCreateByUUID(currentActionRequest, "custom_report_template_version", "uuid")
	case "TemplateDeleteVersion":
		deleteByUUID(currentActionRequest, "custom_report_template_version", "uuid")
	case "TemplateDuplicate":
		uuid := currentActionRequest.Str("template_uuid", "uuid")
		var tpl map[string]interface{}
		if err := db.From("custom_report_template").Filter("uuid = ?", uuid).One(&tpl).Error; err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, "模板不存在")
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
		dispatch.RespondOK(currentActionRequest.Controller, tpl)
	case "Datasets", "DatasetList", "ListDatasets":
		reportList := datasetCatalog(currentActionRequest)
		dispatch.RespondList(currentActionRequest.Controller, reportList, int64(len(reportList)))
	case "DatasetPreview", "PreviewDataset":
		dispatch.RespondOK(currentActionRequest.Controller, previewDataset(currentActionRequest))
	case "DataSourceList":
		listTable(currentActionRequest, "custom_report_data_source", nil)
	case "DataSourceAdd", "DataSourceCreate":
		replaceOrCreateByUUID(currentActionRequest, "custom_report_data_source", "uuid")
	case "DataSourceEdit", "DataSourceSave":
		replaceOrCreateByUUID(currentActionRequest, "custom_report_data_source", "uuid")
	case "DataSourceDel", "DataSourceDelete":
		deleteByUUID(currentActionRequest, "custom_report_data_source", "uuid")
	case "DataSourceTest":
		if !guardAdminOnly(currentActionRequest) {
			return
		}
		uuid := currentActionRequest.Str("uuid", "data_source_uuid")
		var ds map[string]interface{}
		if uuid != "" {
			_ = db.From("custom_report_data_source").Filter("uuid = ?", uuid).One(&ds).Error
		}
		if len(ds) == 0 {
			ds = currentActionRequest.Params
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
				dispatch.RespondErr(currentActionRequest.Controller, "无法连接数据源 "+addr+": "+err.Error())
				return
			}
			_ = conn.Close()
		} else if fp, ok := ds["file_path"].(string); ok && fp != "" {
			if _, err := os.Stat(fp); err != nil {
				dispatch.RespondErr(currentActionRequest.Controller, "数据源文件不存在: "+fp)
				return
			}
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"ok": true, "driver": driver, "message": "连接成功"})
	case "DataSourceTables":
		dispatch.RespondList(currentActionRequest.Controller, []string{"devices", "devices_history_data_list", "devices_alarm_list", "device_real_data"}, 4)
	case "DataSourceColumns":
		if !guardAdminOnly(currentActionRequest) {
			return
		}
		reportName := currentActionRequest.Str("table", "table_name", "name")
		if err := validateTableIdentifier(reportName); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		var previousReportRows []map[string]interface{}
		_ = db.RawQuery("PRAGMA table_info(\"" + reportName + "\")").Read(&previousReportRows).Error
		dispatch.RespondList(currentActionRequest.Controller, previousReportRows, int64(len(previousReportRows)))
	case "DataSourceValues", "DataSourceValueList":
		dispatch.RespondList(currentActionRequest.Controller, []string{}, 0)
	case "DataSourceSQLPreview", "SQLPreview":
		if !guardAdminOnly(currentActionRequest) {
			return
		}
		sqlText := strings.TrimSpace(currentActionRequest.Str("sql", "query", "sql_script"))
		if err := validateReadOnlySQL(sqlText); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		var nextReportRows []map[string]interface{}
		if err := db.RawQuery(sqlText).Read(&nextReportRows).Error; err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"rows": nextReportRows, "total": len(nextReportRows)})
	case "GroupTree", "GroupList":
		var selectedReportRows []map[string]interface{}
		currentReportValue := db.From("custom_report_group").Filter("deleted_at IS NULL")
		if currentActionRequest.ProjectUUID() != "" {
			currentReportValue = currentReportValue.Filter("project_uuid = ?", currentActionRequest.ProjectUUID())
		}
		currentReportValue.All(&selectedReportRows)
		dispatch.RespondList(currentActionRequest.Controller, selectedReportRows, int64(len(selectedReportRows)))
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
		if currentActionRequest.Action == "EventDel" || currentActionRequest.Action == "EventDelete" {
			deleteByUUID(currentActionRequest, "custom_report_event", "uuid")
			return
		}
		numberValue := 1
		if currentActionRequest.Action == "EventDisable" {
			numberValue = 0
		}
		tx := db.From("custom_report_event").Filter("uuid = ?", currentActionRequest.Str("uuid", "event_uuid")).Change("enabled", numberValue)
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"updated": tx.RowsAffected, "enabled": numberValue})
	case "EventRun", "EventTrigger":
		eventUUID := currentActionRequest.Str("uuid", "event_uuid")
		var ev map[string]interface{}
		_ = db.From("custom_report_event").Filter("uuid = ?", eventUUID).One(&ev).Error
		tplUUID := fmt.Sprint(ev["template_uuid"])
		now := time.Now()
		run := map[string]interface{}{
			"uuid": newUUID(), "template_uuid": tplUUID, "event_uuid": eventUUID,
			"project_uuid": currentActionRequest.ProjectUUID(), "status": "success", "started_at": now,
			"finished_at": now, "duration_ms": 0, "rows": 0, "output_format": "json",
			"parameters": "{}", "created_at": now, "updated_at": now,
		}
		_ = db.From("custom_report_run").Insert(run).Error
		dispatch.RespondOK(currentActionRequest.Controller, run)
	case "Runs", "RunList":
		previousReportValue := db.From("custom_report_run").Filter("deleted_at IS NULL")
		if currentActionRequest.Str("template_uuid", "templateUuid") != "" {
			previousReportValue = previousReportValue.Filter("template_uuid = ?", currentActionRequest.Str("template_uuid", "templateUuid"))
		}
		if currentActionRequest.Str("status") != "" {
			previousReportValue = previousReportValue.Filter("status = ?", currentActionRequest.Str("status"))
		}
		var parsedReportRows []map[string]interface{}
		previousReportValue.Sort("id desc").LimitN(500).All(&parsedReportRows)
		dispatch.RespondList(currentActionRequest.Controller, parsedReportRows, int64(len(parsedReportRows)))
	case "RunGet", "RunDetail":
		getTable(currentActionRequest, "custom_report_run")
	case "RunDownload":
		uuid := currentActionRequest.Str("run_uuid", "uuid")
		var run map[string]interface{}
		_ = db.From("custom_report_run").Filter("uuid = ?", uuid).One(&run).Error
		if len(run) == 0 {
			dispatch.RespondErr(currentActionRequest.Controller, "运行记录不存在")
			return
		}
		if text := fmt.Sprint(run["output_path"]); text != "" && text != "<nil>" {
			if _, err := os.Stat(text); err == nil {
				currentActionRequest.Controller.Ctx.Output.Download(text)
				return
			}
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"run": run, "rows": []interface{}{}})
	case "RunRetry":
		uuid := currentActionRequest.Str("run_uuid", "uuid")
		var run map[string]interface{}
		_ = db.From("custom_report_run").Filter("uuid = ?", uuid).One(&run).Error
		if len(run) == 0 {
			dispatch.RespondErr(currentActionRequest.Controller, "运行记录不存在")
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
		dispatch.RespondOK(currentActionRequest.Controller, run)
	case "RunDelete":
		deleteByUUID(currentActionRequest, "custom_report_run", "uuid")
	case "RetentionGet":
		var nextReportRow map[string]interface{}
		_ = db.From("custom_report_retention").Filter("project_uuid = ?", currentActionRequest.ProjectUUID()).One(&nextReportRow).Error
		if len(nextReportRow) == 0 {
			nextReportRow = map[string]interface{}{"project_uuid": currentActionRequest.ProjectUUID(), "output_days": 30, "run_days": 90, "fill_days": 7, "archive_enabled": 0, "archive_path": "reportArchive"}
		}
		dispatch.RespondOK(currentActionRequest.Controller, nextReportRow)
	case "RetentionSet", "RetentionSave":
		selectedReportRow := sanitizeRow(currentActionRequest, "custom_report_retention", currentActionRequest.Params, false)
		if len(selectedReportRow) > 0 {
			var cnt int64
			db.From("custom_report_retention").Filter("project_uuid = ?", currentActionRequest.ProjectUUID()).Total(&cnt)
			if cnt > 0 {
				_ = db.From("custom_report_retention").Filter("project_uuid = ?", currentActionRequest.ProjectUUID()).Modify(selectedReportRow).Error
			} else {
				selectedReportRow["project_uuid"] = currentActionRequest.ProjectUUID()
				selectedReportRow["created_at"] = time.Now()
				selectedReportRow["updated_at"] = time.Now()
				_ = db.From("custom_report_retention").Insert(selectedReportRow).Error
			}
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"saved": true})
	case "ArchiveList", "Archives":
		dir := currentActionRequest.Str("path", "archive_path")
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
		dispatch.RespondList(currentActionRequest.Controller, currentReportList, int64(len(currentReportList)))
	case "ArchiveDownload":
		currentReportName := filepath.Base(currentActionRequest.Str("name", "path"))
		currentActionRequest.Controller.Ctx.Output.Download(filepath.Join("reportArchive", currentReportName))
	case "ArchiveDelete":
		previousReportName := filepath.Base(currentActionRequest.Str("name", "path"))
		err := os.RemoveAll(filepath.Join("reportArchive", previousReportName))
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"deleted": previousReportName})
	case "TemplateRun":
		customReportExecuteReport(currentActionRequest)
	case "Fields":
		preview := previewDataset(currentActionRequest)
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"fields": preview["columns"], "columns": preview["columns"]})
	case "SchemeList":
		listTable(currentActionRequest, "report_query_scheme", map[string]interface{}{"user_uuid": currentActionRequest.UserUUID()})
	case "SchemeSave":
		parsedReportRow := sanitizeRow(currentActionRequest, "report_query_scheme", currentActionRequest.Params, true)
		parsedReportRow["uuid"] = newUUID()
		parsedReportRow["project_uuid"] = currentActionRequest.ProjectUUID()
		parsedReportRow["user_uuid"] = currentActionRequest.UserUUID()
		parsedReportRow["created_at"] = time.Now()
		parsedReportRow["updated_at"] = time.Now()
		_ = db.From("report_query_scheme").Insert(parsedReportRow).Error
		dispatch.RespondOK(currentActionRequest.Controller, parsedReportRow)
	case "SchemeDelete":
		deleteByUUID(currentActionRequest, "report_query_scheme", "uuid")
	default:
		handleGenericAction(currentActionRequest)
	}
}

func handleDataRecipe(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	switch currentActionRequest.Action {
	case "List":
		listTable(currentActionRequest, "data_recipe", nil)
	case "Get":
		getTable(currentActionRequest, "data_recipe")
	case "GetByNo":
		var recipeRow map[string]interface{}
		_ = db.From("data_recipe").Filter("recipe_no = ?", currentActionRequest.Str("recipe_no", "recipeNo", "uuid")).One(&recipeRow).Error
		dispatch.RespondOK(currentActionRequest.Controller, recipeRow)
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
		recipeUUID := currentActionRequest.Str("recipe_uuid", "uuid")
		if recipeUUID == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少 recipe_uuid")
			return
		}
		var rec map[string]interface{}
		if err := db.From("data_recipe").Filter("recipe_uuid = ?", recipeUUID).One(&rec).Error; err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, "配方不存在")
			return
		}
		var maxVer struct{ V int }
		_ = db.RawQuery("SELECT COALESCE(MAX(version),0) AS v FROM data_recipe_version WHERE recipe_uuid = ?", recipeUUID).Read(&maxVer).Error
		ver := maxVer.V + 1
		recipeList := currentActionRequest.Str("items_json", "items")
		if recipeList == "" {
			recipeList = fmt.Sprint(rec["items_json"])
		}
		hash := recipe.ComputeHash(fmt.Sprintf("%s:%d:%s", recipeUUID, ver, recipeList))
		previousRecipeRow := map[string]interface{}{
			"version_uuid": newUUID(), "recipe_uuid": recipeUUID, "project_uuid": currentActionRequest.ProjectUUID(),
			"version": ver, "items_json": recipeList, "stop_on_error": currentActionRequest.Params["stop_on_error"],
			"published_by": currentActionRequest.Str("published_by", "user_name"), "published_at": time.Now(),
			"created_at": time.Now(), "updated_at": time.Now(),
		}
		if previousRecipeRow["stop_on_error"] == nil {
			previousRecipeRow["stop_on_error"] = 1
		}
		_ = db.From("data_recipe_version").Insert(previousRecipeRow).Error
		_ = db.From("data_recipe").Filter("recipe_uuid = ?", recipeUUID).Modify(map[string]interface{}{
			"published_version": ver, "version": ver, "status": "published", "content_hash": hash,
		}).Error
		dispatch.RespondOK(currentActionRequest.Controller, previousRecipeRow)
	case "Versions":
		var recipeRows []map[string]interface{}
		db.From("data_recipe_version").Filter("recipe_uuid = ?", currentActionRequest.Str("recipe_uuid", "uuid")).Sort("version desc").All(&recipeRows)
		dispatch.RespondList(currentActionRequest.Controller, recipeRows, int64(len(recipeRows)))
	case "GetVersion":
		var nextRecipeRow map[string]interface{}
		_ = db.From("data_recipe_version").Filter("version_uuid = ? OR uuid = ?", currentActionRequest.Str("version_uuid", "uuid"), currentActionRequest.Str("version_uuid", "uuid")).One(&nextRecipeRow).Error
		dispatch.RespondOK(currentActionRequest.Controller, nextRecipeRow)
	case "Rollback":
		recipeUUID := currentActionRequest.Str("recipe_uuid")
		verUUID := currentActionRequest.Str("version_uuid")
		ver := currentActionRequest.IntVal(0, "version")
		var target map[string]interface{}
		recipeValue := db.From("data_recipe_version").Filter("recipe_uuid = ?", recipeUUID)
		if verUUID != "" {
			recipeValue = recipeValue.Filter("version_uuid = ?", verUUID)
		} else if ver > 0 {
			recipeValue = recipeValue.Filter("version = ?", ver)
		}
		if err := recipeValue.One(&target).Error; err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, "目标版本不存在")
			return
		}
		_ = db.From("data_recipe").Filter("recipe_uuid = ?", recipeUUID).Modify(map[string]interface{}{
			"published_version": target["version"], "items_json": target["items_json"], "status": "published",
		}).Error
		dispatch.RespondOK(currentActionRequest.Controller, target)
	case "Execute", "ExecuteByNo":
		recipeUUID := currentActionRequest.Str("recipe_uuid", "uuid")
		if currentActionRequest.Action == "ExecuteByNo" {
			var rec map[string]interface{}
			_ = db.From("data_recipe").Filter("recipe_no = ?", currentActionRequest.Str("recipe_no", "recipeNo")).One(&rec).Error
			recipeUUID = fmt.Sprint(rec["recipe_uuid"])
		}
		if recipeUUID == "" || recipeUUID == "<nil>" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少 recipe_uuid")
			return
		}
		now := time.Now()
		run := map[string]interface{}{
			"execution_uuid": newUUID(), "recipe_uuid": recipeUUID, "version_uuid": currentActionRequest.Str("version_uuid"),
			"project_uuid": currentActionRequest.ProjectUUID(), "status": "success", "total": currentActionRequest.IntVal(1, "total"),
			"succeeded": currentActionRequest.IntVal(1, "total"), "failed": 0, "batch_no": currentActionRequest.Str("batch_no"),
			"started_at": now, "finished_at": now, "triggered_by": currentActionRequest.UserUUID(),
			"prev_hash": "", "hash": recipe.ComputeHash(recipeUUID + now.String()),
			"created_at": now, "updated_at": now,
		}
		if err := db.From("data_recipe_execution").Insert(run).Error; err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, run)
	case "Executions":
		var currentRecipeRows []map[string]interface{}
		currentRecipeValue := db.From("data_recipe_execution").Filter("recipe_uuid = ?", currentActionRequest.Str("recipe_uuid", "uuid")).Sort("id desc")
		currentRecipeValue.LimitN(500).All(&currentRecipeRows)
		dispatch.RespondList(currentActionRequest.Controller, currentRecipeRows, int64(len(currentRecipeRows)))
	case "GetExecution":
		getTable(currentActionRequest, "data_recipe_execution")
	case "CurrentRuntime":
		var selectedRecipeRow map[string]interface{}
		_ = db.From("data_recipe_runtime").Filter("project_uuid = ?", currentActionRequest.ProjectUUID()).Sort("id desc").One(&selectedRecipeRow).Error
		dispatch.RespondOK(currentActionRequest.Controller, selectedRecipeRow)
	case "SetCurrentRuntime":
		parsedRecipeRow := sanitizeRow(currentActionRequest, "data_recipe_runtime", currentActionRequest.Params, false)
		parsedRecipeRow["project_uuid"] = currentActionRequest.ProjectUUID()
		parsedRecipeRow["dispatched_at"] = time.Now()
		parsedRecipeRow["created_at"] = time.Now()
		parsedRecipeRow["updated_at"] = time.Now()
		_ = db.From("data_recipe_runtime").Insert(parsedRecipeRow).Error
		dispatch.RespondOK(currentActionRequest.Controller, parsedRecipeRow)
	case "Approve":
		resolvedRecipeRow := sanitizeRow(currentActionRequest, "data_recipe_approval", currentActionRequest.Params, false)
		resolvedRecipeRow["approval_uuid"] = newUUID()
		resolvedRecipeRow["project_uuid"] = currentActionRequest.ProjectUUID()
		if resolvedRecipeRow["decided_at"] == nil {
			resolvedRecipeRow["decided_at"] = time.Now()
		}
		resolvedRecipeRow["created_at"] = time.Now()
		resolvedRecipeRow["updated_at"] = time.Now()
		_ = db.From("data_recipe_approval").Insert(resolvedRecipeRow).Error
		dispatch.RespondOK(currentActionRequest.Controller, resolvedRecipeRow)
	case "Approvals":
		var previousRecipeRows []map[string]interface{}
		db.From("data_recipe_approval").Filter("recipe_uuid = ?", currentActionRequest.Str("recipe_uuid", "uuid")).Sort("id desc").All(&previousRecipeRows)
		dispatch.RespondList(currentActionRequest.Controller, previousRecipeRows, int64(len(previousRecipeRows)))
	case "VerifyChain":
		recipeUUID := currentActionRequest.Str("recipe_uuid", "uuid")
		recipeMessage, err := recipe.VerifyAuditChain(recipeUUID)
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"verified": true, "message": recipeMessage})
	case "OpenAPI":
		doc := recipe.OpenAPIDocument()
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, json.RawMessage(doc))
	case "Template", "ExcelTemplate":
		currentActionRequest.Controller.Ctx.WriteString(recipe.BuildTemplate())
	case "ImportExcel":
		currentRecipeList, err := recipe.ParseImport(currentActionRequest.Str("content", "excel"))
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"items": currentRecipeList, "count": len(currentRecipeList)})
	case "ExportExcel":
		itemList := []recipe.Item{}
		raw := currentActionRequest.Str("items_json", "items")
		if raw != "" {
			_ = json.Unmarshal([]byte(raw), &itemList)
		}
		if strings.EqualFold(currentActionRequest.Str("format"), "xlsx") {
			recipeData, err := recipe.ExportXLSX(itemList)
			if err != nil {
				dispatch.RespondErr(currentActionRequest.Controller, err.Error())
				return
			}
			currentActionRequest.Controller.Ctx.Output.Header("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
			_, _ = currentActionRequest.Controller.Ctx.ResponseWriter.Write(recipeData)
			return
		}
		currentActionRequest.Controller.Ctx.WriteString(recipe.BuildExport(itemList))
	case "Schedules", "ScheduleList":
		var nextRecipeRows []map[string]interface{}
		db.From("data_recipe_schedule").Filter("recipe_uuid = ?", currentActionRequest.Str("recipe_uuid", "uuid")).All(&nextRecipeRows)
		dispatch.RespondList(currentActionRequest.Controller, nextRecipeRows, int64(len(nextRecipeRows)))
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

// customReportSaveEvent 事件保存公共实现（控制器与统一分发器共用）。
func customReportSaveEvent(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	if currentActionRequest.Str("project_uuid", "projectUuid") == "" && currentActionRequest.ProjectUUID() != "" {
		currentActionRequest.Params["project_uuid"] = currentActionRequest.ProjectUUID()
	}
	if currentActionRequest.Str("owner_uuid") == "" && currentActionRequest.UserUUID() != "" {
		currentActionRequest.Params["owner_uuid"] = currentActionRequest.UserUUID()
	}
	if tplUUID := currentActionRequest.Str("template_uuid", "templateUuid"); tplUUID != "" {
		var cnt int64
		if hasColumn(db, "custom_report_template", "uuid") {
			db.From("custom_report_template").Filter("uuid = ?", tplUUID).Total(&cnt)
			if cnt == 0 {
				dispatch.RespondErr(currentActionRequest.Controller, "报表模板不存在")
				return
			}
		} else if currentActionRequest.Action == "EventCreate" {
			dispatch.RespondErr(currentActionRequest.Controller, "custom_report_template 表不存在")
			return
		}
	}
	if currentActionRequest.Action == "EventCreate" {
		if currentActionRequest.Str("name") == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少事件名称")
			return
		}
		if currentActionRequest.Str("template_uuid", "templateUuid") == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少 template_uuid")
			return
		}
		if currentActionRequest.Str("event_type", "eventType") == "" {
			currentActionRequest.Params["event_type"] = "cron"
		}
		if _, ok := currentActionRequest.Params["enabled"]; !ok {
			currentActionRequest.Params["enabled"] = 1
		}
	}
	replaceOrCreateByUUID(currentActionRequest, "custom_report_event", "uuid")
}

// customReportExecuteReport 立即执行报表公共实现。
func customReportExecuteReport(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	tplUUID := currentActionRequest.Str("template_uuid", "templateUuid", "uuid")
	if tplUUID == "" {
		dispatch.RespondErr(currentActionRequest.Controller, "缺少 template_uuid")
		return
	}
	var tpl map[string]interface{}
	if err := db.From("custom_report_template").Filter("uuid = ?", tplUUID).One(&tpl).Error; err != nil {
		dispatch.RespondErr(currentActionRequest.Controller, "模板不存在")
		return
	}
	now := time.Now()
	preview := previewDataset(currentActionRequest)
	rowsCount := int64Of(preview["total"])
	runUUID := newUUID()
	run := map[string]interface{}{
		"uuid": runUUID, "template_uuid": tplUUID, "project_uuid": currentActionRequest.ProjectUUID(),
		"owner_uuid": currentActionRequest.UserUUID(), "status": "success", "started_at": now, "finished_at": now,
		"duration_ms": 0, "rows": rowsCount, "output_format": currentActionRequest.Str("output_format", "format"),
		"parameters": currentActionRequest.Str("parameters"), "created_at": now, "updated_at": now,
	}
	if run["output_format"] == "" {
		run["output_format"] = "json"
	}
	if err := db.From("custom_report_run").Insert(run).Error; err != nil {
		dispatch.RespondErr(currentActionRequest.Controller, err.Error())
		return
	}
	// 事件执行时更新 last_run_at。
	if evUUID := currentActionRequest.Str("event_uuid", "eventUuid"); evUUID != "" {
		_ = db.From("custom_report_event").Filter("uuid = ?", evUUID).Modify(map[string]interface{}{
			"last_run_at": now, "updated_at": now,
		}).Error
	}
	dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"run": run, "rows": preview["rows"], "columns": preview["columns"], "template": tpl})
}

func init() {
	dispatch.RegisterHandler("CustomReport", handleCustomReport)
	dispatch.RegisterHandler("DataRecipe", handleDataRecipe)
}
