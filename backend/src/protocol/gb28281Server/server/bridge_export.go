package server

import "strings"

// UnregisterDevice 从服务端设备表移除并通知离线。
func (server *Server) UnregisterDevice(deviceID string) bool {
	id := strings.TrimSpace(deviceID)
	if id == "" {
		return false
	}
	server.mu.Lock()
	defer server.mu.Unlock()
	if item, ok := server.devices[id]; ok {
		item.Online = false
		item.Registered = false
		delete(server.devices, id)
		return true
	}
	return false
}

// DevicesSnapshot 返回设备快照。
func (server *Server) DevicesSnapshot() []DeviceInfo {
	server.mu.RLock()
	defer server.mu.RUnlock()
	out := make([]DeviceInfo, 0, len(server.devices))
	for _, value := range server.devices {
		if value != nil {
			out = append(out, *value)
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
