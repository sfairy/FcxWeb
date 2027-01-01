package handlers

import (
	"archive/zip"
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"strings"

	dispatch "fcxweb/backend/internal/controllers/dispatch"
)

func handleProject(currentActionRequest *dispatch.Request) {
	switch currentActionRequest.Action {
	case "ProjectList":
		projectRows := make([]map[string]interface{}, 0)
		projectValue := currentActionRequest.DB().From("project_lists")
		if hasColumn(currentActionRequest.DB(), "project_lists", "deleted_at") {
			projectValue = projectValue.Filter("deleted_at IS NULL")
		}
		_ = projectValue.Sort("id ASC").All(&projectRows).Error
		out := make([]map[string]interface{}, 0, len(projectRows))
		for _, projectRow := range projectRows {
			uuid := fmt.Sprint(projectRow["uuid"])
			devCount := int64(0)
			appCount := int64(0)
			if hasColumn(currentActionRequest.DB(), "monitor_list", "project_uuid") {
				currentActionRequest.DB().From("monitor_list").Filter("project_uuid = ? AND deleted_at IS NULL", uuid).Total(&devCount)
			}
			if hasColumn(currentActionRequest.DB(), "display_models", "project_uuid") {
				currentActionRequest.DB().From("display_models").Filter("project_uuid = ? AND deleted_at IS NULL", uuid).Total(&appCount)
			}
			out = append(out, map[string]interface{}{"ProjectInfo": projectRow, "DeviceCount": devCount, "DeviceOffCount": 0, "AppCount": appCount})
		}
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": 0, "list": out, "msg": "成功"})
	case "ProjectAdd":
		createTable(currentActionRequest, "project_lists")
	case "ProjectEdit":
		updateTable(currentActionRequest, "project_lists")
	case "ProjectDel":
		deleteTable(currentActionRequest, "project_lists")
	case "ExportProject":
		exportProjectZip(currentActionRequest)
	case "ImportProject":
		importProjectZip(currentActionRequest)
	default:
		handleGenericAction(currentActionRequest)
	}
}

func exportProjectZip(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	puid := currentActionRequest.Str("uuid", "project_uuid", "projectUuid", "id")
	if db == nil || puid == "" {
		dispatch.RespondErr(currentActionRequest.Controller, "缺少项目标识")
		return
	}
	var payloadBytes bytes.Buffer
	zw := zip.NewWriter(&payloadBytes)
	tables := []string{"project_lists", "project_menu_config", "project_user", "project_video_list", "monitor_list", "devices_model", "devices_support_list", "custom_data", "alarm_trigger", "alarm_notice", "report_query_scheme", "report_templete", "sql_report_templete", "task_plan_list", "fcxweb_script", "data_recipe", "flow_definition", "display_models", "system_data_templete", "system_data_interface"}
	for _, zipValue := range tables {
		if !hasColumn(db, zipValue, "id") {
			continue
		}
		zipRows := make([]map[string]interface{}, 0)
		currentZipValue := db.From(zipValue)
		if hasColumn(db, zipValue, "project_uuid") {
			currentZipValue = currentZipValue.Filter("project_uuid = ?", puid)
		} else if zipValue == "project_lists" {
			currentZipValue = currentZipValue.Filter("uuid = ?", puid)
		} else {
			continue
		}
		if hasColumn(db, zipValue, "deleted_at") {
			currentZipValue = currentZipValue.Filter("deleted_at IS NULL")
		}
		_ = currentZipValue.All(&zipRows).Error
		previousZipValue, _ := zw.Create(zipValue + ".json")
		payload, _ := json.MarshalIndent(zipRows, "", "  ")
		_, _ = previousZipValue.Write(payload)
	}
	_ = zw.Close()
	currentActionRequest.Controller.Ctx.Output.Header("Content-Type", "application/zip")
	currentActionRequest.Controller.Ctx.Output.Header("Content-Disposition", `attachment; filename="project_`+puid+`.zip"`)
	_, _ = currentActionRequest.Controller.Ctx.ResponseWriter.Write(payloadBytes.Bytes())
	currentActionRequest.Controller.Ctx.ResponseWriter.Started = true
}

func importProjectZip(currentActionRequest *dispatch.Request) {
	file, header, err := currentActionRequest.Controller.GetFile("file")
	if err != nil {
		dispatch.RespondErr(currentActionRequest.Controller, "未找到项目包文件")
		return
	}
	defer file.Close()
	scratchValue, err := os.CreateTemp("", "fcxweb-project-*.zip")
	if err != nil {
		dispatch.RespondErr(currentActionRequest.Controller, err.Error())
		return
	}
	defer os.Remove(scratchValue.Name())
	_, _ = io.Copy(scratchValue, file)
	zipInfo, _ := scratchValue.Stat()
	_, _ = scratchValue.Seek(0, io.SeekStart)
	zr, err := zip.NewReader(scratchValue, zipInfo.Size())
	if err != nil {
		dispatch.RespondErr(currentActionRequest.Controller, "项目包格式非法: "+err.Error())
		return
	}
	db := currentActionRequest.DB()
	imported := 0
	for _, zipValue := range zr.File {
		if !strings.HasSuffix(zipValue.Name, ".json") {
			continue
		}
		table := strings.TrimSuffix(filepath.Base(zipValue.Name), ".json")
		if !hasColumn(db, table, "id") {
			continue
		}
		rc, err := zipValue.Open()
		if err != nil {
			continue
		}
		var zipRows []map[string]interface{}
		err = json.NewDecoder(rc).Decode(&zipRows)
		rc.Close()
		if err != nil {
			continue
		}
		for _, zipRow := range zipRows {
			delete(zipRow, "id")
			if hasColumn(db, table, "uuid") {
				zipRow["uuid"] = newUUID()
			}
			if hasColumn(db, table, "deleted_at") {
				zipRow["deleted_at"] = nil
			}
			_ = db.From(table).Insert(zipRow).Error
			imported++
		}
	}
	dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"imported": imported, "file": header.Filename})
}

func init() {
	dispatch.RegisterHandler("Project", handleProject)
}
