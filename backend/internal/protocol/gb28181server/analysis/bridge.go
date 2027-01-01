// Package analysis —— ISMServer 逆向还原（Manager/Runner 扩展，manager_Bridge.go 等价物）。
package analysis

import (
	"context"
	"sync"

	"fcxweb/backend/internal/protocol/videoanalysis"
)

// PacketSource 码流包来源（由 GB28181 服务端装配层注入媒体 Hub 订阅）。
type PacketSource interface {
	// SubscribePackets 订阅指定通道的分析码流包；返回包通道与取消函数。
	SubscribePackets(ctx context.Context, channelID, deviceID string) (<-chan videoanalysis.Packet, func(), error)
}

var (
	packetSourceMu sync.RWMutex
	packetSource   PacketSource
)

// SetPacketSource 注入全局码流包来源（nil 表示清除）。
func SetPacketSource(src PacketSource) {
	packetSourceMu.Lock()
	packetSource = src
	packetSourceMu.Unlock()
}

func currentPacketSource() PacketSource {
	packetSourceMu.RLock()
	defer packetSourceMu.RUnlock()
	return packetSource
}

// AttachPublishSink 注入活跃通道发布回调（上层用于把分析活跃状态推给
// 报警/联动模块）。
func (manager *Manager) AttachPublishSink(sink func(channelID, modelID string, active bool)) {
	manager.activeMu.Lock()
	manager.publishSink = sink
	manager.activeMu.Unlock()
}

// SetModels 设置启用的分析模型清单（下次 reconcile 生效）。
func (manager *Manager) SetModels(models []ModelSpec) {
	manager.mu.Lock()
	manager.models = models
	manager.mu.Unlock()
}
