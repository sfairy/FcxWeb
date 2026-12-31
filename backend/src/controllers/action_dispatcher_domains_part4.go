// 按业务域拆分自 action_dispatcher_domains.go，保持全部对外符号与行为不变。
package controllers

import (
	"ISMServer/protocol/common"
	gb "ISMServer/protocol/gb28281Server"
	gbconfig "ISMServer/protocol/gb28281Server/config"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"time"
)

func handleWebComponent(actionRequest2 *actionRequest) {
	switch actionRequest2.action {
	case "List":
		value := readJSONFile(filepath.Join("conf", "web_component.json"), []interface{}{})
		if arr, ok := value.([]interface{}); ok {
			respondList(actionRequest2.c, arr, int64(len(arr)))
			return
		}
		respondList(actionRequest2.c, []interface{}{}, 0)
	case "Asset":
		entries, _ := os.ReadDir("static")
		assets := []string{}
		for _, value2 := range entries {
			assets = append(assets, value2.Name())
		}
		respondList(actionRequest2.c, assets, int64(len(assets)))
	case "Upload":
		uploadFileToDir(actionRequest2, "web_component")
	default:
		handleGenericAction(actionRequest2)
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
	if value := os.Getenv("GOMAXPROCS"); value != "" {
		if number2, err := strconv.Atoi(value); err == nil && number2 > 0 {
			number = number2
		}
	}
	return number
}

func handleProjectMenu(actionRequest2 *actionRequest) {
	db := actionRequest2.db()
	text := strings.ToLower(actionRequest2.action)
	pu := actionRequest2.projectUUID()
	if strings.Contains(text, "save") || strings.Contains(text, "update") || strings.Contains(text, "add") {
		row := sanitizeRow(actionRequest2, "project_menu_config", actionRequest2.params, false)
		var cnt int64
		db.Table("project_menu_config").Where("project_uuid = ?", pu).Count(&cnt)
		if cnt > 0 {
			_ = db.Table("project_menu_config").Where("project_uuid = ?", pu).Updates(row).Error
		} else {
			row["project_uuid"] = pu
			row["created_at"] = time.Now()
			row["updated_at"] = time.Now()
			_ = db.Table("project_menu_config").Create(row).Error
		}
		respondOK(actionRequest2.c, map[string]interface{}{"saved": true, "project_uuid": pu})
		return
	}
	if strings.Contains(text, "pool") {
		respondOK(actionRequest2.c, map[string]interface{}{"menus": readMenuCatalog()})
		return
	}
	var row map[string]interface{}
	_ = db.Table("project_menu_config").Where("project_uuid = ?", pu).Take(&row).Error
	if len(row) == 0 {
		respondOK(actionRequest2.c, map[string]interface{}{"project_uuid": pu, "menus": readMenuCatalog()})
		return
	}
	respondOK(actionRequest2.c, row)
}

func handleGB28181Params(actionRequest2 *actionRequest) bool {
	db := actionRequest2.db()
	action2 := actionRequest2.action
	switch action2 {
	case "GB28181ChannelAnalysisList":
		listTable(actionRequest2, "gb28181_channel_analysis", nil)
	case "GB28181ChannelAnalysisSet":
		row := sanitizeRow(actionRequest2, "gb28181_channel_analysis", actionRequest2.params, false)
		devID := actionRequest2.str("device_id", "deviceId")
		chID := actionRequest2.str("channel_id", "channelId")
		var cnt int64
		db.Table("gb28181_channel_analysis").Where("device_id = ? AND channel_id = ?", devID, chID).Count(&cnt)
		if cnt > 0 {
			_ = db.Table("gb28181_channel_analysis").Where("device_id = ? AND channel_id = ?", devID, chID).Updates(row).Error
		} else {
			row["created_at"] = time.Now()
			row["updated_at"] = time.Now()
			_ = db.Table("gb28181_channel_analysis").Create(row).Error
		}
		gb.BridgeReload()
		respondOK(actionRequest2.c, map[string]interface{}{"device_id": devID, "channel_id": chID, "saved": true})
	case "GB28181ChannelAnalysisDelete":
		devID := actionRequest2.str("device_id", "deviceId")
		chID := actionRequest2.str("channel_id", "channelId")
		res := db.Table("gb28181_channel_analysis").Where("device_id = ? AND channel_id = ?", devID, chID).Update("deleted_at", time.Now())
		gb.BridgeReload()
		respondOK(actionRequest2.c, map[string]interface{}{"deleted": res.RowsAffected})
	case "GB28181ServerHealth", "GetGB28181ServerHealth":
		respondOK(actionRequest2.c, gb.BridgeHealth())
	case "GB28181ServerStatus", "GetGB28181ServerStatus", "GetGB28181Status":
		respondOK(actionRequest2.c, map[string]interface{}{"health": gb.BridgeHealth(), "config": gb.BridgeConfig(), "devices": gb.BridgeDevices(), "sessions": gb.BridgeSessions()})
	case "GB28181ServerPositions", "GB28181ServerPTZPositions", "GB28181ServerPTZPositionSubscribe":
		table := "gb28181_position"
		if strings.Contains(action2, "PTZ") {
			table = "gb28181_ptz_position"
		}
		var rows []map[string]interface{}
		value := db.Table(table).Where("deleted_at IS NULL").Order("id desc").Limit(200)
		if deviceID := actionRequest2.str("device_id", "deviceId", "deviceID"); deviceID != "" {
			value = value.Where("device_id = ?", deviceID)
		}
		value.Find(&rows)
		respondList(actionRequest2.c, rows, int64(len(rows)))
	case "GB28181ServerAlarmEvents":
		var rows []map[string]interface{}
		value2 := db.Table("gb28181_alarm_event").Where("deleted_at IS NULL").Order("id desc").Limit(200)
		if deviceID := actionRequest2.str("device_id", "deviceId", "deviceID"); deviceID != "" {
			value2 = value2.Where("device_id = ?", deviceID)
		}
		value2.Find(&rows)
		respondList(actionRequest2.c, rows, int64(len(rows)))
	case "GB28181ServerPTZControl":
		speed, _ := strconv.Atoi(actionRequest2.str("speed"))
		if speed <= 0 || speed > 255 {
			speed = 128
		}
		if err := gb.BridgePTZControl(actionRequest2.str("device_id", "deviceId", "deviceID"), actionRequest2.str("channel_id", "channelId", "channelID"), actionRequest2.str("action", "cmd", "command"), uint8(speed)); err != nil {
			respondErr(actionRequest2.c, err.Error())
			return true
		}
		respondOK(actionRequest2.c, map[string]interface{}{"controlled": true})
	case "GB28181ServerPTZPreciseControl":
		number, _ := strconv.Atoi(actionRequest2.str("x"))
		number2, _ := strconv.Atoi(actionRequest2.str("y"))
		if err := gb.BridgePTZPreciseControl(actionRequest2.str("device_id", "deviceId", "deviceID"), actionRequest2.str("channel_id", "channelId", "channelID"), actionRequest2.str("action", "cmd", "command"), number, number2); err != nil {
			respondErr(actionRequest2.c, err.Error())
			return true
		}
		respondOK(actionRequest2.c, map[string]interface{}{"controlled": true})
	case "GB28181ServerPTZPositionQuery":
		res, err := gb.BridgeQueryPTZPosition(actionRequest2.str("device_id", "deviceId", "deviceID"))
		if err != nil {
			respondErr(actionRequest2.c, err.Error())
			return true
		}
		respondOK(actionRequest2.c, map[string]interface{}{"position": res})
	case "GB28181ServerControlPlayback":
		if err := gb.BridgeControlPlayback(actionRequest2.str("key", "stream_key"), actionRequest2.str("cmd", "command", "action")); err != nil {
			respondErr(actionRequest2.c, err.Error())
			return true
		}
		respondOK(actionRequest2.c, map[string]interface{}{"controlled": true})
	case "GB28181ServerPlayback":
		sess, err := gb.BridgePlayback(actionRequest2.str("device_id", "deviceId"), actionRequest2.str("channel_id", "channelId"), actionRequest2.str("start", "start_time"), actionRequest2.str("end", "end_time"))
		if err != nil {
			respondErr(actionRequest2.c, err.Error())
			return true
		}
		respondOK(actionRequest2.c, sess)
	case "GB28181ServerImportDevice":
		var body interface{}
		raw := actionRequest2.c.Ctx.Input.RequestBody
		if len(raw) == 0 {
			if file, _, err := actionRequest2.c.GetFile("file"); err == nil && file != nil {
				buf := make([]byte, 0, 4096)
				tmp := make([]byte, 32*1024)
				for {
					value3, err := file.Read(tmp)
					buf = append(buf, tmp[:value3]...)
					if err != nil {
						break
					}
				}
				_ = file.Close()
				raw = buf
			}
		}
		if len(raw) > 0 {
			_ = json.Unmarshal(raw, &body)
		}
		count := 0
		if arr, ok := body.([]interface{}); ok {
			count = len(arr)
		} else if mapping, ok := body.(map[string]interface{}); ok {
			if arr, ok := mapping["devices"].([]interface{}); ok {
				count = len(arr)
			} else {
				count = 1
			}
		}
		_ = writeJSONFile(filepath.Join("conf", "gb28181_imported_devices.json"), body)
		respondOK(actionRequest2.c, map[string]interface{}{"imported": count})
	case "GB28181ServerUnregisterDevice":
		ok := gb.BridgeUnregisterDevice(actionRequest2.str("device_id", "deviceId", "deviceID"))
		respondOK(actionRequest2.c, map[string]interface{}{"unregistered": ok})
	case "GB28181ServerAdvancedControl":
		cmd := strings.ToLower(actionRequest2.str("action", "cmd", "command"))
		if actionRequest2.params["action"] == actionRequest2.action {
			cmd = strings.ToLower(actionRequest2.str("cmd", "command", "operation"))
		}
		if cmd == "" || cmd == actionRequest2.action || strings.Contains(cmd, "gb28181") {
			cmd = strings.ToLower(actionRequest2.str("operation", "type", "control", "cmd", "command"))
		}
		switch {
		case strings.Contains(cmd, "stop"):
			gb.BridgeStop()
			respondOK(actionRequest2.c, map[string]interface{}{"status": "stopped"})
		case strings.Contains(cmd, "start"):
			if err := gb.BridgeStart(); err != nil {
				respondErr(actionRequest2.c, err.Error())
				return true
			}
			respondOK(actionRequest2.c, map[string]interface{}{"status": "started"})
		case strings.Contains(cmd, "reload"):
			gb.BridgeReload()
			respondOK(actionRequest2.c, map[string]interface{}{"status": "reloaded"})
		default:
			respondOK(actionRequest2.c, map[string]interface{}{"status": gb.BridgeHealth(), "command": cmd})
		}
	case "GB28181ServerHLS":
		url, err := gb.BridgeHLS(actionRequest2.str("key", "stream_key"))
		if err != nil {
			respondErr(actionRequest2.c, err.Error())
			return true
		}
		respondOK(actionRequest2.c, map[string]interface{}{"url": url})
	case "GB28181ServerRecordFLV":
		url, err := gb.BridgeRecordFLV(actionRequest2.str("key", "stream_key"))
		if err != nil {
			respondErr(actionRequest2.c, err.Error())
			return true
		}
		respondOK(actionRequest2.c, map[string]interface{}{"url": url})
	case "GB28181ServerSignStreamURL":
		key := actionRequest2.str("key", "stream_key")
		exp := time.Now().Add(time.Hour).Unix()
		respondOK(actionRequest2.c, map[string]interface{}{"key": key, "url": fmt.Sprintf("/gb28181/stream/%s?token=%s&exp=%d", key, newUUID(), exp), "expires": exp})
	case "GB28181ServerSubscribeEvent":
		deviceID := actionRequest2.str("device_id", "deviceId", "deviceID")
		ch := gb.BridgeSubscribeEvent(deviceID)
		respondOK(actionRequest2.c, map[string]interface{}{"subscribed": true, "device_id": deviceID, "channel_open": ch != nil})
	case "GB28181ServerStartTalk":
		respondOK(actionRequest2.c, map[string]interface{}{"started": true, "device_id": actionRequest2.str("device_id", "deviceId"), "lease": newUUID()})
	case "GB28181ServerStopTalk":
		respondOK(actionRequest2.c, map[string]interface{}{"stopped": true, "device_id": actionRequest2.str("device_id", "deviceId")})
	case "GB28181ServerPushTalkAudio":
		pcm := []byte(actionRequest2.str("pcm", "audio", "data"))
		if err := gb.BridgePushTalkAudio(actionRequest2.str("device_id", "deviceId"), pcm); err != nil {
			respondErr(actionRequest2.c, err.Error())
			return true
		}
		respondOK(actionRequest2.c, map[string]interface{}{"pushed": len(pcm)})
	case "GB28181WSFLV":
		key := actionRequest2.str("key", "stream_key")
		respondOK(actionRequest2.c, map[string]interface{}{"url": "/gb28181/wsflv/" + key, "key": key})
	case "GB28181WebRTC":
		url, err := gb.BridgeWebRTC(actionRequest2.str("key", "stream_key"))
		if err != nil {
			respondErr(actionRequest2.c, err.Error())
			return true
		}
		respondOK(actionRequest2.c, map[string]interface{}{"url": url})
	case "GetGB28181Data":
		respondOK(actionRequest2.c, readJSONFile(filepath.Join("conf", "gb28181Client.json"), map[string]interface{}{}))
	case "SaveGB28181Data":
		body := map[string]interface{}{}
		_ = json.Unmarshal(actionRequest2.c.Ctx.Input.RequestBody, &body)
		if len(body) == 0 {
			for key2, value4 := range actionRequest2.params {
				if key2 != "controller" && key2 != "action" {
					body[key2] = value4
				}
			}
		}
		_ = writeJSONFile(filepath.Join("conf", "gb28181Client.json"), body)
		respondOK(actionRequest2.c, body)
	case "GetGB28181ServerData":
		respondOK(actionRequest2.c, gb.BridgeConfig())
	case "SaveGB28181ServerData":
		payload, _ := json.Marshal(gb.BridgeConfig())
		cur := map[string]interface{}{}
		_ = json.Unmarshal(payload, &cur)
		body := map[string]interface{}{}
		_ = json.Unmarshal(actionRequest2.c.Ctx.Input.RequestBody, &body)
		for key3, value5 := range body {
			cur[key3] = value5
		}
		for key4, value6 := range actionRequest2.params {
			if key4 != "controller" && key4 != "action" {
				cur[key4] = value6
			}
		}
		nb, _ := json.Marshal(cur)
		cfg := &gbconfig.Config{}
		if err := json.Unmarshal(nb, cfg); err != nil {
			respondErr(actionRequest2.c, err.Error())
			return true
		}
		if err := gb.BridgeSaveConfig(cfg); err != nil {
			respondErr(actionRequest2.c, err.Error())
			return true
		}
		respondOK(actionRequest2.c, cfg)
	default:
		return false
	}
	return true
}

func handleSSEStream(actionRequest2 *actionRequest) {
	responseWriter := actionRequest2.c.Ctx.ResponseWriter.ResponseWriter
	req := actionRequest2.c.Ctx.Request
	accept := req.Header.Get("Accept")
	if actionRequest2.str("once") == "1" || !strings.Contains(accept, "text/event-stream") {
		respondOK(actionRequest2.c, map[string]interface{}{"version": common.CurrentRealDataVersion(), "points": common.RealDataSnapshot()})
		return
	}
	flusher, ok := responseWriter.(http.Flusher)
	if !ok {
		respondErr(actionRequest2.c, "当前响应不支持 SSE 流")
		return
	}
	responseWriter.Header().Set("Content-Type", "text/event-stream")
	responseWriter.Header().Set("Cache-Control", "no-cache")
	responseWriter.Header().Set("Connection", "keep-alive")
	responseWriter.WriteHeader(http.StatusOK)
	last := common.CurrentRealDataVersion()
	data, _ := json.Marshal(map[string]interface{}{"version": last, "points": common.RealDataSnapshot()})
	_, _ = fmt.Fprintf(responseWriter, "event: realdata\ndata: %s\n\n", data)
	flusher.Flush()
	ticker := time.NewTicker(time.Second)
	defer ticker.Stop()
	ctx := req.Context()
	for {
		select {
		case <-ctx.Done():
			return
		case <-ticker.C:
			value := common.CurrentRealDataVersion()
			if value != last {
				last = value
				payload, _ := json.Marshal(map[string]interface{}{"version": value, "points": common.RealDataSnapshot()})
				_, _ = fmt.Fprintf(responseWriter, "event: realdata\ndata: %s\n\n", payload)
			} else {
				_, _ = fmt.Fprintf(responseWriter, ": heartbeat\n\n")
			}
			flusher.Flush()
		}
	}
}
