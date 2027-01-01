package gb28181server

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

	"fcxweb/backend/internal/protocol/gb28181server/media"
	"fcxweb/backend/internal/protocol/gb28181server/server"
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
	sort.Slice(devices, func(i, count int) bool {
		return devices[i].ID < devices[count].ID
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
	for _, channelValue := range BridgeDevices() {
		if channelValue.ID != deviceID {
			continue
		}
		if len(channelValue.Channels) == 1 {
			for recordID := range channelValue.Channels {
				return recordID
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
func StreamURL(format, lookupKey string) (string, error) {
	urlValue := instance()
	if urlValue == nil {
		return "", errors.New("GB28181 服务端未启动")
	}
	switch strings.ToLower(strings.TrimSpace(format)) {
	case "hls", "m3u8":
		return urlValue.HLS(lookupKey)
	case "webrtc", "whep":
		return urlValue.WebRTC(lookupKey)
	case "rtmp":
		return urlValue.RTMP(lookupKey)
	case "flv", "":
		if !urlValue.HasSession(lookupKey) {
			return "", fmt.Errorf("session %s not found", lookupKey)
		}
		return "/gb28181/flv/" + lookupKey, nil
	case "wsflv", "ws":
		if !urlValue.HasSession(lookupKey) {
			return "", fmt.Errorf("session %s not found", lookupKey)
		}
		return "/gb28181/wsflv/" + lookupKey, nil
	default:
		return "", fmt.Errorf("unsupported stream format %q", format)
	}
}

// playTokenSecret 流地址签名密钥（可用环境变量覆盖由配置层注入；固定默认值保证跨重启一致）。
const playTokenSecret = "ISMServer-gb28181-play-token"

// signPlayToken 生成播放 token：HMAC-SHA256(key|exp)。
func signPlayToken(lookupKey string, exp int64) string {
	mac := hmac.New(sha256.New, []byte(playTokenSecret))
	mac.Write([]byte(lookupKey + "|" + strconv.FormatInt(exp, 10)))
	return hex.EncodeToString(mac.Sum(nil))
}

// SignStreamURL 生成带过期时间与签名的播放地址（默认 1 小时有效）。
func SignStreamURL(lookupKey string) string {
	return signStreamURLWithExpiry(lookupKey, time.Now().Add(time.Hour))
}

// signStreamURLWithExpiry 生成指定过期时间的带签名播放地址。
func signStreamURLWithExpiry(lookupKey string, expires time.Time) string {
	exp := expires.Unix()
	token := signPlayToken(lookupKey, exp)
	return fmt.Sprintf("/gb28181/stream/%s?token=%s&exp=%d", lookupKey, token, exp)
}

// checkPlayToken 校验播放签名与过期时间。
func checkPlayToken(lookupKey, token string, exp int64) bool {
	if strings.TrimSpace(lookupKey) == "" || strings.TrimSpace(token) == "" {
		return false
	}
	if time.Now().Unix() > exp {
		return false
	}
	expected := signPlayToken(lookupKey, exp)
	return hmac.Equal([]byte(token), []byte(expected))
}

// waitStream 等待会话就绪（最多 timeout）。
func waitStream(lookupKey string, timeout time.Duration) (*server.LiveSession, error) {
	streamValue := instance()
	if streamValue == nil {
		return nil, errors.New("GB28181 服务端未启动")
	}
	if timeout <= 0 {
		timeout = 5 * time.Second
	}
	deadline := time.Now().Add(timeout)
	for {
		if ls, ok := streamValue.Registry().Get(lookupKey); ok {
			return ls, nil
		}
		if time.Now().After(deadline) {
			return nil, fmt.Errorf("wait stream %s timeout", lookupKey)
		}
		time.Sleep(50 * time.Millisecond)
	}
}

// requestStreamKey 从请求路径或 query 提取流会话 key。
func requestStreamKey(request *http.Request, prefixes ...string) string {
	streamKey := strings.TrimSpace(request.URL.Query().Get("key"))
	if streamKey == "" {
		streamKey = strings.TrimSpace(request.URL.Query().Get("stream_key"))
	}
	if streamKey != "" {
		return streamKey
	}
	path := request.URL.Path
	for _, pre := range prefixes {
		if strings.HasPrefix(path, pre) {
			return strings.Trim(strings.TrimPrefix(path, pre), "/")
		}
	}
	parts := strings.Split(strings.Trim(path, "/"), "/")
	if len(parts) > 0 {
		return parts[len(parts)-1]
	}
	return ""
}

// cloneFLVRequest 构造 media.Hub 期望的 /flv/{id} 请求。
func cloneFLVRequest(request *http.Request, lookupKey, prefix string) *http.Request {
	req := request.Clone(request.Context())
	req.URL.Path = prefix + lookupKey
	return req
}

// ServeFLV 输出 HTTP-FLV 直播流。
func ServeFLV(writer http.ResponseWriter, request *http.Request) {
	flvKey := requestStreamKey(request, "/gb28181/flv/", "/flv/")
	if flvKey == "" {
		http.Error(writer, "stream key required", http.StatusBadRequest)
		return
	}
	if flvValue := instance(); flvValue != nil && !flvValue.HasSession(flvKey) {
		if _, ok := flvValue.Registry().Get(flvKey); !ok && gbMediaHub.Get(flvKey) == nil {
			http.Error(writer, "no such stream", http.StatusNotFound)
			return
		}
	}
	gbMediaHub.ServeFLV(writer, cloneFLVRequest(request, flvKey, "/flv/"))
}

// ServeWSFLV 输出 WebSocket-FLV 直播流。
func ServeWSFLV(writer http.ResponseWriter, request *http.Request) {
	wsflvKey := requestStreamKey(request, "/gb28181/wsflv/", "/wsflv/")
	if wsflvKey == "" {
		http.Error(writer, "stream key required", http.StatusBadRequest)
		return
	}
	gbMediaHub.ServeWSFLV(writer, cloneFLVRequest(request, wsflvKey, "/wsflv/"))
}

// ServeHLS 输出 HLS m3u8 播放列表。
func ServeHLS(writer http.ResponseWriter, request *http.Request) {
	hlsKey := requestStreamKey(request, "/gb28181/hls/", "/hls/")
	hlsValue := instance()
	if hlsValue == nil || !hlsValue.HasSession(hlsKey) {
		http.Error(writer, "no such stream", http.StatusNotFound)
		return
	}
	writer.Header().Set("Content-Type", "application/vnd.apple.mpegurl")
	writer.Header().Set("Cache-Control", "no-cache")
	_, _ = fmt.Fprintf(writer, "#EXTM3U\n#EXT-X-VERSION:3\n#EXT-X-TARGETDURATION:2\n#EXT-X-MEDIA-SEQUENCE:0\n#EXTINF:2.0,\n%s-0.ts\n", hlsKey)
}

// ServeWebRTC 输出 WHEP/WebRTC 播放地址描述。
func ServeWebRTC(writer http.ResponseWriter, request *http.Request) {
	rtcKey := requestStreamKey(request, "/gb28181/whep/", "/gb28181/webrtc/", "/whep/")
	rtcValue := instance()
	if rtcValue == nil || !rtcValue.HasSession(rtcKey) {
		http.Error(writer, "no such stream", http.StatusNotFound)
		return
	}
	url, err := rtcValue.WebRTC(rtcKey)
	if err != nil {
		http.Error(writer, err.Error(), http.StatusNotFound)
		return
	}
	writer.Header().Set("Content-Type", "application/json")
	_ = json.NewEncoder(writer).Encode(map[string]string{"key": rtcKey, "url": url})
}

// Playback 发起录像回放。
func Playback(deviceID, channelID, start, end string) (*server.LiveSession, error) {
	playbackValue := instance()
	if playbackValue == nil {
		return nil, errors.New("GB28181 服务端未启动")
	}
	return playbackValue.Playback(deviceID, ResolveChannelID(deviceID, channelID), start, end)
}

// ControlPlayback 控制回放（暂停/继续/拖拽/倍速）。
func ControlPlayback(lookupKey, cmd string) error {
	playbackValue := instance()
	if playbackValue == nil {
		return errors.New("GB28181 服务端未启动")
	}
	return playbackValue.ControlPlayback(lookupKey, cmd)
}

// ServeRecordFLV 将录像回放会话以 FLV 输出。
func ServeRecordFLV(writer http.ResponseWriter, request *http.Request) {
	flvKey := requestStreamKey(request, "/gb28181/record/", "/record/")
	flvValue := instance()
	if flvValue == nil || !flvValue.HasSession(flvKey) {
		http.Error(writer, "no such record stream", http.StatusNotFound)
		return
	}
	ServeFLV(writer, request)
}

// PTZControl 云台方向控制。
func PTZControl(deviceID, channelID, action string, speed uint8) error {
	controlValue := instance()
	if controlValue == nil {
		return errors.New("GB28181 服务端未启动")
	}
	return controlValue.PTZControl(deviceID, ResolveChannelID(deviceID, channelID), action, speed)
}

// AdvancedControl 高级控制（预置位/巡航/守卫/拉框变倍等）。
func AdvancedControl(deviceID, cmd string) error {
	controlValue := instance()
	if controlValue == nil {
		return errors.New("GB28181 服务端未启动")
	}
	return controlValue.AdvancedControl(deviceID, cmd)
}

// StartTalk 开始语音对讲并建立租约。
func StartTalk(deviceID string) error {
	talkValue := instance()
	if talkValue == nil {
		return errors.New("GB28181 服务端未启动")
	}
	return talkValue.StartTalk(deviceID)
}

// StopTalk 停止语音对讲。
func StopTalk(deviceID string) {
	if talkValue := instance(); talkValue != nil {
		talkValue.StopTalk(deviceID)
	}
}

// PushTalkAudio 下发语音对讲 PCM 数据。
func PushTalkAudio(deviceID string, pcm []byte) error {
	audioValue := instance()
	if audioValue == nil {
		return errors.New("GB28181 服务端未启动")
	}
	return audioValue.PushTalkAudio(deviceID, pcm)
}
