package DataInterface

import (
	"errors"
	"strings"
	"time"
)

// InitMqttPush 初始化 MQTT 推送控制器默认参数。
func (mqttPushCtl *MqttPushCtl) InitMqttPush() {
	mqttPushCtl.mu.Lock()
	mqttPushCtl.Retry = 0
	mqttPushCtl.LastErr = nil
	if mqttPushCtl.Interval <= 0 {
		mqttPushCtl.Interval = time.Second
	}
	mqttPushCtl.mu.Unlock()
}

// pubhander 向配置的主题发布一条消息。
func (mqttPushCtl *MqttPushCtl) pubhander(topic string, payload []byte) bool {
	if mqttPushCtl == nil || mqttPushCtl.client == nil {
		return false
	}
	topic = strings.TrimSpace(topic)
	if topic == "" {
		topics := mqttPushCtl.Subjects
		if len(topics) > 0 {
			topic = topics[0]
		}
	}
	if topic == "" {
		return false
	}
	token := mqttPushCtl.client.Publish(topic, 0, false, payload)
	token.Wait()
	return token.Error() == nil
}

// InitUrlPush 初始化 URL 推送控制器默认参数。
func (urlPushCtl *UrlPushCtl) InitUrlPush() {
	if urlPushCtl.Interval <= 0 {
		urlPushCtl.Interval = time.Second
	}
	if strings.TrimSpace(urlPushCtl.Method) == "" {
		urlPushCtl.Method = "POST"
	}
	if len(urlPushCtl.Endpoints) == 0 && strings.TrimSpace(urlPushCtl.URL) != "" {
		urlPushCtl.Endpoints = []string{urlPushCtl.URL}
	}
}

// Send 将 payload 写入 IEC104 调试连接。
func (dc *iec104DebugConnect) Send(payload []byte) error {
	if dc == nil || dc.conn == nil {
		return errors.New("iec104: debug connection closed")
	}
	dc.mu.Lock()
	defer dc.mu.Unlock()
	if !dc.Deadline.IsZero() {
		_ = dc.conn.SetWriteDeadline(dc.Deadline)
	}
	if _, err := dc.conn.Write(payload); err != nil {
		return err
	}
	dc.last = append(dc.last[:0], payload...)
	return nil
}
