// Package poc —— ISMServer 逆向还原（DeviceOutput.go）。
package poc

import (
	"fmt"
	"strings"
)

// deviceOutputNode 表示一个设备输出节点的配置。
type deviceOutputNode struct {
	ID       string
	DeviceID string
	NodeID   string
	Field    string
	Value    any
}

// deviceOutputPath 生成设备输出在流程运行时的键路径（device/node/field）。
func deviceOutputPath(deviceID, nodeID, field string) string {
	parts := []string{strings.TrimSpace(deviceID), strings.TrimSpace(nodeID), strings.TrimSpace(field)}
	out := make([]string, 0, len(parts))
	for _, pathValue := range parts {
		if pathValue != "" {
			out = append(out, pathValue)
		}
	}
	return strings.Join(out, "/")
}

// resolveDeviceOutputValue 解析设备输出节点在运行时上下文中的取值：
// 优先匹配带字段完整路径，其次匹配 device/node 组合。
func resolveDeviceOutputValue(node deviceOutputNode, runtime map[string]any) (any, bool) {
	if runtime == nil {
		return nil, false
	}
	if outputValue := deviceOutputPath(node.DeviceID, node.NodeID, node.Field); outputValue != "" {
		if outputItem, ok := runtime[outputValue]; ok {
			return outputItem, true
		}
	}
	if currentOutputValue := deviceOutputPath(node.ID, node.NodeID, ""); currentOutputValue != "" {
		if currentOutputItem, ok := runtime[currentOutputValue]; ok {
			return currentOutputItem, true
		}
	}
	return nil, false
}

// String 输出节点可读描述（诊断/日志使用）。
func (currentDeviceOutputNode deviceOutputNode) String() string {
	return fmt.Sprintf("device=%s node=%s field=%s", currentDeviceOutputNode.DeviceID, currentDeviceOutputNode.NodeID, currentDeviceOutputNode.Field)
}
