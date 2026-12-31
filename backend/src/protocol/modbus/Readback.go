// Package modbus —— ISMServer 逆向还原（Readback.go）。
// Modbus 写值回读辅助：事件文本、写值上下文键与整数十进制格式化。
package modbus

import (
	"strconv"
	"time"
)

// modbusRuntimeEventCapacity 运行期事件缓冲容量。
const modbusRuntimeEventCapacity = 256

// defaultTimedRecordDuration 定时历史记录默认周期。
const defaultTimedRecordDuration = 60 * time.Second

// writeContextKey 写值上下文键。
func writeContextKey(deviceID string, pointAddr int) string {
	return deviceID + ":" + strconv.Itoa(pointAddr)
}

// statusText 在线状态描述。
func statusText(online bool) string {
	if online {
		return "设备在线"
	}
	return "设备离线"
}

// alarmText 告警数据描述。
func alarmText(pointAddr int, numberValue uint16) string {
	return "告警点 " + strconv.Itoa(pointAddr) + " 值 " + strconv.Itoa(int(numberValue))
}

// historyText 历史数据描述。
func historyText(pointAddr int, numberValue uint16, at time.Time) string {
	return "历史点 " + strconv.Itoa(pointAddr) + " 值 " + strconv.Itoa(int(numberValue)) + " @" + at.Format(time.RFC3339)
}
