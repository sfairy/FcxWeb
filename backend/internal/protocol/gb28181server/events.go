// Package gb28281Server —— ISMServer 逆向还原（Events.go）。
package gb28181server

import "sync"

var (
	alarmEventMu   sync.RWMutex
	alarmEventSubs = map[string]func(deviceID, alarmType string){}
)

// AlarmEvents 返回服务端支持的报警事件类型列表。
func AlarmEvents() []string {
	return []string{"Alarm", "VideoAlarm", "DeviceOnline", "DeviceOffline", "PTZPosition", "AlarmClear", "KeepaliveTimeout"}
}

// SubscribeAlarmEvents 注册报警事件回调，返回取消函数。
func SubscribeAlarmEvents(itemName string, callbackFunc func(deviceID, alarmType string)) func() {
	if itemName == "" || callbackFunc == nil {
		return func() {}
	}
	alarmEventMu.Lock()
	alarmEventSubs[itemName] = callbackFunc
	alarmEventMu.Unlock()
	return func() {
		alarmEventMu.Lock()
		delete(alarmEventSubs, itemName)
		alarmEventMu.Unlock()
	}
}
