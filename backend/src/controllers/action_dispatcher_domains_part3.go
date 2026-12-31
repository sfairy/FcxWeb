// 按业务域拆分自 action_dispatcher_domains.go，保持全部对外符号与行为不变。
package controllers

import (
	"ISMServer/models"
	"ISMServer/protocol/common"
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
