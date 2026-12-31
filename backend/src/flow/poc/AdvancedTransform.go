// Package poc —— ISMServer 逆向还原（AdvancedTransform.go）。
// 写入并回读确认节点。
package poc

import (
	"context"
	"strconv"
	"time"
)

// DeviceWriteSink 写入与回读能力（由 manager 侧注入实现）。
type DeviceWriteSink interface {
	// Write 写入设备点位。
	Write(deviceKey, pointKey, value string) (bool, error)
	// ReadCurrentValue 回读当前值。
	ReadCurrentValue(deviceKey, pointKey string) (string, bool, error)
}

// writeSink 当前写入通道（由 SetWriteSink 注入，避免引擎直接依赖协议层）。
var writeSink DeviceWriteSink

// SetWriteSink 注入写入通道。
func SetWriteSink(deviceWriteSink DeviceWriteSink) { writeSink = deviceWriteSink }

// writeAndConfirmNode 写入目标点位并等待回读确认。
type writeAndConfirmNode struct {
	baseNode
}

// OnMsg 写入点位后在超时窗口内轮询回读，输出确认结果消息。
func (currentWriteAndConfirmNode *writeAndConfirmNode) OnMsg(ctx context.Context, alarmMessage Message) ([]Message, error) {
	deviceKey, pointKey, nodeValue, operationSucceeded := deviceWriteFromMessage(alarmMessage)
	if !operationSucceeded {
		return nil, ErrWriteOutcomeUnknown()
	}
	timeout := time.Duration(configInt(currentWriteAndConfirmNode.cfg, "confirm_timeout_ms", 5000)) * time.Millisecond
	delay := time.Duration(configInt(currentWriteAndConfirmNode.cfg, "confirm_interval_ms", 300)) * time.Millisecond
	tolerance := currentWriteAndConfirmNode.str("tolerance", "")

	payload := map[string]interface{}{
		"device_key":   deviceKey,
		"point_key":    pointKey,
		"expected":     nodeValue,
		"tolerance":    tolerance,
		"confirmed":    false,
		"actual_value": "",
	}

	if writeSink != nil {
		if okw, err := writeSink.Write(deviceKey, pointKey, nodeValue); err != nil {
			payload["error"] = err.Error()
			payload["write_result"] = "error"
			return []Message{{FlowUUID: alarmMessage.FlowUUID, NodeID: currentWriteAndConfirmNode.Type(), DataType: "confirm",
				Key: pointKey, Value: nodeValue, Timestamp: time.Now(), Payload: payload, TellNext: true}}, nil
		} else if !okw {
			payload["write_result"] = "rejected"
			payload["error"] = "写入被拒绝"
			return []Message{{FlowUUID: alarmMessage.FlowUUID, NodeID: currentWriteAndConfirmNode.Type(), DataType: "confirm",
				Key: pointKey, Value: nodeValue, Timestamp: time.Now(), Payload: payload, TellNext: true}}, nil
		}
		payload["write_result"] = "written"
	}

	deadline := time.Now().Add(timeout)
	for {
		if writeSink != nil {
			if actual, okr, err := writeSink.ReadCurrentValue(deviceKey, pointKey); err == nil && okr {
				payload["actual_value"] = actual
				if confirmedValue(Message{Payload: map[string]interface{}{"actual_value": actual}}, nodeValue, tolerance) {
					payload["confirmed"] = true
					break
				}
			}
		} else {
			// 无回读通道时以写入成功即视为确认
			payload["confirmed"] = writeSink == nil
			break
		}
		if time.Now().After(deadline) {
			payload["error"] = "回读确认超时"
			break
		}
		if !waitWithContext(ctx, delay) {
			payload["error"] = ctx.Err().Error()
			return nil, ctx.Err()
		}
	}
	return []Message{currentWriteAndConfirmNode.finishConfirmation(alarmMessage, deviceKey, pointKey, nodeValue, payload)}, nil
}

// finishConfirmation 组装确认结果消息。
func (currentWriteAndConfirmNode *writeAndConfirmNode) finishConfirmation(alarmMessage Message, deviceKey, pointKey, textValue string, payload map[string]interface{}) Message {
	confirmed, _ := payload["confirmed"].(bool)
	dataType := "confirm"
	if confirmed {
		dataType = "confirmed"
	}
	return Message{
		FlowUUID:  alarmMessage.FlowUUID,
		NodeID:    currentWriteAndConfirmNode.Type(),
		DataType:  dataType,
		Key:       pointKey,
		Value:     textValue,
		Timestamp: time.Now(),
		Payload:   payload,
		TellNext:  true,
	}
}

// configInt 从配置读取整型项，缺失或非法时返回默认值。
func configInt(cfg map[string]interface{}, lookupKey string, def int) int {
	if cfg == nil {
		return def
	}
	switch configValue := cfg[lookupKey].(type) {
	case int:
		return configValue
	case int64:
		return int(configValue)
	case float64:
		return int(configValue)
	case string:
		if number, err := strconv.Atoi(configValue); err == nil {
			return number
		}
	}
	return def
}
