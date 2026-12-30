// Package gb28281Server —— ISMServer 逆向还原（events.go）。
package gb28281Server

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
func SubscribeAlarmEvents(name string, fn func(deviceID, alarmType string)) func() {
	if name == "" || fn == nil {
		return func() {}
	}
	alarmEventMu.Lock()
	alarmEventSubs[name] = fn
	alarmEventMu.Unlock()
	return func() {
		alarmEventMu.Lock()
		delete(alarmEventSubs, name)
		alarmEventMu.Unlock()
	}
}
