package server

import (
	"fmt"
	"path/filepath"
	"strings"
	"time"
)

// buildRecordDirMaps 构造通道到录像目录的映射。
func (server *Server) buildRecordDirMaps() map[string]string {
	server.mu.RLock()
	defer server.mu.RUnlock()
	out := map[string]string{}
	for deviceID, device := range server.devices {
		for channelID := range device.Channels {
			out[deviceID+"/"+channelID] = filepath.Join("record", deviceID, channelID)
		}
	}
	return out
}

// recordDirForChannel 返回通道录像目录。
func (server *Server) recordDirForChannel(deviceID, channelID string) string {
	return filepath.Join("record", deviceID, channelID)
}

// syncRecordChannels 将通道录像目录同步到录像存储。
func (server *Server) syncRecordChannels() {
	store := server.Records()
	if store == nil {
		return
	}
	store.SetChannelDirs(server.buildRecordDirMaps())
}

// ensureRecordPullDevice 确保录像拉取设备存在。
func (server *Server) ensureRecordPullDevice(deviceID string) *DeviceInfo {
	server.mu.Lock()
	defer server.mu.Unlock()
	deviceItem, ok := server.devices[deviceID]
	if !ok {
		deviceItem = &DeviceInfo{ID: deviceID, Name: deviceID, Channels: map[string]*ChannelInfo{}}
		server.devices[deviceID] = deviceItem
	}
	return deviceItem
}

// ensureRecordStreams 确保请求的录像通道存在拉流会话。
func (server *Server) ensureRecordStreams(deviceID string, channels []string) []*LiveSession {
	var sessions []*LiveSession
	for _, channelID := range channels {
		ls, err := server.PullStreamWithOptions(deviceID, channelID, StreamOptions{Transport: "TCP"})
		if err != nil {
			continue
		}
		sessions = append(sessions, ls)
	}
	return sessions
}

// tryRecordPull 尝试发起录像拉取并返回会话。
func (server *Server) tryRecordPull(deviceID, channelID, start, end string) (*LiveSession, error) {
	if strings.TrimSpace(deviceID) == "" || strings.TrimSpace(channelID) == "" {
		return nil, fmt.Errorf("record pull: missing device or channel")
	}
	return server.Playback(deviceID, channelID, start, end)
}

var _ = time.Now
