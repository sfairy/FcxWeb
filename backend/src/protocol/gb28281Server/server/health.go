package server

import "time"

// Health 返回运行健康快照。
func (s *Server) Health() HealthStatus {
	s.mu.RLock()
	defer s.mu.RUnlock()
	st := HealthStatus{Running: s.running, DeviceCount: len(s.devices), SessionCount: len(s.registry.sessions), SubscriptionCount: len(s.subs)}
	if s.running {
		st.Uptime = time.Since(s.startAt)
	}
	return st
}
