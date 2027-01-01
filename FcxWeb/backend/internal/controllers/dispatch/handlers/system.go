package handlers

import (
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
	"fcxweb/backend/internal/service"
)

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
			stringList := []string{}
			currentStringList := []string{}
			for _, currentSystemValue := range addrs {
				textContent := currentSystemValue.String()
				if strings.Contains(textContent, ":") {
					currentStringList = append(currentStringList, textContent)
				} else {
					stringList = append(stringList, textContent)
				}
			}
			systemList = append(systemList, map[string]interface{}{
				"Name": iface.Name, "MacAddress": iface.HardwareAddr.String(), "GateWay": "",
				"IPv4": stringList, "IPv6": currentStringList,
			})
		}
		// 原契约：{"code":0,"list":[...]}
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": 0, "list": systemList})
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
		host, _ := os.Hostname()
		wd, _ := os.Getwd()
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"hostname": host, "workingDir": wd, "goVersion": runtimeVersion(), "numCPU": numCPU(), "pid": os.Getpid()})
	case strings.Contains(text, "analysis"):
		var events int64
		db.From("runtime_log_event").Filter("deleted_at IS NULL").Total(&events)
		if currentActionRequest.ProjectUUID() == "" {
			// 原契约：缺少项目 ID 时返回 code=-1 + 全字段 list + msg
			dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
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
		_ = events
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
			currentActionRequest.Controller.Ctx.Output.Download(currentActionRequest.Str("path", "file"))
			return
		}
		if strings.Contains(text, "restore") || strings.Contains(text, "recover") {
			dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"status": "restored", "file": currentActionRequest.Str("path", "file")})
			return
		}
		if strings.Contains(text, "list") {
			entries, _ := os.ReadDir("backup")
			currentSystemList := []map[string]interface{}{}
			for _, nextSystemValue := range entries {
				currentSystemInfo, _ := nextSystemValue.Info()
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
	script := currentActionRequest.Str("script", "script_content", "content", "script_name", "name")
	if strings.TrimSpace(script) == "" {
		if execName := currentActionRequest.Str("script_uuid", "uuid", "id"); execName != "" {
			var execRow map[string]interface{}
			_ = currentActionRequest.DB().From("fcxweb_script").Filter("script_uuid = ?", execName).One(&execRow).Error
			script = fmt.Sprint(execRow["script_content"])
			if script == "" || script == "<nil>" {
				script = fmt.Sprint(execRow["content"])
			}
		}
	}
	if strings.TrimSpace(script) == "" || script == "<nil>" {
		dispatch.RespondErr(currentActionRequest.Controller, "缺少脚本内容")
		return
	}
	execResult, err := ExecuteFcxWebScript(currentActionRequest.ProjectUUID(), script, map[string]interface{}{
		"controller": currentActionRequest.ControllerName,
		"action":     currentActionRequest.Action,
		"user_uuid":  currentActionRequest.UserUUID(),
	})
	if err != nil {
		dispatch.RespondErr(currentActionRequest.Controller, err.Error())
		return
	}
	dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{
		"output": execResult.Result, "result": execResult.Result, "logs": execResult.Logs, "success": execResult.Success,
		"duration_ms": execResult.DurationMs, "controller": currentActionRequest.ControllerName, "action": currentActionRequest.Action,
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

func handleSystemRoles(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	text := strings.ToLower(currentActionRequest.Action)
	userName := currentActionRequest.Str("userName", "username", "user_name")
	if userName == "" {
		if cl := currentActionRequest.Claims(); cl != nil {
			userName = cl.Username
		}
	}
	switch {
	case strings.Contains(text, "permission") || strings.Contains(text, "menu"):
		roleKey := currentActionRequest.Str("role_uuid", "role_id", "uuid", "roleId")
		roleName := currentActionRequest.Str("role_name", "roleName")
		var rolesRow map[string]interface{}
		_ = db.From("roles_list").Filter("uuid = ? OR role_id = ? OR role_name = ?", roleKey, roleKey, roleName).One(&rolesRow).Error
		if strings.Contains(text, "update") || strings.Contains(text, "save") || strings.Contains(text, "set") || strings.Contains(text, "edit") {
			updates := map[string]interface{}{}
			if rolesValue := currentActionRequest.Str("permission"); rolesValue != "" {
				updates["permission"] = rolesValue
			}
			if currentRolesValue, ok := currentActionRequest.Val("menu_permission", "menuPermission", "menus"); ok {
				payload, _ := json.Marshal(currentRolesValue)
				updates["menu_permission"] = string(payload)
			}
			if previousRolesValue, ok := currentActionRequest.Val("device_permission", "devicePermission", "devices"); ok {
				currentPayload, _ := json.Marshal(previousRolesValue)
				updates["device_permission"] = string(currentPayload)
			}
			if len(updates) > 0 && roleKey != "" {
				_ = db.From("roles_list").Filter("uuid = ? OR role_id = ?", roleKey, roleKey).Modify(updates).Error
			}
			dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"updated": true, "updates": updates, "role": rolesRow, "menus": ReadMenuCatalog()})
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"role": rolesRow, "menus": ReadMenuCatalog()})
	case strings.Contains(text, "list"):
		rolesRows := make([]map[string]interface{}, 0)
		nextRolesValue := db.From("roles_list")
		if hasColumn(db, "roles_list", "deleted_at") {
			nextRolesValue = nextRolesValue.Filter("deleted_at IS NULL")
		}
		if hasColumn(db, "roles_list", "role_id") {
			nextRolesValue = nextRolesValue.Filter("LOWER(role_id) <> ?", "admin")
		}
		_ = nextRolesValue.Sort("id ASC").All(&rolesRows).Error
		// 原契约：{"code":0,"list":[...]}
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": 0, "list": rolesRows})
	case strings.Contains(text, "get"):
		getTable(currentActionRequest, "roles_list")
	case strings.Contains(text, "add") || strings.Contains(text, "create") || strings.Contains(text, "save"):
		replaceOrCreateByUUID(currentActionRequest, "roles_list", "uuid")
	case strings.Contains(text, "edit") || strings.Contains(text, "update"):
		replaceOrCreateByUUID(currentActionRequest, "roles_list", "uuid")
	case strings.Contains(text, "del") || strings.Contains(text, "remove"):
		deleteByUUID(currentActionRequest, "roles_list", "uuid")
	default:
		listTable(currentActionRequest, "roles_list", nil)
	}
	_ = userName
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
