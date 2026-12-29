// Package analysis —— ISMServer 逆向还原（Manager/Runner 扩展，manager_bridge.go 等价物）。
// 说明：分析包的 manager.go/session.go 已还原同名函数，本文件仅补充
// 供上层装配使用的桥接入口（模型装载、回调注入），不重复声明已有符号。
package analysis

// AttachPublishSink 注入活跃通道发布回调（上层用于把分析活跃状态推给
// 报警/联动模块）。二进制确证 Manager 含 publishSink 字段（推断实现经此注入）。
func (m *Manager) AttachPublishSink(sink func(channelID, modelID string, active bool)) {
	m.activeMu.Lock()
	m.publishSink = sink
	m.activeMu.Unlock()
}

// SetModels 设置启用的分析模型清单（下次 reconcile 生效）。
func (m *Manager) SetModels(models []ModelSpec) {
	m.mu.Lock()
	m.models = models
	m.mu.Unlock()
}
