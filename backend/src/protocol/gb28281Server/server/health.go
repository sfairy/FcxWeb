package server

import "time"

// Health 返回运行健康快照。
func (server *Server) Health() HealthStatus {
	server.mu.RLock()
	defer server.mu.RUnlock()
	st := HealthStatus{Running: server.running, DeviceCount: len(server.devices), SessionCount: len(server.registry.sessions), SubscriptionCount: len(server.subs)}
	if server.running {
		st.Uptime = time.Since(server.startAt)
	}
	return st
}
