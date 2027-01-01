// Package poc —— ISMServer 逆向还原（AdvancedOutput.go）。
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
	currentAlarmActionNode := &alarmActionNode{baseNode: baseNode{nodeType: nodeType, engine: engine}}
	return currentAlarmActionNode
}

// Init 初始化报警动作节点：读取阈值与动作方向。
func (currentAlarmActionNode *alarmActionNode) Init(ctx context.Context, cfg map[string]interface{}) error {
	if err := currentAlarmActionNode.baseNode.Init(ctx, cfg); err != nil {
		return err
	}
	if currentAlarmActionNode.str("action", "") == "" {
		currentAlarmActionNode.cfg["action"] = alarmRaise
	}
	return nil
}

// OnMsg 依据阈值判定是否产生报警动作消息。
func (currentAlarmActionNode *alarmActionNode) OnMsg(ctx context.Context, alarmMessage Message) ([]Message, error) {
	if err := ctx.Err(); err != nil {
		return nil, err
	}
	if err := validateDataPointBinding(alarmMessage); err != nil {
		return nil, err
	}
	nodeValue, ok := toFloat64(firstValue(alarmMessage))
	if !ok {
		return nil, nil
	}
	threshold, hasThreshold := toFloat64(currentAlarmActionNode.str("threshold", ""))
	action := currentAlarmActionNode.str("action", alarmRaise)
	raise := action != alarmClear
	if hasThreshold {
		if nodeValue >= threshold {
			raise = action != alarmClear
		} else {
			raise = action == alarmClear
		}
	}
	if !raise {
		return nil, nil
	}
	level, _ := strconv.Atoi(currentAlarmActionNode.str("level", "1"))
	out := Message{
		FlowUUID:  alarmMessage.FlowUUID,
		NodeID:    currentAlarmActionNode.Type(),
		DataType:  "alarm",
		Key:       messagePointKey(alarmMessage),
		Value:     firstValue(alarmMessage),
		Timestamp: time.Now(),
		Payload: map[string]interface{}{
			"device_key": currentAlarmActionNode.str("device_key", ""),
			"level":      level,
			"action":     currentAlarmActionNode.str("action", alarmRaise),
			"message":    currentAlarmActionNode.str("alarm_message", "流程触发报警"),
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
