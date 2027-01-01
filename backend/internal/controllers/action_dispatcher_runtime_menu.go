// 按业务域拆分自 ActionDispatcherDomains.go，保持全部对外符号与行为不变。
package controllers

import (
	"fcxweb/backend/internal/protocol/common"
	gb "fcxweb/backend/internal/protocol/gb28181server"
	gbconfig "fcxweb/backend/internal/protocol/gb28181server/config"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"time"
)

func handleWebComponent(currentActionRequest *actionRequest) {
	switch currentActionRequest.action {
	case "List":
		componentValue := readJSONFile(filepath.Join("conf", "web_component.json"), []interface{}{})
		if valueList, ok := componentValue.([]interface{}); ok {
			respondList(currentActionRequest.currentValue, valueList, int64(len(valueList)))
			return
		}
		respondList(currentActionRequest.currentValue, []interface{}{}, 0)
	case "Asset":
		entries, _ := os.ReadDir("static")
		assets := []string{}
		for _, currentComponentValue := range entries {
			assets = append(assets, currentComponentValue.Name())
		}
		respondList(currentActionRequest.currentValue, assets, int64(len(assets)))
	case "Upload":
		uploadFileToDir(currentActionRequest, "web_component")
	default:
		handleGenericAction(currentActionRequest)
	}
}

func runtimeVersion() string { return runtimeVersionString() }
func numCPU() int            { return runtimeNumCPU() }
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

func handleProjectMenu(currentActionRequest *actionRequest) {
	db := currentActionRequest.db()
	text := strings.ToLower(currentActionRequest.action)
	pu := currentActionRequest.projectUUID()
	if strings.Contains(text, "save") || strings.Contains(text, "update") || strings.Contains(text, "add") {
		menuRow := sanitizeRow(currentActionRequest, "project_menu_config", currentActionRequest.requestParams, false)
		var cnt int64
		db.Table("project_menu_config").Where("project_uuid = ?", pu).Count(&cnt)
		if cnt > 0 {
			_ = db.Table("project_menu_config").Where("project_uuid = ?", pu).Updates(menuRow).Error
		} else {
			menuRow["project_uuid"] = pu
			menuRow["created_at"] = time.Now()
			menuRow["updated_at"] = time.Now()
			_ = db.Table("project_menu_config").Create(menuRow).Error
		}
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"saved": true, "project_uuid": pu})
		return
	}
	if strings.Contains(text, "pool") {
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"menus": readMenuCatalog()})
		return
	}
	var currentMenuRow map[string]interface{}
	_ = db.Table("project_menu_config").Where("project_uuid = ?", pu).Take(&currentMenuRow).Error
	if len(currentMenuRow) == 0 {
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"project_uuid": pu, "menus": readMenuCatalog()})
		return
	}
	respondOK(currentActionRequest.currentValue, currentMenuRow)
}

func handleGB28181Params(currentActionRequest *actionRequest) bool {
	db := currentActionRequest.db()
	action := currentActionRequest.action
	switch action {
	case "GB28181ChannelAnalysisList":
		listTable(currentActionRequest, "gb28181_channel_analysis", nil)
	case "GB28181ChannelAnalysisSet":
		paramsRow := sanitizeRow(currentActionRequest, "gb28181_channel_analysis", currentActionRequest.requestParams, false)
		devID := currentActionRequest.str("device_id", "deviceId")
		chID := currentActionRequest.str("channel_id", "channelId")
		var cnt int64
		db.Table("gb28181_channel_analysis").Where("device_id = ? AND channel_id = ?", devID, chID).Count(&cnt)
		if cnt > 0 {
			_ = db.Table("gb28181_channel_analysis").Where("device_id = ? AND channel_id = ?", devID, chID).Updates(paramsRow).Error
		} else {
			paramsRow["created_at"] = time.Now()
			paramsRow["updated_at"] = time.Now()
			_ = db.Table("gb28181_channel_analysis").Create(paramsRow).Error
		}
		gb.BridgeReload()
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"device_id": devID, "channel_id": chID, "saved": true})
	case "GB28181ChannelAnalysisDelete":
		devID := currentActionRequest.str("device_id", "deviceId")
		chID := currentActionRequest.str("channel_id", "channelId")
		paramsResult := db.Table("gb28181_channel_analysis").Where("device_id = ? AND channel_id = ?", devID, chID).Update("deleted_at", time.Now())
		gb.BridgeReload()
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"deleted": paramsResult.RowsAffected})
	case "GB28181ServerHealth", "GetGB28181ServerHealth":
		respondOK(currentActionRequest.currentValue, gb.BridgeHealth())
	case "GB28181ServerStatus", "GetGB28181ServerStatus", "GetGB28181Status":
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"health": gb.BridgeHealth(), "config": gb.BridgeConfig(), "devices": gb.BridgeDevices(), "sessions": gb.BridgeSessions()})
	case "GB28181ServerPositions", "GB28181ServerPTZPositions", "GB28181ServerPTZPositionSubscribe":
		table := "gb28181_position"
		if strings.Contains(action, "PTZ") {
			table = "gb28181_ptz_position"
		}
		var paramsRows []map[string]interface{}
		paramsValue := db.Table(table).Where("deleted_at IS NULL").Order("id desc").Limit(200)
		if deviceID := currentActionRequest.str("device_id", "deviceId", "deviceID"); deviceID != "" {
			paramsValue = paramsValue.Where("device_id = ?", deviceID)
		}
		paramsValue.Find(&paramsRows)
		respondList(currentActionRequest.currentValue, paramsRows, int64(len(paramsRows)))
	case "GB28181ServerAlarmEvents":
		var currentParamsRows []map[string]interface{}
		currentParamsValue := db.Table("gb28181_alarm_event").Where("deleted_at IS NULL").Order("id desc").Limit(200)
		if deviceID := currentActionRequest.str("device_id", "deviceId", "deviceID"); deviceID != "" {
			currentParamsValue = currentParamsValue.Where("device_id = ?", deviceID)
		}
		currentParamsValue.Find(&currentParamsRows)
		respondList(currentActionRequest.currentValue, currentParamsRows, int64(len(currentParamsRows)))
	case "GB28181ServerPTZControl":
		speed, _ := strconv.Atoi(currentActionRequest.str("speed"))
		if speed <= 0 || speed > 255 {
			speed = 128
		}
		if err := gb.BridgePTZControl(currentActionRequest.str("device_id", "deviceId", "deviceID"), currentActionRequest.str("channel_id", "channelId", "channelID"), currentActionRequest.str("action", "cmd", "command"), uint8(speed)); err != nil {
			respondErr(currentActionRequest.currentValue, err.Error())
			return true
		}
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"controlled": true})
	case "GB28181ServerPTZPreciseControl":
		number, _ := strconv.Atoi(currentActionRequest.str("x"))
		currentNumber, _ := strconv.Atoi(currentActionRequest.str("y"))
		if err := gb.BridgePTZPreciseControl(currentActionRequest.str("device_id", "deviceId", "deviceID"), currentActionRequest.str("channel_id", "channelId", "channelID"), currentActionRequest.str("action", "cmd", "command"), number, currentNumber); err != nil {
			respondErr(currentActionRequest.currentValue, err.Error())
			return true
		}
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"controlled": true})
	case "GB28181ServerPTZPositionQuery":
		currentParamsResult, err := gb.BridgeQueryPTZPosition(currentActionRequest.str("device_id", "deviceId", "deviceID"))
		if err != nil {
			respondErr(currentActionRequest.currentValue, err.Error())
			return true
		}
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"position": currentParamsResult})
	case "GB28181ServerControlPlayback":
		if err := gb.BridgeControlPlayback(currentActionRequest.str("key", "stream_key"), currentActionRequest.str("cmd", "command", "action")); err != nil {
			respondErr(currentActionRequest.currentValue, err.Error())
			return true
		}
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"controlled": true})
	case "GB28181ServerPlayback":
		sess, err := gb.BridgePlayback(currentActionRequest.str("device_id", "deviceId"), currentActionRequest.str("channel_id", "channelId"), currentActionRequest.str("start", "start_time"), currentActionRequest.str("end", "end_time"))
		if err != nil {
			respondErr(currentActionRequest.currentValue, err.Error())
			return true
		}
		respondOK(currentActionRequest.currentValue, sess)
	case "GB28181ServerImportDevice":
		var body interface{}
		raw := currentActionRequest.currentValue.Ctx.Input.RequestBody
		if len(raw) == 0 {
			if file, _, err := currentActionRequest.currentValue.GetFile("file"); err == nil && file != nil {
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
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"imported": count})
	case "GB28181ServerUnregisterDevice":
		operationSucceeded := gb.BridgeUnregisterDevice(currentActionRequest.str("device_id", "deviceId", "deviceID"))
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"unregistered": operationSucceeded})
	case "GB28181ServerAdvancedControl":
		cmd := strings.ToLower(currentActionRequest.str("action", "cmd", "command"))
		if currentActionRequest.requestParams["action"] == currentActionRequest.action {
			cmd = strings.ToLower(currentActionRequest.str("cmd", "command", "operation"))
		}
		if cmd == "" || cmd == currentActionRequest.action || strings.Contains(cmd, "gb28181") {
			cmd = strings.ToLower(currentActionRequest.str("operation", "type", "control", "cmd", "command"))
		}
		switch {
		case strings.Contains(cmd, "stop"):
			gb.BridgeStop()
			respondOK(currentActionRequest.currentValue, map[string]interface{}{"status": "stopped"})
		case strings.Contains(cmd, "start"):
			if err := gb.BridgeStart(); err != nil {
				respondErr(currentActionRequest.currentValue, err.Error())
				return true
			}
			respondOK(currentActionRequest.currentValue, map[string]interface{}{"status": "started"})
		case strings.Contains(cmd, "reload"):
			gb.BridgeReload()
			respondOK(currentActionRequest.currentValue, map[string]interface{}{"status": "reloaded"})
		default:
			respondOK(currentActionRequest.currentValue, map[string]interface{}{"status": gb.BridgeHealth(), "command": cmd})
		}
	case "GB28181ServerHLS":
		url, err := gb.BridgeHLS(currentActionRequest.str("key", "stream_key"))
		if err != nil {
			respondErr(currentActionRequest.currentValue, err.Error())
			return true
		}
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"url": url})
	case "GB28181ServerRecordFLV":
		url, err := gb.BridgeRecordFLV(currentActionRequest.str("key", "stream_key"))
		if err != nil {
			respondErr(currentActionRequest.currentValue, err.Error())
			return true
		}
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"url": url})
	case "GB28181ServerSignStreamURL":
		paramsKey := currentActionRequest.str("key", "stream_key")
		exp := time.Now().Add(time.Hour).Unix()
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"key": paramsKey, "url": fmt.Sprintf("/gb28181/stream/%s?token=%s&exp=%d", paramsKey, newUUID(), exp), "expires": exp})
	case "GB28181ServerSubscribeEvent":
		deviceID := currentActionRequest.str("device_id", "deviceId", "deviceID")
		ch := gb.BridgeSubscribeEvent(deviceID)
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"subscribed": true, "device_id": deviceID, "channel_open": ch != nil})
	case "GB28181ServerStartTalk":
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"started": true, "device_id": currentActionRequest.str("device_id", "deviceId"), "lease": newUUID()})
	case "GB28181ServerStopTalk":
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"stopped": true, "device_id": currentActionRequest.str("device_id", "deviceId")})
	case "GB28181ServerPushTalkAudio":
		pcm := []byte(currentActionRequest.str("pcm", "audio", "data"))
		if err := gb.BridgePushTalkAudio(currentActionRequest.str("device_id", "deviceId"), pcm); err != nil {
			respondErr(currentActionRequest.currentValue, err.Error())
			return true
		}
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"pushed": len(pcm)})
	case "GB28181WSFLV":
		currentParamsKey := currentActionRequest.str("key", "stream_key")
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"url": "/gb28181/wsflv/" + currentParamsKey, "key": currentParamsKey})
	case "GB28181WebRTC":
		url, err := gb.BridgeWebRTC(currentActionRequest.str("key", "stream_key"))
		if err != nil {
			respondErr(currentActionRequest.currentValue, err.Error())
			return true
		}
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"url": url})
	case "GetGB28181Data":
		respondOK(currentActionRequest.currentValue, readJSONFile(filepath.Join("conf", "gb28181Client.json"), map[string]interface{}{}))
	case "SaveGB28181Data":
		body := map[string]interface{}{}
		_ = json.Unmarshal(currentActionRequest.currentValue.Ctx.Input.RequestBody, &body)
		if len(body) == 0 {
			for previousParamsKey, nextParamsValue := range currentActionRequest.requestParams {
				if previousParamsKey != "controller" && previousParamsKey != "action" {
					body[previousParamsKey] = nextParamsValue
				}
			}
		}
		_ = writeJSONFile(filepath.Join("conf", "gb28181Client.json"), body)
		respondOK(currentActionRequest.currentValue, body)
	case "GetGB28181ServerData":
		respondOK(currentActionRequest.currentValue, gb.BridgeConfig())
	case "SaveGB28181ServerData":
		payload, _ := json.Marshal(gb.BridgeConfig())
		cur := map[string]interface{}{}
		_ = json.Unmarshal(payload, &cur)
		body := map[string]interface{}{}
		_ = json.Unmarshal(currentActionRequest.currentValue.Ctx.Input.RequestBody, &body)
		for nextParamsKey, selectedParamsValue := range body {
			cur[nextParamsKey] = selectedParamsValue
		}
		for selectedParamsKey, parsedParamsValue := range currentActionRequest.requestParams {
			if selectedParamsKey != "controller" && selectedParamsKey != "action" {
				cur[selectedParamsKey] = parsedParamsValue
			}
		}
		nb, _ := json.Marshal(cur)
		cfg := &gbconfig.Config{}
		if err := json.Unmarshal(nb, cfg); err != nil {
			respondErr(currentActionRequest.currentValue, err.Error())
			return true
		}
		if err := gb.BridgeSaveConfig(cfg); err != nil {
			respondErr(currentActionRequest.currentValue, err.Error())
			return true
		}
		respondOK(currentActionRequest.currentValue, cfg)
	default:
		return false
	}
	return true
}

func handleSSEStream(currentActionRequest *actionRequest) {
	responseWriter := currentActionRequest.currentValue.Ctx.ResponseWriter.ResponseWriter
	req := currentActionRequest.currentValue.Ctx.Request
	accept := req.Header.Get("Accept")
	if currentActionRequest.str("once") == "1" || !strings.Contains(accept, "text/event-stream") {
		respondOK(currentActionRequest.currentValue, map[string]interface{}{"version": common.CurrentRealDataVersion(), "points": common.RealDataSnapshot()})
		return
	}
	flusher, ok := responseWriter.(http.Flusher)
	if !ok {
		respondErr(currentActionRequest.currentValue, "当前响应不支持 SSE 流")
		return
	}
	responseWriter.Header().Set("Content-Type", "text/event-stream")
	responseWriter.Header().Set("Cache-Control", "no-cache")
	responseWriter.Header().Set("Connection", "keep-alive")
	responseWriter.WriteHeader(http.StatusOK)
	last := common.CurrentRealDataVersion()
	payloadBuffer, _ := json.Marshal(map[string]interface{}{"version": last, "points": common.RealDataSnapshot()})
	_, _ = fmt.Fprintf(responseWriter, "event: realdata\ndata: %s\n\n", payloadBuffer)
	flusher.Flush()
	ticker := time.NewTicker(time.Second)
	defer ticker.Stop()
	ctx := req.Context()
	for {
		select {
		case <-ctx.Done():
			return
		case <-ticker.C:
			streamValue := common.CurrentRealDataVersion()
			if streamValue != last {
				last = streamValue
				payload, _ := json.Marshal(map[string]interface{}{"version": streamValue, "points": common.RealDataSnapshot()})
				_, _ = fmt.Fprintf(responseWriter, "event: realdata\ndata: %s\n\n", payload)
			} else {
				_, _ = fmt.Fprintf(responseWriter, ": heartbeat\n\n")
			}
			flusher.Flush()
		}
	}
}
