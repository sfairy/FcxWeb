package server

import "strings"

// UnregisterDevice 从服务端设备表移除并通知离线。
func (s *Server) UnregisterDevice(deviceID string) bool {
	id := strings.TrimSpace(deviceID)
	if id == "" {
		return false
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	if d, ok := s.devices[id]; ok {
		d.Online = false
		d.Registered = false
		delete(s.devices, id)
		return true
	}
	return false
}

// DevicesSnapshot 返回设备快照。
func (s *Server) DevicesSnapshot() []DeviceInfo {
	s.mu.RLock()
	defer s.mu.RUnlock()
	out := make([]DeviceInfo, 0, len(s.devices))
	for _, d := range s.devices {
		if d != nil {
			out = append(out, *d)
		}
	}
	return out
}

// SessionsSnapshot 返回当前会话快照。
func (s *Server) SessionsSnapshot() []LiveSession {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return s.snapshotSessions()
}
