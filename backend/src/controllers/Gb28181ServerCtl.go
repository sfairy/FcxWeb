package controllers

import (
	"encoding/json"
	"strings"
)

func (SystemParamsController *SystemParamsController) GB28181HLS() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "GB28181HLS")
}

func (SystemParamsController *SystemParamsController) GB28181RecordFLV() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "GB28181RecordFLV")
}

func (SystemParamsController *SystemParamsController) GB28181ServerAdvancedControl() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "GB28181ServerAdvancedControl")
}

func (SystemParamsController *SystemParamsController) GB28181ServerAlarmEvents() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "GB28181ServerAlarmEvents")
}

func (SystemParamsController *SystemParamsController) GB28181ServerControlPlayback() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "GB28181ServerControlPlayback")
}

func (SystemParamsController *SystemParamsController) GB28181ServerImportDevice() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "GB28181ServerImportDevice")
}

func (SystemParamsController *SystemParamsController) GB28181ServerPTZControl() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "GB28181ServerPTZControl")
}

func (SystemParamsController *SystemParamsController) GB28181ServerPTZPositionQuery() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "GB28181ServerPTZPositionQuery")
}

func (SystemParamsController *SystemParamsController) GB28181ServerPTZPositionSubscribe() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "GB28181ServerPTZPositionSubscribe")
}

func (SystemParamsController *SystemParamsController) GB28181ServerPTZPositions() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "GB28181ServerPTZPositions")
}

func (SystemParamsController *SystemParamsController) GB28181ServerPTZPreciseControl() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "GB28181ServerPTZPreciseControl")
}

func (SystemParamsController *SystemParamsController) GB28181ServerPlayback() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "GB28181ServerPlayback")
}

func (SystemParamsController *SystemParamsController) GB28181ServerPositions() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "GB28181ServerPositions")
}

func (SystemParamsController *SystemParamsController) GB28181ServerPushTalkAudio() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "GB28181ServerPushTalkAudio")
}

func (SystemParamsController *SystemParamsController) GB28181ServerSignStreamURL() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "GB28181ServerSignStreamURL")
}

func (SystemParamsController *SystemParamsController) GB28181ServerStartTalk() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "GB28181ServerStartTalk")
}

func (SystemParamsController *SystemParamsController) GB28181ServerStopTalk() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "GB28181ServerStopTalk")
}

func (SystemParamsController *SystemParamsController) GB28181ServerSubscribeEvent() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "GB28181ServerSubscribeEvent")
}

func (SystemParamsController *SystemParamsController) GB28181ServerUnregisterDevice() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "GB28181ServerUnregisterDevice")
}

func (SystemParamsController *SystemParamsController) GB28181WSFLV() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "GB28181WSFLV")
}

func (SystemParamsController *SystemParamsController) GB28181WebRTC() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "GB28181WebRTC")
}

func (SystemParamsController *SystemParamsController) GetGB28181ServerData() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "GetGB28181ServerData")
}

func (SystemParamsController *SystemParamsController) GetGB28181ServerHealth() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "GetGB28181ServerHealth")
}

func (SystemParamsController *SystemParamsController) GetGB28181ServerStatus() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "GetGB28181ServerStatus")
}

func (SystemParamsController *SystemParamsController) SaveGB28181ServerData() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "SaveGB28181ServerData")
}

// gb28181ReplyErr 组装 GB28181 错误应答消息（status 行 + 原因文本）
func gb28181ReplyErr(status, reason string) string {
	return "SIP/2.0 " + status + " " + reason + "\r\n"
}

// mergeGB28181JSON 合并两个 JSON 对象文本（src 覆盖 dst 中的同名键）
func mergeGB28181JSON(dstText, srcText string) string {
	var dst, src map[string]interface{}
	if err := json.Unmarshal([]byte(dstText), &dst); err != nil {
		return dstText
	}
	if err := json.Unmarshal([]byte(srcText), &src); err != nil {
		return dstText
	}
	for jsonKey, jsonValue := range src {
		dst[jsonKey] = jsonValue
	}
	payload, err := json.MarshalIndent(dst, "", "  ")
	if err != nil {
		return dstText
	}
	return string(payload)
}

// gb28181StreamParam 解析 GB28181 播放/对讲请求中的设备、通道、流 key 与签名 token。
func (systemParamsController *SystemParamsController) gb28181StreamParam() (deviceID, channelID, lookupKey, token string) {
	if systemParamsController == nil {
		return "", "", "", ""
	}
	deviceID = strings.TrimSpace(systemParamsController.GetString("device_id", "deviceId", "deviceID"))
	channelID = strings.TrimSpace(systemParamsController.GetString("channel_id", "channelId", "channelID"))
	lookupKey = strings.TrimSpace(systemParamsController.GetString("key", "stream_key", "streamKey"))
	token = strings.TrimSpace(systemParamsController.GetString("token", "play_token"))
	if lookupKey == "" && deviceID != "" {
		lookupKey = deviceID
		if channelID != "" {
			lookupKey += "_" + channelID
		}
	}
	return deviceID, channelID, lookupKey, token
}
