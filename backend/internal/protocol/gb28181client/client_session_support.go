package gb28181client

import "sync"

// 客户端运行期附加状态（音频输出端与设备移动位置）。
var (
	gbClientStateMu sync.Mutex
	gbClientSink    any
	gbClientMobile  = map[string][2]float64{}
)

// Count 返回当前管理器登记的设备数量。
func (manager *Manager) Count() int {
	manager.mu.Lock()
	defer manager.mu.Unlock()
	return len(manager.channels)
}

// SetAudioSink 设置客户端语音对讲/广播的音频输出端。
func (manager *Manager) SetAudioSink(sink interface{}) {
	gbClientStateMu.Lock()
	gbClientSink = sink
	gbClientStateMu.Unlock()
}

// SetMobilePosition 记录设备最新移动位置（经度、纬度）。
func (manager *Manager) SetMobilePosition(deviceID string, longitude, latitude float64) {
	gbClientStateMu.Lock()
	gbClientMobile[deviceID] = [2]float64{longitude, latitude}
	gbClientStateMu.Unlock()
	manager.mu.Lock()
	st := manager.channels[deviceID]
	st.DeviceID = deviceID
	manager.channels[deviceID] = st
	manager.mu.Unlock()
}

// StopAll 停止全部客户端会话并清空在线状态。
func (manager *Manager) StopAll() {
	manager.mu.Lock()
	for recordID, st := range manager.channels {
		st.Online = false
		manager.channels[recordID] = st
	}
	manager.mu.Unlock()
}
