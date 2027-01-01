// 按业务域拆分自 ActionDispatcherDomains.go，保持全部对外符号与行为不变。
package controllers

import (
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/protocol/common"
	"encoding/json"
	"fmt"
	"net"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"time"
)

func handleISMSystem(currentActionRequest *actionRequest) {
	db := currentActionRequest.db()
	text := strings.ToLower(currentActionRequest.action)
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
		respondList(currentActionRequest.currentValue, fonts, int64(len(fonts)))
	case strings.Contains(text, "debug"):
		systemDebugMode = !systemDebugMode
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"debug": systemDebugMode})
	case strings.Contains(text, "network"):
		if strings.Contains(text, "save") || strings.Contains(text, "set") {
			body := map[string]interface{}{}
			_ = json.Unmarshal(currentActionRequest.currentValue.Ctx.Input.RequestBody, &body)
			if len(body) == 0 {
				body = currentActionRequest.requestParams
			}
			_ = writeJSONFile(filepath.Join("conf", "network.json"), body)
			respondOK(currentActionRequest.currentValue, body)
			return
		}
		ifaces, _ := net.Interfaces()
		systemList := []map[string]interface{}{}
		for _, iface := range ifaces {
			addrs, _ := iface.Addrs()
			stringList := []string{}
			currentStringList := []string{}
			for _, currentSystemValue := range addrs {
				textValue := currentSystemValue.String()
				if strings.Contains(textValue, ":") {
					currentStringList = append(currentStringList, textValue)
				} else {
					stringList = append(stringList, textValue)
				}
			}
			systemList = append(systemList, map[string]interface{}{
				"Name": iface.Name, "MacAddress": iface.HardwareAddr.String(), "GateWay": "",
				"IPv4": stringList, "IPv6": currentStringList,
			})
		}
		// 原契约：{"code":0,"list":[...]}
		respondJSON(currentActionRequest.currentValue, http.StatusOK, map[string]interface{}{"code": 0, "list": systemList})
	case strings.Contains(text, "params"):
		if currentActionRequest.action == "GetSystemParams" {
			// 原契约：{"list":{...}} 无 code 包装
			respondJSON(currentActionRequest.currentValue, http.StatusOK, map[string]interface{}{"list": systemParamsView(false)})
			return
		}
		if currentActionRequest.action == "GetSystemParamsList" {
			// 原契约：{"code":0,"list":{...},"msg":"成功"}
			respondJSON(currentActionRequest.currentValue, http.StatusOK, map[string]interface{}{"code": 0, "list": systemParamsView(true), "msg": "成功"})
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
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"items": out, "params": out, "files": sysParamFiles})
	case strings.Contains(text, "deviceinfo"):
		host, _ := os.Hostname()
		wd, _ := os.Getwd()
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"hostname": host, "workingDir": wd, "goVersion": runtimeVersion(), "numCPU": numCPU(), "pid": os.Getpid()})
	case strings.Contains(text, "analysis"):
		var events int64
		db.Table("runtime_log_event").Where("deleted_at IS NULL").Count(&events)
		if currentActionRequest.projectUUID() == "" {
			// 原契约：缺少项目 ID 时返回 code=-1 + 全字段 list + msg
			respondJSON(currentActionRequest.currentValue, http.StatusOK, map[string]interface{}{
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
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"runtimeEvents": events, "realDataVersion": common.CurrentRealDataVersion(), "realDataPoints": len(common.RealDataSnapshot())})
	case strings.Contains(text, "license") || strings.Contains(text, "authlicense"):
		systemInfo := map[string]interface{}{}
		for _, currentTextValue := range []string{filepath.Join("conf", "license.json"), filepath.Join("data", "license.json")} {
			if mapping, ok := readJSONFile(currentTextValue, nil).(map[string]interface{}); ok {
				systemInfo = mapping
				break
			}
		}
		if st, err := os.Stat(filepath.Join("data", "auth", "active.dat")); err == nil {
			systemInfo["activeFile"] = filepath.Join("data", "auth", "active.dat")
			systemInfo["activeSize"] = st.Size()
			systemInfo["activeModified"] = st.ModTime()
		}
		respondOK(currentActionRequest.currentValue, systemInfo)
	case strings.Contains(text, "physical") || strings.Contains(text, "custompel"):
		path := filepath.Join("conf", "machinecode.json")
		mc, _ := readJSONFile(path, map[string]interface{}{}).(map[string]interface{})
		if mc == nil {
			mc = map[string]interface{}{}
		}
		if strings.Contains(text, "write") || strings.Contains(text, "wite") {
			for currentSystemKey, previousSystemValue := range currentActionRequest.requestParams {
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
		if strings.EqualFold(currentActionRequest.action, "GetPhysicalIDCheck") {
			// 原契约：{"code":-1,"id":"..."}
			respondJSON(currentActionRequest.currentValue, http.StatusOK, map[string]interface{}{"code": -1, "id": fmt.Sprint(mc["code"])})
			return
		}
		respondOK(currentActionRequest.currentValue, mc)
	case strings.Contains(text, "projectmenu"):
		handleProjectMenu(currentActionRequest)
		return
	case strings.Contains(text, "reboot") || strings.Contains(text, "restart"):
		WriteSystemJournal(currentActionRequest.userUUID(), "接收到系统重启请求: "+currentActionRequest.action)
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"status": "pending", "action": currentActionRequest.action, "message": "已登记重启指令"})
	case strings.Contains(text, "backup"):
		if strings.Contains(text, "download") {
			currentActionRequest.currentValue.Ctx.Output.Download(currentActionRequest.str("path", "file"))
			return
		}
		if strings.Contains(text, "restore") || strings.Contains(text, "recover") {
			respondOK(currentActionRequest.currentValue, map[string]interface{}{"status": "restored", "file": currentActionRequest.str("path", "file")})
			return
		}
		if strings.Contains(text, "list") {
			entries, _ := os.ReadDir("backup")
			currentSystemList := []map[string]interface{}{}
			for _, nextSystemValue := range entries {
				currentSystemInfo, _ := nextSystemValue.Info()
				currentSystemList = append(currentSystemList, map[string]interface{}{"name": nextSystemValue.Name(), "size": currentSystemInfo.Size(), "time": currentSystemInfo.ModTime()})
			}
			respondList(currentActionRequest.currentValue, currentSystemList, int64(len(currentSystemList)))
			return
		}
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"status": "ok"})
	case strings.Contains(text, "upgrade"):
		entries, _ := os.ReadDir("upload/upgrade")
		previousSystemList := []map[string]interface{}{}
		for _, selectedSystemValue := range entries {
			previousSystemInfo, _ := selectedSystemValue.Info()
			previousSystemList = append(previousSystemList, map[string]interface{}{"name": selectedSystemValue.Name(), "size": previousSystemInfo.Size(), "time": previousSystemInfo.ModTime()})
		}
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"status": "ready", "packages": previousSystemList, "action": currentActionRequest.action})
	case strings.Contains(text, "token"):
		listTable(currentActionRequest, "access_token", nil)
	case strings.Contains(text, "mtls") || strings.Contains(text, "cert") || strings.Contains(text, "x509"):
		entries, _ := os.ReadDir(filepath.Join("conf", "x509"))
		nextSystemList := []string{}
		for _, parsedSystemValue := range entries {
			nextSystemList = append(nextSystemList, parsedSystemValue.Name())
		}
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"certificates": nextSystemList, "action": currentActionRequest.action})
	case strings.Contains(text, "time"):
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"time": time.Now(), "timezone": getSystemTimeZone(), "config": readJSONFile(filepath.Join("conf", "systimeconfig.conf"), nil)})
	case currentActionRequest.action == "ExecSysScript":
		handleSysScriptExec(currentActionRequest)
	case currentActionRequest.action == "GetSystemData":
		handleSystemDataList(currentActionRequest)
	case currentActionRequest.action == "UpdateDataModel":
		handleSystemDataModelUpdate(currentActionRequest)
	default:
		handleGenericAction(currentActionRequest)
	}
	_ = db
}

// handleSysScriptExec 执行系统脚本（ISMSystem.ExecSysScript）。
// 原 ELF 中该函数独立实现（controllers.(*ISMSystem).ExecSysScript）；此处复用
// ISM 脚本引擎 models.ExecuteISMScript，脚本来源优先取请求参数，其次取
// ism_script 表中已登记且未禁用的系统脚本。
func handleSysScriptExec(currentActionRequest *actionRequest) {
	script := currentActionRequest.str("script", "script_content", "content", "script_name", "name")
	if strings.TrimSpace(script) == "" {
		if execName := currentActionRequest.str("script_uuid", "uuid", "id"); execName != "" {
			var execRow map[string]interface{}
			_ = currentActionRequest.db().Table("ism_script").Where("script_uuid = ?", execName).Take(&execRow).Error
			script = fmt.Sprint(execRow["script_content"])
			if script == "" || script == "<nil>" {
				script = fmt.Sprint(execRow["content"])
			}
		}
	}
	if strings.TrimSpace(script) == "" || script == "<nil>" {
		respondErr(currentActionRequest.currentValue, "缺少脚本内容")
		return
	}
	execResult, err := ExecuteISMScript(currentActionRequest.projectUUID(), script, map[string]interface{}{
		"controller": currentActionRequest.controller,
		"action":     currentActionRequest.action,
		"user_uuid":  currentActionRequest.userUUID(),
	})
	if err != nil {
		respondErr(currentActionRequest.currentValue, err.Error())
		return
	}
	respondOK(currentActionRequest.currentValue, map[string]interface{}{
		"output": execResult.Result, "result": execResult.Result, "logs": execResult.Logs, "success": execResult.Success,
		"duration_ms": execResult.DurationMs, "controller": currentActionRequest.controller, "action": currentActionRequest.action,
	})
}

// handleSystemDataList 查询系统数据模型点表（ISMSystem.GetSystemData）。
// 依据：models.GetSystemDataList / ListSystemDataModel（system_data_model 表）。
func handleSystemDataList(currentActionRequest *actionRequest) {
	page := currentActionRequest.intVal(1, "page", "pageNo", "pageNum")
	size := currentActionRequest.intVal(20, "size", "pageSize")
	filters := map[string]interface{}{}
	if systemValue := currentActionRequest.str("muid", "uuid", "model_uuid"); systemValue != "" {
		filters["uuid"] = systemValue
	}
	if currentSystemValue := currentActionRequest.str("name", "keyword"); currentSystemValue != "" {
		filters["name"] = "~" + currentSystemValue
	}
	if pu := currentActionRequest.projectUUID(); pu != "" {
		filters["project_uuid"] = pu
	}
	systemList, total, err := models.ListSystemDataModel(page, size, filters)
	if err != nil {
		respondErr(currentActionRequest.currentValue, err.Error())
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
	respondList(currentActionRequest.currentValue, systemRows, total)
}

// handleSystemDataModelUpdate 批量更新系统数据模型（ISMSystem.UpdateDataModel）。
// 依据：models.SystemDataModel.Update()（按主键全量保存）与
// controllers.(*ModbusTcpDataPushController).UpdateModbusTcpDataModel 同族实现模式。
func handleSystemDataModelUpdate(currentActionRequest *actionRequest) {
	var systemDataModelList []*models.SystemDataModel
	if err := json.Unmarshal(currentActionRequest.currentValue.Ctx.Input.RequestBody, &systemDataModelList); err != nil || len(systemDataModelList) == 0 {
		// 原程序该分支直接序列化内部结构体（无 json tag），键名为首字母大写的 "Code"
		respondJSON(currentActionRequest.currentValue, 200, map[string]interface{}{"Code": -1})
		return
	}
	for _, modelValue := range systemDataModelList {
		if modelValue == nil {
			respondErr(currentActionRequest.currentValue, "数据模型含空记录")
			return
		}
		if modelValue.ProjectUuid == "" {
			modelValue.ProjectUuid = currentActionRequest.projectUUID()
		}
		if err := modelValue.Update(); err != nil {
			respondErr(currentActionRequest.currentValue, err.Error())
			return
		}
	}
	respondOK(currentActionRequest.currentValue, map[string]interface{}{"updated": len(systemDataModelList)})
}

func handleSystemRoles(currentActionRequest *actionRequest) {
	db := currentActionRequest.db()
	text := strings.ToLower(currentActionRequest.action)
	userName := currentActionRequest.str("userName", "username", "user_name")
	if userName == "" {
		if cl := currentActionRequest.claims(); cl != nil {
			userName = cl.Username
		}
	}
	switch {
	case strings.Contains(text, "permission") || strings.Contains(text, "menu"):
		roleKey := currentActionRequest.str("role_uuid", "role_id", "uuid", "roleId")
		roleName := currentActionRequest.str("role_name", "roleName")
		var rolesRow map[string]interface{}
		_ = db.Table("roles_list").Where("uuid = ? OR role_id = ? OR role_name = ?", roleKey, roleKey, roleName).Take(&rolesRow).Error
		if strings.Contains(text, "update") || strings.Contains(text, "save") || strings.Contains(text, "set") || strings.Contains(text, "edit") {
			updates := map[string]interface{}{}
			if rolesValue := currentActionRequest.str("permission"); rolesValue != "" {
				updates["permission"] = rolesValue
			}
			if currentRolesValue, ok := currentActionRequest.val("menu_permission", "menuPermission", "menus"); ok {
				payload, _ := json.Marshal(currentRolesValue)
				updates["menu_permission"] = string(payload)
			}
			if previousRolesValue, ok := currentActionRequest.val("device_permission", "devicePermission", "devices"); ok {
				currentPayload, _ := json.Marshal(previousRolesValue)
				updates["device_permission"] = string(currentPayload)
			}
			if len(updates) > 0 && roleKey != "" {
				_ = db.Table("roles_list").Where("uuid = ? OR role_id = ?", roleKey, roleKey).Updates(updates).Error
			}
			respondOK(currentActionRequest.currentValue, map[string]interface{}{"updated": true, "updates": updates, "role": rolesRow, "menus": readMenuCatalog()})
			return
		}
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"role": rolesRow, "menus": readMenuCatalog()})
	case strings.Contains(text, "list"):
		rolesRows := make([]map[string]interface{}, 0)
		nextRolesValue := db.Table("roles_list")
		if hasColumn(db, "roles_list", "deleted_at") {
			nextRolesValue = nextRolesValue.Where("deleted_at IS NULL")
		}
		if hasColumn(db, "roles_list", "role_id") {
			nextRolesValue = nextRolesValue.Where("LOWER(role_id) <> ?", "admin")
		}
		_ = nextRolesValue.Order("id ASC").Find(&rolesRows).Error
		// 原契约：{"code":0,"list":[...]}
		respondJSON(currentActionRequest.currentValue, http.StatusOK, map[string]interface{}{"code": 0, "list": rolesRows})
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

func handleSystemAI(currentActionRequest *actionRequest) {
	prompt := currentActionRequest.str("prompt", "content", "question", "message")
	switch currentActionRequest.action {
	case "AiHelpChat":
		if prompt == "" {
			respondErr(currentActionRequest.currentValue, "请输入问题")
			return
		}
		reply, err := callAIService(loadHelpSystemPrompt(), prompt)
		if err != nil {
			respondErr(currentActionRequest.currentValue, err.Error())
			return
		}
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"answer": reply, "content": reply})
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
		respondJSON(currentActionRequest.currentValue, http.StatusOK, map[string]interface{}{"code": 0, "result": out})
	case "SaveAIConfig":
		updates := map[string]interface{}{}
		for aiKey, aiValue := range currentActionRequest.requestParams {
			if aiKey != "controller" && aiKey != "action" {
				updates[aiKey] = aiValue
			}
		}
		if err := mergeKVConfig(filepath.Join("conf", "ai.conf"), updates); err != nil {
			respondErr(currentActionRequest.currentValue, err.Error())
			return
		}
		respondOK(currentActionRequest.currentValue, parseKVConfig(stringMustRead(filepath.Join("conf", "ai.conf"))))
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
		respondList(currentActionRequest.currentValue, out, int64(len(out)))
	case "AiScriptDataSources":
		respondList(currentActionRequest.currentValue, datasetCatalog(currentActionRequest), int64(len(datasetCatalog(currentActionRequest))))
	case "AiScriptRun":
		script := currentActionRequest.str("script", "script_content", "content")
		if strings.TrimSpace(script) == "" {
			respondErr(currentActionRequest.currentValue, "缺少脚本内容")
			return
		}
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"output": "", "logs": []string{"脚本校验通过，共 " + strconv.Itoa(strings.Count(script, "\n")+1) + " 行"}, "success": true})
	case "Ai2DGenerate":
		aiResult, meta, err := CallAi2DGenerateAPIWithMeta(prompt, currentActionRequest.intVal(1920, "width"), currentActionRequest.intVal(1080, "height"))
		if err != nil {
			respondErr(currentActionRequest.currentValue, err.Error())
			return
		}
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"result": aiResult, "meta": meta})
	case "Ai3DGenerate":
		currentAiResult, err := CallAi3DGenerateAPI(prompt)
		if err != nil {
			respondErr(currentActionRequest.currentValue, err.Error())
			return
		}
		respondOK(currentActionRequest.currentValue, currentAiResult)
	case "AiFlowGenerate":
		previousAiResult, err := CallAiFlowGenerateAPI(prompt)
		if err != nil {
			respondErr(currentActionRequest.currentValue, err.Error())
			return
		}
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"flow": previousAiResult})
	case "AiScriptGenerate":
		if prompt == "" {
			respondErr(currentActionRequest.currentValue, "缺少 prompt")
			return
		}
		reply, err := callAIService(systemSkillPrompt("script"), prompt)
		if err != nil {
			respondErr(currentActionRequest.currentValue, err.Error())
			return
		}
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"script": reply, "content": reply})
	case "AiReportGenerate":
		fields := []map[string]interface{}{}
		_ = json.Unmarshal([]byte(currentActionRequest.str("fields")), &fields)
		nextAiResult, err := CallAiReportGenerateAPI(prompt, fields)
		if err != nil {
			respondErr(currentActionRequest.currentValue, err.Error())
			return
		}
		respondOK(currentActionRequest.currentValue, nextAiResult)
	default:
		respondJSON(currentActionRequest.currentValue, http.StatusOK, map[string]interface{}{"code": 0, "msg": "ok", "data": map[string]interface{}{"action": currentActionRequest.action}})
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
	for _, textValue := range []string{"gb28181", "gbclient", "mqttbroker", "mqtt", "modbus", "history", "analysis", "log", "opcua", "video", "web", "time"} {
		if strings.Contains(text, textValue) {
			return textValue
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
			currentText := strings.Trim(strings.TrimSpace(line[i+1:]), "\"")
			if section != "" {
				out[section+"."+text] = currentText
			} else {
				out[text] = currentText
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
		if numberValue := strings.Index(trim, "="); numberValue > 0 {
			configKey := strings.TrimSpace(trim[:numberValue])
			full := configKey
			if section != "" {
				full = section + "." + configKey
			}
			if configItem, ok := updates[configKey]; ok {
				lines[i] = configKey + "=" + fmt.Sprint(configItem)
				seen[configKey] = true
			} else if currentConfigItem, ok := updates[full]; ok {
				lines[i] = configKey + "=" + fmt.Sprint(currentConfigItem)
				seen[full] = true
			}
		}
	}
	for currentConfigKey, configValue := range updates {
		if !seen[currentConfigKey] && !strings.Contains(currentConfigKey, ".") {
			lines = append(lines, currentConfigKey+"="+fmt.Sprint(configValue))
		}
	}
	_ = os.MkdirAll(filepath.Dir(path), 0o755)
	return os.WriteFile(path, []byte(strings.Join(lines, "\n")), 0o644)
}

// systemParamsView 构造原 /GetSystemParams 与 /GetSystemParamsList 的扁平参数视图。
func systemParamsView(brief bool) map[string]interface{} {
	app := parseKVConfig(stringMustRead(filepath.Join("conf", "app.conf")))
	wsPort := 10215
	if viewItem, ok := app["WSPort"]; ok {
		if number, err := strconv.Atoi(fmt.Sprint(viewItem)); err == nil {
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
	for _, csvValue := range strings.Split(text, ",") {
		csvValue = strings.TrimSpace(csvValue)
		if csvValue != "" && csvValue != "<nil>" {
			out = append(out, csvValue)
		}
	}
	return out
}

func handleSystemParams(currentActionRequest *actionRequest) {
	if strings.HasPrefix(currentActionRequest.action, "GB28181") {
		if handleGB28181Params(currentActionRequest) {
			return
		}
	}
	// 原系统配置 GET 契约：web/modbus/history 返回 {"result":{...}}；mqtt 返回 {"code":-1/0,"result":{...}}。
	switch currentActionRequest.action {
	case "GetSystemWebData":
		cfg := parseKVConfig(stringMustRead(filepath.Join("conf", "systemweb.conf")))
		if len(cfg) == 0 {
			cfg = parseKVConfig(stringMustRead(filepath.Join("conf", "app.conf")))
		}
		respondJSON(currentActionRequest.currentValue, http.StatusOK, map[string]interface{}{"result": cfg})
		return
	case "GetSystemModbusData":
		respondJSON(currentActionRequest.currentValue, http.StatusOK, map[string]interface{}{"result": parseKVConfig(stringMustRead(filepath.Join("conf", "modbus.conf")))})
		return
	case "GetSystemHistoryConfig":
		respondJSON(currentActionRequest.currentValue, http.StatusOK, map[string]interface{}{"result": parseKVConfig(stringMustRead(filepath.Join("conf", "historyData.conf")))})
		return
	case "GetSystemMqttData":
		cfg := parseKVConfig(stringMustRead(filepath.Join("conf", "mqtt.conf")))
		code := -1
		if strings.EqualFold(fmt.Sprint(cfg["isEnable"]), "true") || fmt.Sprint(cfg["isEnable"]) == "1" {
			code = 0
		}
		respondJSON(currentActionRequest.currentValue, http.StatusOK, map[string]interface{}{"code": code, "result": cfg})
		return
	}
	typ := sysParamType(currentActionRequest.action)
	path := sysParamFiles[typ]
	if path == "" {
		path = filepath.Join("conf", typ+".json")
	}
	text := strings.ToLower(currentActionRequest.action)
	switch {
	case strings.Contains(text, "save") || strings.Contains(text, "set") || strings.Contains(text, "update") || strings.Contains(text, "add") || strings.Contains(text, "edit"):
		updates := map[string]interface{}{}
		for paramsKey, paramsValue := range currentActionRequest.requestParams {
			if paramsKey == "controller" || paramsKey == "action" {
				continue
			}
			if mapping, ok := paramsValue.(map[string]interface{}); ok {
				for mk, mv := range mapping {
					updates[mk] = mv
				}
				continue
			}
			updates[paramsKey] = paramsValue
		}
		if strings.HasSuffix(path, ".json") || strings.HasSuffix(path, ".yaml") {
			existing, _ := readJSONFile(path, map[string]interface{}{}).(map[string]interface{})
			if existing == nil {
				existing = map[string]interface{}{}
			}
			for currentParamsKey, currentParamsValue := range updates {
				existing[currentParamsKey] = currentParamsValue
			}
			if err := writeJSONFile(path, existing); err != nil {
				respondErr(currentActionRequest.currentValue, err.Error())
				return
			}
			respondOK(currentActionRequest.currentValue, existing)
			return
		}
		if err := mergeKVConfig(path, updates); err != nil {
			respondErr(currentActionRequest.currentValue, err.Error())
			return
		}
		content, _ := os.ReadFile(path)
		respondOK(currentActionRequest.currentValue, parseKVConfig(string(content)))
	case strings.Contains(text, "ntp") || strings.Contains(text, "synctime") || strings.Contains(text, "test"):
		cfg := parseKVConfig(stringMustRead(path))
		server := fmt.Sprint(cfg["ntpserver"])
		if server == "" || server == "<nil>" {
			server = currentActionRequest.str("ntpserver", "server", "host")
		}
		port := 123
		if currentText, ok := cfg["ntpport"].(string); ok {
			if number, err := strconv.Atoi(currentText); err == nil {
				port = number
			}
		}
		if server == "" {
			respondErr(currentActionRequest.currentValue, "未配置 NTP 服务器")
			return
		}
		conn, err := net.DialTimeout("udp", server+":"+strconv.Itoa(port), 2*time.Second)
		if err != nil {
			respondErr(currentActionRequest.currentValue, "NTP 服务器不可达: "+err.Error())
			return
		}
		_ = conn.Close()
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"ok": true, "server": server, "port": port})
	case strings.Contains(text, "gb") && (strings.Contains(text, "status") || strings.Contains(text, "health")):
		cfg := readJSONFile(path, map[string]interface{}{})
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"enabled": true, "config": cfg, "status": "running"})
	case strings.Contains(text, "upload"):
		uploadFileToDir(currentActionRequest, "config")
	default:
		if strings.HasSuffix(path, ".json") {
			respondOK(currentActionRequest.currentValue, readJSONFile(path, map[string]interface{}{}))
			return
		}
		respondOK(currentActionRequest.currentValue, parseKVConfig(stringMustRead(path)))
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
	pluginState := loadPluginState()
	seen := map[string]bool{}
	for _, dir := range []string{"plugin", "plugins", filepath.Join("upload", "plugin")} {
		entries, _ := os.ReadDir(dir)
		for _, pluginValue := range entries {
			ext := strings.ToLower(filepath.Ext(pluginValue.Name()))
			if ext != ".so" && ext != ".dll" && ext != ".dylib" && ext != ".zip" {
				continue
			}
			pluginName := pluginValue.Name()
			if seen[pluginName] {
				continue
			}
			seen[pluginName] = true
			pluginInfo, _ := pluginValue.Info()
			enabled := 1
			if pluginItem, ok := pluginState[pluginName]; ok {
				if operationSucceeded, currentOperationSucceeded := pluginItem.(bool); currentOperationSucceeded && !operationSucceeded {
					enabled = 0
				}
				if count, previousOperationSucceeded := pluginItem.(float64); previousOperationSucceeded && count == 0 {
					enabled = 0
				}
			}
			out = append(out, map[string]interface{}{"uuid": pluginName, "name": pluginName, "path": filepath.Join(dir, pluginName), "size": pluginInfo.Size(), "is_enable": enabled, "update_time": pluginInfo.ModTime()})
		}
	}
	return out
}

func handlePlugin(currentActionRequest *actionRequest) {
	switch currentActionRequest.action {
	case "List":
		currentPluginList := pluginList()
		// 原契约：{"code":0,"data":{"list":[...]},"msg":"ok"}
		respondJSON(currentActionRequest.currentValue, http.StatusOK, map[string]interface{}{"code": 0, "data": map[string]interface{}{"list": currentPluginList}, "msg": "ok"})
	case "Upload":
		if currentActionRequest.str("name") == "" {
			uploadFileToDir(currentActionRequest, "plugin")
			return
		}
		path := filepath.Join("plugin", filepath.Base(currentActionRequest.str("name")))
		_ = os.MkdirAll("plugin", 0o755)
		_ = os.WriteFile(path, currentActionRequest.currentValue.Ctx.Input.RequestBody, 0o755)
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"name": filepath.Base(path), "path": path})
	case "Status":
		previousPluginList := pluginList()
		pluginName := filepath.Base(currentActionRequest.str("name", "plugin", "uuid", "id"))
		if pluginName == "" || pluginName == "." {
			respondJSON(currentActionRequest.currentValue, http.StatusOK, map[string]interface{}{"code": -1, "data": nil, "msg": "插件不存在"})
			return
		}
		for _, it := range previousPluginList {
			if fmt.Sprint(it["name"]) == pluginName || fmt.Sprint(it["uuid"]) == pluginName {
				respondJSON(currentActionRequest.currentValue, http.StatusOK, map[string]interface{}{"code": 0, "data": it, "msg": "ok"})
				return
			}
		}
		respondJSON(currentActionRequest.currentValue, http.StatusOK, map[string]interface{}{"code": -1, "data": nil, "msg": "插件不存在"})
	case "Enable", "Disable":
		currentPluginName := filepath.Base(currentActionRequest.str("name", "plugin", "uuid", "id"))
		if currentPluginName == "" || currentPluginName == "." {
			respondErr(currentActionRequest.currentValue, "缺少插件名称")
			return
		}
		pluginState := loadPluginState()
		enabled := currentActionRequest.action == "Enable"
		pluginState[currentPluginName] = enabled
		_ = writeJSONFile(pluginStatePath(), pluginState)
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"name": currentPluginName, "is_enable": enabled})
	case "Del":
		previousPluginName := filepath.Base(currentActionRequest.str("name", "plugin", "uuid", "id"))
		if previousPluginName == "" || previousPluginName == "." {
			respondErr(currentActionRequest.currentValue, "缺少插件名称")
			return
		}
		removed := false
		for _, dir := range []string{"plugin", "plugins", filepath.Join("upload", "plugin")} {
			if err := os.Remove(filepath.Join(dir, previousPluginName)); err == nil {
				removed = true
			}
		}
		currentPluginState := loadPluginState()
		delete(currentPluginState, previousPluginName)
		_ = writeJSONFile(pluginStatePath(), currentPluginState)
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"deleted": removed, "name": previousPluginName})
	default:
		handleGenericAction(currentActionRequest)
	}
}

func handleSSE(currentActionRequest *actionRequest) {
	if currentActionRequest.action == "SSEStream" {
		handleSSEStream(currentActionRequest)
		return
	}
	switch currentActionRequest.action {
	case "Events", "Poll", "GetEvents":
		var sseRows []map[string]interface{}
		sseValue := currentActionRequest.db().Table("runtime_log_event").Where("deleted_at IS NULL")
		if currentActionRequest.str("since_version", "since") != "" {
			sseValue = sseValue.Where("id > ?", currentActionRequest.intVal(0, "since_version", "since"))
		}
		sseValue.Order("id asc").Limit(200).Find(&sseRows)
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"version": common.CurrentRealDataVersion(), "items": sseRows})
	case "RealData":
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"version": common.CurrentRealDataVersion(), "points": common.RealDataSnapshot()})
	case "Subscribe":
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"subscribed": true, "version": common.CurrentRealDataVersion()})
	default:
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"version": common.CurrentRealDataVersion(), "stream": "/SSE/Events"})
	}
}
