// Package mqtt —— ISMServer 逆向还原。
// 依据: legacy/analysis/symbols.json（pclntab 符号）、legacy/analysis/schema.sql（ism.db）
package mqtt

import (
	"encoding/json"
	"time"

	"fcxweb/backend/internal/models"
)

// mqttMessage 为一条 MQTT 订阅消息。
type mqttMessage struct {
	// Topic 订阅主题
	Topic string
	// Payload 消息体（JSON 或裸值）
	Payload []byte
	// QoS 服务等级
	QoS byte
}

// DealWithDeviceDataPthread MQTT 设备数据处理线程：
// 循环消费订阅通道 → 解析消息（JSON 对象逐键提取，或裸值直存）→
// 写入实时数据缓存并同步实时数据表（值变化时更新），
// 线程随 done/通道关闭退出（对应二进制 gowrap1 的 defer 收尾）。
func (ctl *MqttCtl) DealWithDeviceDataPthread() {
	if ctl == nil {
		return
	}
	if ctl.done == nil {
		ctl.done = make(chan struct{})
	}
	for {
		select {
		case <-ctl.done:
			return
		case pthreadMessage, ok := <-ctl.topicCh:
			if !ok {
				return
			}
			values := parseMqttPayload(pthreadMessage.Payload)
			for pthreadKey, pthreadValue := range values {
				ctl.storeRealData(pthreadKey, pthreadValue)
			}
		case <-time.After(500 * time.Millisecond):
			// 心跳：周期性刷新一遍无新消息时的超时退出判定由 done 承担
		}
	}
}

// parseMqttPayload 解析 MQTT 消息体：JSON 对象逐键提取字符串值，否则整体作为裸值。
func parseMqttPayload(payload []byte) map[string]string {
	out := map[string]string{}
	if len(payload) == 0 {
		return out
	}
	var payloadMap map[string]any
	if err := json.Unmarshal(payload, &payloadMap); err == nil {
		for payloadKey, payloadValue := range payloadMap {
			currentPayload, err := json.Marshal(payloadValue)
			if err != nil {
				continue
			}
			// 去掉 JSON 字符串包裹的引号
			out[payloadKey] = string(currentPayload)
			if len(out[payloadKey]) >= 2 && out[payloadKey][0] == '"' && out[payloadKey][len(out[payloadKey])-1] == '"' {
				out[payloadKey] = out[payloadKey][1 : len(out[payloadKey])-1]
			}
		}
		return out
	}
	out[""] = string(payload)
	return out
}

// storeRealData 写入实时数据缓存；点位 key 非空时同步实时数据表。
func (ctl *MqttCtl) storeRealData(lookupKey, textContent string) {
	ctl.mu.Lock()
	if ctl.realData == nil {
		ctl.realData = map[string]string{}
	}
	old, had := ctl.realData[lookupKey]
	ctl.realData[lookupKey] = textContent
	ctl.mu.Unlock()
	if had && old == textContent {
		return
	}
	if lookupKey == "" {
		return
	}
	db := models.DB
	if db == nil {
		return
	}
	var realRow models.DeviceRealData
	if err := db.Where("uuid = ?", lookupKey).First(&realRow).Error; err == nil {
		if realRow.Value != textContent {
			_ = db.Model(&realRow).Update("value", textContent).Error
		}
	}
}
