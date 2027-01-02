package handlers

import (
	"encoding/json"
	"fmt"
	"net"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"time"

	dispatch "fcxweb/backend/internal/controllers/dispatch"
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/protocol"
	"fcxweb/backend/internal/protocol/common"
	"fcxweb/backend/internal/service"
	"fcxweb/backend/internal/task/syncdata"
)

func handleDeviceLibrary(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	switch currentActionRequest.Action {
	case "GetSupportDeviceType":
		libraryRows := make([]map[string]interface{}, 0)
		libraryValue := db.From("devices_support_list")
		if hasColumn(db, "devices_support_list", "deleted_at") {
			libraryValue = libraryValue.Filter("deleted_at IS NULL")
		}
		_ = libraryValue.Sort("id ASC").All(&libraryRows).Error
		// 原契约：{"list":[...]} 无 code/msg 包装
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"list": libraryRows})
	case "MonitorTree":
		currentLibraryRows := make([]map[string]interface{}, 0)
		_ = db.From("monitor_list").Filter("deleted_at IS NULL").Sort("id ASC").All(&currentLibraryRows).Error
		dispatch.RespondOK(currentActionRequest.Controller, buildMonitorTree(currentLibraryRows))
	case "AddDeviceOrZone":
		createTable(currentActionRequest, "monitor_list")
		reloadProtocolForDeviceRequest(currentActionRequest)
	case "EditDeviceOrZone":
		updateTable(currentActionRequest, "monitor_list")
		reloadProtocolForDeviceRequest(currentActionRequest)
	case "CopyDevice":
		_, libraryRow, operationOK := queryRow(currentActionRequest, "monitor_list")
		if !operationOK {
			dispatch.RespondErr(currentActionRequest.Controller, "设备不存在")
			return
		}
		delete(libraryRow, "id")
		libraryRow["uuid"] = newUUID()
		if hasColumn(db, "monitor_list", "name") {
			libraryRow["name"] = fmt.Sprintf("%v_copy", libraryRow["name"])
		}
		if hasColumn(db, "monitor_list", "created_at") {
			libraryRow["created_at"] = time.Now()
		}
		if hasColumn(db, "monitor_list", "updated_at") {
			libraryRow["updated_at"] = time.Now()
		}
		if err := db.From("monitor_list").Insert(libraryRow).Error; err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, libraryRow)
	case "DelDeviceOrZone":
		deleteTable(currentActionRequest, "monitor_list")
		reloadProtocolForDeviceRequest(currentActionRequest)
		syncdata.Invalidate()
	case "DelAllDevice":
		syncdata.Invalidate()
		currentLibraryValue := currentActionRequest.ProjectUUID()
		previousLibraryValue := db.From("monitor_list")
		if currentLibraryValue != "" && hasColumn(db, "monitor_list", "project_uuid") {
			previousLibraryValue = previousLibraryValue.Filter("project_uuid = ?", currentLibraryValue)
		}
		tx := previousLibraryValue.Change("deleted_at", time.Now())
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"deleted": tx.RowsAffected})
	case "Ping":
		host := currentActionRequest.Str("ip", "host", "address", "addr")
		if host == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少目标地址")
			return
		}
		if !strings.Contains(host, ":") {
			host += ":80"
		}
		start := time.Now()
		conn, err := net.DialTimeout("tcp", host, 2*time.Second)
		if err != nil {
			dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"reachable": false, "latency_ms": 0, "error": err.Error()})
			return
		}
		_ = conn.Close()
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"reachable": true, "latency_ms": time.Since(start).Milliseconds()})
	case "GetRealData", "GetRealDataByUuid", "GetRealDataByName":
		uuid := currentActionRequest.Str("uuid", "device_uuid", "deviceUuid", "name", "device_name")
		all := common.RealDataSnapshot()
		matched := []map[string]interface{}{}
		for libraryKey, nextLibraryValue := range all {
			if uuid == "" || strings.Contains(libraryKey, uuid) || strings.Contains(nextLibraryValue.Device, uuid) {
				devName := nextLibraryValue.Device
				var drow map[string]interface{}
				_ = currentActionRequest.DB().From("devices").Columns("name").Filter("uuid = ?", nextLibraryValue.Device).One(&drow).Error
				if len(drow) > 0 {
					devName = fmt.Sprint(drow["name"])
				}
				matched = append(matched, map[string]interface{}{
					"key": libraryKey, "node_id": libraryKey, "device_uuid": nextLibraryValue.Device, "device_name": devName,
					"name": libraryKey, "value": nextLibraryValue.Value, "quality": nextLibraryValue.Quality, "timestamp": nextLibraryValue.TS,
				})
			}
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"items": matched, "list": matched, "total": len(matched)})
	case "SetRealData":
		node := currentActionRequest.Str("nodeid", "node_id", "nodeId", "key", "uuid")
		selectedLibraryValue := currentActionRequest.Str("value", "val", "data")
		if node == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少点位标识")
			return
		}
		writeProject := currentActionRequest.ProjectUUID()
		if writeProject == "" {
			writeProject = currentActionRequest.Str("project_uuid", "projectUuid")
		}
		if err := setScriptRealtimeValueForProject(writeProject, node, selectedLibraryValue); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"node_id": node, "value": selectedLibraryValue})
	case "SetDeviceStartOrStop":
		uuid := currentActionRequest.Str("uuid", "device_uuid", "deviceUuid")
		enabled := boolOf(currentActionRequest.Val("enable", "enabled", "start", "status"))
		if uuid == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少设备标识")
			return
		}
		for _, textContent := range []string{"monitor_list", "devices_model"} {
			if hasColumn(db, textContent, "uuid") {
				cols := tableColumns(db, textContent)
				for _, cand := range []string{"is_enable", "is_start", "enable", "status"} {
					if _, ok := cols[cand]; ok {
						_ = db.From(textContent).Filter("uuid = ?", uuid).Change(cand, enabled).Error
						break
					}
				}
			}
		}
		_ = protocol.ReloadProtocolForDevice(uuid)
		syncdata.Invalidate()
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"uuid": uuid, "enabled": enabled})
	case "GetDataModelData", "GetDeviceModelDataList":
		listTable(currentActionRequest, "devices_model", nil)
	default:
		listTable(currentActionRequest, "monitor_list", nil)
	}
}

// reloadProtocolForDeviceRequest 设备/通道变更后按设备或通道标识触发热重载。
func reloadProtocolForDeviceRequest(currentActionRequest *dispatch.Request) {
	deviceUUID := currentActionRequest.Str("uuid", "device_uuid", "deviceUuid", "channel", "channel_uuid")
	if deviceUUID != "" {
		_ = protocol.ReloadProtocolForDevice(deviceUUID)
	}
	syncdata.Invalidate()
}

func buildMonitorTree(queryRows []map[string]interface{}) []map[string]interface{} {
	return service.BuildMonitorTree(queryRows)
}

func handleAlarm(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	switch currentActionRequest.Action {
	case "GetCurrentAlarmList":
		alarmRows := make([]map[string]interface{}, 0)
		alarmValue := db.From("devices_alarm_list").Filter("deleted_at IS NULL")
		if currentAlarmValue := currentActionRequest.ProjectUUID(); currentAlarmValue != "" && hasColumn(db, "devices_alarm_list", "project_uuid") {
			alarmValue = alarmValue.Filter("project_uuid = ?", currentAlarmValue)
		}
		if currentActionRequest.Str("status") != "" && hasColumn(db, "devices_alarm_list", "status") {
			alarmValue = alarmValue.Filter("status = ?", currentActionRequest.Str("status"))
		}
		_ = alarmValue.Sort("created_at DESC").LimitN(currentActionRequest.IntVal(200, "page_size", "limit")).All(&alarmRows).Error
		dispatch.RespondList(currentActionRequest.Controller, alarmRows, int64(len(alarmRows)))
	case "GetCurrentShieldAlarmList":
		currentAlarmRows := make([]map[string]interface{}, 0)
		previousAlarmValue := db.From("devices_alarm_list").Filter("deleted_at IS NULL")
		cols := tableColumns(db, "devices_alarm_list")
		for _, textContent := range []string{"is_shield", "is_shielded", "shield"} {
			if _, ok := cols[textContent]; ok {
				previousAlarmValue = previousAlarmValue.Filter(textContent + " = 1")
				break
			}
		}
		_ = previousAlarmValue.Sort("created_at DESC").LimitN(200).All(&currentAlarmRows).Error
		dispatch.RespondList(currentActionRequest.Controller, currentAlarmRows, int64(len(currentAlarmRows)))
	case "AlarmOpt":
		uuid := currentActionRequest.Str("uuid", "alarm_uuid", "id")
		opt := strings.ToLower(currentActionRequest.Str("opt", "operation", "type", "action"))
		if uuid == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少报警标识")
			return
		}
		upd := map[string]interface{}{}
		switch opt {
		case "clear", "restore", "reset":
			upd["status"] = "cleared"
			if hasColumn(db, "devices_alarm_list", "clear_time") {
				upd["clear_time"] = time.Now()
			}
		case "ack", "confirm":
			upd["status"] = "acknowledged"
			if hasColumn(db, "devices_alarm_list", "ack_time") {
				upd["ack_time"] = time.Now()
			}
		case "shield", "mask":
			upd["is_shield"] = true
		case "unshield", "unmask":
			upd["is_shield"] = false
		default:
			upd["status"] = opt
		}
		if hasColumn(db, "devices_alarm_list", "updated_at") {
			upd["updated_at"] = time.Now()
		}
		if err := db.From("devices_alarm_list").Filter("uuid = ? OR id = ?", uuid, uuid).Modify(upd).Error; err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"uuid": uuid, "updated": upd})
	case "GetAlarmTriggerList":
		listTable(currentActionRequest, "alarm_trigger", nil)
	case "AlarmTriggerAdd":
		createTable(currentActionRequest, "alarm_trigger")
	case "AlarmTriggerEdit":
		updateTable(currentActionRequest, "alarm_trigger")
	case "AlarmTriggerDel":
		deleteTable(currentActionRequest, "alarm_trigger")
	default:
		handleGenericAction(currentActionRequest)
	}
}

func handleAlarmNotice(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	switch currentActionRequest.Action {
	case "GetAlarmNoticeParams":
		alarmRow := map[string]interface{}{}
		err := db.From("alarm_notice").Filter("deleted_at IS NULL").FirstOne(&alarmRow).Error
		if err != nil {
			if content, currentContent := os.ReadFile(filepath.Join("conf", "alarm_notice.json")); currentContent == nil {
				_ = json.Unmarshal(content, &alarmRow)
			}
		}
		dispatch.RespondOK(currentActionRequest.Controller, alarmRow)
	case "UpdateAlarmNoticeParams":
		currentAlarmRow := sanitizeRow(currentActionRequest, "alarm_notice", currentActionRequest.Params, false)
		delete(currentAlarmRow, "id")
		if len(currentAlarmRow) == 0 {
			dispatch.RespondErr(currentActionRequest.Controller, "无有效字段")
			return
		}
		var cnt int64
		db.From("alarm_notice").Total(&cnt)
		if cnt == 0 {
			cr := sanitizeRow(currentActionRequest, "alarm_notice", currentActionRequest.Params, true)
			if text, _ := cr["uuid"].(string); text == "" {
				cr["uuid"] = newUUID()
			}
			if hasColumn(db, "alarm_notice", "params") {
				if _, ok := cr["params"]; !ok {
					payload, _ := json.Marshal(currentActionRequest.Params)
					cr["params"] = string(payload)
				}
			}
			if err := db.From("alarm_notice").Insert(cr).Error; err != nil {
				dispatch.RespondErr(currentActionRequest.Controller, err.Error())
				return
			}
			dispatch.RespondOK(currentActionRequest.Controller, cr)
			return
		}
		if err := db.From("alarm_notice").Filter("deleted_at IS NULL").Modify(currentAlarmRow).Error; err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		currentPayload, _ := json.MarshalIndent(currentActionRequest.Params, "", "  ")
		_ = os.MkdirAll("conf", 0o755)
		_ = os.WriteFile(filepath.Join("conf", "alarm_notice.json"), currentPayload, 0o644)
		dispatch.RespondOK(currentActionRequest.Controller, currentAlarmRow)
	case "TestSend":
		channel := currentActionRequest.Str("channel", "type", "notice_type")
		recipient := currentActionRequest.Str("to", "recipient", "target", "email", "phone")
		if channel == "" {
			channel = "email"
		}
		if recipient == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少测试接收方")
			return
		}
		noticeRecord := models.RuntimeLogEvent{Level: "info", Module: "alarm_notice", Message: "发送测试通知 channel=" + channel + " to=" + recipient, CreatedAt: time.Now()}
		_ = db.Insert(&noticeRecord).Error
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"queued": true, "channel": channel, "to": recipient})
	default:
		handleGenericAction(currentActionRequest)
	}
}

func handleDeviceRestFul(currentActionRequest *dispatch.Request) {
	switch currentActionRequest.Action {
	case "PushDeviceData":
		body := map[string]interface{}{}
		_ = json.Unmarshal(currentActionRequest.Controller.Ctx.Input.RequestBody, &body)
		node := fmt.Sprint(body["nodeid"])
		if node == "" || node == "<nil>" {
			node = fmt.Sprint(body["node"])
		}
		textContent := fmt.Sprint(body["value"])
		if node == "" || node == "<nil>" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少 nodeid")
			return
		}
		writeProject := fmt.Sprint(body["project_uuid"])
		if writeProject == "<nil>" {
			writeProject = ""
		}
		if writeProject == "" {
			writeProject = currentActionRequest.Str("project_uuid", "projectUuid")
		}
		if err := setScriptRealtimeValueForProject(writeProject, node, textContent); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"nodeid": node, "value": textContent})
	case "AddRESTFulData", "AddRESTFulModel":
		createTable(currentActionRequest, "rest_ful_data_model")
	case "EditRESTFulData", "EditRESTFulModel":
		updateTable(currentActionRequest, "rest_ful_data_model")
	case "DelRESTFulData", "DelRESTFulModel":
		deleteTable(currentActionRequest, "rest_ful_data_model")
	case "RESTFulDataList", "RESTFulModelList":
		listTable(currentActionRequest, "rest_ful_data_model", nil)
	default:
		handleGenericAction(currentActionRequest)
	}
}

func init() {
	dispatch.RegisterHandler("DeviceLibrary", handleDeviceLibrary)
	dispatch.RegisterHandler("Alarm", handleAlarm)
	dispatch.RegisterHandler("AlarmNotice", handleAlarmNotice)
	dispatch.RegisterHandler("DeviceRestFul", handleDeviceRestFul)
}
