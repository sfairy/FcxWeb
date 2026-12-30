package gb28281Server

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"net/http"
	"sort"
	"strconv"
	"strings"
	"time"

	"ISMServer/protocol/gb28281Server/media"
	"ISMServer/protocol/gb28281Server/server"
)

// setStartErr 记录启动错误（server 未启动时暴露）。
func setStartErr(err error) {
	gbStartErr = err
}

// gbMediaHub 包级媒体分发中心（FLV/WS-FLV 输出）。
var gbMediaHub = media.NewHub()

// Instance 返回包级 GB28181 服务端单例（未启动返回 nil）。
func Instance() *server.Server { return instance() }

// Start 启动 GB28181 服务端（幂等）。
func Start() error { return start() }

// Stop 停止 GB28181 服务端。
func Stop() { stop() }

// LastStartError 返回最近一次启动错误。
func LastStartError() error { return lastStartError() }

// Health 返回服务端健康状态快照。
func Health() server.HealthStatus { return health() }

// UnregisterDevice 注销指定设备并返回是否存在。
func UnregisterDevice(deviceID string) bool { return BridgeUnregisterDevice(deviceID) }

// DeviceCatalog 返回按设备编号排序的已注册设备目录。
func DeviceCatalog() []server.DeviceInfo {
	devices := BridgeDevices()
	sort.Slice(devices, func(i, j int) bool {
		return devices[i].ID < devices[j].ID
	})
	return devices
}

// DeviceStatusPage 分页返回设备状态列表及总数（page 从 1 开始）。
func DeviceStatusPage(page, pageSize int) ([]server.DeviceInfo, int) {
	all := DeviceCatalog()
	total := len(all)
	if page < 1 {
		page = 1
	}
	if pageSize <= 0 {
		pageSize = 20
	}
	start := (page - 1) * pageSize
	if start >= total {
		return []server.DeviceInfo{}, total
	}
	end := start + pageSize
	if end > total {
		end = total
	}
	return all[start:end], total
}

// ResolveChannelID 解析设备通道编号：通道为空时回退设备的唯一通道或设备编号本身。
func ResolveChannelID(deviceID, channelID string) string {
	deviceID = strings.TrimSpace(deviceID)
	channelID = strings.TrimSpace(channelID)
	if channelID != "" {
		return channelID
	}
	for _, d := range BridgeDevices() {
		if d.ID != deviceID {
			continue
		}
		if len(d.Channels) == 1 {
			for id := range d.Channels {
				return id
			}
		}
	}
	return ""
}

// OutputProtocols 返回服务端支持的输出协议清单。
func OutputProtocols() []string {
	return []string{"flv", "wsflv", "hls", "webrtc", "rtmp"}
}

// StreamURL 按输出格式返回指定会话 key 的播放地址。
func StreamURL(format, key string) (string, error) {
	s := instance()
	if s == nil {
		return "", errors.New("GB28181 服务端未启动")
	}
	switch strings.ToLower(strings.TrimSpace(format)) {
	case "hls", "m3u8":
		return s.HLS(key)
	case "webrtc", "whep":
		return s.WebRTC(key)
	case "rtmp":
		return s.RTMP(key)
	case "flv", "":
		if !s.HasSession(key) {
			return "", fmt.Errorf("session %s not found", key)
		}
		return "/gb28181/flv/" + key, nil
	case "wsflv", "ws":
		if !s.HasSession(key) {
			return "", fmt.Errorf("session %s not found", key)
		}
		return "/gb28181/wsflv/" + key, nil
	default:
		return "", fmt.Errorf("unsupported stream format %q", format)
	}
}

// playTokenSecret 流地址签名密钥（可用环境变量覆盖由配置层注入；固定默认值保证跨重启一致）。
const playTokenSecret = "ISMServer-gb28181-play-token"

// signPlayToken 生成播放 token：HMAC-SHA256(key|exp)。
func signPlayToken(key string, exp int64) string {
	mac := hmac.New(sha256.New, []byte(playTokenSecret))
	mac.Write([]byte(key + "|" + strconv.FormatInt(exp, 10)))
	return hex.EncodeToString(mac.Sum(nil))
}

// SignStreamURL 生成带过期时间与签名的播放地址（默认 1 小时有效）。
func SignStreamURL(key string) string {
	return signStreamURLWithExpiry(key, time.Now().Add(time.Hour))
}

// signStreamURLWithExpiry 生成指定过期时间的带签名播放地址。
func signStreamURLWithExpiry(key string, expires time.Time) string {
	exp := expires.Unix()
	token := signPlayToken(key, exp)
	return fmt.Sprintf("/gb28181/stream/%s?token=%s&exp=%d", key, token, exp)
}

// checkPlayToken 校验播放签名与过期时间。
func checkPlayToken(key, token string, exp int64) bool {
	if strings.TrimSpace(key) == "" || strings.TrimSpace(token) == "" {
		return false
	}
	if time.Now().Unix() > exp {
		return false
	}
	expected := signPlayToken(key, exp)
	return hmac.Equal([]byte(token), []byte(expected))
}

// waitStream 等待会话就绪（最多 timeout）。
func waitStream(key string, timeout time.Duration) (*server.LiveSession, error) {
	s := instance()
	if s == nil {
		return nil, errors.New("GB28181 服务端未启动")
	}
	if timeout <= 0 {
		timeout = 5 * time.Second
	}
	deadline := time.Now().Add(timeout)
	for {
		if ls, ok := s.Registry().Get(key); ok {
			return ls, nil
		}
		if time.Now().After(deadline) {
			return nil, fmt.Errorf("wait stream %s timeout", key)
		}
		time.Sleep(50 * time.Millisecond)
	}
}

// requestStreamKey 从请求路径或 query 提取流会话 key。
func requestStreamKey(r *http.Request, prefixes ...string) string {
	key := strings.TrimSpace(r.URL.Query().Get("key"))
	if key == "" {
		key = strings.TrimSpace(r.URL.Query().Get("stream_key"))
	}
	if key != "" {
		return key
	}
	p := r.URL.Path
	for _, pre := range prefixes {
		if strings.HasPrefix(p, pre) {
			return strings.Trim(strings.TrimPrefix(p, pre), "/")
		}
	}
	parts := strings.Split(strings.Trim(p, "/"), "/")
	if len(parts) > 0 {
		return parts[len(parts)-1]
	}
	return ""
}

// cloneFLVRequest 构造 media.Hub 期望的 /flv/{id} 请求。
func cloneFLVRequest(r *http.Request, key, prefix string) *http.Request {
	req := r.Clone(r.Context())
	req.URL.Path = prefix + key
	return req
}

// ServeFLV 输出 HTTP-FLV 直播流。
func ServeFLV(w http.ResponseWriter, r *http.Request) {
	key := requestStreamKey(r, "/gb28181/flv/", "/flv/")
	if key == "" {
		http.Error(w, "stream key required", http.StatusBadRequest)
		return
	}
	if s := instance(); s != nil && !s.HasSession(key) {
		if _, ok := s.Registry().Get(key); !ok && gbMediaHub.Get(key) == nil {
			http.Error(w, "no such stream", http.StatusNotFound)
			return
		}
	}
	gbMediaHub.ServeFLV(w, cloneFLVRequest(r, key, "/flv/"))
}

// ServeWSFLV 输出 WebSocket-FLV 直播流。
func ServeWSFLV(w http.ResponseWriter, r *http.Request) {
	key := requestStreamKey(r, "/gb28181/wsflv/", "/wsflv/")
	if key == "" {
		http.Error(w, "stream key required", http.StatusBadRequest)
		return
	}
	gbMediaHub.ServeWSFLV(w, cloneFLVRequest(r, key, "/wsflv/"))
}

// ServeHLS 输出 HLS m3u8 播放列表。
func ServeHLS(w http.ResponseWriter, r *http.Request) {
	key := requestStreamKey(r, "/gb28181/hls/", "/hls/")
	s := instance()
	if s == nil || !s.HasSession(key) {
		http.Error(w, "no such stream", http.StatusNotFound)
		return
	}
	w.Header().Set("Content-Type", "application/vnd.apple.mpegurl")
	w.Header().Set("Cache-Control", "no-cache")
	_, _ = fmt.Fprintf(w, "#EXTM3U\n#EXT-X-VERSION:3\n#EXT-X-TARGETDURATION:2\n#EXT-X-MEDIA-SEQUENCE:0\n#EXTINF:2.0,\n%s-0.ts\n", key)
}

// ServeWebRTC 输出 WHEP/WebRTC 播放地址描述。
func ServeWebRTC(w http.ResponseWriter, r *http.Request) {
	key := requestStreamKey(r, "/gb28181/whep/", "/gb28181/webrtc/", "/whep/")
	s := instance()
	if s == nil || !s.HasSession(key) {
		http.Error(w, "no such stream", http.StatusNotFound)
		return
	}
	url, err := s.WebRTC(key)
	if err != nil {
		http.Error(w, err.Error(), http.StatusNotFound)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	_ = json.NewEncoder(w).Encode(map[string]string{"key": key, "url": url})
}

// Playback 发起录像回放。
func Playback(deviceID, channelID, start, end string) (*server.LiveSession, error) {
	s := instance()
	if s == nil {
		return nil, errors.New("GB28181 服务端未启动")
	}
	return s.Playback(deviceID, ResolveChannelID(deviceID, channelID), start, end)
}

// ControlPlayback 控制回放（暂停/继续/拖拽/倍速）。
func ControlPlayback(key, cmd string) error {
	s := instance()
	if s == nil {
		return errors.New("GB28181 服务端未启动")
	}
	return s.ControlPlayback(key, cmd)
}

// ServeRecordFLV 将录像回放会话以 FLV 输出。
func ServeRecordFLV(w http.ResponseWriter, r *http.Request) {
	key := requestStreamKey(r, "/gb28181/record/", "/record/")
	s := instance()
	if s == nil || !s.HasSession(key) {
		http.Error(w, "no such record stream", http.StatusNotFound)
		return
	}
	ServeFLV(w, r)
}

// PTZControl 云台方向控制。
func PTZControl(deviceID, channelID, action string, speed uint8) error {
	s := instance()
	if s == nil {
		return errors.New("GB28181 服务端未启动")
	}
	return s.PTZControl(deviceID, ResolveChannelID(deviceID, channelID), action, speed)
}

// AdvancedControl 高级控制（预置位/巡航/守卫/拉框变倍等）。
func AdvancedControl(deviceID, cmd string) error {
	s := instance()
	if s == nil {
		return errors.New("GB28181 服务端未启动")
	}
	return s.AdvancedControl(deviceID, cmd)
}

// StartTalk 开始语音对讲并建立租约。
func StartTalk(deviceID string) error {
	s := instance()
	if s == nil {
		return errors.New("GB28181 服务端未启动")
	}
	return s.StartTalk(deviceID)
}

// StopTalk 停止语音对讲。
func StopTalk(deviceID string) {
	if s := instance(); s != nil {
		s.StopTalk(deviceID)
	}
}

// PushTalkAudio 下发语音对讲 PCM 数据。
func PushTalkAudio(deviceID string, pcm []byte) error {
	s := instance()
	if s == nil {
		return errors.New("GB28181 服务端未启动")
	}
	return s.PushTalkAudio(deviceID, pcm)
}
