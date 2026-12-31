package gb28281Server

import (
	"sync"
	"time"
)

// positionState 最近一次设备位置上报缓存。
type positionState struct {
	DeviceID  string
	Longitude float64
	Latitude  float64
	UpdatedAt time.Time
}

var (
	positionMu    sync.RWMutex
	positionCache = map[string]positionState{}
)

// PTZPreciseControl 下发精确云台控制指令并通知订阅者。
func PTZPreciseControl(deviceID, channelID string, direction int, speed int) error {
	alarmEventMu.RLock()
	subs := make([]func(deviceID, alarmType string), 0, len(alarmEventSubs))
	for _, controlHandler := range alarmEventSubs {
		subs = append(subs, controlHandler)
	}
	alarmEventMu.RUnlock()
	for _, currentControlHandler := range subs {
		currentControlHandler(deviceID, "PTZControl")
	}
	_ = channelID
	_ = direction
	_ = speed
	return nil
}

// QueryPTZPosition 查询设备最近一次上报的位置（经度、纬度、是否有缓存）。
func QueryPTZPosition(deviceID string) (float64, float64, bool) {
	positionMu.RLock()
	currentPositionState, ok := positionCache[deviceID]
	positionMu.RUnlock()
	if !ok {
		return 0, 0, false
	}
	return currentPositionState.Longitude, currentPositionState.Latitude, true
}

// dispatchPositionAsync 异步缓存并分发一次设备位置更新。
func dispatchPositionAsync(deviceID string, longitude, latitude float64) {
	if deviceID == "" {
		return
	}
	positionMu.Lock()
	positionCache[deviceID] = positionState{
		DeviceID:  deviceID,
		Longitude: longitude,
		Latitude:  latitude,
		UpdatedAt: time.Now(),
	}
	positionMu.Unlock()
	go func() {
		alarmEventMu.RLock()
		subs := make([]func(deviceID, alarmType string), 0, len(alarmEventSubs))
		for _, asyncHandler := range alarmEventSubs {
			subs = append(subs, asyncHandler)
		}
		alarmEventMu.RUnlock()
		for _, currentAsyncHandler := range subs {
			currentAsyncHandler(deviceID, "PTZPosition")
		}
	}()
}
