// Package poc —— ISMServer 逆向还原（advanced_output.go）。
// 报警动作节点：把上游数据消息转成报警/解除报警动作下发。
package poc

import (
	"context"
	"strconv"
	"strings"
	"time"
)

// alarmActionType 报警动作类型。
const (
	// alarmRaise 触发报警
	alarmRaise = "raise"
	// alarmClear 解除报警
	alarmClear = "clear"
)

// alarmActionNode 报警动作节点。
type alarmActionNode struct {
	baseNode
}

// New 创建报警动作节点。
func New(nodeType string, engine *Engine) Node {
	alarmActionNode2 := &alarmActionNode{baseNode: baseNode{nodeType: nodeType, engine: engine}}
	return alarmActionNode2
}

// Init 初始化报警动作节点：读取阈值与动作方向。
func (alarmActionNode2 *alarmActionNode) Init(ctx context.Context, cfg map[string]interface{}) error {
	if err := alarmActionNode2.baseNode.Init(ctx, cfg); err != nil {
		return err
	}
	if alarmActionNode2.str("action", "") == "" {
		alarmActionNode2.cfg["action"] = alarmRaise
	}
	return nil
}

// OnMsg 依据阈值判定是否产生报警动作消息。
func (alarmActionNode2 *alarmActionNode) OnMsg(ctx context.Context, msg Message) ([]Message, error) {
	if err := ctx.Err(); err != nil {
		return nil, err
	}
	if err := validateDataPointBinding(msg); err != nil {
		return nil, err
	}
	value, ok := toFloat64(firstValue(msg))
	if !ok {
		return nil, nil
	}
	threshold, hasThreshold := toFloat64(alarmActionNode2.str("threshold", ""))
	action := alarmActionNode2.str("action", alarmRaise)
	raise := action != alarmClear
	if hasThreshold {
		if value >= threshold {
			raise = action != alarmClear
		} else {
			raise = action == alarmClear
		}
	}
	if !raise {
		return nil, nil
	}
	level, _ := strconv.Atoi(alarmActionNode2.str("level", "1"))
	out := Message{
		FlowUUID:  msg.FlowUUID,
		NodeID:    alarmActionNode2.Type(),
		DataType:  "alarm",
		Key:       messagePointKey(msg),
		Value:     firstValue(msg),
		Timestamp: time.Now(),
		Payload: map[string]interface{}{
			"device_key": alarmActionNode2.str("device_key", ""),
			"level":      level,
			"action":     alarmActionNode2.str("action", alarmRaise),
			"message":    alarmActionNode2.str("alarm_message", "流程触发报警"),
		},
		TellNext: true,
	}
	return []Message{out}, nil
}

// alarmActionName 返回动作名（raise/clear）。
func alarmActionName(action string) string {
	if strings.EqualFold(action, alarmClear) {
		return alarmClear
	}
	return alarmRaise
}
