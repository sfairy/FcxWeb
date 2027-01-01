package handlers

import (
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"path/filepath"
	"sort"
	"strconv"
	"strings"
	"time"

	dispatch "fcxweb/backend/internal/controllers/dispatch"
)

func parseTimeParam(currentActionRequest *dispatch.Request, keys ...string) time.Time {
	paramValue := currentActionRequest.Str(keys...)
	if paramValue == "" {
		return time.Time{}
	}
	for _, layout := range []string{time.RFC3339, "2006-01-02 15:04:05", "2006-01-02T15:04:05", "2006-01-02"} {
		if timestamp, err := time.ParseInLocation(layout, paramValue, time.Local); err == nil {
			return timestamp
		}
	}
	return time.Time{}
}

func timeRange(currentActionRequest *dispatch.Request) (time.Time, time.Time) {
	start := parseTimeParam(currentActionRequest, "start_time", "startTime", "start", "begin_time")
	end := parseTimeParam(currentActionRequest, "end_time", "endTime", "end")
	if end.IsZero() {
		end = time.Now()
	}
	if start.IsZero() {
		start = end.Add(-24 * time.Hour)
	}
	return start, end
}

func reportRows(currentActionRequest *dispatch.Request) []map[string]interface{} {
	db := currentActionRequest.DB()
	start, end := timeRange(currentActionRequest)
	table := "devices_history_data_list"
	timeCol := "record_time"
	if currentActionRequest.Str("report_type", "type") == "alarm" {
		table = "devices_alarm_list"
		timeCol = "happen_time"
	}
	reportValue := db.From(table).Filter(timeCol+" BETWEEN ? AND ?", start, end)
	if currentActionRequest.Str("device_uuid", "deviceUuid") != "" {
		reportValue = reportValue.Filter("device_uuid = ?", currentActionRequest.Str("device_uuid", "deviceUuid"))
	}
	if currentActionRequest.Str("data_uuid", "dataUuid") != "" {
		reportValue = reportValue.Filter("data_uuid = ?", currentActionRequest.Str("data_uuid", "dataUuid"))
	}
	if currentActionRequest.ProjectUUID() != "" && hasColumn(db, table, "project_uuid") {
		reportValue = reportValue.Filter("project_uuid = ?", currentActionRequest.ProjectUUID())
	}
	var currentReportRows []map[string]interface{}
	reportValue.Sort(timeCol + " asc").LimitN(5000).All(&currentReportRows)
	return currentReportRows
}

func parseReportTime(rawFieldValue interface{}) time.Time {
	text := fmt.Sprint(rawFieldValue)
	for _, layout := range []string{time.RFC3339, "2006-01-02 15:04:05.999999999-07:00", "2006-01-02 15:04:05", "2006-01-02T15:04:05Z07:00"} {
		if timestamp, err := time.ParseInLocation(layout, text, time.Local); err == nil {
			return timestamp
		}
	}
	return time.Time{}
}

func parseReportValue(rawFieldValue interface{}) float64 {
	switch reportValue := rawFieldValue.(type) {
	case float64:
		return reportValue
	case int64:
		return float64(reportValue)
	case int:
		return float64(reportValue)
	case string:
		number, _ := strconv.ParseFloat(reportValue, 64)
		return number
	default:
		currentNumber, _ := strconv.ParseFloat(fmt.Sprint(rawFieldValue), 64)
		return currentNumber
	}
}

func aggregateReportRows(queryRows []map[string]interface{}, period string) []map[string]interface{} {
	type agg struct {
		count        int
		sum, min, mx float64
		label        string
		first        time.Time
	}
	groups := map[string]*agg{}
	order := []string{}
	for _, reportRow := range queryRows {
		ts := parseReportTime(reportRow["record_time"])
		if ts.IsZero() {
			ts = parseReportTime(reportRow["happen_time"])
		}
		if ts.IsZero() {
			ts = parseReportTime(reportRow["created_at"])
		}
		label := ts.Format("2006-01-02 15:00")
		switch period {
		case "hour":
			label = ts.Format("2006-01-02 15:00")
		case "day":
			label = ts.Format("2006-01-02")
		case "week":
			booleanFlag, currentBooleanFlag := ts.ISOWeek()
			label = fmt.Sprintf("%d-W%02d", booleanFlag, currentBooleanFlag)
		case "month":
			label = ts.Format("2006-01")
		case "year":
			label = ts.Format("2006")
		}
		reportItem := groups[label]
		reportValue := parseReportValue(reportRow["data_value"])
		if reportItem == nil {
			reportItem = &agg{label: label, min: reportValue, mx: reportValue, first: ts}
			groups[label] = reportItem
			order = append(order, label)
		}
		reportItem.count++
		reportItem.sum += reportValue
		if reportValue < reportItem.min {
			reportItem.min = reportValue
		}
		if reportValue > reportItem.mx {
			reportItem.mx = reportValue
		}
	}
	sort.Slice(order, func(i, count int) bool {
		return groups[order[i]].first.Before(groups[order[count]].first)
	})
	out := []map[string]interface{}{}
	for _, currentReportValue := range order {
		currentReportItem := groups[currentReportValue]
		avg := 0.0
		if currentReportItem.count > 0 {
			avg = currentReportItem.sum / float64(currentReportItem.count)
		}
		out = append(out, map[string]interface{}{
			"time": currentReportItem.label, "count": currentReportItem.count, "sum": currentReportItem.sum, "avg": avg, "min": currentReportItem.min, "max": currentReportItem.mx,
		})
	}
	return out
}

func handleReport(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	switch currentActionRequest.Action {
	case "GetHistoryDataReport", "GetDataHistoryReport", "HistoryDataReport", "QueryHistoryData":
		currentReportRows := reportRows(currentActionRequest)
		dispatch.RespondList(currentActionRequest.Controller, currentReportRows, int64(len(currentReportRows)))
	case "GetAlarmDataReport", "AlarmDataReport":
		currentActionRequest.Params["report_type"] = "alarm"
		previousReportRows := reportRows(currentActionRequest)
		dispatch.RespondList(currentActionRequest.Controller, previousReportRows, int64(len(previousReportRows)))
	case "GetVideoAlarmHistoryList":
		var nextReportRows []map[string]interface{}
		reportValue := db.From("video_alarm_records").Filter("deleted_at IS NULL")
		if currentActionRequest.Str("project_uuid", "projectUuid") != "" || currentActionRequest.ProjectUUID() != "" {
			pu := currentActionRequest.ProjectUUID()
			if hasColumn(db, "video_alarm_records", "project_uuid") && pu != "" {
				reportValue = reportValue.Filter("project_uuid = ?", pu)
			}
		}
		reportValue.Sort("id desc").LimitN(500).All(&nextReportRows)
		dispatch.RespondList(currentActionRequest.Controller, nextReportRows, int64(len(nextReportRows)))
	case "GetDataDifferenceReport", "DataDifferenceReport", "GetDataDifference":
		selectedReportRows := reportRows(currentActionRequest)
		agg := aggregateReportRows(selectedReportRows, currentActionRequest.Str("period"))
		dispatch.RespondList(currentActionRequest.Controller, agg, int64(len(agg)))
	case "GetHistoryHourReport", "GetHistoryDayReport", "GetHistoryWeeklyReport", "GetHistoryMonthReport", "GetHistoryYearReport", "GetHistoryDataReportByTime":
		parsedReportRows := reportRows(currentActionRequest)
		period := "hour"
		switch {
		case strings.Contains(currentActionRequest.Action, "Day"):
			period = "day"
		case strings.Contains(currentActionRequest.Action, "Weekly"):
			period = "week"
		case strings.Contains(currentActionRequest.Action, "Month"):
			period = "month"
		case strings.Contains(currentActionRequest.Action, "Year"):
			period = "year"
		}
		if currentReportValue := currentActionRequest.Str("period"); currentReportValue != "" {
			period = currentReportValue
		}
		agg := aggregateReportRows(parsedReportRows, period)
		dispatch.RespondList(currentActionRequest.Controller, agg, int64(len(agg)))
	case "GetDiyReport", "DiyReport", "DiyReportData":
		resolvedReportRows := reportRows(currentActionRequest)
		dispatch.RespondList(currentActionRequest.Controller, resolvedReportRows, int64(len(resolvedReportRows)))
	case "SaveReportQueryScheme", "SaveQueryScheme", "AddReportQueryScheme":
		reportRow := sanitizeRow(currentActionRequest, "report_query_scheme", currentActionRequest.Params, true)
		reportRow["uuid"] = newUUID()
		reportRow["project_uuid"] = currentActionRequest.ProjectUUID()
		reportRow["user_uuid"] = currentActionRequest.UserUUID()
		reportRow["created_at"] = time.Now()
		reportRow["updated_at"] = time.Now()
		_ = db.From("report_query_scheme").Insert(reportRow).Error
		dispatch.RespondOK(currentActionRequest.Controller, reportRow)
	case "UpdateReportQueryScheme", "EditReportQueryScheme":
		replaceOrCreateByUUID(currentActionRequest, "report_query_scheme", "uuid")
	case "DeleteReportQueryScheme", "DelReportQueryScheme":
		deleteByUUID(currentActionRequest, "report_query_scheme", "uuid")
	case "GetReportQuerySchemeList", "ReportQuerySchemeList", "QuerySchemeList":
		listTable(currentActionRequest, "report_query_scheme", map[string]interface{}{"user_uuid": currentActionRequest.UserUUID()})
	case "ExportReport", "Export":
		candidateReportRows := reportRows(currentActionRequest)
		dir := "upload/report"
		_ = os.MkdirAll(dir, 0o755)
		reportName := fmt.Sprintf("report_%d.json", time.Now().Unix())
		path := filepath.Join(dir, reportName)
		_ = writeJSONFile(path, candidateReportRows)
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"file": path, "rows": len(candidateReportRows)})
	default:
		handleGenericAction(currentActionRequest)
	}
}

func handleReportTemplete(currentActionRequest *dispatch.Request) {
	switch currentActionRequest.Action {
	case "Add", "AddReportTemplete", "Save", "SaveReportTemplete":
		replaceOrCreateByUUID(currentActionRequest, "report_templete", "uuid")
	case "Edit", "EditReportTemplete":
		replaceOrCreateByUUID(currentActionRequest, "report_templete", "uuid")
	case "Del", "DelReportTemplete":
		deleteByUUID(currentActionRequest, "report_templete", "uuid")
	case "Get", "GetReportTemplete":
		getTable(currentActionRequest, "report_templete")
	case "HandExport":
		uuid := currentActionRequest.Str("uuid", "template_uuid")
		var templeteRow map[string]interface{}
		_ = currentActionRequest.DB().From("report_templete").Filter("uuid = ?", uuid).One(&templeteRow).Error
		if len(templeteRow) == 0 {
			dispatch.RespondErr(currentActionRequest.Controller, "报表模板不存在")
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, templeteRow)
	default:
		listTable(currentActionRequest, "report_templete", nil)
	}
}

func handleSQLReportTemplete(currentActionRequest *dispatch.Request) {
	switch currentActionRequest.Action {
	case "Add", "AddSQLReportTemplete", "AddSqlReportTemplete":
		replaceOrCreateByUUID(currentActionRequest, "sql_report_templete", "uuid")
	case "Edit", "EditSQLReportTemplete", "EditSqlReportTemplete":
		replaceOrCreateByUUID(currentActionRequest, "sql_report_templete", "uuid")
	case "Del", "DelSQLReportTemplete", "DelSqlReportTemplete":
		deleteByUUID(currentActionRequest, "sql_report_templete", "uuid")
	case "Get", "GetSQLReportTemplete":
		getTable(currentActionRequest, "sql_report_templete")
	case "Run", "Execute", "Query":
		sqlText := strings.TrimSpace(currentActionRequest.Str("sql_script", "sql", "content"))
		if sqlText == "" {
			uuid := currentActionRequest.Str("uuid")
			var tpl map[string]interface{}
			_ = currentActionRequest.DB().From("sql_report_templete").Filter("uuid = ?", uuid).One(&tpl).Error
			sqlText = strings.TrimSpace(fmt.Sprint(tpl["sql_script"]))
		}
		up := strings.ToUpper(sqlText)
		if sqlText == "" || !(strings.HasPrefix(up, "SELECT") || strings.HasPrefix(up, "WITH") || strings.HasPrefix(up, "PRAGMA")) {
			dispatch.RespondErr(currentActionRequest.Controller, "仅允许执行 SELECT 查询")
			return
		}
		var templeteRows []map[string]interface{}
		if err := currentActionRequest.DB().RawQuery(sqlText).Read(&templeteRows).Error; err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		dispatch.RespondList(currentActionRequest.Controller, templeteRows, int64(len(templeteRows)))
	case "UploadTemplete", "UploadTemplate":
		uploadFileToDir(currentActionRequest, "sqlReport")
	case "HandExport":
		uuid := currentActionRequest.Str("uuid", "template_uuid")
		var templeteRow map[string]interface{}
		_ = currentActionRequest.DB().From("sql_report_templete").Filter("uuid = ?", uuid).One(&templeteRow).Error
		if len(templeteRow) == 0 {
			dispatch.RespondErr(currentActionRequest.Controller, "SQL 报表模板不存在")
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, templeteRow)
	default:
		listTable(currentActionRequest, "sql_report_templete", nil)
	}
}

func handleJournal(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	switch currentActionRequest.Action {
	case "GetJournal", "JournalList", "List":
		listTable(currentActionRequest, "system_journal", nil)
	case "RuntimeLogs", "RuntimeLogList", "GetRuntimeLogs":
		listTable(currentActionRequest, "runtime_log_event", nil)
	case "RuntimeLogModules", "RuntimeModules":
		type moduleCount struct {
			Module string `json:"module"`
			Count  int64  `json:"count"`
		}
		mods := []moduleCount{}
		journalRows, err := db.From("runtime_log_event").Columns("module, COUNT(*) as count").Filter("deleted_at IS NULL").GroupBy("module").Cursor()
		if err == nil {
			defer journalRows.Close()
			for journalRows.Next() {
				var mc moduleCount
				if journalRows.Read(&mc.Module, &mc.Count) == nil {
					mods = append(mods, mc)
				}
			}
		}
		if len(mods) == 0 {
			mods = append(mods, moduleCount{Module: "system", Count: 1})
		}
		// 原契约：{"code":0,"modules":[{"module":"...","count":n}]}
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": 0, "modules": mods})
	case "ResolveRuntimeLog", "Resolve":
		uuid := currentActionRequest.Str("uuid", "id")
		journalResult := db.From("runtime_log_event").Filter("fingerprint = ? OR event_code = ?", uuid, uuid).Modify(map[string]interface{}{
			"status": "resolved", "resolved_at": time.Now(),
		})
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"resolved": journalResult.RowsAffected})
	case "ClearRuntimeLogs", "Clear":
		currentJournalResult := db.From("runtime_log_event").Filter("status = ?", "resolved").Change("deleted_at", time.Now())
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"cleared": currentJournalResult.RowsAffected})
	case "GetLogConfig", "GetRuntimeLogConfig":
		cfg := readJSONFile(filepath.Join("conf", "runtime_log.json"), map[string]interface{}{})
		levels := []interface{}{}
		if mapping, ok := cfg.(map[string]interface{}); ok {
			if journalList, operationOK := mapping["levels"].([]interface{}); operationOK {
				levels = journalList
			}
		}
		// 原契约：{"code":0,"levels":[...],"supportedLevels":[...]}
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
			"code": 0, "levels": levels,
			"supportedLevels": []string{"ERROR", "WARNING", "INFO", "DEBUG"},
		})
	case "SaveLogConfig", "SetRuntimeLogConfig":
		body := map[string]interface{}{}
		_ = json.Unmarshal(currentActionRequest.Controller.Ctx.Input.RequestBody, &body)
		if len(body) == 0 {
			body = currentActionRequest.Params
		}
		if err := writeJSONFile(filepath.Join("conf", "runtime_log.json"), body); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, body)
	case "AddRuntimeLog", "ReportRuntimeLog":
		now := time.Now()
		journalRow := map[string]interface{}{
			"fingerprint": fmt.Sprint(currentActionRequest.Str("fingerprint")), "level": currentActionRequest.Str("level"), "module": currentActionRequest.Str("module"),
			"event_code": currentActionRequest.Str("event_code"), "message": currentActionRequest.Str("message"), "project_uuid": currentActionRequest.ProjectUUID(),
			"first_seen_at": now, "last_seen_at": now, "occurrence_count": 1, "status": "open",
			"created_at": now, "updated_at": now,
		}
		if journalRow["fingerprint"] == "" {
			journalRow["fingerprint"] = newUUID()
		}
		_ = db.From("runtime_log_event").Insert(journalRow).Error
		dispatch.RespondOK(currentActionRequest.Controller, journalRow)
	default:
		handleGenericAction(currentActionRequest)
	}
}

func init() {
	dispatch.RegisterHandler("Report", handleReport)
	dispatch.RegisterHandler("ReportTemplete", handleReportTemplete)
	dispatch.RegisterHandler("SQLReportTemplete", handleSQLReportTemplete)
	dispatch.RegisterHandler("FcxWebJournal", handleJournal)
}
