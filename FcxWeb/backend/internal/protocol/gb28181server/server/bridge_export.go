package server

import "strings"

// UnregisterDevice 从服务端设备表移除并通知离线。
func (server *Server) UnregisterDevice(deviceID string) bool {
	currentDeviceID := strings.TrimSpace(deviceID)
	if currentDeviceID == "" {
		return false
	}
	server.mu.Lock()
	defer server.mu.Unlock()
	if deviceItem, ok := server.devices[currentDeviceID]; ok {
		deviceItem.Online = false
		deviceItem.Registered = false
		delete(server.devices, currentDeviceID)
		return true
	}
	return false
}

// DevicesSnapshot 返回设备快照。
func (server *Server) DevicesSnapshot() []DeviceInfo {
	server.mu.RLock()
	defer server.mu.RUnlock()
	out := make([]DeviceInfo, 0, len(server.devices))
	for _, snapshotValue := range server.devices {
		if snapshotValue != nil {
			out = append(out, *snapshotValue)
		}
	}
	return out
}

// SessionsSnapshot 返回当前会话快照。
func (server *Server) SessionsSnapshot() []LiveSession {
	server.mu.RLock()
	defer server.mu.RUnlock()
	return server.snapshotSessions()
}
