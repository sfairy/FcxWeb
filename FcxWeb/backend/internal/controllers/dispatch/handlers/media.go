package handlers

import (
	"context"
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
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/recipe"
	"fcxweb/backend/internal/reporting"
	"fcxweb/backend/internal/safepath"
	"fcxweb/backend/internal/task/recipeschedule"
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
		if _, ok := resolveWriteProject(currentActionRequest, "custom_report_template"); !ok {
			return
		}
		reportRow := replaceOrCreateByUUID(currentActionRequest, "custom_report_template", "uuid")
		if reportRow != nil && reportRow["status"] == nil {
			db.From("custom_report_template").Filter("uuid = ?", reportRow["uuid"]).Modify(map[string]interface{}{"status": "draft", "version": 1})
		}
	case "TemplateEdit", "TemplateSave":
		if _, ok := resolveWriteProject(currentActionRequest, "custom_report_template"); !ok {
			return
		}
		if existing, ok := customReportLoadRow(currentActionRequest, "custom_report_template", currentActionRequest.Str("uuid", "template_uuid")); !ok {
			dispatch.RespondErr(currentActionRequest.Controller, "模板不存在")
			return
		} else if !customReportRowAccessAllowed(currentActionRequest, existing) {
			dispatch.RespondErr(currentActionRequest.Controller, "模板不存在")
			return
		}
		replaceOrCreateByUUID(currentActionRequest, "custom_report_template", "uuid")
	case "TemplateDel", "TemplateDelete":
		uuid := currentActionRequest.Str("uuid", "template_uuid")
		if existing, ok := customReportLoadRow(currentActionRequest, "custom_report_template", uuid); !ok {
			dispatch.RespondErr(currentActionRequest.Controller, "模板不存在")
			return
		} else if !customReportRowAccessAllowed(currentActionRequest, existing) {
			dispatch.RespondErr(currentActionRequest.Controller, "模板不存在")
			return
		}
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
		if err := db.From("custom_report_template").Filter("uuid = ?", uuid).One(&tpl).Error; err != nil || !customReportRowAccessAllowed(currentActionRequest, tpl) {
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
		tplUUID := currentActionRequest.Str("template_uuid", "uuid")
		if existing, ok := customReportLoadRow(currentActionRequest, "custom_report_template", tplUUID); !ok || !customReportRowAccessAllowed(currentActionRequest, existing) {
			dispatch.RespondList(currentActionRequest.Controller, []map[string]interface{}{}, 0)
			return
		}
		reportValue := db.From("custom_report_template_version").Filter("template_uuid = ?", tplUUID)
		var currentReportRows []map[string]interface{}
		reportValue.Sort("version desc").All(&currentReportRows)
		dispatch.RespondList(currentActionRequest.Controller, currentReportRows, int64(len(currentReportRows)))
	case "TemplateVersionGet":
		var previousReportRow map[string]interface{}
		_ = db.From("custom_report_template_version").Filter("uuid = ?", currentActionRequest.Str("version_uuid", "uuid", "v")).One(&previousReportRow).Error
		if len(previousReportRow) > 0 {
			if tpl, ok := customReportLoadRow(currentActionRequest, "custom_report_template", fmt.Sprint(previousReportRow["template_uuid"])); !ok || !customReportRowAccessAllowed(currentActionRequest, tpl) {
				dispatch.RespondErr(currentActionRequest.Controller, "记录不存在")
				return
			}
		}
		dispatch.RespondOK(currentActionRequest.Controller, previousReportRow)
	case "TemplatePublishVersion":
		if _, ok := resolveWriteProject(currentActionRequest, "custom_report_template_version"); !ok {
			return
		}
		if tplUUID := currentActionRequest.Str("template_uuid"); tplUUID != "" {
			if tpl, ok := customReportLoadRow(currentActionRequest, "custom_report_template", tplUUID); !ok || !customReportRowAccessAllowed(currentActionRequest, tpl) {
				dispatch.RespondErr(currentActionRequest.Controller, "模板不存在")
				return
			}
		}
		replaceOrCreateByUUID(currentActionRequest, "custom_report_template_version", "uuid")
	case "TemplateDeleteVersion":
		uuid := currentActionRequest.Str("uuid", "version_uuid")
		var ver map[string]interface{}
		_ = db.From("custom_report_template_version").Filter("uuid = ?", uuid).One(&ver).Error
		if len(ver) == 0 {
			dispatch.RespondErr(currentActionRequest.Controller, "版本不存在")
			return
		}
		if tpl, ok := customReportLoadRow(currentActionRequest, "custom_report_template", fmt.Sprint(ver["template_uuid"])); !ok || !customReportRowAccessAllowed(currentActionRequest, tpl) {
			dispatch.RespondErr(currentActionRequest.Controller, "版本不存在")
			return
		}
		deleteByUUID(currentActionRequest, "custom_report_template_version", "uuid")
	case "TemplateDuplicate":
		uuid := currentActionRequest.Str("template_uuid", "uuid")
		var tpl map[string]interface{}
		if err := db.From("custom_report_template").Filter("uuid = ?", uuid).One(&tpl).Error; err != nil || !customReportRowAccessAllowed(currentActionRequest, tpl) {
			dispatch.RespondErr(currentActionRequest.Controller, "模板不存在")
			return
		}
		delete(tpl, "id")
		tpl["uuid"] = newUUID()
		tpl["name"] = fmt.Sprint(tpl["name"]) + " (副本)"
		tpl["version"] = 1
		tpl["status"] = "draft"
		tpl["owner_uuid"] = currentActionRequest.UserUUID()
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
		if _, ok := resolveWriteProject(currentActionRequest, "custom_report_group"); !ok {
			return
		}
		replaceOrCreateByUUID(currentActionRequest, "custom_report_group", "uuid")
	case "GroupEdit", "GroupRename":
		if _, ok := resolveWriteProject(currentActionRequest, "custom_report_group"); !ok {
			return
		}
		if row, ok := customReportLoadRow(currentActionRequest, "custom_report_group", currentActionRequest.Str("uuid", "group_uuid")); ok && !customReportRowAccessAllowed(currentActionRequest, row) {
			dispatch.RespondErr(currentActionRequest.Controller, "分组不存在")
			return
		}
		replaceOrCreateByUUID(currentActionRequest, "custom_report_group", "uuid")
	case "GroupDel", "GroupDelete":
		if row, ok := customReportLoadRow(currentActionRequest, "custom_report_group", currentActionRequest.Str("uuid", "group_uuid")); ok && !customReportRowAccessAllowed(currentActionRequest, row) {
			dispatch.RespondErr(currentActionRequest.Controller, "分组不存在")
			return
		}
		deleteByUUID(currentActionRequest, "custom_report_group", "uuid")
	case "EventList":
		listTable(currentActionRequest, "custom_report_event", nil)
	case "EventAdd", "EventEdit", "EventUpdate", "EventCreate":
		customReportSaveEvent(currentActionRequest)
	case "EventDel", "EventDelete":
		eventUUID := currentActionRequest.Str("uuid", "event_uuid")
		row, ok := customReportLoadRow(currentActionRequest, "custom_report_event", eventUUID)
		if !ok || !customReportRowAccessAllowed(currentActionRequest, row) {
			dispatch.RespondErr(currentActionRequest.Controller, "事件不存在")
			return
		}
		deleteByUUID(currentActionRequest, "custom_report_event", "uuid")
		reporting.RemoveEvent(eventUUID)
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"deleted": eventUUID})
	case "EventEnable", "EventDisable":
		eventUUID := currentActionRequest.Str("uuid", "event_uuid")
		row, ok := customReportLoadRow(currentActionRequest, "custom_report_event", eventUUID)
		if !ok || !customReportRowAccessAllowed(currentActionRequest, row) {
			dispatch.RespondErr(currentActionRequest.Controller, "事件不存在")
			return
		}
		enabled := 1
		if currentActionRequest.Action == "EventDisable" {
			enabled = 0
		}
		row["enabled"] = enabled
		evModel := customReportEventFromRow(row)
		if enabled == 1 {
			if err := reporting.ValidateEvent(evModel); err != nil {
				dispatch.RespondErr(currentActionRequest.Controller, err.Error())
				return
			}
		}
		_ = db.From("custom_report_event").Filter("uuid = ?", eventUUID).Modify(map[string]interface{}{"enabled": enabled, "updated_at": time.Now()}).Error
		if enabled == 1 {
			reporting.UpdateEvent(evModel)
		} else {
			reporting.RemoveEvent(eventUUID)
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"updated": 1, "enabled": enabled})
	case "EventRun", "EventTrigger":
		eventUUID := currentActionRequest.Str("uuid", "event_uuid")
		if eventUUID == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少事件 uuid")
			return
		}
		row, ok := customReportLoadRow(currentActionRequest, "custom_report_event", eventUUID)
		if !ok || !customReportRowAccessAllowed(currentActionRequest, row) {
			dispatch.RespondErr(currentActionRequest.Controller, "事件不存在")
			return
		}
		run, err := reporting.RunEvent(eventUUID, "manual")
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		responseRow := map[string]interface{}{}
		_ = db.From("custom_report_run").Filter("uuid = ?", run.Uuid).One(&responseRow).Error
		dispatch.RespondOK(currentActionRequest.Controller, responseRow)
	case "Runs", "RunList":
		previousReportValue := db.From("custom_report_run").Filter("deleted_at IS NULL")
		cl := currentClaims(currentActionRequest)
		reqProject := strings.TrimSpace(currentActionRequest.ProjectUUID())
		if cl == nil || !cl.Admin {
			if reqProject == "" {
				dispatch.RespondList(currentActionRequest.Controller, []map[string]interface{}{}, 0)
				return
			}
			previousReportValue = previousReportValue.Filter("project_uuid = ?", reqProject)
		} else if reqProject != "" {
			previousReportValue = previousReportValue.Filter("project_uuid = ?", reqProject)
		}
		if tplUUID := currentActionRequest.Str("template_uuid", "templateUuid"); tplUUID != "" {
			previousReportValue = previousReportValue.Filter("template_uuid = ?", tplUUID)
		}
		if evUUID := currentActionRequest.Str("event_uuid", "eventUuid"); evUUID != "" {
			previousReportValue = previousReportValue.Filter("event_uuid = ?", evUUID)
		}
		if currentActionRequest.Str("status") != "" {
			previousReportValue = previousReportValue.Filter("status = ?", currentActionRequest.Str("status"))
		}
		var parsedReportRows []map[string]interface{}
		previousReportValue.Sort("id desc").LimitN(500).All(&parsedReportRows)
		dispatch.RespondList(currentActionRequest.Controller, parsedReportRows, int64(len(parsedReportRows)))
	case "RunGet", "RunDetail":
		uuid := currentActionRequest.Str("run_uuid", "uuid")
		if _, err := reporting.GetRun(uuid, customReportProjectScope(currentActionRequest)); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		row := map[string]interface{}{}
		if err := db.From("custom_report_run").Filter("uuid = ?", uuid).One(&row).Error; err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, "运行记录不存在")
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, row)
	case "RunDownload", "DownloadRun":
		uuid := currentActionRequest.Str("run_uuid", "uuid")
		run, err := reporting.GetRun(uuid, customReportProjectScope(currentActionRequest))
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		filePath, err := reporting.ResolveRunOutput(run)
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, "输出文件不存在或路径非法")
			return
		}
		currentActionRequest.Controller.Ctx.Output.Download(filePath, filepath.Base(filePath))
	case "RunRetry", "RetryRun":
		uuid := currentActionRequest.Str("run_uuid", "uuid")
		if _, err := reporting.GetRun(uuid, customReportProjectScope(currentActionRequest)); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		newRun, err := reporting.RetryRun(uuid, currentActionRequest.UserUUID())
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		responseRow := map[string]interface{}{}
		_ = db.From("custom_report_run").Filter("uuid = ?", newRun.Uuid).One(&responseRow).Error
		dispatch.RespondOK(currentActionRequest.Controller, responseRow)
	case "RunDelete":
		uuid := currentActionRequest.Str("run_uuid", "uuid")
		run, err := reporting.GetRun(uuid, customReportProjectScope(currentActionRequest))
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		if outputFile, ferr := reporting.ResolveRunOutput(run); ferr == nil {
			_ = os.Remove(outputFile)
		}
		_ = models.EnsureDB().Where("uuid = ?", uuid).Delete(&models.CustomReportRun{}).Error
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"deleted": uuid})
	case "RetentionGet":
		var nextReportRow map[string]interface{}
		projectUUID := currentActionRequest.ProjectUUID()
		_ = db.From("custom_report_retention").Filter("project_uuid = ?", projectUUID).One(&nextReportRow).Error
		if len(nextReportRow) == 0 {
			nextReportRow = map[string]interface{}{"project_uuid": projectUUID, "output_days": 30, "run_days": 90, "fill_days": 7, "archive_enabled": 0, "archive_path": "reportArchive"}
		}
		dispatch.RespondOK(currentActionRequest.Controller, nextReportRow)
	case "RetentionSet", "RetentionSave":
		projectUUID, ok := resolveWriteProject(currentActionRequest, "custom_report_retention")
		if !ok {
			return
		}
		if projectUUID == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少项目ID")
			return
		}
		selectedReportRow := sanitizeRow(currentActionRequest, "custom_report_retention", currentActionRequest.Params, false)
		for _, daysKey := range []string{"output_days", "run_days", "fill_days"} {
			if value, present := selectedReportRow[daysKey]; present && int64Of(value) < 0 {
				dispatch.RespondErr(currentActionRequest.Controller, "保留天数不能为负数")
				return
			}
		}
		if archivePathText, present := selectedReportRow["archive_path"]; present {
			if text := strings.TrimSpace(fmt.Sprint(archivePathText)); text != "" && !safepath.IsSafeRelative(text) {
				dispatch.RespondErr(currentActionRequest.Controller, "归档路径非法")
				return
			}
		}
		selectedReportRow["project_uuid"] = projectUUID
		selectedReportRow["updated_at"] = time.Now()
		if len(selectedReportRow) > 0 {
			var cnt int64
			db.From("custom_report_retention").Filter("project_uuid = ?", projectUUID).Total(&cnt)
			if cnt > 0 {
				_ = db.From("custom_report_retention").Filter("project_uuid = ?", projectUUID).Modify(selectedReportRow).Error
			} else {
				selectedReportRow["created_at"] = time.Now()
				_ = db.From("custom_report_retention").Insert(selectedReportRow).Error
			}
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"saved": true})
	case "ArchiveList", "Archives":
		projectUUID := currentActionRequest.ProjectUUID()
		if projectUUID == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少项目ID")
			return
		}
		archiveRoot := reporting.ArchiveRoot(projectUUID)
		dir := archiveRoot
		if subPath := strings.TrimSpace(currentActionRequest.Str("path", "archive_path")); subPath != "" {
			resolved, err := safepath.Resolve(archiveRoot, subPath)
			if err != nil {
				dispatch.RespondErr(currentActionRequest.Controller, "归档路径非法")
				return
			}
			dir = resolved
		}
		entries, err := os.ReadDir(dir)
		currentReportList := []map[string]interface{}{}
		if err == nil {
			for _, nextReportValue := range entries {
				reportInfo, infoErr := nextReportValue.Info()
				if infoErr != nil {
					continue
				}
				currentReportList = append(currentReportList, map[string]interface{}{"name": nextReportValue.Name(), "dir": nextReportValue.IsDir(), "size": reportInfo.Size(), "time": reportInfo.ModTime()})
			}
		}
		dispatch.RespondList(currentActionRequest.Controller, currentReportList, int64(len(currentReportList)))
	case "ArchiveDownload":
		projectUUID := currentActionRequest.ProjectUUID()
		if projectUUID == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少项目ID")
			return
		}
		name := currentActionRequest.Str("name", "path")
		filePath, err := reporting.ResolveArchiveFile(projectUUID, name)
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, "归档文件不存在或路径非法")
			return
		}
		currentActionRequest.Controller.Ctx.Output.Download(filePath, filepath.Base(filePath))
	case "ArchiveDelete":
		projectUUID := currentActionRequest.ProjectUUID()
		if projectUUID == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少项目ID")
			return
		}
		name := strings.TrimSpace(currentActionRequest.Str("name", "path"))
		if name == "" || strings.ContainsAny(name, `/\`) || strings.Contains(name, "..") {
			dispatch.RespondErr(currentActionRequest.Controller, "归档文件名非法")
			return
		}
		target, err := safepath.Resolve(reporting.ArchiveRoot(projectUUID), name)
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, "归档路径非法")
			return
		}
		if err := os.RemoveAll(target); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"deleted": name})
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
	svc := recipe.NewService()
	switch currentActionRequest.Action {
	case "List":
		listTable(currentActionRequest, "data_recipe", nil)
	case "Get":
		getTable(currentActionRequest, "data_recipe")
	case "GetByNo":
		var recipeRow map[string]interface{}
		_ = db.From("data_recipe").Filter("recipe_no = ?", currentActionRequest.Str("recipe_no", "recipeNo", "uuid")).One(&recipeRow).Error
		if len(recipeRow) > 0 && !dataRecipeProjectAllowed(currentActionRequest, fmt.Sprint(recipeRow["project_uuid"])) {
			dispatch.RespondErr(currentActionRequest.Controller, "配方不存在")
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, recipeRow)
	case "Create", "Save", "SaveDraft":
		projectUUID, ok := resolveWriteProject(currentActionRequest, "data_recipe")
		if !ok {
			return
		}
		recipeUUID := currentActionRequest.Str("recipe_uuid", "recipeUuid", "uuid")
		var existing *recipe.Definition
		if recipeUUID != "" {
			if row, gerr := svc.Repository.Get(recipeUUID); gerr == nil && row != nil {
				if projectUUID != "" && row.ProjectUuid != "" && row.ProjectUuid != projectUUID {
					dispatch.RespondErr(currentActionRequest.Controller, "配方不属于当前项目")
					return
				}
				if projectUUID == "" {
					projectUUID = row.ProjectUuid
				}
				defRow := recipeFromDBRowRecipe(row)
				existing = &defRow
			}
		}
		if recipeUUID == "" {
			recipeUUID = newUUID()
		}
		if projectUUID == "" && existing != nil {
			projectUUID = existing.ProjectUUID
		}
		if projectUUID == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少项目ID")
			return
		}
		definition := recipe.Definition{
			RecipeUUID:  recipeUUID,
			RecipeNo:    currentActionRequest.Str("recipe_no", "recipeNo"),
			ProjectUUID: projectUUID,
			Name:        currentActionRequest.Str("name"),
			Description: currentActionRequest.Str("description"),
		}
		if existing != nil {
			definition.Items = existing.Items
			if definition.Name == "" {
				definition.Name = existing.Name
			}
			if definition.Description == "" {
				definition.Description = existing.Description
			}
			if definition.RecipeNo == "" {
				definition.RecipeNo = existing.RecipeNo
			}
			definition.RequireApproval = existing.RequireApproval
		}
		if rawRequire, ok := currentActionRequest.Params["require_approval"]; ok {
			definition.RequireApproval = truthyValue(rawRequire)
		}
		if items, parsed, perr := recipeItemsFromRequest(currentActionRequest); perr != nil {
			dispatch.RespondErr(currentActionRequest.Controller, perr.Error())
			return
		} else if parsed {
			definition.Items = items
		}
		if definition.Name == "" {
			definition.Name = "配方-" + recipeUUID
		}
		if definition.RecipeNo == "" {
			definition.RecipeNo = "RCP-" + time.Now().Format("20060102") + "-" + strconv.Itoa(int(time.Now().UnixNano()%10000))
		}
		row, err := svc.SaveDefinition(&definition)
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		responseRow := map[string]interface{}{}
		_ = db.From("data_recipe").Filter("recipe_uuid = ?", row.RecipeUuid).One(&responseRow).Error
		dispatch.RespondOK(currentActionRequest.Controller, responseRow)
	case "Delete":
		recipeUUID := currentActionRequest.Str("recipe_uuid", "recipeUuid", "uuid")
		if recipeUUID != "" {
			if row, gerr := svc.Repository.Get(recipeUUID); gerr == nil && row != nil && !dataRecipeProjectAllowed(currentActionRequest, row.ProjectUuid) {
				dispatch.RespondErr(currentActionRequest.Controller, "配方不存在")
				return
			}
		}
		deleteByUUID(currentActionRequest, "data_recipe", "recipe_uuid")
	case "Publish":
		recipeUUID := currentActionRequest.Str("recipe_uuid", "uuid")
		if recipeUUID == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少 recipe_uuid")
			return
		}
		row, err := svc.Repository.Get(recipeUUID)
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, "配方不存在")
			return
		}
		if !dataRecipeProjectAllowed(currentActionRequest, row.ProjectUuid) {
			dispatch.RespondErr(currentActionRequest.Controller, "配方不存在")
			return
		}
		version := strings.TrimSpace(currentActionRequest.Str("version"))
		if version == "" {
			var count int64
			_ = db.From("data_recipe_version").Filter("recipe_uuid = ?", recipeUUID).Total(&count)
			version = fmt.Sprintf("V%d", count+1)
		}
		stopOnError := true
		if rawStop, ok := currentActionRequest.Params["stop_on_error"]; ok {
			stopOnError = truthyValue(rawStop)
		}
		items, parsed, perr := recipeItemsFromRequest(currentActionRequest)
		if perr != nil {
			dispatch.RespondErr(currentActionRequest.Controller, perr.Error())
			return
		}
		if !parsed && strings.TrimSpace(row.DraftJson) != "" {
			var draft recipe.Definition
			if json.Unmarshal([]byte(row.DraftJson), &draft) == nil {
				items = draft.Items
			}
		}
		if len(items) == 0 {
			items, parsed, perr = recipeItemsFromRequest(currentActionRequest)
			if perr != nil {
				dispatch.RespondErr(currentActionRequest.Controller, perr.Error())
				return
			}
			if len(items) == 0 {
				// 兼容旧 items_json 字段直接存于表单参数。
				if legacy := currentActionRequest.Str("items_json", "items"); legacy != "" {
					_ = json.Unmarshal([]byte(legacy), &items)
				}
			}
		}
		publishedBy := currentActionRequest.Str("published_by", "user_name")
		if publishedBy == "" {
			publishedBy = currentActionRequest.UserUUID()
		}
		versionRow, err := svc.PublishDefinition(recipeUUID, version, publishedBy, stopOnError, items)
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		responseRow := map[string]interface{}{}
		_ = db.From("data_recipe_version").Filter("version_uuid = ?", versionRow.VersionUuid).One(&responseRow).Error
		dispatch.RespondOK(currentActionRequest.Controller, responseRow)
	case "Versions":
		recipeUUID := currentActionRequest.Str("recipe_uuid", "uuid")
		if row, gerr := svc.Repository.Get(recipeUUID); gerr == nil && row != nil && !dataRecipeProjectAllowed(currentActionRequest, row.ProjectUuid) {
			dispatch.RespondList(currentActionRequest.Controller, []map[string]interface{}{}, 0)
			return
		}
		var recipeRows []map[string]interface{}
		db.From("data_recipe_version").Filter("recipe_uuid = ?", recipeUUID).Sort("id desc").All(&recipeRows)
		dispatch.RespondList(currentActionRequest.Controller, recipeRows, int64(len(recipeRows)))
	case "GetVersion":
		var nextRecipeRow map[string]interface{}
		_ = db.From("data_recipe_version").Filter("version_uuid = ? OR uuid = ?", currentActionRequest.Str("version_uuid", "uuid"), currentActionRequest.Str("version_uuid", "uuid")).One(&nextRecipeRow).Error
		if len(nextRecipeRow) > 0 {
			if row, gerr := svc.Repository.Get(fmt.Sprint(nextRecipeRow["recipe_uuid"])); gerr == nil && row != nil && !dataRecipeProjectAllowed(currentActionRequest, row.ProjectUuid) {
				dispatch.RespondErr(currentActionRequest.Controller, "记录不存在")
				return
			}
		}
		dispatch.RespondOK(currentActionRequest.Controller, nextRecipeRow)
	case "Rollback":
		recipeUUID := currentActionRequest.Str("recipe_uuid")
		verUUID := currentActionRequest.Str("version_uuid")
		verText := strings.TrimSpace(currentActionRequest.Str("version"))
		if recipeUUID == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少 recipe_uuid")
			return
		}
		if verUUID == "" {
			var target map[string]interface{}
			queryValue := db.From("data_recipe_version").Filter("recipe_uuid = ?", recipeUUID)
			if verText != "" {
				queryValue = queryValue.Filter("version = ?", verText)
			} else {
				queryValue = queryValue.Sort("id desc").LimitN(1)
			}
			if err := queryValue.One(&target).Error; err != nil {
				dispatch.RespondErr(currentActionRequest.Controller, "目标版本不存在")
				return
			}
			verUUID = fmt.Sprint(target["version_uuid"])
		}
		targetRow, err := svc.RollbackDefinition(recipeUUID, verUUID, currentActionRequest.ProjectUUID())
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		responseRow := map[string]interface{}{}
		_ = db.From("data_recipe_version").Filter("version_uuid = ?", targetRow.VersionUuid).One(&responseRow).Error
		dispatch.RespondOK(currentActionRequest.Controller, responseRow)
	case "Execute", "ExecuteByNo":
		recipeUUID := currentActionRequest.Str("recipe_uuid", "uuid")
		if currentActionRequest.Action == "ExecuteByNo" {
			recipeNo := currentActionRequest.Str("recipe_no", "recipeNo")
			if recipeNo == "" {
				dispatch.RespondErr(currentActionRequest.Controller, "缺少 recipe_no")
				return
			}
			row, gerr := svc.Repository.GetByNo(recipeNo)
			if gerr != nil || row == nil {
				dispatch.RespondErr(currentActionRequest.Controller, "配方不存在")
				return
			}
			recipeUUID = row.RecipeUuid
		}
		if recipeUUID == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少 recipe_uuid")
			return
		}
		if row, gerr := svc.Repository.Get(recipeUUID); gerr != nil || row == nil {
			dispatch.RespondErr(currentActionRequest.Controller, "配方不存在")
			return
		} else if !dataRecipeProjectAllowed(currentActionRequest, row.ProjectUuid) {
			dispatch.RespondErr(currentActionRequest.Controller, "配方不存在")
			return
		}
		ctx, cancel := context.WithTimeout(context.Background(), recipeschedule.ScheduleRunTimeout)
		defer cancel()
		result, err := svc.Execute(ctx, recipe.ExecuteRequest{
			RecipeUUID:  recipeUUID,
			VersionUUID: currentActionRequest.Str("version_uuid"),
			ProjectUUID: currentActionRequest.ProjectUUID(),
			TriggeredBy: "manual",
			Operator:    currentActionRequest.UserUUID(),
			BatchNo:     currentActionRequest.Str("batch_no"),
		})
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		responseRow := map[string]interface{}{}
		_ = db.From("data_recipe_execution").Filter("execution_uuid = ?", result.Execution.ExecutionUUID).One(&responseRow).Error
		if len(responseRow) == 0 {
			responseRow = map[string]interface{}{
				"execution_uuid": result.Execution.ExecutionUUID,
				"recipe_uuid":    result.Execution.RecipeUUID,
				"status":         result.Execution.Status,
				"total":          result.Execution.Total,
				"succeeded":      result.Execution.Succeeded,
				"failed":         result.Execution.Failed,
				"hash":           result.Execution.Hash,
				"prev_hash":      result.Execution.PrevHash,
			}
		}
		responseRow["results"] = result.Results
		responseRow["success"] = result.Success
		dispatch.RespondOK(currentActionRequest.Controller, responseRow)
	case "Executions":
		recipeUUID := currentActionRequest.Str("recipe_uuid", "uuid")
		if row, gerr := svc.Repository.Get(recipeUUID); gerr == nil && row != nil && !dataRecipeProjectAllowed(currentActionRequest, row.ProjectUuid) {
			dispatch.RespondList(currentActionRequest.Controller, []map[string]interface{}{}, 0)
			return
		}
		var currentRecipeRows []map[string]interface{}
		currentRecipeValue := db.From("data_recipe_execution").Filter("recipe_uuid = ?", recipeUUID).Sort("id desc")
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
		recipeUUID := currentActionRequest.Str("recipe_uuid", "recipeUuid")
		if recipeUUID == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少 recipe_uuid")
			return
		}
		if row, gerr := svc.Repository.Get(recipeUUID); gerr != nil || row == nil {
			dispatch.RespondErr(currentActionRequest.Controller, "配方不存在")
			return
		} else if !dataRecipeProjectAllowed(currentActionRequest, row.ProjectUuid) {
			dispatch.RespondErr(currentActionRequest.Controller, "配方不存在")
			return
		}
		decision := 0
		rawDecision, present := currentActionRequest.Params["decision"]
		if !present {
			rawDecision = currentActionRequest.Params["approved"]
		}
		switch strings.ToLower(strings.TrimSpace(fmt.Sprint(rawDecision))) {
		case "1", "approved", "approve", "true", "pass", "通过":
			decision = recipe.DecisionApproved
		case "2", "rejected", "reject", "false", "驳回":
			decision = recipe.DecisionRejected
		default:
			dispatch.RespondErr(currentActionRequest.Controller, "审批决策非法")
			return
		}
		approvedBy := currentActionRequest.Str("approved_by")
		if approvedBy == "" {
			approvedBy = currentActionRequest.UserUUID()
			if approvedBy == "" {
				approvedBy = currentActionRequest.Str("user_name")
			}
		}
		approvalRow, err := svc.ApproveDefinition(recipeUUID, currentActionRequest.Str("version_uuid"), decision, approvedBy, currentActionRequest.Str("comment"))
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		responseRow := map[string]interface{}{}
		_ = db.From("data_recipe_approval").Filter("approval_uuid = ?", approvalRow.ApprovalUuid).One(&responseRow).Error
		if len(responseRow) == 0 {
			responseRow = map[string]interface{}{
				"approval_uuid": approvalRow.ApprovalUuid,
				"recipe_uuid":   approvalRow.RecipeUuid,
				"decision":      approvalRow.Decision,
			}
		}
		dispatch.RespondOK(currentActionRequest.Controller, responseRow)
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
		projectUUID := currentActionRequest.ProjectUUID()
		if projectUUID == "" {
			projectUUID = currentActionRequest.Str("project_uuid")
		}
		rows, err := svc.ListSchedules(projectUUID, currentActionRequest.Str("recipe_uuid", "uuid"))
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		result := make([]map[string]interface{}, 0, len(rows))
		for _, scheduleRow := range rows {
			rowMap := map[string]interface{}{}
			_ = db.From("data_recipe_schedule").Filter("schedule_uuid = ?", scheduleRow.ScheduleUuid).One(&rowMap).Error
			if len(rowMap) > 0 {
				result = append(result, rowMap)
			}
		}
		dispatch.RespondList(currentActionRequest.Controller, result, int64(len(result)))
	case "AddSchedule", "SaveSchedule", "EditSchedule":
		projectUUID, ok := resolveWriteProject(currentActionRequest, "data_recipe_schedule")
		if !ok {
			return
		}
		recipeUUID := currentActionRequest.Str("recipe_uuid", "recipeUuid")
		scheduleUUID := currentActionRequest.Str("schedule_uuid", "uuid")
		var existing *recipe.Schedule
		if scheduleUUID != "" {
			if existingRow, gerr := svc.Repository.GetSchedule(scheduleUUID); gerr == nil && existingRow != nil {
				if existingRow.ProjectUuid != "" && projectUUID != "" && existingRow.ProjectUuid != projectUUID {
					dispatch.RespondErr(currentActionRequest.Controller, "调度计划不属于当前项目")
					return
				}
				if recipeUUID == "" {
					recipeUUID = existingRow.RecipeUuid
				}
				if projectUUID == "" {
					projectUUID = existingRow.ProjectUuid
				}
				existing = &recipe.Schedule{
					ScheduleUUID:   existingRow.ScheduleUuid,
					RecipeUUID:     existingRow.RecipeUuid,
					ProjectUUID:    existingRow.ProjectUuid,
					Name:           existingRow.Name,
					CronExpression: existingRow.CronExpression,
					BatchNo:        existingRow.BatchNo,
					Enabled:        existingRow.Enabled,
				}
			}
		}
		schedule := recipe.Schedule{
			ScheduleUUID:   scheduleUUID,
			RecipeUUID:     recipeUUID,
			ProjectUUID:    projectUUID,
			Name:           currentActionRequest.Str("name"),
			CronExpression: currentActionRequest.Str("cron_expression", "cron"),
			BatchNo:        currentActionRequest.Str("batch_no"),
			Enabled:        true,
			CreatedBy:      currentActionRequest.UserUUID(),
		}
		if existing != nil {
			schedule.Name = existing.Name
			schedule.CronExpression = existing.CronExpression
			schedule.BatchNo = existing.BatchNo
			schedule.Enabled = existing.Enabled
			overwriteFromRequest(currentActionRequest, "name", &schedule.Name)
			overwriteFromRequest(currentActionRequest, "batch_no", &schedule.BatchNo)
			overwriteFromRequest(currentActionRequest, "cron_expression", &schedule.CronExpression)
			overwriteFromRequest(currentActionRequest, "cron", &schedule.CronExpression)
			if rawEnabled, present := currentActionRequest.Params["enabled"]; present {
				schedule.Enabled = truthyValue(rawEnabled)
			}
		} else if _, present := currentActionRequest.Params["enabled"]; present {
			schedule.Enabled = truthyValue(currentActionRequest.Params["enabled"])
		}
		if schedule.CronExpression == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少 cron_expression")
			return
		}
		row, err := svc.SaveSchedule(&schedule)
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		recipeschedule.RegisterSchedule(row)
		responseRow := map[string]interface{}{}
		_ = db.From("data_recipe_schedule").Filter("schedule_uuid = ?", row.ScheduleUuid).One(&responseRow).Error
		dispatch.RespondOK(currentActionRequest.Controller, responseRow)
	case "DelSchedule", "DeleteSchedule":
		scheduleUUID := currentActionRequest.Str("schedule_uuid", "uuid")
		if scheduleUUID != "" {
			if existingRow, gerr := svc.Repository.GetSchedule(scheduleUUID); gerr == nil && existingRow != nil && !dataRecipeProjectAllowed(currentActionRequest, existingRow.ProjectUuid) {
				dispatch.RespondErr(currentActionRequest.Controller, "调度计划不存在")
				return
			}
		}
		if err := svc.DeleteSchedule(scheduleUUID); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		recipeschedule.RemoveSchedule(scheduleUUID)
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"schedule_uuid": scheduleUUID})
	case "RunSchedule", "ExecuteSchedule":
		scheduleUUID := currentActionRequest.Str("schedule_uuid", "uuid")
		if scheduleUUID == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少 schedule_uuid")
			return
		}
		if existingRow, gerr := svc.Repository.GetSchedule(scheduleUUID); gerr != nil || existingRow == nil {
			dispatch.RespondErr(currentActionRequest.Controller, "调度计划不存在")
			return
		} else if !dataRecipeProjectAllowed(currentActionRequest, existingRow.ProjectUuid) {
			dispatch.RespondErr(currentActionRequest.Controller, "调度计划不存在")
			return
		}
		result, err := recipeschedule.RunScheduleNow(scheduleUUID)
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"execution": result.Execution, "results": result.Results, "success": result.Success})
	default:
		handleGenericAction(currentActionRequest)
	}
}

// dataRecipeProjectAllowed 校验当前请求项目是否允许访问指定项目的数据（空项目视为全局/未隔离）。
func dataRecipeProjectAllowed(currentActionRequest *dispatch.Request, targetProject string) bool {
	requestProject := strings.TrimSpace(currentActionRequest.ProjectUUID())
	if requestProject == "" || strings.TrimSpace(targetProject) == "" {
		return true
	}
	return requestProject == strings.TrimSpace(targetProject)
}

// recipeFromDBRowRecipe 从仓储模型恢复配方定义（含草稿 items）。
func recipeFromDBRowRecipe(row *models.DataRecipe) recipe.Definition {
	definition := recipe.Definition{
		RecipeUUID:      row.RecipeUuid,
		RecipeNo:        row.RecipeNo,
		ProjectUUID:     row.ProjectUuid,
		Name:            row.Name,
		Description:     row.Description,
		RequireApproval: row.RequireApproval,
	}
	if strings.TrimSpace(row.DraftJson) != "" {
		_ = json.Unmarshal([]byte(row.DraftJson), &definition)
		definition.RecipeUUID = row.RecipeUuid
		definition.ProjectUUID = row.ProjectUuid
		if definition.Name == "" {
			definition.Name = row.Name
		}
		if definition.RecipeNo == "" {
			definition.RecipeNo = row.RecipeNo
		}
	}
	return definition
}

// recipeItemsFromRequest 从请求参数解析配方明细（支持 items/items_json 数组或 JSON 字符串）。
func recipeItemsFromRequest(currentActionRequest *dispatch.Request) ([]recipe.Item, bool, error) {
	var candidates []interface{}
	for _, key := range []string{"items", "items_json", "itemsJson"} {
		if value, ok := currentActionRequest.Params[key]; ok && value != nil {
			candidates = append(candidates, value)
		}
	}
	if len(candidates) == 0 {
		return nil, false, nil
	}
	for _, candidate := range candidates {
		switch typed := candidate.(type) {
		case string:
			if strings.TrimSpace(typed) == "" {
				continue
			}
			var items []recipe.Item
			if err := json.Unmarshal([]byte(typed), &items); err != nil {
				return nil, true, fmt.Errorf("配方明细解析失败: %v", err)
			}
			return items, true, nil
		default:
			payload, err := json.Marshal(typed)
			if err != nil {
				return nil, true, err
			}
			var items []recipe.Item
			if err := json.Unmarshal(payload, &items); err != nil {
				return nil, true, fmt.Errorf("配方明细解析失败: %v", err)
			}
			return items, true, nil
		}
	}
	return nil, false, nil
}

func truthyValue(raw interface{}) bool {
	switch typed := raw.(type) {
	case bool:
		return typed
	case string:
		switch strings.ToLower(strings.TrimSpace(typed)) {
		case "", "0", "false", "no", "off":
			return false
		default:
			return true
		}
	default:
		return int64Of(raw) != 0
	}
}

func overwriteFromRequest(currentActionRequest *dispatch.Request, key string, target *string) {
	if value, ok := currentActionRequest.Params[key]; ok && value != nil {
		text := strings.TrimSpace(fmt.Sprint(value))
		if text != "" {
			*target = text
		}
	}
}

// customReportSaveEvent 事件保存公共实现：校验模板归属、Cron/时区/输出格式，保存后热更新调度。
func customReportSaveEvent(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	if db == nil {
		dispatch.RespondErr(currentActionRequest.Controller, "数据库未初始化")
		return
	}
	projectUUID, ok := resolveWriteProject(currentActionRequest, "custom_report_event")
	if !ok {
		return
	}
	eventUUID := strings.TrimSpace(currentActionRequest.Str("uuid", "event_uuid", "eventUuid"))
	var existing map[string]interface{}
	isUpdate := false
	if eventUUID != "" {
		if row, loaded := customReportLoadRow(currentActionRequest, "custom_report_event", eventUUID); loaded {
			if !customReportRowAccessAllowed(currentActionRequest, row) {
				dispatch.RespondErr(currentActionRequest.Controller, "事件不存在")
				return
			}
			existing = row
			isUpdate = true
			if projectUUID == "" {
				projectUUID = fmt.Sprint(row["project_uuid"])
			} else if existingProject := strings.TrimSpace(fmt.Sprint(row["project_uuid"])); existingProject != "" && existingProject != projectUUID {
				dispatch.RespondErr(currentActionRequest.Controller, "事件不属于当前项目")
				return
			}
		}
	}
	if currentActionRequest.Action == "EventEdit" || currentActionRequest.Action == "EventUpdate" {
		if !isUpdate {
			dispatch.RespondErr(currentActionRequest.Controller, "事件不存在")
			return
		}
	}
	if !isUpdate {
		if eventUUID == "" {
			eventUUID = newUUID()
		}
		if projectUUID == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少项目ID")
			return
		}
	}
	row := sanitizeRow(currentActionRequest, "custom_report_event", currentActionRequest.Params, false)
	if existing != nil {
		// 更新时未提交字段沿用旧值
		merged := map[string]interface{}{}
		for k, v := range existing {
			merged[k] = v
		}
		for k, v := range row {
			merged[k] = v
		}
		row = merged
	}
	row["uuid"] = eventUUID
	if projectUUID != "" {
		row["project_uuid"] = projectUUID
	}
	if strings.TrimSpace(fmt.Sprint(row["template_uuid"])) == "" || fmt.Sprint(row["template_uuid"]) == "<nil>" {
		dispatch.RespondErr(currentActionRequest.Controller, "缺少 template_uuid")
		return
	}
	tplUUID := strings.TrimSpace(fmt.Sprint(row["template_uuid"]))
	tpl, tplOK := customReportLoadRow(currentActionRequest, "custom_report_template", tplUUID)
	if !tplOK {
		dispatch.RespondErr(currentActionRequest.Controller, "报表模板不存在")
		return
	}
	tplProject := strings.TrimSpace(fmt.Sprint(tpl["project_uuid"]))
	if projectUUID != "" && tplProject != "" && tplProject != projectUUID {
		dispatch.RespondErr(currentActionRequest.Controller, "模板不属于当前项目")
		return
	}
	if strings.TrimSpace(fmt.Sprint(row["name"])) == "" || fmt.Sprint(row["name"]) == "<nil>" {
		dispatch.RespondErr(currentActionRequest.Controller, "缺少事件名称")
		return
	}
	if strings.TrimSpace(fmt.Sprint(row["event_type"])) == "" || fmt.Sprint(row["event_type"]) == "<nil>" {
		row["event_type"] = "cron"
	}
	if _, present := row["enabled"]; !present || row["enabled"] == nil {
		row["enabled"] = 1
	}
	if owner := currentActionRequest.UserUUID(); owner != "" {
		if _, hasOwner := row["owner_uuid"]; !hasOwner || row["owner_uuid"] == nil || fmt.Sprint(row["owner_uuid"]) == "" {
			row["owner_uuid"] = owner
		}
	}
	evModel := customReportEventFromRow(row)
	if err := reporting.ValidateEvent(evModel); err != nil {
		dispatch.RespondErr(currentActionRequest.Controller, err.Error())
		return
	}
	now := time.Now()
	if _, hasCreated := row["created_at"]; !hasCreated || row["created_at"] == nil {
		row["created_at"] = now
	}
	row["updated_at"] = now
	delete(row, "id")
	var saveErr error
	if isUpdate {
		saveErr = db.From("custom_report_event").Filter("uuid = ?", eventUUID).Modify(row).Error
	} else {
		saveErr = db.From("custom_report_event").Insert(row).Error
	}
	if saveErr != nil {
		dispatch.RespondErr(currentActionRequest.Controller, saveErr.Error())
		return
	}
	if evModel.Enabled {
		reporting.UpdateEvent(evModel)
	} else {
		reporting.RemoveEvent(eventUUID)
	}
	responseRow := map[string]interface{}{}
	_ = db.From("custom_report_event").Filter("uuid = ?", eventUUID).One(&responseRow).Error
	dispatch.RespondOK(currentActionRequest.Controller, responseRow)
}

// customReportExecuteReport 立即执行报表公共实现：调用共享运行时真实执行并落盘。
func customReportExecuteReport(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	tplUUID := currentActionRequest.Str("template_uuid", "templateUuid", "uuid")
	if tplUUID == "" {
		dispatch.RespondErr(currentActionRequest.Controller, "缺少 template_uuid")
		return
	}
	var tpl map[string]interface{}
	if err := db.From("custom_report_template").Filter("uuid = ?", tplUUID).One(&tpl).Error; err != nil || !customReportRowAccessAllowed(currentActionRequest, tpl) {
		dispatch.RespondErr(currentActionRequest.Controller, "模板不存在")
		return
	}
	format := strings.TrimSpace(currentActionRequest.Str("output_format", "format"))
	if format == "" {
		format = "csv"
	}
	paramsText := currentActionRequest.Str("parameters", "config")
	if strings.TrimSpace(paramsText) == "" {
		paramsText = "{}"
	}
	eventUUID := currentActionRequest.Str("event_uuid", "eventUuid")
	if eventUUID != "" {
		row, ok := customReportLoadRow(currentActionRequest, "custom_report_event", eventUUID)
		if !ok || !customReportRowAccessAllowed(currentActionRequest, row) {
			dispatch.RespondErr(currentActionRequest.Controller, "事件不存在")
			return
		}
	}
	version := currentActionRequest.Str("version")
	run, resultRows, err := reporting.ExecuteReport(tplUUID, version, format, paramsText, "manual", currentActionRequest.UserUUID(), eventUUID)
	if err != nil {
		dispatch.RespondErr(currentActionRequest.Controller, err.Error())
		return
	}
	columns := []string{}
	if len(resultRows) > 0 {
		for col := range resultRows[0] {
			columns = append(columns, col)
		}
		sort.Strings(columns)
	}
	responseRun := map[string]interface{}{}
	_ = db.From("custom_report_run").Filter("uuid = ?", run.Uuid).One(&responseRun).Error
	dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"run": responseRun, "rows": resultRows, "columns": columns, "template": tpl})
}

// customReportLoadRow 按条件加载子资源行。
func customReportLoadRow(currentActionRequest *dispatch.Request, table, uuid string) (map[string]interface{}, bool) {
	if strings.TrimSpace(uuid) == "" {
		return nil, false
	}
	row := map[string]interface{}{}
	if err := currentActionRequest.DB().From(table).Filter("uuid = ?", strings.TrimSpace(uuid)).One(&row).Error; err != nil || len(row) == 0 {
		return nil, false
	}
	return row, true
}

// customReportRowAccessAllowed 按请求项目与管理员角色判定跨项目访问。
func customReportRowAccessAllowed(currentActionRequest *dispatch.Request, row map[string]interface{}) bool {
	if len(row) == 0 {
		return false
	}
	cl := currentClaims(currentActionRequest)
	if cl != nil && cl.Admin {
		return true
	}
	reqProject := strings.TrimSpace(currentActionRequest.ProjectUUID())
	if reqProject == "" {
		return false
	}
	target := ""
	if row["project_uuid"] != nil {
		target = strings.TrimSpace(fmt.Sprint(row["project_uuid"]))
	}
	return target == "" || target == reqProject
}

// customReportProjectScope 返回项目过滤作用域：管理员允许跨项目（空串），普通用户必须带项目。
func customReportProjectScope(currentActionRequest *dispatch.Request) string {
	cl := currentClaims(currentActionRequest)
	if cl != nil && cl.Admin {
		return ""
	}
	return strings.TrimSpace(currentActionRequest.ProjectUUID())
}

// customReportEventFromRow 将数据库/请求行映射为事件模型。
func customReportEventFromRow(row map[string]interface{}) *models.CustomReportEvent {
	text := func(key string) string {
		if raw, ok := row[key]; ok && raw != nil {
			textValue := strings.TrimSpace(fmt.Sprint(raw))
			if textValue != "<nil>" {
				return textValue
			}
		}
		return ""
	}
	enabled := true
	if raw, present := row["enabled"]; present && raw != nil {
		enabled = truthyValue(raw)
	}
	return &models.CustomReportEvent{
		Uuid:             text("uuid"),
		ProjectUuid:      text("project_uuid"),
		OwnerUuid:        text("owner_uuid"),
		TemplateUuid:     text("template_uuid"),
		Name:             text("name"),
		EventType:        text("event_type"),
		CronExpression:   text("cron_expression"),
		TimeZone:         text("time_zone"),
		IntervalSeconds:  int(int64Of(row["interval_seconds"])),
		Enabled:          enabled,
		PublishedVersion: int(int64Of(row["published_version"])),
		OutputFormats:    text("output_formats"),
		Recipients:       text("recipients"),
		Config:           text("config"),
	}
}

func init() {
	dispatch.RegisterHandler("CustomReport", handleCustomReport)
	dispatch.RegisterHandler("DataRecipe", handleDataRecipe)
}
