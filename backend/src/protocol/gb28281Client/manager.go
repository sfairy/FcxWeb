// Package gb28281Client —— ISMServer 逆向还原（manager.go）。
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
func (m *Manager) StatusSnapshot() []gbStatus {
	m.mu.Lock()
	defer m.mu.Unlock()
	out := make([]gbStatus, 0, len(m.channels))
	for _, st := range m.channels {
		out = append(out, st)
	}
	sort.Slice(out, func(i, j int) bool { return out[i].DeviceID < out[j].DeviceID })
	return out
}

// Sync 按期望通道列表对设备状态做增删同步，返回被移除的设备 ID。
func (m *Manager) Sync(desired []string) []string {
	m.mu.Lock()
	defer m.mu.Unlock()
	want := map[string]bool{}
	for _, ch := range desired {
		want[ch] = true
	}
	var removed []string
	for id := range m.channels {
		if !want[id] {
			removed = append(removed, id)
			delete(m.channels, id)
		}
	}
	sort.Strings(removed)
	for _, id := range desired {
		if existing, ok := m.channels[id]; ok {
			existing.DeviceID = id
			m.channels[id] = existing
			continue
		}
		m.channels[id] = gbStatus{DeviceID: id}
	}
	return removed
}

// RecordAlarm 登记设备告警载荷并将其标记为在线。
func (m *Manager) RecordAlarm(deviceID, alarmXML string) {
	m.mu.Lock()
	defer m.mu.Unlock()
	st := m.channels[deviceID]
	st.DeviceID = deviceID
	st.Online = true
	st.LastAlarm = alarmXML
	st.AlarmAt = time.Now()
	m.channels[deviceID] = st
}

// SetOnline 更新指定设备的在线状态。
func (m *Manager) SetOnline(deviceID string, online bool) {
	m.mu.Lock()
	defer m.mu.Unlock()
	st := m.channels[deviceID]
	st.DeviceID = deviceID
	st.Online = online
	m.channels[deviceID] = st
}

// SetAllOffline 清空全部设备的在线状态。
func (m *Manager) SetAllOffline() {
	m.mu.Lock()
	defer m.mu.Unlock()
	for id, st := range m.channels {
		st.Online = false
		m.channels[id] = st
	}
}

// desired 由 Manager 内部维护的状态推导当前期望设备 ID 列表（升序）。
func (m *Manager) desired() []string {
	m.mu.Lock()
	defer m.mu.Unlock()
	out := make([]string, 0, len(m.channels))
	for id := range m.channels {
		out = append(out, id)
	}
	sort.Strings(out)
	return out
}
