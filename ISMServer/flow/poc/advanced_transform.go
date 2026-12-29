// Package poc —— ISMServer 逆向还原（advanced_transform.go）。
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
func SetWriteSink(s DeviceWriteSink) { writeSink = s }

// writeAndConfirmNode 写入目标点位并等待回读确认。
type writeAndConfirmNode struct {
	baseNode
}

// OnMsg 写入点位后在超时窗口内轮询回读，输出确认结果消息。
func (n *writeAndConfirmNode) OnMsg(ctx context.Context, msg Message) ([]Message, error) {
	deviceKey, pointKey, value, ok := deviceWriteFromMessage(msg)
	if !ok {
		return nil, ErrWriteOutcomeUnknown()
	}
	timeout := time.Duration(configInt(n.cfg, "confirm_timeout_ms", 5000)) * time.Millisecond
	delay := time.Duration(configInt(n.cfg, "confirm_interval_ms", 300)) * time.Millisecond
	tolerance := n.str("tolerance", "")

	payload := map[string]interface{}{
		"device_key":   deviceKey,
		"point_key":    pointKey,
		"expected":     value,
		"tolerance":    tolerance,
		"confirmed":    false,
		"actual_value": "",
	}

	if writeSink != nil {
		if okw, err := writeSink.Write(deviceKey, pointKey, value); err != nil {
			payload["error"] = err.Error()
			payload["write_result"] = "error"
			return []Message{{FlowUUID: msg.FlowUUID, NodeID: n.Type(), DataType: "confirm",
				Key: pointKey, Value: value, Timestamp: time.Now(), Payload: payload, TellNext: true}}, nil
		} else if !okw {
			payload["write_result"] = "rejected"
			payload["error"] = "写入被拒绝"
			return []Message{{FlowUUID: msg.FlowUUID, NodeID: n.Type(), DataType: "confirm",
				Key: pointKey, Value: value, Timestamp: time.Now(), Payload: payload, TellNext: true}}, nil
		}
		payload["write_result"] = "written"
	}

	deadline := time.Now().Add(timeout)
	for {
		if writeSink != nil {
			if actual, okr, err := writeSink.ReadCurrentValue(deviceKey, pointKey); err == nil && okr {
				payload["actual_value"] = actual
				if confirmedValue(Message{Payload: map[string]interface{}{"actual_value": actual}}, value, tolerance) {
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
	return []Message{n.finishConfirmation(msg, deviceKey, pointKey, value, payload)}, nil
}

// finishConfirmation 组装确认结果消息。
func (n *writeAndConfirmNode) finishConfirmation(msg Message, deviceKey, pointKey, value string, payload map[string]interface{}) Message {
	confirmed, _ := payload["confirmed"].(bool)
	dataType := "confirm"
	if confirmed {
		dataType = "confirmed"
	}
	return Message{
		FlowUUID:  msg.FlowUUID,
		NodeID:    n.Type(),
		DataType:  dataType,
		Key:       pointKey,
		Value:     value,
		Timestamp: time.Now(),
		Payload:   payload,
		TellNext:  true,
	}
}

// configInt 从配置读取整型项，缺失或非法时返回默认值。
func configInt(cfg map[string]interface{}, key string, def int) int {
	if cfg == nil {
		return def
	}
	switch v := cfg[key].(type) {
	case int:
		return v
	case int64:
		return int(v)
	case float64:
		return int(v)
	case string:
		if n, err := strconv.Atoi(v); err == nil {
			return n
		}
	}
	return def
}
