// Package mqtt —— ISMServer 逆向还原。
// 依据: analysis/symbols.json（pclntab 符号）、analysis/schema.sql（ism.db）
package mqtt

import (
	"encoding/json"
	"time"

	"ISMServer/models"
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
		case msg, ok := <-ctl.topicCh:
			if !ok {
				return
			}
			values := parseMqttPayload(msg.Payload)
			for key, value := range values {
				ctl.storeRealData(key, value)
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
	var obj map[string]any
	if err := json.Unmarshal(payload, &obj); err == nil {
		for key, value := range obj {
			payload2, err := json.Marshal(value)
			if err != nil {
				continue
			}
			// 去掉 JSON 字符串包裹的引号
			out[key] = string(payload2)
			if len(out[key]) >= 2 && out[key][0] == '"' && out[key][len(out[key])-1] == '"' {
				out[key] = out[key][1 : len(out[key])-1]
			}
		}
		return out
	}
	out[""] = string(payload)
	return out
}

// storeRealData 写入实时数据缓存；点位 key 非空时同步实时数据表。
func (ctl *MqttCtl) storeRealData(key, value string) {
	ctl.mu.Lock()
	if ctl.realData == nil {
		ctl.realData = map[string]string{}
	}
	old, had := ctl.realData[key]
	ctl.realData[key] = value
	ctl.mu.Unlock()
	if had && old == value {
		return
	}
	if key == "" {
		return
	}
	db := models.DB
	if db == nil {
		return
	}
	var row models.DeviceRealData
	if err := db.Where("uuid = ?", key).First(&row).Error; err == nil {
		if row.Value != value {
			_ = db.Model(&row).Update("value", value).Error
		}
	}
}
