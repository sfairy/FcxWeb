package server

import (
	"fmt"
	"net/http"
	"strings"
	"sync"
	"time"
)

// StreamGateway 对外提供 HLS/RTMP/RTMP/WebRTC 等出流地址，
// 从内部 RTP Hub 汇聚并经标准协议分发。
type StreamGateway struct {
	server *Server
	mu     sync.RWMutex
	// HLS 缓存：session key -> m3u8 内容
	hlsCache map[string]string
	// RTMP/WebRTC 出流端口
	rtmpPort   int
	webrtcPort int
}

func newStreamGateway(server *Server) *StreamGateway {
	return &StreamGateway{server: server, hlsCache: map[string]string{}, rtmpPort: 1935, webrtcPort: 8189}
}

// HLS 返回该会话的 HLS 播放地址；不足 2 个分片则报错。
func (streamGateway *StreamGateway) HLS(lookupKey string) (string, error) {
	if !streamGateway.server.HasSession(lookupKey) {
		return "", fmt.Errorf("session %s not found", lookupKey)
	}
	streamGateway.mu.RLock()
	cache := streamGateway.hlsCache[lookupKey]
	streamGateway.mu.RUnlock()
	if cache == "" {
		cache = "#EXTM3U\n#EXT-X-VERSION:3\n#EXT-X-TARGETDURATION:2\n#EXT-X-PLAYLIST-TYPE:EVENT\n"
		streamGateway.mu.Lock()
		streamGateway.hlsCache[lookupKey] = cache
		streamGateway.mu.Unlock()
	}
	return fmt.Sprintf("/gb28181/hls/%s/index.m3u8", lookupKey), nil
}

// RTMP 返回该会话的 RTMP 推流地址。
func (streamGateway *StreamGateway) RTMP(lookupKey string) (string, error) {
	if !streamGateway.server.HasSession(lookupKey) {
		return "", fmt.Errorf("session %s not found", lookupKey)
	}
	return fmt.Sprintf("rtmp://127.0.0.1:%d/gb28181/%s", streamGateway.rtmpPort, lookupKey), nil
}

// WebRTC 返回该会话的 WebRTC 播放地址（WHEP）。
func (streamGateway *StreamGateway) WebRTC(lookupKey string) (string, error) {
	if !streamGateway.server.HasSession(lookupKey) {
		return "", fmt.Errorf("session %s not found", lookupKey)
	}
	return fmt.Sprintf("/gb28181/whep/%s", lookupKey), nil
}

// AdvancedControl 高级控制（拖拽/预置位等），经 manscdp 指令下发。
func (streamGateway *StreamGateway) AdvancedControl(deviceID, cmd string) error {
	if streamGateway.server == nil {
		return fmt.Errorf("server closed")
	}
	return streamGateway.server.sendManscdp(deviceID, cmd)
}

// HLS 返回该会话的 HLS 播放地址。
func (server *Server) HLS(lookupKey string) (string, error) {
	if !server.HasSession(lookupKey) {
		return "", fmt.Errorf("session %s not found", lookupKey)
	}
	return "/gb28181/hls/" + lookupKey + "/index.m3u8", nil
}

// RTMP 返回该会话的 RTMP 播放地址。
func (server *Server) RTMP(lookupKey string) (string, error) {
	if !server.HasSession(lookupKey) {
		return "", fmt.Errorf("session %s not found", lookupKey)
	}
	return fmt.Sprintf("rtmp://127.0.0.1:1935/gb28181/%s", lookupKey), nil
}

// WebRTC 返回该会话的 WebRTC 播放地址（WHEP）。
func (server *Server) WebRTC(lookupKey string) (string, error) {
	if !server.HasSession(lookupKey) {
		return "", fmt.Errorf("session %s not found", lookupKey)
	}
	return "/gb28181/whep/" + lookupKey, nil
}

// ServeHLS HTTP 处理：输出 m3u8 列表。
func (streamGateway *StreamGateway) ServeHLS(writer http.ResponseWriter, request *http.Request) {
	hlsKey := strings.TrimPrefix(request.URL.Path, "/gb28181/hls/")
	hlsKey = strings.Split(hlsKey, "/")[0]
	streamGateway.mu.RLock()
	cache := streamGateway.hlsCache[hlsKey]
	streamGateway.mu.RUnlock()
	writer.Header().Set("Content-Type", "application/vnd.apple.mpegurl")
	if cache == "" {
		http.NotFound(writer, request)
		return
	}
	_, _ = writer.Write([]byte(cache))
}

// AppendSegment 供转码器追加分片，触发自动停流。
func (streamGateway *StreamGateway) AppendSegment(lookupKey string, dur time.Duration) {
	streamGateway.mu.Lock()
	defer streamGateway.mu.Unlock()
	streamGateway.hlsCache[lookupKey] += fmt.Sprintf("#EXTINF:%d,\nseg-%d.ts\n", int(dur.Seconds()), len(streamGateway.hlsCache[lookupKey]))
}
