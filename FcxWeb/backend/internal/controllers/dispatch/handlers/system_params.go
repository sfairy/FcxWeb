// Package handlers —— 系统参数、插件与 SSE 事件处理。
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

	"fcxweb/backend/internal/config"
	dispatch "fcxweb/backend/internal/controllers/dispatch"
	"fcxweb/backend/internal/license"
	"fcxweb/backend/internal/protocol"
	"fcxweb/backend/internal/protocol/common"
	"fcxweb/backend/internal/task/historydata"
)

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
	for _, textContent := range []string{"gb28181", "gbclient", "mqttbroker", "mqtt", "modbus", "history", "analysis", "log", "opcua", "video", "web", "time"} {
		if strings.Contains(text, textContent) {
			return textContent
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
			observedText := strings.Trim(strings.TrimSpace(line[i+1:]), "\"")
			if section != "" {
				out[section+"."+text] = observedText
			} else {
				out[text] = observedText
			}
		}
	}
	return out
}

func mergeKVConfig(path string, updates map[string]interface{}) error {
	content, _ := os.ReadFile(path)
	lines := strings.Split(string(content), "\n")
	seen := map[string]bool{}
	lowerUpdates := map[string]string{}
	for updateKey := range updates {
		lowerUpdates[strings.ToLower(updateKey)] = updateKey
	}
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
			matchedKey := ""
			matchedValue := interface{}(nil)
			if value, ok := updates[configKey]; ok {
				matchedKey, matchedValue = configKey, value
			} else if value, ok := updates[full]; ok {
				matchedKey, matchedValue = full, value
			} else if updateKey, ok := lowerUpdates[strings.ToLower(configKey)]; ok {
				matchedKey, matchedValue = updateKey, updates[updateKey]
			}
			if matchedKey != "" {
				lines[i] = configKey + "=" + fmt.Sprint(matchedValue)
				seen[strings.ToLower(matchedKey)] = true
			}
		}
	}
	for currentConfigKey, configValue := range updates {
		if !seen[strings.ToLower(currentConfigKey)] && !strings.Contains(currentConfigKey, ".") {
			lines = append(lines, currentConfigKey+"="+fmt.Sprint(configValue))
		}
	}
	return writeFileAtomic(path, []byte(strings.Join(lines, "\n")))
}

// writeFileAtomic 原子写入配置（tmp + rename），失败时清理临时文件。
func writeFileAtomic(path string, payload []byte) error {
	if err := os.MkdirAll(filepath.Dir(path), 0o755); err != nil {
		return err
	}
	scratchPath := path + ".tmp"
	if err := os.WriteFile(scratchPath, payload, 0o644); err != nil {
		return err
	}
	if err := os.Rename(scratchPath, path); err != nil {
		_ = os.Remove(scratchPath)
		return err
	}
	return nil
}

// restoreConfigFile 热加载失败时恢复保存前配置内容与存在性。
func restoreConfigFile(path string, previous []byte, existed bool) {
	if !existed {
		_ = os.Remove(path)
		return
	}
	_ = writeFileAtomic(path, previous)
}

// valueAsInt 将配置值解析为整数（兼容 JSON 数字、字符串与表单值）。
func valueAsInt(value interface{}) (int, bool) {
	switch typed := value.(type) {
	case int:
		return typed, true
	case int64:
		return int(typed), true
	case float64:
		if typed != float64(int(typed)) {
			return 0, false
		}
		return int(typed), true
	case json.Number:
		n, err := typed.Int64()
		if err != nil {
			return 0, false
		}
		return int(n), true
	case string:
		n, err := strconv.Atoi(strings.TrimSpace(typed))
		if err != nil {
			return 0, false
		}
		return n, true
	default:
		return 0, false
	}
}

func valueAsBool(value interface{}) (bool, bool) {
	switch typed := value.(type) {
	case bool:
		return typed, true
	case string:
		lower := strings.ToLower(strings.TrimSpace(typed))
		switch lower {
		case "true", "1", "yes", "on":
			return true, true
		case "false", "0", "no", "off", "":
			return false, true
		}
	}
	return false, false
}

func validatePortValue(key string, value interface{}) error {
	n, ok := valueAsInt(value)
	if !ok || n < 1 || n > 65535 {
		return fmt.Errorf("配置项 %s 端口无效: %v（需为 1-65535）", key, value)
	}
	return nil
}

// validateSystemParamUpdates 校验系统配置更新项：端口范围、枚举、时区与必填依赖。
func validateSystemParamUpdates(typ string, updates map[string]interface{}) error {
	for rawKey, value := range updates {
		key := strings.ToLower(strings.TrimSpace(rawKey))
		switch key {
		case "httpport", "httpsport", "wsport", "brokerport", "modbusserverport",
			"sipport", "port", "rtpport", "http_port", "ws_port", "mqttport":
			if err := validatePortValue(rawKey, value); err != nil {
				return err
			}
		case "ntpport":
			if err := validatePortValue(rawKey, value); err != nil {
				return err
			}
		case "iec104calldelaytime", "ntpchecktime", "serverport", "sip_port":
			if n, ok := valueAsInt(value); !ok || n < 0 {
				return fmt.Errorf("配置项 %s 必须为非负整数: %v", rawKey, value)
			}
		case "enablehttps", "tls", "isenable", "enabled":
			if _, ok := valueAsBool(value); !ok {
				return fmt.Errorf("配置项 %s 必须为布尔值: %v", rawKey, value)
			}
		case "timezone":
			tz := strings.TrimSpace(fmt.Sprint(value))
			if tz != "" {
				if _, err := time.LoadLocation(tz); err != nil {
					return fmt.Errorf("时区无效 %s: %w", tz, err)
				}
			}
		case "historyrecorddbtype":
			n, ok := valueAsInt(value)
			if !ok || n < 0 || n > 4 {
				return fmt.Errorf("历史存储类型无效: %v", value)
			}
		case "influxdburl":
			if text := strings.TrimSpace(fmt.Sprint(value)); text != "" && !strings.HasPrefix(text, "http://") && !strings.HasPrefix(text, "https://") {
				return fmt.Errorf("InfluxDB 地址需以 http:// 或 https:// 开头: %s", text)
			}
		}
	}
	if typ == "web" {
		if enabled, ok := updateBool(updates, "enablehttps"); ok && enabled {
			cert := strings.TrimSpace(updateString(updates, "httpscertfile"))
			keyFile := strings.TrimSpace(updateString(updates, "httpskeyfile"))
			if cert == "" || keyFile == "" {
				return fmt.Errorf("启用 HTTPS 时证书与私钥路径不能为空")
			}
		}
	}
	return nil
}

func updateLookupCI(updates map[string]interface{}, key string) (interface{}, bool) {
	for k, v := range updates {
		if strings.EqualFold(strings.TrimSpace(k), key) {
			return v, true
		}
	}
	return nil, false
}

func updateBool(updates map[string]interface{}, key string) (bool, bool) {
	if v, ok := updateLookupCI(updates, key); ok {
		return valueAsBool(v)
	}
	return false, false
}

func updateString(updates map[string]interface{}, key string) string {
	if v, ok := updateLookupCI(updates, key); ok && v != nil {
		return fmt.Sprint(v)
	}
	return ""
}

// reloadSystemParamConfig 将落盘后的系统配置热加载到运行时；失败返回可诊断错误。
func reloadSystemParamConfig(typ string) error {
	switch typ {
	case "history":
		return historydata.ReloadConfig()
	case "web", "app", "systime", "time":
		return config.ReloadAppConf()
	case "mqtt":
		return protocol.ReloadProtocol("mqtt")
	case "modbus":
		return protocol.ReloadProtocol("modbus")
	case "opcua":
		return protocol.ReloadProtocol("opcua")
	case "mqttbroker":
		return protocol.ReloadProtocol("mqttbroken")
	case "gb28181":
		return protocol.ReloadProtocol("gb28181server")
	}
	return nil
}

func normalizeSystemParamUpdates(typ string, updates map[string]interface{}) map[string]interface{} {
	aliases := map[string]string{}
	switch typ {
	case "web":
		aliases = map[string]string{
			"HTTPPort": "httpport", "WSPort": "wsport", "HTTPsPort": "httpsport",
			"HTTPSEnable": "enablehttps", "HttpsKey": "httpskeyfile", "HttpsCert": "httpscertfile",
		}
	case "history":
		aliases = map[string]string{
			"InfluxdbUrl": "Url", "InfluxdbToken": "Token", "InfluxdbOrg": "Org", "InfluxdbBucket": "Bucket",
		}
	}
	if len(aliases) == 0 {
		return updates
	}
	out := make(map[string]interface{}, len(updates))
	for k, v := range updates {
		if alias, ok := aliases[k]; ok {
			out[alias] = v
		} else {
			out[k] = v
		}
	}
	return out
}

func kvConfigView(content string, prefixSection bool) map[string]interface{} {
	cfg := parseKVConfig(content)
	out := map[string]interface{}{}
	for k, v := range cfg {
		key := k
		if dot := strings.Index(key, "."); dot >= 0 {
			section := key[:dot]
			leaf := key[dot+1:]
			if !prefixSection || strings.HasPrefix(strings.ToLower(leaf), strings.ToLower(section)) {
				key = leaf
			} else {
				key = section + leaf
			}
		}
		out[key] = v
	}
	return out
}

func kvLookupCI(cfg map[string]interface{}, key string) (string, bool) {
	lower := strings.ToLower(key)
	for k, v := range cfg {
		if strings.ToLower(k) == lower {
			if v == nil {
				return "", true
			}
			return fmt.Sprint(v), true
		}
	}
	return "", false
}

func kvStringOrDefault(cfg map[string]interface{}, key, fallback string) string {
	if v, ok := kvLookupCI(cfg, key); ok && v != "" && v != "<nil>" {
		return v
	}
	return fallback
}

func kvBoolOrDefault(cfg map[string]interface{}, key string, fallback bool) bool {
	v, ok := kvLookupCI(cfg, key)
	if !ok || v == "" || v == "<nil>" {
		return fallback
	}
	return strings.EqualFold(v, "true") || v == "1"
}

func kvIntOrDefault(cfg map[string]interface{}, key string, fallback int) int {
	v, ok := kvLookupCI(cfg, key)
	if !ok {
		return fallback
	}
	if n, err := strconv.Atoi(v); err == nil {
		return n
	}
	return fallback
}

func systemWebDataView() map[string]interface{} {
	appCfg := parseKVConfig(stringMustRead(filepath.Join("conf", "app.conf")))
	webCfg := parseKVConfig(stringMustRead(filepath.Join("conf", "systemweb.conf")))
	merged := map[string]interface{}{}
	for k, v := range appCfg {
		merged[k] = v
	}
	for k, v := range webCfg {
		merged[k] = v
	}
	timeCfg := parseKVConfig(stringMustRead(filepath.Join("conf", "systimeconfig.conf")))
	return map[string]interface{}{
		"CheckType":     kvStringOrDefault(timeCfg, "checktype", "1"),
		"NTPCheckTime":  kvStringOrDefault(timeCfg, "ntpchecktime", "1440"),
		"NTPPort":       kvStringOrDefault(timeCfg, "ntpport", "123"),
		"NTPServer":     kvStringOrDefault(timeCfg, "ntpserver", "time.windows.com"),
		"TimeZone":      kvStringOrDefault(timeCfg, "timezone", "Asia/Shanghai"),
		"enablehttps":   kvBoolOrDefault(merged, "enablehttps", false),
		"httpport":      kvIntOrDefault(merged, "httpport", 8081),
		"httpscertfile": kvStringOrDefault(merged, "httpscertfile", ""),
		"httpskeyfile":  kvStringOrDefault(merged, "httpskeyfile", ""),
		"httpsport":     kvIntOrDefault(merged, "httpsport", 443),
		"systemtime":    time.Now().Format("2006-01-02 15:04:05"),
		"wsport":        kvIntOrDefault(merged, "wsport", 443),
	}
}

func systemModbusDataView() map[string]interface{} {
	cfg := kvConfigView(stringMustRead(filepath.Join("conf", "modbus.conf")), true)
	return map[string]interface{}{
		"modbusServerPort":    kvIntOrDefault(cfg, "modbusServerPort", 3000),
		"iec104calldelaytime": kvIntOrDefault(cfg, "iec104calldelaytime", 3000),
	}
}

func systemHistoryConfigView() map[string]interface{} {
	cfg := kvConfigView(stringMustRead(filepath.Join("conf", "historyData.conf")), true)
	defaults := map[string]string{
		"HistoryRecordDbType": "1", "OnceWriteHistoryCounts": "100", "PartitionType": "",
		"TDengineHost": "127.0.0.1", "TDenginePort": "6030", "TDengineUserName": "root", "TDenginePassWord": "taosdata",
		"InfluxdbUrl": "", "InfluxdbVersion": "2", "InfluxdbToken": "", "InfluxdbOrg": "FcxWeb", "InfluxdbBucket": "fcxwebData",
		"PGHost": "", "PGPort": "", "PGDbName": "", "PGUser": "", "PGPassWord": "",
		"ChickHouseHost": "", "ChickHousePort": "", "ChickHouseUserName": "", "ChickHousePassWord": "",
		"ChickHouseDataBase": "", "ChickHouseConnectTimeout": "", "ChickHouseReadTimeout": "",
	}
	out := map[string]interface{}{}
	for k, fallback := range defaults {
		out[k] = kvStringOrDefault(cfg, k, fallback)
	}
	return out
}

func systemMqttDataView() map[string]interface{} {
	cfg := kvConfigView(stringMustRead(filepath.Join("conf", "mqtt.conf")), false)
	keys := []string{
		"isEnable", "mqttCloudPlat", "BrokerHost", "BrokerPort", "UserName", "PassWord", "ClientID",
		"TLS", "certPath", "SubscribeTopic", "PublishTopic",
	}
	out := map[string]interface{}{}
	for _, key := range keys {
		if v, ok := kvLookupCI(cfg, key); ok {
			out[key] = v
		}
	}
	if _, ok := out["isEnable"]; !ok {
		out["isEnable"] = "false"
	}
	if _, ok := out["mqttCloudPlat"]; !ok {
		out["mqttCloudPlat"] = "1"
	}
	return out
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
	state := license.State()
	view := map[string]interface{}{
		"WSPort": wsPort, "WSAddress": wsAddr,
		"IsLicense": state.IsLicense, "IsOEM": state.IsOEM,
		"DefaultLang": "CN", "UserData": nil,
		"IsAuthTimeLimit": state.IsAuthTimeLimit, "IsAuthLimit": state.IsAuthLimit,
		"IsBatch":                  state.IsBatch,
		"ProtectedID":              state.MachineCode,
		"AuthRemainingTimeDays":    state.RemainingDays,
		"AuthRemainingTimeHours":   state.RemainingHours,
		"AuthRemainingTimeMinutes": state.RemainingMinutes,
		"AuthorizationDays":        state.AuthorizationDays,
		"AuthorizationCreateDate":  state.CreateDate,
		"LicenseMessage":           state.Message,
	}
	if state.OEM != nil {
		view["SystemName"] = state.OEM.SystemName
		view["SystemLogo"] = state.OEM.SystemLogo
		view["SystemLoginBg"] = state.OEM.SystemLoginBg
		view["SystemBg"] = state.OEM.SystemBg
		view["SystemCompany"] = state.OEM.SystemCompany
		view["copyright"] = state.OEM.Copyright
	}
	return view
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

func handleSystemParams(currentActionRequest *dispatch.Request) {
	if strings.HasPrefix(currentActionRequest.Action, "GB28181") {
		if handleGB28181Params(currentActionRequest) {
			return
		}
	}
	// 原系统配置 GET 契约：web/modbus/history 返回 {"result":{...}}；mqtt 返回 {"code":-1/0,"result":{...}}。
	switch currentActionRequest.Action {
	case "GetSystemWebData":
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"result": systemWebDataView()})
		return
	case "GetSystemModbusData":
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"result": systemModbusDataView()})
		return
	case "GetSystemHistoryConfig":
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"result": systemHistoryConfigView()})
		return
	case "GetSystemMqttData":
		cfg := systemMqttDataView()
		code := -1
		if strings.EqualFold(fmt.Sprint(cfg["isEnable"]), "true") || fmt.Sprint(cfg["isEnable"]) == "1" {
			code = 0
		}
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": code, "result": cfg})
		return
	}
	typ := sysParamType(currentActionRequest.Action)
	path := sysParamFiles[typ]
	if path == "" {
		path = filepath.Join("conf", typ+".json")
	}
	text := strings.ToLower(currentActionRequest.Action)
	switch {
	case strings.Contains(text, "save") || strings.Contains(text, "set") || strings.Contains(text, "update") || strings.Contains(text, "add") || strings.Contains(text, "edit"):
		updates := map[string]interface{}{}
		for paramsKey, paramsValue := range currentActionRequest.Params {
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
			if err := validateSystemParamUpdates(typ, existing); err != nil {
				dispatch.RespondErr(currentActionRequest.Controller, err.Error())
				return
			}
			previous, readErr := os.ReadFile(path)
			existed := readErr == nil
			if err := writeJSONFile(path, existing); err != nil {
				dispatch.RespondErr(currentActionRequest.Controller, err.Error())
				return
			}
			if err := reloadSystemParamConfig(typ); err != nil {
				restoreConfigFile(path, previous, existed)
				_ = reloadSystemParamConfig(typ)
				dispatch.RespondErr(currentActionRequest.Controller, "配置热加载失败，已回滚: "+err.Error())
				return
			}
			dispatch.RespondOK(currentActionRequest.Controller, existing)
			return
		}
		updates = normalizeSystemParamUpdates(typ, updates)
		if err := validateSystemParamUpdates(typ, updates); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		previous, readErr := os.ReadFile(path)
		existed := readErr == nil
		if err := mergeKVConfig(path, updates); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
		if err := reloadSystemParamConfig(typ); err != nil {
			restoreConfigFile(path, previous, existed)
			_ = reloadSystemParamConfig(typ)
			dispatch.RespondErr(currentActionRequest.Controller, "配置热加载失败，已回滚: "+err.Error())
			return
		}
		content, _ := os.ReadFile(path)
		dispatch.RespondOK(currentActionRequest.Controller, parseKVConfig(string(content)))
	case strings.Contains(text, "ntp") || strings.Contains(text, "synctime") || strings.Contains(text, "test"):
		cfg := parseKVConfig(stringMustRead(path))
		server := fmt.Sprint(cfg["ntpserver"])
		if server == "" || server == "<nil>" {
			server = currentActionRequest.Str("ntpserver", "server", "host")
		}
		port := 123
		if observedText, ok := cfg["ntpport"].(string); ok {
			if number, err := strconv.Atoi(observedText); err == nil {
				port = number
			}
		}
		if server == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "未配置 NTP 服务器")
			return
		}
		conn, err := net.DialTimeout("udp", server+":"+strconv.Itoa(port), 2*time.Second)
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, "NTP 服务器不可达: "+err.Error())
			return
		}
		_ = conn.Close()
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"ok": true, "server": server, "port": port})
	case strings.Contains(text, "gb") && (strings.Contains(text, "status") || strings.Contains(text, "health")):
		cfg := readJSONFile(path, map[string]interface{}{})
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"enabled": true, "config": cfg, "status": "running"})
	case strings.Contains(text, "upload"):
		uploadFileToDir(currentActionRequest, "config")
	default:
		if strings.HasSuffix(path, ".json") {
			dispatch.RespondOK(currentActionRequest.Controller, readJSONFile(path, map[string]interface{}{}))
			return
		}
		dispatch.RespondOK(currentActionRequest.Controller, parseKVConfig(stringMustRead(path)))
	}
}

func stringMustRead(path string) string {
	content, _ := os.ReadFile(path)
	return string(content)
}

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
				if operationOK, currentOperationSucceeded := pluginItem.(bool); currentOperationSucceeded && !operationOK {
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

func handlePlugin(currentActionRequest *dispatch.Request) {
	switch currentActionRequest.Action {
	case "List":
		currentPluginList := pluginList()
		// 原契约：{"code":0,"data":{"list":[...]},"msg":"ok"}
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": 0, "data": map[string]interface{}{"list": currentPluginList}, "msg": "ok"})
	case "Upload":
		if currentActionRequest.Str("name") == "" {
			uploadFileToDir(currentActionRequest, "plugin")
			return
		}
		path := filepath.Join("plugin", filepath.Base(currentActionRequest.Str("name")))
		_ = os.MkdirAll("plugin", 0o755)
		_ = os.WriteFile(path, currentActionRequest.Controller.Ctx.Input.RequestBody, 0o755)
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"name": filepath.Base(path), "path": path})
	case "Status":
		previousPluginList := pluginList()
		pluginName := filepath.Base(currentActionRequest.Str("name", "plugin", "uuid", "id"))
		if pluginName == "" || pluginName == "." {
			dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": -1, "data": nil, "msg": "插件不存在"})
			return
		}
		for _, it := range previousPluginList {
			if fmt.Sprint(it["name"]) == pluginName || fmt.Sprint(it["uuid"]) == pluginName {
				dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": 0, "data": it, "msg": "ok"})
				return
			}
		}
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": -1, "data": nil, "msg": "插件不存在"})
	case "Enable", "Disable":
		currentPluginName := filepath.Base(currentActionRequest.Str("name", "plugin", "uuid", "id"))
		if currentPluginName == "" || currentPluginName == "." {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少插件名称")
			return
		}
		pluginState := loadPluginState()
		enabled := currentActionRequest.Action == "Enable"
		pluginState[currentPluginName] = enabled
		_ = writeJSONFile(pluginStatePath(), pluginState)
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"name": currentPluginName, "is_enable": enabled})
	case "Del":
		previousPluginName := filepath.Base(currentActionRequest.Str("name", "plugin", "uuid", "id"))
		if previousPluginName == "" || previousPluginName == "." {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少插件名称")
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
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"deleted": removed, "name": previousPluginName})
	default:
		handleGenericAction(currentActionRequest)
	}
}

func handleSSE(currentActionRequest *dispatch.Request) {
	if currentActionRequest.Action == "SSEStream" {
		handleSSEStream(currentActionRequest)
		return
	}
	switch currentActionRequest.Action {
	case "Events", "Poll", "GetEvents":
		var sseRows []map[string]interface{}
		sseValue := currentActionRequest.DB().From("runtime_log_event").Filter("deleted_at IS NULL")
		if currentActionRequest.Str("since_version", "since") != "" {
			sseValue = sseValue.Filter("id > ?", currentActionRequest.IntVal(0, "since_version", "since"))
		}
		sseValue.Sort("id asc").LimitN(200).All(&sseRows)
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"version": common.CurrentRealDataVersion(), "items": sseRows})
	case "RealData":
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"version": common.CurrentRealDataVersion(), "points": common.RealDataSnapshot()})
	case "Subscribe":
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"subscribed": true, "version": common.CurrentRealDataVersion()})
	default:
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"version": common.CurrentRealDataVersion(), "stream": "/SSE/Events"})
	}
}

var systemDebugMode bool

// getSystemTimeZone 返回当前时区（systimeconfig.conf timezone，缺省本地）
func getSystemTimeZone() string {
	cfg, err := config.SysTime()
	if err != nil || cfg.Timezone == "" {
		return time.Local.String()
	}
	return cfg.Timezone
}

func init() {
	dispatch.RegisterHandler("FcxWebSystem", handleFcxWebSystem)
	dispatch.RegisterHandler("SystemParams", handleSystemParams)
	dispatch.RegisterHandler("Plugin", handlePlugin)
	dispatch.RegisterHandler("SSE", handleSSE)
}
