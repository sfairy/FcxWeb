package handlers

import (
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"time"

	dispatch "fcxweb/backend/internal/controllers/dispatch"
	gb "fcxweb/backend/internal/protocol/gb28181server"
	gbconfig "fcxweb/backend/internal/protocol/gb28181server/config"
)

func handleWebComponent(currentActionRequest *dispatch.Request) {
	switch currentActionRequest.Action {
	case "List":
		componentValue := readJSONFile(filepath.Join("conf", "web_component.json"), []interface{}{})
		if valueList, ok := componentValue.([]interface{}); ok {
			dispatch.RespondList(currentActionRequest.Controller, valueList, int64(len(valueList)))
			return
		}
		dispatch.RespondList(currentActionRequest.Controller, []interface{}{}, 0)
	case "Asset":
		entries, _ := os.ReadDir("static")
		assets := []string{}
		for _, currentComponentValue := range entries {
			assets = append(assets, currentComponentValue.Name())
		}
		dispatch.RespondList(currentActionRequest.Controller, assets, int64(len(assets)))
	case "Upload":
		uploadFileToDir(currentActionRequest, "web_component")
	default:
		handleGenericAction(currentActionRequest)
	}
}

func runtimeVersion() string { return runtimeVersionString() }

func numCPU() int { return runtimeNumCPU() }

func runtimeVersionString() string {
	content, _ := os.ReadFile(filepath.Join("conf", "app.conf"))
	for _, line := range strings.Split(string(content), "\n") {
		if strings.HasPrefix(strings.TrimSpace(line), "servername=") {
			return strings.TrimSpace(strings.TrimPrefix(strings.TrimSpace(line), "servername="))
		}
	}
	return "ISM"
}

func runtimeNumCPU() int {
	number := 1
	if cpuValue := os.Getenv("GOMAXPROCS"); cpuValue != "" {
		if currentNumber, err := strconv.Atoi(cpuValue); err == nil && currentNumber > 0 {
			number = currentNumber
		}
	}
	return number
}

func handleProjectMenu(currentActionRequest *dispatch.Request) {
	db := currentActionRequest.DB()
	text := strings.ToLower(currentActionRequest.Action)
	pu := currentActionRequest.ProjectUUID()
	if strings.Contains(text, "save") || strings.Contains(text, "update") || strings.Contains(text, "add") {
		menuRow := sanitizeRow(currentActionRequest, "project_menu_config", currentActionRequest.Params, false)
		var cnt int64
		db.From("project_menu_config").Filter("project_uuid = ?", pu).Total(&cnt)
		if cnt > 0 {
			_ = db.From("project_menu_config").Filter("project_uuid = ?", pu).Modify(menuRow).Error
		} else {
			menuRow["project_uuid"] = pu
			menuRow["created_at"] = time.Now()
			menuRow["updated_at"] = time.Now()
			_ = db.From("project_menu_config").Insert(menuRow).Error
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"saved": true, "project_uuid": pu})
		return
	}
	if strings.Contains(text, "pool") {
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"menus": ReadMenuCatalog()})
		return
	}
	var currentMenuRow map[string]interface{}
	_ = db.From("project_menu_config").Filter("project_uuid = ?", pu).One(&currentMenuRow).Error
	if len(currentMenuRow) == 0 {
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"project_uuid": pu, "menus": ReadMenuCatalog()})
		return
	}
	dispatch.RespondOK(currentActionRequest.Controller, currentMenuRow)
}

func handleGB28181Params(currentActionRequest *dispatch.Request) bool {
	db := currentActionRequest.DB()
	action := currentActionRequest.Action
	switch action {
	case "GB28181ChannelAnalysisList":
		listTable(currentActionRequest, "gb28181_channel_analysis", nil)
	case "GB28181ChannelAnalysisSet":
		paramsRow := sanitizeRow(currentActionRequest, "gb28181_channel_analysis", currentActionRequest.Params, false)
		devID := currentActionRequest.Str("device_id", "deviceId")
		chID := currentActionRequest.Str("channel_id", "channelId")
		var cnt int64
		db.From("gb28181_channel_analysis").Filter("device_id = ? AND channel_id = ?", devID, chID).Total(&cnt)
		if cnt > 0 {
			_ = db.From("gb28181_channel_analysis").Filter("device_id = ? AND channel_id = ?", devID, chID).Modify(paramsRow).Error
		} else {
			paramsRow["created_at"] = time.Now()
			paramsRow["updated_at"] = time.Now()
			_ = db.From("gb28181_channel_analysis").Insert(paramsRow).Error
		}
		gb.BridgeReload()
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"device_id": devID, "channel_id": chID, "saved": true})
	case "GB28181ChannelAnalysisDelete":
		devID := currentActionRequest.Str("device_id", "deviceId")
		chID := currentActionRequest.Str("channel_id", "channelId")
		paramsResult := db.From("gb28181_channel_analysis").Filter("device_id = ? AND channel_id = ?", devID, chID).Change("deleted_at", time.Now())
		gb.BridgeReload()
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"deleted": paramsResult.RowsAffected})
	case "GB28181ServerHealth", "GetGB28181ServerHealth":
		dispatch.RespondOK(currentActionRequest.Controller, gb.BridgeHealth())
	case "GB28181ServerStatus", "GetGB28181ServerStatus", "GetGB28181Status":
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"health": gb.BridgeHealth(), "config": gb.BridgeConfig(), "devices": gb.BridgeDevices(), "sessions": gb.BridgeSessions()})
	case "GB28181ServerPositions", "GB28181ServerPTZPositions", "GB28181ServerPTZPositionSubscribe":
		table := "gb28181_position"
		if strings.Contains(action, "PTZ") {
			table = "gb28181_ptz_position"
		}
		var paramsRows []map[string]interface{}
		paramsValue := db.From(table).Filter("deleted_at IS NULL").Sort("id desc").LimitN(200)
		if deviceID := currentActionRequest.Str("device_id", "deviceId", "deviceID"); deviceID != "" {
			paramsValue = paramsValue.Filter("device_id = ?", deviceID)
		}
		paramsValue.All(&paramsRows)
		dispatch.RespondList(currentActionRequest.Controller, paramsRows, int64(len(paramsRows)))
	case "GB28181ServerAlarmEvents":
		var currentParamsRows []map[string]interface{}
		currentParamsValue := db.From("gb28181_alarm_event").Filter("deleted_at IS NULL").Sort("id desc").LimitN(200)
		if deviceID := currentActionRequest.Str("device_id", "deviceId", "deviceID"); deviceID != "" {
			currentParamsValue = currentParamsValue.Filter("device_id = ?", deviceID)
		}
		currentParamsValue.All(&currentParamsRows)
		dispatch.RespondList(currentActionRequest.Controller, currentParamsRows, int64(len(currentParamsRows)))
	case "GB28181ServerPTZControl":
		speed, _ := strconv.Atoi(currentActionRequest.Str("speed"))
		if speed <= 0 || speed > 255 {
			speed = 128
		}
		if err := gb.BridgePTZControl(currentActionRequest.Str("device_id", "deviceId", "deviceID"), currentActionRequest.Str("channel_id", "channelId", "channelID"), currentActionRequest.Str("action", "cmd", "command"), uint8(speed)); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return true
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"controlled": true})
	case "GB28181ServerPTZPreciseControl":
		number, _ := strconv.Atoi(currentActionRequest.Str("x"))
		currentNumber, _ := strconv.Atoi(currentActionRequest.Str("y"))
		if err := gb.BridgePTZPreciseControl(currentActionRequest.Str("device_id", "deviceId", "deviceID"), currentActionRequest.Str("channel_id", "channelId", "channelID"), currentActionRequest.Str("action", "cmd", "command"), number, currentNumber); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return true
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"controlled": true})
	case "GB28181ServerPTZPositionQuery":
		currentParamsResult, err := gb.BridgeQueryPTZPosition(currentActionRequest.Str("device_id", "deviceId", "deviceID"))
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return true
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"position": currentParamsResult})
	case "GB28181ServerControlPlayback":
		if err := gb.BridgeControlPlayback(currentActionRequest.Str("key", "stream_key"), currentActionRequest.Str("cmd", "command", "action")); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return true
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"controlled": true})
	case "GB28181ServerPlayback":
		sess, err := gb.BridgePlayback(currentActionRequest.Str("device_id", "deviceId"), currentActionRequest.Str("channel_id", "channelId"), currentActionRequest.Str("start", "start_time"), currentActionRequest.Str("end", "end_time"))
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return true
		}
		dispatch.RespondOK(currentActionRequest.Controller, sess)
	case "GB28181ServerImportDevice":
		var body interface{}
		raw := currentActionRequest.Controller.Ctx.Input.RequestBody
		if len(raw) == 0 {
			if file, _, err := currentActionRequest.Controller.GetFile("file"); err == nil && file != nil {
				payloadBuffer := make([]byte, 0, 4096)
				scratchValue := make([]byte, 32*1024)
				for {
					previousParamsValue, err := file.Read(scratchValue)
					payloadBuffer = append(payloadBuffer, scratchValue[:previousParamsValue]...)
					if err != nil {
						break
					}
				}
				_ = file.Close()
				raw = payloadBuffer
			}
		}
		if len(raw) > 0 {
			_ = json.Unmarshal(raw, &body)
		}
		count := 0
		if valueList, ok := body.([]interface{}); ok {
			count = len(valueList)
		} else if mapping, ok := body.(map[string]interface{}); ok {
			if currentValueList, ok := mapping["devices"].([]interface{}); ok {
				count = len(currentValueList)
			} else {
				count = 1
			}
		}
		_ = writeJSONFile(filepath.Join("conf", "gb28181_imported_devices.json"), body)
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"imported": count})
	case "GB28181ServerUnregisterDevice":
		operationSucceeded := gb.BridgeUnregisterDevice(currentActionRequest.Str("device_id", "deviceId", "deviceID"))
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"unregistered": operationSucceeded})
	case "GB28181ServerAdvancedControl":
		cmd := strings.ToLower(currentActionRequest.Str("action", "cmd", "command"))
		if currentActionRequest.Params["action"] == currentActionRequest.Action {
			cmd = strings.ToLower(currentActionRequest.Str("cmd", "command", "operation"))
		}
		if cmd == "" || cmd == currentActionRequest.Action || strings.Contains(cmd, "gb28181") {
			cmd = strings.ToLower(currentActionRequest.Str("operation", "type", "control", "cmd", "command"))
		}
		switch {
		case strings.Contains(cmd, "stop"):
			gb.BridgeStop()
			dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"status": "stopped"})
		case strings.Contains(cmd, "start"):
			if err := gb.BridgeStart(); err != nil {
				dispatch.RespondErr(currentActionRequest.Controller, err.Error())
				return true
			}
			dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"status": "started"})
		case strings.Contains(cmd, "reload"):
			gb.BridgeReload()
			dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"status": "reloaded"})
		default:
			dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"status": gb.BridgeHealth(), "command": cmd})
		}
	case "GB28181ServerHLS":
		url, err := gb.BridgeHLS(currentActionRequest.Str("key", "stream_key"))
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return true
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"url": url})
	case "GB28181ServerRecordFLV":
		url, err := gb.BridgeRecordFLV(currentActionRequest.Str("key", "stream_key"))
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return true
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"url": url})
	case "GB28181ServerSignStreamURL":
		paramsKey := currentActionRequest.Str("key", "stream_key")
		exp := time.Now().Add(time.Hour).Unix()
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"key": paramsKey, "url": fmt.Sprintf("/gb28181/stream/%s?token=%s&exp=%d", paramsKey, newUUID(), exp), "expires": exp})
	case "GB28181ServerSubscribeEvent":
		deviceID := currentActionRequest.Str("device_id", "deviceId", "deviceID")
		ch := gb.BridgeSubscribeEvent(deviceID)
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"subscribed": true, "device_id": deviceID, "channel_open": ch != nil})
	case "GB28181ServerStartTalk":
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"started": true, "device_id": currentActionRequest.Str("device_id", "deviceId"), "lease": newUUID()})
	case "GB28181ServerStopTalk":
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"stopped": true, "device_id": currentActionRequest.Str("device_id", "deviceId")})
	case "GB28181ServerPushTalkAudio":
		pcm := []byte(currentActionRequest.Str("pcm", "audio", "data"))
		if err := gb.BridgePushTalkAudio(currentActionRequest.Str("device_id", "deviceId"), pcm); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return true
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"pushed": len(pcm)})
	case "GB28181WSFLV":
		currentParamsKey := currentActionRequest.Str("key", "stream_key")
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"url": "/gb28181/wsflv/" + currentParamsKey, "key": currentParamsKey})
	case "GB28181WebRTC":
		url, err := gb.BridgeWebRTC(currentActionRequest.Str("key", "stream_key"))
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return true
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"url": url})
	case "GetGB28181Data":
		dispatch.RespondOK(currentActionRequest.Controller, readJSONFile(filepath.Join("conf", "gb28181Client.json"), map[string]interface{}{}))
	case "SaveGB28181Data":
		body := map[string]interface{}{}
		_ = json.Unmarshal(currentActionRequest.Controller.Ctx.Input.RequestBody, &body)
		if len(body) == 0 {
			for previousParamsKey, nextParamsValue := range currentActionRequest.Params {
				if previousParamsKey != "controller" && previousParamsKey != "action" {
					body[previousParamsKey] = nextParamsValue
				}
			}
		}
		_ = writeJSONFile(filepath.Join("conf", "gb28181Client.json"), body)
		dispatch.RespondOK(currentActionRequest.Controller, body)
	case "GetGB28181ServerData":
		dispatch.RespondOK(currentActionRequest.Controller, gb.BridgeConfig())
	case "SaveGB28181ServerData":
		payload, _ := json.Marshal(gb.BridgeConfig())
		cur := map[string]interface{}{}
		_ = json.Unmarshal(payload, &cur)
		body := map[string]interface{}{}
		_ = json.Unmarshal(currentActionRequest.Controller.Ctx.Input.RequestBody, &body)
		for nextParamsKey, selectedParamsValue := range body {
			cur[nextParamsKey] = selectedParamsValue
		}
		for selectedParamsKey, parsedParamsValue := range currentActionRequest.Params {
			if selectedParamsKey != "controller" && selectedParamsKey != "action" {
				cur[selectedParamsKey] = parsedParamsValue
			}
		}
		nb, _ := json.Marshal(cur)
		cfg := &gbconfig.Config{}
		if err := json.Unmarshal(nb, cfg); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return true
		}
		if err := gb.BridgeSaveConfig(cfg); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return true
		}
		dispatch.RespondOK(currentActionRequest.Controller, cfg)
	default:
		return false
	}
	return true
}

func init() {
	dispatch.RegisterHandler("WebComponent", handleWebComponent)
}
