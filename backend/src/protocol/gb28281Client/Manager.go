// Package gb28281Client —— ISMServer 逆向还原（Manager.go）。
package gb28281Client

import (
	"sort"
	"sync"
	"time"
)

// gbStatus 单台设备的 GB28181 状态。
type gbStatus struct {
	DeviceID  string
	ServerID  string
	Online    bool
	Channels  []string
	LastAlarm string
	AlarmAt   time.Time
}

// Manager 管理一组 GB28181 设备客户端的期望态与实际态。
type Manager struct {
	mu       sync.Mutex
	channels map[string]gbStatus
}

// NewManager 创建一个空的管理器。
func NewManager() *Manager {
	return &Manager{channels: map[string]gbStatus{}}
}

// StatusSnapshot 返回当前已同步设备状态的快照（按 DeviceID 排序）。
func (manager *Manager) StatusSnapshot() []gbStatus {
	manager.mu.Lock()
	defer manager.mu.Unlock()
	out := make([]gbStatus, 0, len(manager.channels))
	for _, st := range manager.channels {
		out = append(out, st)
	}
	sort.Slice(out, func(i, count int) bool { return out[i].DeviceID < out[count].DeviceID })
	return out
}

// Sync 按期望通道列表对设备状态做增删同步，返回被移除的设备 ID。
func (manager *Manager) Sync(desired []string) []string {
	manager.mu.Lock()
	defer manager.mu.Unlock()
	want := map[string]bool{}
	for _, ch := range desired {
		want[ch] = true
	}
	var removed []string
	for recordID := range manager.channels {
		if !want[recordID] {
			removed = append(removed, recordID)
			delete(manager.channels, recordID)
		}
	}
	sort.Strings(removed)
	for _, currentRecordID := range desired {
		if existing, ok := manager.channels[currentRecordID]; ok {
			existing.DeviceID = currentRecordID
			manager.channels[currentRecordID] = existing
			continue
		}
		manager.channels[currentRecordID] = gbStatus{DeviceID: currentRecordID}
	}
	return removed
}

// RecordAlarm 登记设备告警载荷并将其标记为在线。
func (manager *Manager) RecordAlarm(deviceID, alarmXML string) {
	manager.mu.Lock()
	defer manager.mu.Unlock()
	st := manager.channels[deviceID]
	st.DeviceID = deviceID
	st.Online = true
	st.LastAlarm = alarmXML
	st.AlarmAt = time.Now()
	manager.channels[deviceID] = st
}

// SetOnline 更新指定设备的在线状态。
func (manager *Manager) SetOnline(deviceID string, online bool) {
	manager.mu.Lock()
	defer manager.mu.Unlock()
	st := manager.channels[deviceID]
	st.DeviceID = deviceID
	st.Online = online
	manager.channels[deviceID] = st
}

// SetAllOffline 清空全部设备的在线状态。
func (manager *Manager) SetAllOffline() {
	manager.mu.Lock()
	defer manager.mu.Unlock()
	for recordID, st := range manager.channels {
		st.Online = false
		manager.channels[recordID] = st
	}
}

// desired 由 Manager 内部维护的状态推导当前期望设备 ID 列表（升序）。
func (manager *Manager) desired() []string {
	manager.mu.Lock()
	defer manager.mu.Unlock()
	out := make([]string, 0, len(manager.channels))
	for recordID := range manager.channels {
		out = append(out, recordID)
	}
	sort.Strings(out)
	return out
}
