package device

import (
	"strings"
	"time"
)

// OnlineChannelCount 统计指定设备的在线视频通道数量（deviceID 为空统计全部设备）。
func (registry *Registry) OnlineChannelCount(deviceID string) int {
	registry.mu.RLock()
	defer registry.mu.RUnlock()
	countID := strings.TrimSpace(deviceID)
	total := 0
	for countKey, dev := range registry.devices {
		if countID != "" && countKey != countID {
			continue
		}
		for _, ch := range dev.channels {
			if strings.EqualFold(ch.Status, "ON") || strings.EqualFold(ch.Status, "OK") {
				total++
			}
		}
	}
	return total
}

// SetChannelStatus 更新指定通道的在线状态（ON/OFF）。
func (registry *Registry) SetChannelStatus(deviceID, channelID, status string) error {
	currentChannelID := strings.TrimSpace(deviceID)
	cid := strings.TrimSpace(channelID)
	registry.mu.Lock()
	defer registry.mu.Unlock()
	dev, ok := registry.devices[currentChannelID]
	if !ok {
		return ErrNotFound
	}
	ch, ok := dev.channels[cid]
	if !ok {
		return ErrNotFound
	}
	status = strings.TrimSpace(status)
	if status == "" {
		status = defaultChannelOnline
	}
	ch.Status = status
	ch.UpdatedAt = time.Now()
	dev.UpdatedAt = ch.UpdatedAt
	return nil
}

// TouchKeepaliveState 刷新设备心跳并返回设备当前是否在线。
func (registry *Registry) TouchKeepaliveState(deviceID string) bool {
	registry.TouchKeepalive(deviceID)
	dev, err := registry.Get(deviceID)
	if err != nil {
		return false
	}
	return dev.Online
}
