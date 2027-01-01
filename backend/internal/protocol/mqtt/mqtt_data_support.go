package mqtt

import "strings"

// InitDeviceInfo 初始化 MQTT 控制器的实时缓存与订阅通道。
func (ctl *MqttCtl) InitDeviceInfo(deviceUUID string) {
	if ctl == nil {
		return
	}
	ctl.mu.Lock()
	if ctl.realData == nil {
		ctl.realData = make(map[string]string)
	}
	if deviceUUID != "" {
		ctl.realData[deviceUUID] = ""
	}
	if ctl.topicCh == nil {
		ctl.topicCh = make(chan mqttMessage, 64)
	}
	ctl.mu.Unlock()
}

// DealWithMqttAlarmData 处理 MQTT 上报点位报警（更新缓存并记录事件）。
func (ctl *MqttCtl) DealWithMqttAlarmData(deviceUUID, lookupKey string, alarm bool) error {
	if ctl == nil || strings.TrimSpace(lookupKey) == "" {
		return errMqttArgs
	}
	textContent := "0"
	if alarm {
		textContent = "1"
	}
	ctl.storeRealData(deviceUUID+"|"+lookupKey, textContent)
	return nil
}

// DealWithMqttHistoryData 处理 MQTT 上报点位历史值。
func (ctl *MqttCtl) DealWithMqttHistoryData(deviceUUID, lookupKey string, numericValue float64) error {
	if ctl == nil || strings.TrimSpace(lookupKey) == "" {
		return errMqttArgs
	}
	ctl.mu.Lock()
	if ctl.realData == nil {
		ctl.realData = make(map[string]string)
	}
	ctl.realData[deviceUUID+"|"+lookupKey] = formatMqttNumber(numericValue)
	ctl.mu.Unlock()
	return nil
}

// formatMqttNumber 将数值格式化为紧凑字符串。
func formatMqttNumber(numericValue float64) string {
	return strings.TrimRight(strings.TrimRight(formatFloat(numericValue), "0"), ".")
}

// formatFloat 使用 strconv 格式化浮点数。
func formatFloat(numericValue float64) string {
	return trimFloat(numericValue)
}
