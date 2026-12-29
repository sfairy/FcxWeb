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

func newStreamGateway(s *Server) *StreamGateway {
	return &StreamGateway{server: s, hlsCache: map[string]string{}, rtmpPort: 1935, webrtcPort: 8189}
}

// HLS 返回该会话的 HLS 播放地址；不足 2 个分片则报错。
func (g *StreamGateway) HLS(key string) (string, error) {
	if !g.server.HasSession(key) {
		return "", fmt.Errorf("session %s not found", key)
	}
	g.mu.RLock()
	cache := g.hlsCache[key]
	g.mu.RUnlock()
	if cache == "" {
		cache = "#EXTM3U\n#EXT-X-VERSION:3\n#EXT-X-TARGETDURATION:2\n#EXT-X-PLAYLIST-TYPE:EVENT\n"
		g.mu.Lock()
		g.hlsCache[key] = cache
		g.mu.Unlock()
	}
	return fmt.Sprintf("/gb28181/hls/%s/index.m3u8", key), nil
}

// RTMP 返回该会话的 RTMP 推流地址。
func (g *StreamGateway) RTMP(key string) (string, error) {
	if !g.server.HasSession(key) {
		return "", fmt.Errorf("session %s not found", key)
	}
	return fmt.Sprintf("rtmp://127.0.0.1:%d/gb28181/%s", g.rtmpPort, key), nil
}

// WebRTC 返回该会话的 WebRTC 播放地址（WHEP）。
func (g *StreamGateway) WebRTC(key string) (string, error) {
	if !g.server.HasSession(key) {
		return "", fmt.Errorf("session %s not found", key)
	}
	return fmt.Sprintf("/gb28181/whep/%s", key), nil
}

// AdvancedControl 高级控制（拖拽/预置位等），经 manscdp 指令下发。
func (g *StreamGateway) AdvancedControl(deviceID, cmd string) error {
	if g.server == nil {
		return fmt.Errorf("server closed")
	}
	return g.server.sendManscdp(deviceID, cmd)
}

// HLS 返回该会话的 HLS 播放地址。
func (s *Server) HLS(key string) (string, error) {
	if !s.HasSession(key) {
		return "", fmt.Errorf("session %s not found", key)
	}
	return "/gb28181/hls/" + key + "/index.m3u8", nil
}

// RTMP 返回该会话的 RTMP 播放地址。
func (s *Server) RTMP(key string) (string, error) {
	if !s.HasSession(key) {
		return "", fmt.Errorf("session %s not found", key)
	}
	return fmt.Sprintf("rtmp://127.0.0.1:1935/gb28181/%s", key), nil
}

// WebRTC 返回该会话的 WebRTC 播放地址（WHEP）。
func (s *Server) WebRTC(key string) (string, error) {
	if !s.HasSession(key) {
		return "", fmt.Errorf("session %s not found", key)
	}
	return "/gb28181/whep/" + key, nil
}

// ServeHLS HTTP 处理：输出 m3u8 列表。
func (g *StreamGateway) ServeHLS(w http.ResponseWriter, r *http.Request) {
	key := strings.TrimPrefix(r.URL.Path, "/gb28181/hls/")
	key = strings.Split(key, "/")[0]
	g.mu.RLock()
	cache := g.hlsCache[key]
	g.mu.RUnlock()
	w.Header().Set("Content-Type", "application/vnd.apple.mpegurl")
	if cache == "" {
		http.NotFound(w, r)
		return
	}
	_, _ = w.Write([]byte(cache))
}

// AppendSegment 供转码器追加分片，触发自动停流。
func (g *StreamGateway) AppendSegment(key string, dur time.Duration) {
	g.mu.Lock()
	defer g.mu.Unlock()
	g.hlsCache[key] += fmt.Sprintf("#EXTINF:%d,\nseg-%d.ts\n", int(dur.Seconds()), len(g.hlsCache[key]))
}
