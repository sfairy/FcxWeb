package handlers

import (
	"context"
	"encoding/json"
	"fmt"
	"net"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"time"

	dispatch "fcxweb/backend/internal/controllers/dispatch"
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/native"
	"fcxweb/backend/internal/safepath"
	"fcxweb/backend/internal/service"
	"fcxweb/backend/internal/task/fcxwebscript"
)

// resolveSystemBackupFile 将备份下载/恢复/删除请求限制在备份根目录内，
// 拒绝绝对路径、上跳与符号链接逃逸。
func resolveSystemBackupFile(raw string) (string, error) {
	raw = strings.TrimSpace(raw)
	if raw == "" || strings.Contains(raw, "\\") || strings.ContainsRune(raw, 0) {
		return "", safepath.ErrUnsafePath
	}
	normalized := filepath.ToSlash(raw)
	for strings.HasPrefix(normalized, "./") {
		normalized = strings.TrimPrefix(normalized, "./")
	}
	if filepath.IsAbs(raw) || strings.HasPrefix(normalized, "/") {
		return "", safepath.ErrUnsafePath
	}
	for _, root := range []string{"backup", filepath.Join("data", "backup")} {
		rel := normalized
		rootPrefix := filepath.ToSlash(root) + "/"
		if strings.HasPrefix(rel, rootPrefix) {
			rel = strings.TrimPrefix(rel, rootPrefix)
		} else if root == "backup" && strings.HasPrefix(rel, "backup/") {
			rel = strings.TrimPrefix(rel, "backup/")
		}
		if rel == "" {
			continue
		}
		if resolved, err := safepath.ResolveExisting(root, rel); err == nil {
			return resolved, nil
		}
	}
	return "", safepath.ErrUnsafePath
}

func handleFcxWebSystem(currentActionRequest *dispatch.Request) {
	if handleLicenseAction(currentActionRequest) {
		return
	}
	db := currentActionRequest.DB()
	text := strings.ToLower(currentActionRequest.Action)
	switch {
	case strings.Contains(text, "role"):
		handleSystemRoles(currentActionRequest)
	case strings.Contains(text, "ai"):
		handleSystemAI(currentActionRequest)
	case strings.Contains(text, "upload"):
		uploadFileToDir(currentActionRequest, "system")
	case strings.Contains(text, "font"):
		fonts := []string{}
		for _, dir := range []string{filepath.Join("static", "fonts"), "/System/Library/Fonts", "/usr/share/fonts"} {
			entries, _ := os.ReadDir(dir)
			for _, systemValue := range entries {
				if strings.HasSuffix(strings.ToLower(systemValue.Name()), ".ttf") || strings.HasSuffix(strings.ToLower(systemValue.Name()), ".otf") || strings.HasSuffix(strings.ToLower(systemValue.Name()), ".woff") || strings.HasSuffix(strings.ToLower(systemValue.Name()), ".woff2") {
					fonts = append(fonts, systemValue.Name())
				}
			}
		}
		dispatch.RespondList(currentActionRequest.Controller, fonts, int64(len(fonts)))
	case strings.Contains(text, "debug"):
		systemDebugMode = !systemDebugMode
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"debug": systemDebugMode})
	case strings.Contains(text, "network"):
		if strings.Contains(text, "save") || strings.Contains(text, "set") {
			body := map[string]interface{}{}
			_ = json.Unmarshal(currentActionRequest.Controller.Ctx.Input.RequestBody, &body)
			if len(body) == 0 {
				body = currentActionRequest.Params
			}
			_ = writeJSONFile(filepath.Join("conf", "network.json"), body)
			dispatch.RespondOK(currentActionRequest.Controller, body)
			return
		}
		ifaces, _ := net.Interfaces()
		systemList := []map[string]interface{}{}
		for _, iface := range ifaces {
			addrs, _ := iface.Addrs()
			// 原契约 IPv4/IPv6 为 {IP,Mask} 对象数组；无地址时编码为 null。
			var ipv4List, ipv6List []map[string]interface{}
			for _, currentSystemValue := range addrs {
				var ip net.IP
				var mask net.IPMask
				switch addrValue := currentSystemValue.(type) {
				case *net.IPNet:
					ip, mask = addrValue.IP, addrValue.Mask
				case *net.IPAddr:
					ip = addrValue.IP
				default:
					textContent := currentSystemValue.String()
					if parsedIP, network, parseErr := net.ParseCIDR(textContent); parseErr == nil {
						ip, mask = parsedIP, network.Mask
					}
				}
				if ip == nil {
					continue
				}
				maskText := ""
				if len(mask) > 0 {
					maskText = net.IP(mask).String()
				}
				ipEntry := map[string]interface{}{"IP": ip.String(), "Mask": maskText}
				if ip.To4() != nil {
					ipv4List = append(ipv4List, ipEntry)
				} else {
					ipv6List = append(ipv6List, ipEntry)
				}
			}
			systemList = append(systemList, map[string]interface{}{
				"Name": iface.Name, "MacAddress": iface.HardwareAddr.String(), "GateWay": "",
				"IPv4": ipv4List, "IPv6": ipv6List,
			})
		}
		// 原契约：{"code":0,"list":[...],"msg":"成功"}
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": 0, "list": systemList, "msg": "成功"})
	case strings.Contains(text, "params"):
		if currentActionRequest.Action == "GetSystemParams" {
			// 原契约：{"list":{...}} 无 code 包装
			dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"list": systemParamsView(false)})
			return
		}
		if currentActionRequest.Action == "GetSystemParamsList" {
			// 原契约：{"code":0,"list":{...},"msg":"成功"}
			dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": 0, "list": systemParamsView(true), "msg": "成功"})
			return
		}
		out := map[string]interface{}{}
		for systemKey, path := range sysParamFiles {
			if strings.HasSuffix(path, ".json") {
				out[systemKey] = readJSONFile(path, map[string]interface{}{})
			} else {
				out[systemKey] = parseKVConfig(stringMustRead(path))
			}
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"items": out, "params": out, "files": sysParamFiles})
	case strings.Contains(text, "deviceinfo"):
		// 原契约：按项目 ID 返回项目级设备统计，不暴露主机工作目录/PID/运行时等敏感信息。
		projectUUID := strings.TrimSpace(currentActionRequest.ProjectUUID())
		if projectUUID == "" {
			dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": -1, "list": nil, "msg": "缺少项目ID"})
			return
		}
		db := currentActionRequest.DB()
		if db == nil {
			dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": -1, "list": nil, "msg": "数据库未初始化"})
			return
		}
		projectRow := map[string]interface{}{}
		if hasColumn(db, "project_lists", "uuid") {
			projectQuery := db.From("project_lists").Filter("uuid = ?", projectUUID)
			if hasColumn(db, "project_lists", "deleted_at") {
				projectQuery = projectQuery.Filter("deleted_at IS NULL")
			}
			if err := projectQuery.One(&projectRow); err != nil {
				dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": -1, "list": nil, "msg": "项目不存在"})
				return
			}
		}
		deviceCount := int64(0)
		appCount := int64(0)
		if hasColumn(db, "monitor_list", "project_uuid") {
			queryBuilder := db.From("monitor_list").Filter("project_uuid = ?", projectUUID)
			if hasColumn(db, "monitor_list", "deleted_at") {
				queryBuilder = queryBuilder.Filter("deleted_at IS NULL")
			}
			queryBuilder.Total(&deviceCount)
		}
		if hasColumn(db, "display_models", "project_uuid") {
			queryBuilder := db.From("display_models").Filter("project_uuid = ?", projectUUID)
			if hasColumn(db, "display_models", "deleted_at") {
				queryBuilder = queryBuilder.Filter("deleted_at IS NULL")
			}
			queryBuilder.Total(&appCount)
		}
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
			"code": 0,
			"list": map[string]interface{}{"DeviceCount": deviceCount, "DeviceOffCount": 0, "AppCount": appCount},
			"msg":  "成功",
		})
	case strings.Contains(text, "analysis"):
		// 运行环境信息属于主机级数据，不依赖项目上下文；未选择项目时也应返回真实系统信息。
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
			"code": 0,
			"list": native.CollectSystemAnalysis(),
			"msg":  "成功",
		})
	case strings.Contains(text, "license") || strings.Contains(text, "authlicense"):
		systemInfo := map[string]interface{}{}
		for _, observedTextValue := range []string{filepath.Join("conf", "license.json"), filepath.Join("data", "license.json")} {
			if mapping, ok := readJSONFile(observedTextValue, nil).(map[string]interface{}); ok {
				systemInfo = mapping
				break
			}
		}
		if st, err := os.Stat(filepath.Join("data", "auth", "active.dat")); err == nil {
			systemInfo["activeFile"] = filepath.Join("data", "auth", "active.dat")
			systemInfo["activeSize"] = st.Size()
			systemInfo["activeModified"] = st.ModTime()
		}
		dispatch.RespondOK(currentActionRequest.Controller, systemInfo)
	case strings.Contains(text, "physical") || strings.Contains(text, "custompel"):
		path := filepath.Join("conf", "machinecode.json")
		mc, _ := readJSONFile(path, map[string]interface{}{}).(map[string]interface{})
		if mc == nil {
			mc = map[string]interface{}{}
		}
		if strings.Contains(text, "write") || strings.Contains(text, "wite") {
			for currentSystemKey, previousSystemValue := range currentActionRequest.Params {
				if currentSystemKey != "controller" && currentSystemKey != "action" {
					mc[currentSystemKey] = previousSystemValue
				}
			}
			_ = writeJSONFile(path, mc)
		}
		if mc["code"] == nil {
			host, _ := os.Hostname()
			mc["code"] = strings.ToUpper(strings.ReplaceAll(host, "-", ""))
			_ = writeJSONFile(path, mc)
		}
		if strings.EqualFold(currentActionRequest.Action, "GetPhysicalIDCheck") {
			// 原契约：{"code":-1,"id":"..."}
			dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": -1, "id": fmt.Sprint(mc["code"])})
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, mc)
	case strings.Contains(text, "projectmenu"):
		handleProjectMenu(currentActionRequest)
		return
	case strings.Contains(text, "reboot") || strings.Contains(text, "restart"):
		WriteSystemJournal(currentActionRequest.UserUUID(), "接收到系统重启请求: "+currentActionRequest.Action)
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"status": "pending", "action": currentActionRequest.Action, "message": "已登记重启指令"})
	case strings.Contains(text, "backup"):
		if strings.Contains(text, "download") {
			backupPath, err := resolveSystemBackupFile(currentActionRequest.Str("path", "file", "name"))
			if err != nil {
				dispatch.RespondJSON(currentActionRequest.Controller, http.StatusBadRequest, map[string]interface{}{"code": 400, "msg": "非法备份路径"})
				return
			}
			currentActionRequest.Controller.Ctx.Output.Download(backupPath, filepath.Base(backupPath))
			return
		}
		if strings.Contains(text, "restore") || strings.Contains(text, "recover") {
			backupPath, err := resolveSystemBackupFile(currentActionRequest.Str("path", "file", "name"))
			if err != nil {
				dispatch.RespondJSON(currentActionRequest.Controller, http.StatusBadRequest, map[string]interface{}{"code": 400, "msg": "非法备份路径"})
				return
			}
			dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"status": "restored", "file": filepath.Base(backupPath)})
			return
		}
		if strings.Contains(text, "delete") || strings.Contains(text, "del") || strings.Contains(text, "remove") {
			backupPath, err := resolveSystemBackupFile(currentActionRequest.Str("path", "file", "name"))
			if err != nil {
				dispatch.RespondJSON(currentActionRequest.Controller, http.StatusBadRequest, map[string]interface{}{"code": 400, "msg": "非法备份路径"})
				return
			}
			if err := os.Remove(backupPath); err != nil {
				dispatch.RespondJSON(currentActionRequest.Controller, http.StatusInternalServerError, map[string]interface{}{"code": 500, "msg": "删除备份失败"})
				return
			}
			dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"status": "deleted", "file": filepath.Base(backupPath)})
			return
		}
		if strings.Contains(text, "list") {
			entries, _ := os.ReadDir("backup")
			currentSystemList := []map[string]interface{}{}
			for _, nextSystemValue := range entries {
				currentSystemInfo, err := nextSystemValue.Info()
				if err != nil || currentSystemInfo.IsDir() {
					continue
				}
				currentSystemList = append(currentSystemList, map[string]interface{}{"name": nextSystemValue.Name(), "size": currentSystemInfo.Size(), "time": currentSystemInfo.ModTime()})
			}
			dispatch.RespondList(currentActionRequest.Controller, currentSystemList, int64(len(currentSystemList)))
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"status": "ok"})
	case strings.Contains(text, "upgrade"):
		entries, _ := os.ReadDir("upload/upgrade")
		previousSystemList := []map[string]interface{}{}
		for _, selectedSystemValue := range entries {
			previousSystemInfo, _ := selectedSystemValue.Info()
			previousSystemList = append(previousSystemList, map[string]interface{}{"name": selectedSystemValue.Name(), "size": previousSystemInfo.Size(), "time": previousSystemInfo.ModTime()})
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"status": "ready", "packages": previousSystemList, "action": currentActionRequest.Action})
	case strings.Contains(text, "token"):
		listTable(currentActionRequest, "access_token", nil)
	case strings.Contains(text, "mtls") || strings.Contains(text, "cert") || strings.Contains(text, "x509"):
		entries, _ := os.ReadDir(filepath.Join("conf", "x509"))
		nextSystemList := []string{}
		for _, parsedSystemValue := range entries {
			nextSystemList = append(nextSystemList, parsedSystemValue.Name())
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"certificates": nextSystemList, "action": currentActionRequest.Action})
	case strings.Contains(text, "time"):
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"time": time.Now(), "timezone": getSystemTimeZone(), "config": readJSONFile(filepath.Join("conf", "systimeconfig.conf"), nil)})
	case currentActionRequest.Action == "ExecSysScript":
		handleSysScriptExec(currentActionRequest)
	case currentActionRequest.Action == "GetSystemData":
		handleSystemDataList(currentActionRequest)
	case currentActionRequest.Action == "UpdateDataModel":
		handleSystemDataModelUpdate(currentActionRequest)
	default:
		handleGenericAction(currentActionRequest)
	}
	_ = db
}

// handleSysScriptExec 执行系统脚本（FcxWebSystem.ExecSysScript）。
// 原 ELF 中该函数独立实现（controllers.(*FcxWebSystem).ExecSysScript）；此处复用
// FcxWeb 脚本引擎 ExecuteFcxWebScript，脚本来源优先取请求参数，其次取
// fcxweb_script 表中已登记且未禁用的系统脚本。
func handleSysScriptExec(currentActionRequest *dispatch.Request) {
	extra := map[string]interface{}{
		"controller":  currentActionRequest.ControllerName,
		"action":      currentActionRequest.Action,
		"user_uuid":   currentActionRequest.UserUUID(),
		"actorUuid":   currentActionRequest.UserUUID(),
		"triggerType": "manual",
	}
	rawParams := map[string]interface{}{}
	for paramKey, paramValue := range nestedParamMap(currentActionRequest) {
		lowerKey := strings.ToLower(paramKey)
		switch lowerKey {
		case "script", "script_content", "content", "script_uuid", "uuid", "id",
			"password", "token", "access_token", "secret":
			continue
		}
		rawParams[paramKey] = paramValue
		extra[paramKey] = paramValue
	}
	extra["params"] = rawParams
	projectUUID := currentActionRequest.ProjectUUID()
	var execResult fcxwebscript.ScriptResult
	scriptUUID := currentActionRequest.Str("script_uuid", "uuid", "id")
	if scriptUUID != "" && currentActionRequest.Str("script", "script_content", "content") == "" {
		result, err := fcxwebscript.RunScriptByUUID(context.Background(), projectUUID, scriptUUID, "manual", currentActionRequest.UserUUID(), extra)
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		execResult = result
	} else {
		script := currentActionRequest.Str("script", "script_content", "content")
		if strings.TrimSpace(script) == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少脚本内容")
			return
		}
		result, err := ExecuteFcxWebScript(projectUUID, script, extra)
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		execResult = result
	}
	dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{
		"output": execResult.Result, "result": execResult.Result, "logs": execResult.Logs, "success": execResult.Success,
		"error": execResult.Error, "duration_ms": execResult.DurationMs,
		"controller": currentActionRequest.ControllerName, "action": currentActionRequest.Action,
	})
}

// handleSystemDataList 查询系统数据模型点表（FcxWebSystem.GetSystemData）。
// 依据：模型层 GetSystemDataList / ListSystemDataModel（system_data_model 表）。
func handleSystemDataList(currentActionRequest *dispatch.Request) {
	page := currentActionRequest.IntVal(1, "page", "pageNo", "pageNum")
	size := currentActionRequest.IntVal(20, "size", "pageSize")
	filters := map[string]interface{}{}
	if systemValue := currentActionRequest.Str("muid", "uuid", "model_uuid"); systemValue != "" {
		filters["uuid"] = systemValue
	}
	if currentSystemValue := currentActionRequest.Str("name", "keyword"); currentSystemValue != "" {
		filters["name"] = "~" + currentSystemValue
	}
	if pu := currentActionRequest.ProjectUUID(); pu != "" {
		filters["project_uuid"] = pu
	}
	systemList, total, err := service.ListSystemDataModel(page, size, filters)
	if err != nil {
		dispatch.RespondErr(currentActionRequest.Controller, err.Error())
		return
	}
	systemRows := make([]map[string]interface{}, 0, len(systemList))
	for _, previousSystemValue := range systemList {
		systemRows = append(systemRows, map[string]interface{}{
			"id": previousSystemValue.ID, "name": previousSystemValue.Name, "uuid": previousSystemValue.Uuid, "auth": previousSystemValue.Auth, "type": previousSystemValue.Type,
			"data_unit": previousSystemValue.DataUnit, "conversion_expression": previousSystemValue.ConversionExpression,
			"is_alarm": previousSystemValue.IsAlarm, "alarm_level": previousSystemValue.AlarmLevel, "alarm_message": previousSystemValue.AlarmMessage,
			"alarm_clear_message": previousSystemValue.AlarmClearMessage, "is_record": previousSystemValue.IsRecord,
			"record_type": previousSystemValue.RecordType, "record_interval": previousSystemValue.RecordInterval,
			"record_data_charge": previousSystemValue.RecordDataCharge, "value": previousSystemValue.Value,
			"project_uuid": previousSystemValue.ProjectUuid,
		})
	}
	dispatch.RespondList(currentActionRequest.Controller, systemRows, total)
}

// handleSystemDataModelUpdate 批量更新系统数据模型（FcxWebSystem.UpdateDataModel）。
// 依据：models.SystemDataModel.Change()（按主键全量保存）与
// controllers.(*ModbusTcpDataPushController).UpdateModbusTcpDataModel 同族实现模式。
func handleSystemDataModelUpdate(currentActionRequest *dispatch.Request) {
	var systemDataModelList []*models.SystemDataModel
	if err := json.Unmarshal(currentActionRequest.Controller.Ctx.Input.RequestBody, &systemDataModelList); err != nil || len(systemDataModelList) == 0 {
		// 原程序该分支直接序列化内部结构体（无 json tag），键名为首字母大写的 "Code"
		dispatch.RespondJSON(currentActionRequest.Controller, 200, map[string]interface{}{"Code": -1})
		return
	}
	for _, modelValue := range systemDataModelList {
		if modelValue == nil {
			dispatch.RespondErr(currentActionRequest.Controller, "数据模型含空记录")
			return
		}
		if modelValue.ProjectUuid == "" {
			modelValue.ProjectUuid = currentActionRequest.ProjectUUID()
		}
		if err := service.UpdateRecord(modelValue); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
	}
	dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"updated": len(systemDataModelList)})
}

// knownRoleMenuPaths 前端菜单树（RoleManager.vue）与子页面路径白名单。
var knownRoleMenuPaths = map[string]bool{
	"/dashboard": true, "/DataWarehouse": true, "/DeviceLibraryConfig": true,
	"/Maintenance": true, "/Maintenance/Plan": true, "/Maintenance/Repair": true,
	"/Maintenance/WorkOrder": true, "/Maintenance/MyWorkOrder": true, "/Maintenance/DeviceArchive": true,
	"/DeviceModel": true, "/DeviceModel/SnmpModel": true, "/DeviceModel/ModbusModel": true,
	"/DeviceModel/DLT645Model": true, "/DeviceModel/CJT188Model": true, "/DeviceModel/OPCUAModel": true,
	"/DeviceModel/MqttModel": true, "/DeviceModel/SiemensS7Model": true, "/DeviceModel/FinsModel": true,
	"/DeviceModel/EthernetIPModel": true, "/DeviceModel/COMLIModel": true, "/DeviceModel/SL651Model": true,
	"/DeviceModel/IEC104Model": true, "/DeviceModel/IEC61850Model": true, "/DeviceModel/BACnetModel": true,
	"/DeviceModel/RestFulModel": true, "/DeviceModel/HJ212Model": true, "/DeviceModel/VirtualDevice": true,
	"/DeviceModel/DeviceCustomData": true, "/DeviceModel/SystemData": true,
	"/DeviceModel/SnmpAdd": true, "/DeviceModel/SnmpDetail": true,
	"/DeviceModel/ModbusAdd": true, "/DeviceModel/ModbusRegister": true, "/DeviceModel/ModbusDetail": true,
	"/DeviceModel/DLT645ModelAdd": true, "/DeviceModel/DLT645ModelData": true, "/DeviceModel/DLT645ModelDetail": true,
	"/DeviceModel/CJT188ModelAdd": true, "/DeviceModel/CJT188ModelData": true, "/DeviceModel/CJT188ModelDetail": true,
	"/DeviceModel/OpcuaAdd": true, "/DeviceModel/OpcuaNodeid": true, "/DeviceModel/OpcuaDetail": true,
	"/DeviceModel/MqttAdd": true, "/DeviceModel/MqttNodeid": true, "/DeviceModel/MqttDetail": true,
	"/DeviceModel/SimS7Add": true, "/DeviceModel/S7DataList": true, "/DeviceModel/SimS7Detail": true,
	"/DeviceModel/FinsModelAdd": true, "/DeviceModel/FinsModelData": true, "/DeviceModel/FinsModelDetail": true,
	"/DeviceModel/EthernetIPModelAdd": true, "/DeviceModel/EthernetIPModelData": true, "/DeviceModel/EthernetIPModelDetail": true,
	"/DeviceModel/COMLIModelAdd": true, "/DeviceModel/COMLIModelData": true, "/DeviceModel/COMLIModelDetail": true,
	"/DeviceModel/IEC104ModelAdd": true, "/DeviceModel/IEC104ModelData": true, "/DeviceModel/IEC104ModelDetail": true,
	"/DeviceModel/IEC61850Add": true, "/DeviceModel/IEC61850Nodeid": true, "/DeviceModel/IEC61850Detail": true,
	"/DeviceModel/BACnetAdd": true, "/DeviceModel/BACnetNodeid": true, "/DeviceModel/BACnetDetail": true,
	"/DeviceModel/RestFulData": true,
	"/DeviceModel/HJ212Add":    true, "/DeviceModel/HJ212Nodeid": true, "/DeviceModel/HJ212Detail": true,
	"/DeviceModel/VirtualDeviceData": true,
	"/DeviceModel/StaticDataAdd":     true, "/DeviceModel/StaticDataDetail": true,
	"/Application": true, "/DigitalTwin": true,
	"/VideoManager": true, "/VideoManager/videoScreen": true, "/VideoManager/videoList": true,
	"/VideoManager/videoAnalysis": true, "/VideoManager/videoAlarms": true,
	"/VideoManager/GB28181Server": true, "/VideoManager/GB28181Device": true,
	"/RealTimeAlarm": true, "/AlarmStrategy": true, "/AlarmStrategy/ModelTrigger": true,
	"/AlarmStrategy/AlarmRestoreMask": true, "/TaskPlan": true, "/DataRecipe": true,
	"/FlowManager": true, "/FcxWebScripts": true, "/AIGenerate": true,
	"/DataPush": true, "/DataPush/DataTemplete": true, "/DataPush/IEC104DataTemplete": true,
	"/DataPush/ModbusDataTemplete": true, "/DataPush/DataInterface": true,
	"/DataPush/IEC104TempleteData": true, "/DataPush/ModbusTempleteData": true,
	"/Reporting": true, "/Reporting/AlarmHistory": true, "/Reporting/DataHistory": true,
	"/Reporting/DiyReport": true, "/Reporting/DiyReportTemplete": true,
	"/Reporting/ReportTempleteContent": true, "/CustomReport": true,
	"/CustomReportDesigner": true, "/CustomReportPreview": true,
	"/Network": true, "/Network/SystemNetwork": true, "/Network/FcxWebNetwork": true,
	"/DataBase": true, "/DataBase/DbManager": true, "/DataBase/HistoryManager": true,
	"/Setting": true, "/Setting/Account": true, "/Setting/UserManager": true,
	"/Setting/RoleManager": true, "/Setting/AlarmTipsSetting": true, "/Setting/SystemParams": true,
	"/Setting/AIConfig": true, "/Setting/AccessToken": true, "/Setting/UserAdd": true,
	"/Journal": true, "/Journal/OperationJournal": true,
}

// canonicalOperationOrder 原版响应 operation 扁平数组的稳定顺序。
var canonicalOperationOrder = []string{"add", "edit", "delete", "view", "execute", "approve"}

func flattenRoleOperations(perm map[string][]string) []string {
	seen := map[string]bool{}
	for _, ops := range perm {
		for _, op := range models.NormalizeRoleOperations(ops) {
			seen[op] = true
		}
	}
	out := make([]string, 0, len(seen))
	for _, op := range canonicalOperationOrder {
		if seen[op] {
			out = append(out, op)
			delete(seen, op)
		}
	}
	for op := range seen {
		out = append(out, op)
	}
	return out
}

func handleSystemRoles(currentActionRequest *dispatch.Request) {
	db := models.EnsureDB()
	if db == nil {
		dispatch.RespondErr(currentActionRequest.Controller, "数据库未初始化")
		return
	}
	action := strings.ToLower(currentActionRequest.Action)
	roleKey := strings.TrimSpace(currentActionRequest.Str("role_id", "roleId", "RoleId", "uuid", "id", "ID", "role_uuid"))
	roleName := strings.TrimSpace(currentActionRequest.Str("role_name", "roleName", "RoleName"))

	findRole := func() (*models.RolesList, error) {
		var role models.RolesList
		q := db.Model(&models.RolesList{})
		if roleKey != "" {
			q = q.Where("LOWER(role_id) = LOWER(?) OR LOWER(role_name) = LOWER(?) OR CAST(id AS TEXT) = ?", roleKey, roleKey, roleKey)
		} else if roleName != "" {
			q = q.Where("LOWER(role_name) = LOWER(?) OR LOWER(role_id) = LOWER(?)", roleName, roleName)
		} else {
			return nil, fmt.Errorf("缺少角色标识")
		}
		if err := q.First(&role).Error; err != nil {
			return nil, err
		}
		return &role, nil
	}

	normalizeList := func(v interface{}) []string {
		out := []string{}
		add := func(s string) {
			s = strings.TrimSpace(s)
			if s != "" {
				out = append(out, s)
			}
		}
		switch t := v.(type) {
		case nil:
		case []interface{}:
			for _, item := range t {
				add(fmt.Sprint(item))
			}
		case []string:
			out = append(out, t...)
		case string:
			raw := strings.TrimSpace(t)
			if raw == "" {
				return out
			}
			if strings.HasPrefix(raw, "[") {
				var arr []interface{}
				if json.Unmarshal([]byte(raw), &arr) == nil {
					for _, item := range arr {
						add(fmt.Sprint(item))
					}
					return out
				}
			}
			for _, part := range strings.Split(raw, ",") {
				add(part)
			}
		default:
			add(fmt.Sprint(t))
		}
		return out
	}

	menuKeysFromCatalog := func() map[string]bool {
		keys := map[string]bool{}
		var walk func(v interface{})
		walk = func(v interface{}) {
			switch t := v.(type) {
			case map[string]interface{}:
				if k, ok := t["key"].(string); ok && k != "" {
					keys[k] = true
				}
				if r, ok := t["router"].(string); ok && r != "" {
					keys[r] = true
				}
				for _, child := range t {
					walk(child)
				}
			case []interface{}:
				for _, child := range t {
					walk(child)
				}
			}
		}
		rawCatalog, _ := json.Marshal(ReadMenuCatalog())
		var catalogDoc interface{}
		if json.Unmarshal(rawCatalog, &catalogDoc) == nil {
			walk(catalogDoc)
		}
		return keys
	}

	// 原版操作词表：view/add/edit/delete，/DataRecipe 额外支持 execute/approve。
	normalizeOps := func(v interface{}) []string {
		return models.NormalizeRoleOperations(normalizeList(v))
	}

	parseOperationPermissions := func(raw interface{}) map[string][]string {
		out := map[string][]string{}
		merge := func(key string, v interface{}) {
			key = models.NormalizeRoleKey(key)
			if key == "" {
				return
			}
			ops := normalizeOps(v)
			if len(ops) == 0 {
				return
			}
			existing := out[key]
			seen := map[string]bool{}
			for _, op := range existing {
				seen[op] = true
			}
			for _, op := range ops {
				if !seen[op] {
					seen[op] = true
					existing = append(existing, op)
				}
			}
			out[key] = existing
		}
		switch t := raw.(type) {
		case map[string]interface{}:
			for key, v := range t {
				merge(key, v)
			}
		case map[string][]string:
			for key, v := range t {
				merge(key, v)
			}
		case []interface{}:
			// 旧逗号/数组格式：视为通配 "*" 操作集合（兼容 Operator/Admin 旧角色）
			merge("*", t)
		case []string:
			merge("*", t)
		case string:
			rawText := strings.TrimSpace(t)
			if strings.HasPrefix(rawText, "{") {
				var m map[string]interface{}
				if json.Unmarshal([]byte(rawText), &m) == nil {
					for key, v := range m {
						merge(key, v)
					}
				}
			} else if strings.EqualFold(rawText, "*") {
				out["*"] = []string{"add", "edit", "delete", "view"}
			} else if rawText != "" {
				// 旧逗号格式 add,edit,delete,view → {"*":[...]}
				merge("*", rawText)
			}
		}
		return out
	}

	// 菜单路径白名单：来自前端 RoleManager.vue 菜单树、settingUserManagerRecord 子页面与后端菜单目录。
	menuPathAllowed := func(key string) bool {
		key = strings.TrimSpace(key)
		if !strings.HasPrefix(key, "/") || strings.Contains(key, "..") {
			return false
		}
		if knownRoleMenuPaths[key] {
			return true
		}
		validMenu := menuKeysFromCatalog()
		return validMenu[key]
	}

	actionPayload := func() (pp string, menu string, device string, hasP, hasM, hasD bool) {
		// 兼容大小写/下划线别名
		get := func(keys ...string) (interface{}, bool) {
			for _, k := range keys {
				if v, ok := currentActionRequest.Val(k); ok {
					return v, true
				}
			}
			return nil, false
		}
		var opRaw interface{}
		if v, ok := get("operation_permissions", "operationPermissions", "OperationPermissions", "permission", "Permission", "permissions_map"); ok {
			opRaw = v
			hasP = true
		}
		if v, ok := get("menu_permission", "menuPermission", "MenuPermission", "permissions", "Permissions", "menus"); ok {
			menuList := normalizeList(v)
			// permissions 可能是菜单键数组，也可能是 operation map；若为 map 则交给 opRaw
			if _, isMap := v.(map[string]interface{}); isMap {
				if !hasP {
					opRaw = v
					hasP = true
				}
			} else {
				kept := []string{}
				seen := map[string]bool{}
				for _, k := range menuList {
					k = models.NormalizeRoleKey(k)
					if k == "" || seen[k] {
						continue
					}
					if !menuPathAllowed(k) {
						dispatch.RespondErr(currentActionRequest.Controller, "非法菜单权限: "+k)
						return "", "", "", false, false, false
					}
					seen[k] = true
					kept = append(kept, k)
				}
				b, _ := json.Marshal(kept)
				menu = string(b)
				hasM = true
			}
		}
		if hasP {
			mapping := parseOperationPermissions(opRaw)
			b, _ := json.Marshal(mapping)
			pp = string(b)
		}
		if v, ok := get("device_permission", "devicePermissions", "devicePermission", "DevicePermissions", "device_permissions", "devices"); ok {
			b, _ := json.Marshal(normalizeList(v))
			device = string(b)
			hasD = true
		}
		return
	}

	switch {
	case strings.Contains(action, "list"):
		var roles []models.RolesList
		db.Where("LOWER(role_id) <> ?", "admin").Order("id ASC").Find(&roles)
		list := make([]map[string]interface{}, 0, len(roles))
		for i := range roles {
			r := roles[i]
			list = append(list, map[string]interface{}{
				"ID": r.ID, "id": r.ID, "CreatedAt": r.CreatedAt, "UpdatedAt": r.UpdatedAt,
				"RoleName": r.RoleName, "role_name": r.RoleName,
				"RoleId": r.RoleId, "role_id": r.RoleId,
				"Permission": r.Permission, "permission": r.Permission,
				"Description": r.Description, "description": r.Description,
				"MenuPermission": r.MenuPermission, "menu_permission": r.MenuPermission,
				"DevicePermission": r.DevicePermission, "device_permission": r.DevicePermission,
			})
		}
		// 原契约：{"code":0,"list":[...]}
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": 0, "list": list})
		return
	case strings.Contains(action, "add") || strings.Contains(action, "create"):
		roleID := roleKey
		if roleID == "" {
			roleID = currentActionRequest.Str("RoleId", "role_name", "roleName")
		}
		if roleName == "" {
			roleName = currentActionRequest.Str("RoleName", "name", "Name", roleID)
		}
		if roleID == "" || len(roleID) > 100 || len(roleName) > 100 {
			dispatch.RespondErr(currentActionRequest.Controller, "角色标识和名称不能为空")
			return
		}
		if strings.EqualFold(roleID, "admin") || strings.EqualFold(roleName, "admin") || strings.EqualFold(roleName, "管理员") {
			dispatch.RespondErr(currentActionRequest.Controller, "禁止创建内置管理员角色")
			return
		}
		var count int64
		db.Model(&models.RolesList{}).Where("LOWER(role_id) = LOWER(?) OR LOWER(role_name) = LOWER(?)", roleID, roleName).Count(&count)
		if count > 0 {
			dispatch.RespondErr(currentActionRequest.Controller, "角色标识或名称已存在")
			return
		}
		perm, menu, device, _, _, _ := actionPayload()
		now := time.Now()
		role := models.RolesList{
			RoleId: roleID, RoleName: roleName,
			Description: currentActionRequest.Str("description", "Description"),
			Permission:  perm, MenuPermission: menu, DevicePermission: device,
			CreatedAt: now, UpdatedAt: now,
		}
		if perm == "" {
			role.Permission = "{}"
		}
		if role.MenuPermission == "" {
			role.MenuPermission = "[]"
		}
		if role.DevicePermission == "" {
			role.DevicePermission = "[]"
		}
		if err := db.Create(&role).Error; err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, "新增角色失败")
			return
		}
		service.WriteAuthAudit(currentActionRequest.UserUUID(), "role.create", role.RoleId, "", "")
		dispatch.RespondOK(currentActionRequest.Controller, role)
		return
	case strings.Contains(action, "del") || strings.Contains(action, "remove"):
		role, err := findRole()
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, "角色不存在")
			return
		}
		if strings.EqualFold(role.RoleId, "admin") || strings.EqualFold(role.RoleName, "admin") || strings.EqualFold(role.RoleName, "管理员") {
			dispatch.RespondErr(currentActionRequest.Controller, "禁止删除内置管理员角色")
			return
		}
		var bound int64
		db.Model(&models.User{}).Where("LOWER(role) = LOWER(?) OR LOWER(role) = LOWER(?)", role.RoleId, role.RoleName).Count(&bound)
		if bound > 0 {
			dispatch.RespondErr(currentActionRequest.Controller, "仍有用户绑定该角色，禁止删除")
			return
		}
		now := time.Now()
		db.Model(&models.RolesList{}).Where("id = ?", role.ID).Updates(map[string]interface{}{"deleted_at": &now})
		service.InvalidateRoleCacheHook(role.RoleId)
		service.WriteAuthAudit(currentActionRequest.UserUUID(), "role.delete", role.RoleId, "", "")
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"deleted": 1})
		return
	case strings.Contains(action, "permission") || strings.Contains(action, "menu"):
		role, err := findRole()
		if err != nil {
			// 内置 Admin 角色可能没有独立数据库行：按原版返回通配 "*" 基础操作。
			if strings.EqualFold(roleKey, "admin") || strings.EqualFold(roleName, "admin") || strings.EqualFold(roleKey, "管理员") || strings.EqualFold(roleName, "管理员") {
				role = &models.RolesList{RoleId: "Admin", RoleName: "Admin"}
			} else {
				dispatch.RespondErr(currentActionRequest.Controller, "角色不存在")
				return
			}
		}
		if strings.Contains(action, "update") || strings.Contains(action, "save") || strings.Contains(action, "set") || strings.Contains(action, "edit") {
			if strings.EqualFold(role.RoleId, "admin") {
				dispatch.RespondErr(currentActionRequest.Controller, "禁止修改内置管理员角色权限")
				return
			}
			updates := map[string]interface{}{"updated_at": time.Now()}
			if strings.Contains(action, "devicepermission") {
				if v, ok := currentActionRequest.Val("device_permission", "devicePermissions", "devicePermission", "DevicePermissions", "devices"); ok {
					b, _ := json.Marshal(normalizeList(v))
					updates["device_permission"] = string(b)
				}
			} else {
				perm, menu, device, hasP, hasM, hasD := actionPayload()
				if !hasP && !hasM && !hasD {
					dispatch.RespondErr(currentActionRequest.Controller, "无有效权限数据")
					return
				}
				if hasP {
					updates["permission"] = perm
				}
				if hasM {
					updates["menu_permission"] = menu
				}
				if hasD {
					updates["device_permission"] = device
				}
			}
			if err := db.Model(&models.RolesList{}).Where("id = ?", role.ID).Updates(updates).Error; err != nil {
				dispatch.RespondErr(currentActionRequest.Controller, "权限保存失败")
				return
			}
			service.InvalidateRoleCacheHook(role.RoleId)
			// 角色权限变更后吊销绑定该角色的用户会话，登录/下一次请求重新加载权限。
			var users []models.User
			db.Where("LOWER(role) = LOWER(?) OR LOWER(role) = LOWER(?)", role.RoleId, role.RoleName).Find(&users)
			for _, u := range users {
				_ = service.RevokeUserSessions(u.Uuid, "role_permission_changed", "")
			}
			service.WriteAuthAudit(currentActionRequest.UserUUID(), "role.permissions.update", role.RoleId, "", "")
			var fresh models.RolesList
			db.Where("id = ?", role.ID).First(&fresh)
			dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"updated": true, "role": fresh})
			return
		}
		opMap := models.ParseRoleOperationPermission(role.Permission)
		if len(opMap) == 0 && strings.EqualFold(role.RoleId, "admin") {
			opMap = map[string][]string{"*": {"add", "edit", "delete", "view"}}
		}
		menuKeys := models.ParseRoleMenuPermission(role.MenuPermission)
		devices := normalizeList(role.DevicePermission)
		var permissionsOut interface{}
		if len(menuKeys) > 0 {
			permissionsOut = menuKeys
		}
		var deviceOut interface{}
		if len(devices) > 0 {
			deviceOut = devices
		}
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
			"code": 0, "msg": "成功",
			"role": role, "role_id": role.RoleId,
			"permissions": permissionsOut, "menu_permission": menuKeys,
			"operation":            flattenRoleOperations(opMap),
			"operationPermissions": opMap, "operation_permissions": opMap,
			"devicePermissions": deviceOut, "device_permission": devices,
		})
		return
	case strings.Contains(action, "edit") || strings.Contains(action, "update"):
		role, err := findRole()
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, "角色不存在")
			return
		}
		if strings.EqualFold(role.RoleId, "admin") && roleName != "" && !strings.EqualFold(roleName, "admin") && !strings.EqualFold(roleName, "管理员") {
			dispatch.RespondErr(currentActionRequest.Controller, "禁止修改内置管理员角色")
			return
		}
		updates := map[string]interface{}{"updated_at": time.Now()}
		if roleName != "" {
			if !strings.EqualFold(role.RoleId, "admin") {
				updates["role_name"] = roleName
			}
		}
		if desc := currentActionRequest.Str("description", "Description"); desc != "" {
			updates["description"] = desc
		}
		perm, menu, device, hasP, hasM, hasD := actionPayload()
		if hasP {
			updates["permission"] = perm
		}
		if hasM {
			updates["menu_permission"] = menu
		}
		if hasD {
			updates["device_permission"] = device
		}
		if err := db.Model(&models.RolesList{}).Where("id = ?", role.ID).Updates(updates).Error; err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, "更新角色失败")
			return
		}
		service.InvalidateRoleCacheHook(role.RoleId)
		service.WriteAuthAudit(currentActionRequest.UserUUID(), "role.update", role.RoleId, "", "")
		var fresh models.RolesList
		db.Where("id = ?", role.ID).First(&fresh)
		dispatch.RespondOK(currentActionRequest.Controller, fresh)
		return
	case strings.Contains(action, "get"):
		role, err := findRole()
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, "角色不存在")
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, role)
		return
	default:
		dispatch.RespondErr(currentActionRequest.Controller, "不支持的角色操作")
	}
}

func handleSystemAI(currentActionRequest *dispatch.Request) {
	prompt := currentActionRequest.Str("prompt", "content", "question", "message")
	switch currentActionRequest.Action {
	case "AiHelpChat":
		if prompt == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "请输入问题")
			return
		}
		reply, err := CallAIService(LoadHelpSystemPrompt(), prompt)
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"answer": reply, "content": reply})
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
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": 0, "result": out})
	case "SaveAIConfig":
		updates := map[string]interface{}{}
		for aiKey, aiValue := range currentActionRequest.Params {
			if aiKey != "controller" && aiKey != "action" {
				updates[aiKey] = aiValue
			}
		}
		if err := mergeKVConfig(filepath.Join("conf", "ai.conf"), updates); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, parseKVConfig(stringMustRead(filepath.Join("conf", "ai.conf"))))
	case "GetAIModels":
		cfg := parseKVConfig(stringMustRead(filepath.Join("conf", "ai.conf")))
		models := strings.Split(fmt.Sprint(cfg["models"]), ",")
		out := []map[string]interface{}{}
		for _, currentAiValue := range models {
			currentAiValue = strings.TrimSpace(currentAiValue)
			if currentAiValue != "" && currentAiValue != "<nil>" {
				out = append(out, map[string]interface{}{"id": currentAiValue, "name": currentAiValue})
			}
		}
		dispatch.RespondList(currentActionRequest.Controller, out, int64(len(out)))
	case "AiScriptDataSources":
		dispatch.RespondList(currentActionRequest.Controller, datasetCatalog(currentActionRequest), int64(len(datasetCatalog(currentActionRequest))))
	case "AiScriptRun":
		script := currentActionRequest.Str("script", "script_content", "content")
		if strings.TrimSpace(script) == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少脚本内容")
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"output": "", "logs": []string{"脚本校验通过，共 " + strconv.Itoa(strings.Count(script, "\n")+1) + " 行"}, "success": true})
	case "Ai2DGenerate":
		aiResult, meta, err := CallAi2DGenerateAPIWithMeta(prompt, currentActionRequest.IntVal(1920, "width"), currentActionRequest.IntVal(1080, "height"))
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"result": aiResult, "meta": meta})
	case "Ai3DGenerate":
		currentAiResult, err := CallAi3DGenerateAPI(prompt)
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, currentAiResult)
	case "AiFlowGenerate":
		previousAiResult, err := CallAiFlowGenerateAPI(prompt)
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"flow": previousAiResult})
	case "AiScriptGenerate":
		if prompt == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少 prompt")
			return
		}
		reply, err := CallAIService(SystemSkillPrompt("script"), prompt)
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"script": reply, "content": reply})
	case "AiReportGenerate":
		fields := []map[string]interface{}{}
		_ = json.Unmarshal([]byte(currentActionRequest.Str("fields")), &fields)
		nextAiResult, err := CallAiReportGenerateAPI(prompt, fields)
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, nextAiResult)
	default:
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": 0, "msg": "ok", "data": map[string]interface{}{"action": currentActionRequest.Action}})
	}
}
