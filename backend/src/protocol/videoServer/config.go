// Package videoServer —— ISMServer 逆向还原（config.go）。
package videoServer

import (
	"crypto/rand"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"strconv"
	"strings"
	"sync"
	"time"

	"ISMServer/native"
)

// runtimeGOOS 返回当前运行平台
func runtimeGOOS() string { return runtime.GOOS }

// execLookPath 在 PATH 中查找可执行文件
func execLookPath(name string) (string, error) { return exec.LookPath(name) }

// ICEServer 单条 ICE / STUN / TURN 服务配置
type ICEServer struct {
	URL           string   `json:"url"`
	Username      string   `json:"username"`
	Credential    string   `json:"credential"`
	PortRangeLow  int      `json:"port_range_low"`
	PortRangeHigh int      `json:"port_range_high"`
	Protocols     []string `json:"protocols"`
}

// AnalysisModelItem 单个 AI 分析模型配置
type AnalysisModelItem struct {
	UUID      string  `json:"uuid"`
	Name      string  `json:"name"`
	ModelPath string  `json:"model_path"`
	Engine    string  `json:"engine"`
	Classes   string  `json:"classes"`
	Threshold float64 `json:"threshold"`
	Enabled   bool    `json:"enabled"`
	Interval  int     `json:"interval"`
}

// StreamST 一路视频流运行时状态
type StreamST struct {
	UUID      string
	Name      string
	URL       string
	Codec     string
	Width     int
	Height    int
	State     int
	VideoStat int
	PthreadSt int
	Frames    uint64
	Bytes     uint64
	Updated   int64
}

// 视频流状态常量
const (
	VideoStateIdle    = 0
	VideoStateRunning = 1
	VideoStateError   = 2
	VideoStateClosed  = 3
)

// ConfigST 视频流服务配置，对应 conf/videoConfig.json 的 server 段
type ConfigST struct {
	mu          sync.RWMutex
	HTTPPort    string              `json:"http_port"`
	Debug       bool                `json:"debug"`
	ICEList     []ICEServer         `json:"ice_servers"`
	ICEUser     string              `json:"ice_username"`
	ICECred     string              `json:"ice_credential"`
	PortMin     int                 `json:"webrtc_port_min"`
	PortMax     int                 `json:"webrtc_port_max"`
	RecordRoot  string              `json:"record_root"`
	FFmpegPath  string              `json:"ffmpeg_path"`
	Analysis    []AnalysisModelItem `json:"analysis_models"`
	streamsMu   sync.Mutex
	streams     map[string]*StreamST
	recordMu    sync.Mutex
	recordFiles map[string][]string
	hlsMu       sync.Mutex
	hlsIndex    map[string][]string
}

// FileWriter 录像文件顺序写入器，按 maxSlice 自动切片
type FileWriter struct {
	mu       sync.Mutex
	path     string
	f        *os.File
	size     int64
	offset   int64
	maxSlice int64
	closed   bool
}

// 配置默认值
const (
	defaultConfigPath = "conf/videoConfig.json"
	defaultRecordRoot = "record"
	defaultSliceSize  = 256 * 1024 * 1024
)

var (
	serverConfig    = &ConfigST{}
	serverConfigSet sync.Once
)

// LoadConfig 加载 conf/videoConfig.json；文件缺失或解析失败时回退默认配置。
func LoadConfig() {
	cfg, err := readConfigFile(defaultConfigPath)
	if err != nil {
		cfg = defaultConfig()
	}
	serverConfig.mu.Lock()
	serverConfig.HTTPPort = cfg.HTTPPort
	serverConfig.Debug = cfg.Debug
	serverConfig.ICEList = cfg.ICEList
	serverConfig.ICEUser = cfg.ICEUser
	serverConfig.ICECred = cfg.ICECred
	serverConfig.PortMin = cfg.PortMin
	serverConfig.PortMax = cfg.PortMax
	serverConfig.RecordRoot = cfg.RecordRoot
	serverConfig.FFmpegPath = cfg.FFmpegPath
	serverConfig.Analysis = cfg.Analysis
	serverConfig.mu.Unlock()
}

// readConfigFile 读取并解析服务端配置文件
func readConfigFile(path string) (*ConfigST, error) {
	b, err := os.ReadFile(path)
	if err != nil {
		return nil, err
	}
	var raw struct {
		Server struct {
			HTTPPort      string              `json:"http_port"`
			Debug         bool                `json:"debug"`
			ICEServers    []ICEServer         `json:"ice_servers"`
			ICEUsername   string              `json:"ice_username"`
			ICECredential string              `json:"ice_credential"`
			PortMin       int                 `json:"webrtc_port_min"`
			PortMax       int                 `json:"webrtc_port_max"`
			RecordRoot    string              `json:"record_root"`
			FFmpegPath    string              `json:"ffmpeg_path"`
			Analysis      []AnalysisModelItem `json:"analysis_models"`
		} `json:"server"`
	}
	if err = json.Unmarshal(b, &raw); err != nil {
		return nil, err
	}
	cfg := defaultConfig()
	cfg.HTTPPort = raw.Server.HTTPPort
	cfg.Debug = raw.Server.Debug
	cfg.ICEList = raw.Server.ICEServers
	cfg.ICEUser = raw.Server.ICEUsername
	cfg.ICECred = raw.Server.ICECredential
	if raw.Server.PortMin > 0 {
		cfg.PortMin = raw.Server.PortMin
	}
	if raw.Server.PortMax > 0 {
		cfg.PortMax = raw.Server.PortMax
	}
	if raw.Server.RecordRoot != "" {
		cfg.RecordRoot = raw.Server.RecordRoot
	}
	if raw.Server.FFmpegPath != "" {
		cfg.FFmpegPath = raw.Server.FFmpegPath
	}
	if len(raw.Server.Analysis) > 0 {
		cfg.Analysis = raw.Server.Analysis
	}
	return cfg, nil
}

// defaultConfig 构造带默认值的配置
func defaultConfig() *ConfigST {
	return &ConfigST{
		HTTPPort:    ":8083",
		PortMin:     50010,
		PortMax:     50100,
		RecordRoot:  defaultRecordRoot,
		FFmpegPath:  defaultFFmpegPath(),
		Analysis:    defaultAnalysisConfig(),
		streams:     map[string]*StreamST{},
		recordFiles: map[string][]string{},
		hlsIndex:    map[string][]string{},
	}
}

// Config 返回全局配置对象（不存在时按默认值构造）
func Config() *ConfigST {
	serverConfigSet.Do(func() {
		if serverConfig.streams == nil {
			serverConfig.streams = map[string]*StreamST{}
			serverConfig.recordFiles = map[string][]string{}
			serverConfig.hlsIndex = map[string][]string{}
		}
	})
	return serverConfig
}

// GetICEServers 返回 ICE 服务器列表副本
func (c *ConfigST) GetICEServers() []ICEServer {
	c.mu.RLock()
	defer c.mu.RUnlock()
	out := make([]ICEServer, len(c.ICEList))
	copy(out, c.ICEList)
	return out
}

// GetICEUsername 返回 ICE 用户名
func (c *ConfigST) GetICEUsername() string {
	c.mu.RLock()
	defer c.mu.RUnlock()
	return c.ICEUser
}

// GetICECredential 返回 ICE 凭据
func (c *ConfigST) GetICECredential() string {
	c.mu.RLock()
	defer c.mu.RUnlock()
	return c.ICECred
}

// GetWebRTCPortMin 返回 WebRTC UDP 端口下界
func (c *ConfigST) GetWebRTCPortMin() int {
	c.mu.RLock()
	defer c.mu.RUnlock()
	return c.PortMin
}

// GetWebRTCPortMax 返回 WebRTC UDP 端口上界
func (c *ConfigST) GetWebRTCPortMax() int {
	c.mu.RLock()
	defer c.mu.RUnlock()
	return c.PortMax
}

// GetState 返回当前活跃流数量与调试开关
func (c *ConfigST) GetState() (int, bool) {
	c.streamsMu.Lock()
	n := len(c.streams)
	c.streamsMu.Unlock()
	c.mu.RLock()
	debug := c.Debug
	c.mu.RUnlock()
	return n, debug
}

// UpdateState 更新指定流的状态码
func (c *ConfigST) UpdateState(uuid string, state int) {
	c.streamsMu.Lock()
	defer c.streamsMu.Unlock()
	if c.streams == nil {
		c.streams = map[string]*StreamST{}
	}
	st, ok := c.streams[uuid]
	if !ok {
		st = &StreamST{UUID: uuid}
		c.streams[uuid] = st
	}
	st.State = state
	st.Updated = time.Now().Unix()
}

// GetVideoState 返回指定流的视频状态码
func (c *ConfigST) GetVideoState(uuid string) int {
	c.streamsMu.Lock()
	st, ok := c.streams[uuid]
	c.streamsMu.Unlock()
	if !ok {
		return VideoStateClosed
	}
	return st.VideoStat
}

// UpdateVideoData 更新指定流的码流参数（编码、分辨率、帧数、字节数）
func (c *ConfigST) UpdateVideoData(uuid, codec string, width, height int, frames, size uint64) {
	c.streamsMu.Lock()
	defer c.streamsMu.Unlock()
	if c.streams == nil {
		c.streams = map[string]*StreamST{}
	}
	st, ok := c.streams[uuid]
	if !ok {
		st = &StreamST{UUID: uuid}
		c.streams[uuid] = st
	}
	if codec != "" {
		st.Codec = codec
	}
	st.Width = width
	st.Height = height
	st.Frames = frames
	st.Bytes = size
	st.Updated = time.Now().Unix()
}

// UpdatePthreadState 更新指定流采集线程的运行状态
func (c *ConfigST) UpdatePthreadState(uuid string, state int) {
	c.streamsMu.Lock()
	defer c.streamsMu.Unlock()
	if c.streams == nil {
		c.streams = map[string]*StreamST{}
	}
	st, ok := c.streams[uuid]
	if !ok {
		st = &StreamST{UUID: uuid}
		c.streams[uuid] = st
	}
	st.PthreadSt = state
	st.Updated = time.Now().Unix()
}

// AddLocalStream 注册一路本地流；重名时复用既有 UUID。
func (c *ConfigST) AddLocalStream(name, url, codec string) *StreamST {
	c.streamsMu.Lock()
	defer c.streamsMu.Unlock()
	if c.streams == nil {
		c.streams = map[string]*StreamST{}
	}
	for _, st := range c.streams {
		if st.Name == name {
			st.URL = url
			if codec != "" {
				st.Codec = codec
			}
			st.State = VideoStateIdle
			st.Updated = time.Now().Unix()
			return st
		}
	}
	st := &StreamST{
		UUID:    pseudoUUID(),
		Name:    name,
		URL:     url,
		Codec:   codec,
		State:   VideoStateIdle,
		Updated: time.Now().Unix(),
	}
	c.streams[st.UUID] = st
	return st
}

// FindByUUID 按 UUID 查找流
func (c *ConfigST) FindByUUID(uuid string) (*StreamST, bool) {
	c.streamsMu.Lock()
	st, ok := c.streams[uuid]
	c.streamsMu.Unlock()
	return st, ok
}

// FindByName 按名称查找流
func (c *ConfigST) FindByName(name string) (*StreamST, bool) {
	c.streamsMu.Lock()
	defer c.streamsMu.Unlock()
	for _, st := range c.streams {
		if st.Name == name {
			return st, true
		}
	}
	return nil, false
}

// Ext 返回文件扩展名（不含点号），路径为空时返回默认容器格式。
func (c *ConfigST) Ext(format string) string {
	switch normalizeFormat(format) {
	case "flv":
		return "flv"
	case "fmp4":
		return "mp4"
	case "hls":
		return "m3u8"
	case "raw":
		return "h264"
	default:
		return "mp4"
	}
}

// CoGe 返回指定格式的录像子目录名（convert/get）
func (c *ConfigST) CoGe(format string) string {
	return normalizeFormat(format)
}

// ClAd 追加一条录像文件路径索引
func (c *ConfigST) ClAd(uuid, format, path string) {
	c.recordMu.Lock()
	defer c.recordMu.Unlock()
	if c.recordFiles == nil {
		c.recordFiles = map[string][]string{}
	}
	key := uuid + "|" + normalizeFormat(format)
	c.recordFiles[key] = append(c.recordFiles[key], path)
}

// ClDe 从索引中删除指定录像文件路径
func (c *ConfigST) ClDe(uuid, format, path string) {
	c.recordMu.Lock()
	defer c.recordMu.Unlock()
	key := uuid + "|" + normalizeFormat(format)
	list := c.recordFiles[key]
	out := list[:0:0]
	for _, p := range list {
		if p != path {
			out = append(out, p)
		}
	}
	if len(out) == 0 {
		delete(c.recordFiles, key)
		return
	}
	c.recordFiles[key] = out
}

// cast 统一格式化录像格式字符串
func (c *ConfigST) cast(format string) string {
	return normalizeFormat(format)
}

// coAd 将录像文件加入索引（内部别名）
func (c *ConfigST) coAd(uuid, format, path string) {
	c.ClAd(uuid, format, path)
}

// Read 读取最多 len(p) 字节到缓冲区，返回读取字节数。
func (w *FileWriter) Read(p []byte) (int, error) {
	w.mu.Lock()
	defer w.mu.Unlock()
	if w.closed || w.f == nil {
		return 0, os.ErrClosed
	}
	n, err := w.f.Read(p)
	w.offset += int64(n)
	return n, err
}

// UpdateRecordData 更新指定流的录像统计（起始时间、字节数、分片数）
func (c *ConfigST) UpdateRecordData(uuid string, bytes uint64, segments int, started int64) {
	c.recordMu.Lock()
	defer c.recordMu.Unlock()
	if c.recordFiles == nil {
		c.recordFiles = map[string][]string{}
	}
	c.recordFiles[uuid+"|meta"] = []string{
		httpFormatInt(bytes),
		httpFormatInt(uint64(segments)),
		httpFormatInt(uint64(started)),
	}
}

// UpdateAnalysisModelNames 覆盖指定流的分析模型名称集合
func (c *ConfigST) UpdateAnalysisModelNames(uuid string, names []string) {
	c.streamsMu.Lock()
	if c.streams == nil {
		c.streams = map[string]*StreamST{}
	}
	st, ok := c.streams[uuid]
	if !ok {
		st = &StreamST{UUID: uuid}
		c.streams[uuid] = st
	}
	st.Name = joinNames(names)
	c.streamsMu.Unlock()

	c.mu.Lock()
	models := make([]AnalysisModelItem, 0, len(names))
	for _, n := range names {
		models = append(models, AnalysisModelItem{Name: n, Enabled: true})
	}
	c.Analysis = models
	c.mu.Unlock()
}

// StreamHLSAdd 记录一个 HLS 分片
func (c *ConfigST) StreamHLSAdd(uuid, segment string) {
	c.hlsMu.Lock()
	defer c.hlsMu.Unlock()
	if c.hlsIndex == nil {
		c.hlsIndex = map[string][]string{}
	}
	c.hlsIndex[uuid] = append(c.hlsIndex[uuid], segment)
}

// StreamHLSTS 返回 HLS 当前时间戳（毫秒）
func (c *ConfigST) StreamHLSTS() int64 {
	return time.Now().UnixMilli()
}

// StreamHLSFlush 清空并返回指定流的全部分片
func (c *ConfigST) StreamHLSFlush(uuid string) []string {
	c.hlsMu.Lock()
	defer c.hlsMu.Unlock()
	list := c.hlsIndex[uuid]
	delete(c.hlsIndex, uuid)
	return list
}

// StreamHLSm3u8 依据分片列表生成 m3u8 播放列表内容
func (c *ConfigST) StreamHLSm3u8(uuid string, segmentDur int) string {
	segs := c.StreamHLSFlush(uuid)
	if segmentDur <= 0 {
		segmentDur = 2
	}
	buf := []byte("#EXTM3U\n#EXT-X-VERSION:3\n")
	buf = append(buf, []byte("#EXT-X-TARGETDURATION:")...)
	buf = append(buf, []byte(httpFormatInt(uint64(segmentDur)))...)
	buf = append(buf, '\n')
	for _, s := range segs {
		buf = append(buf, []byte("#EXTINF:")...)
		buf = append(buf, []byte(httpFormatFloat(segmentDur))...)
		buf = append(buf, ',')
		buf = append(buf, s...)
		buf = append(buf, '\n')
	}
	buf = append(buf, "#EXT-X-ENDLIST\n"...)
	return string(buf)
}

// NewFileWriter 创建录像写入器；maxSlice <= 0 时使用默认切片大小
func NewFileWriter(path string, maxSlice int64) (*FileWriter, error) {
	if dir := filepath.Dir(path); dir != "" && dir != "." {
		if err := os.MkdirAll(dir, 0o755); err != nil {
			return nil, err
		}
	}
	f, err := os.OpenFile(path, os.O_CREATE|os.O_WRONLY|os.O_APPEND, 0o644)
	if err != nil {
		return nil, err
	}
	if maxSlice <= 0 {
		maxSlice = defaultSliceSize
	}
	info, err := f.Stat()
	if err != nil {
		_ = f.Close()
		return nil, err
	}
	return &FileWriter{path: path, f: f, size: info.Size(), maxSlice: maxSlice}, nil
}

// Write 写入数据；超过切片上限时自动滚动新文件并返回新路径（无滚动返回空串）
func (w *FileWriter) Write(p []byte) (int, string, error) {
	if w == nil {
		return 0, "", os.ErrClosed
	}
	w.mu.Lock()
	defer w.mu.Unlock()
	if w.closed || w.f == nil {
		return 0, "", os.ErrClosed
	}
	if w.maxSlice > 0 && w.size > 0 && w.size+int64(len(p)) > w.maxSlice {
		if err := w.rotate(); err != nil {
			return 0, "", err
		}
	}
	n, err := w.f.Write(p)
	w.size += int64(n)
	w.offset += int64(n)
	return n, "", err
}

// rotate 关闭当前文件并打开带序号的新文件
func (w *FileWriter) rotate() error {
	_ = w.f.Close()
	next := rollFileName(w.path)
	f, err := os.OpenFile(next, os.O_CREATE|os.O_WRONLY, 0o644)
	if err != nil {
		return err
	}
	w.f = f
	w.path = next
	w.size = 0
	w.offset = 0
	return nil
}

// Seek 相对当前位置偏移，返回新的绝对偏移
func (w *FileWriter) Seek(offset int64, whence int) (int64, error) {
	w.mu.Lock()
	defer w.mu.Unlock()
	if w.closed || w.f == nil {
		return 0, os.ErrClosed
	}
	pos, err := w.f.Seek(offset, whence)
	if err != nil {
		return 0, err
	}
	w.offset = pos
	return pos, nil
}

// Close 关闭文件并落盘
func (w *FileWriter) Close() error {
	if w == nil {
		return nil
	}
	w.mu.Lock()
	defer w.mu.Unlock()
	if w.closed || w.f == nil {
		w.closed = true
		return nil
	}
	w.closed = true
	err := w.f.Sync()
	if cerr := w.f.Close(); err == nil {
		err = cerr
	}
	return err
}

// rollFileName 生成滚动文件名：base.ext -> base-1.ext
func rollFileName(path string) string {
	ext := filepath.Ext(path)
	base := path[:len(path)-len(ext)]
	for i := 1; i < 100000; i++ {
		next := base + "-" + httpFormatInt(uint64(i)) + ext
		if _, err := os.Stat(next); err != nil {
			return next
		}
	}
	return base + "-" + httpFormatInt(uint64(time.Now().Unix())) + ext
}

// normalizeFormat 归一化录像格式
func normalizeFormat(format string) string {
	switch format {
	case "flv", "FLV":
		return "flv"
	case "fmp4", "fMP4", "FMP4":
		return "fmp4"
	case "hls", "HLS", "m3u8":
		return "hls"
	case "raw", "RAW":
		return "raw"
	case "":
		return "mp4"
	default:
		return format
	}
}

// pseudoUUID 生成本地伪 UUID（4-2-2-6 形式，非标准 v4）
func pseudoUUID() string {
	var b [16]byte
	if _, err := rand.Read(b[:]); err != nil {
		return "00000000-0000-0000-0000-000000000000"
	}
	h := hex.EncodeToString(b[:])
	return h[0:8] + "-" + h[8:12] + "-" + h[12:16] + "-" + h[16:20] + "-" + h[20:32]
}

// joinNames 用逗号连接名称切片
func joinNames(names []string) string {
	out := ""
	for i, n := range names {
		if i > 0 {
			out += ","
		}
		out += n
	}
	return out
}

// httpFormatInt 十进制整数字符串
func httpFormatInt(v uint64) string {
	if v == 0 {
		return "0"
	}
	var buf [20]byte
	i := len(buf)
	for v > 0 {
		i--
		buf[i] = byte('0' + v%10)
		v /= 10
	}
	return string(buf[i:])
}

// httpFormatFloat 一位小数的十进制字符串
func httpFormatFloat(v int) string {
	return httpFormatInt(uint64(v)) + ".0"
}

// configPath 返回配置文件绝对路径
func configPath() string {
	if p := os.Getenv("ISM_VIDEO_CONFIG"); p != "" {
		return p
	}
	return filepath.Join(".", defaultConfigPath)
}

// init 进程启动时加载视频服务配置
func init() {
	LoadConfig()
}

// LocalDeviceSelector 返回全部本地采集设备地址（RTSP 与本地摄像头混合）
func LocalDeviceSelector() []string {
	out := make([]string, 0, 8)
	for _, cam := range ListLocalCameras() {
		out = append(out, cam.URL)
	}
	if p := defaultFFmpegPath(); p != "" {
		out = append(out, "ffmpeg://"+p)
	}
	return out
}

// ReadAnalysisConfig 读取持久化的分析模型配置列表。
func ReadAnalysisConfig() []AnalysisModelItem {
	c := Config()
	c.mu.RLock()
	defer c.mu.RUnlock()
	out := make([]AnalysisModelItem, len(c.Analysis))
	copy(out, c.Analysis)
	return out
}

// UpdateAnalysisConfig 覆盖分析模型配置并回写配置文件。
func UpdateAnalysisConfig(items []AnalysisModelItem) error {
	c := Config()
	c.mu.Lock()
	c.Analysis = items
	c.mu.Unlock()
	return writeAnalysisConfig(items)
}

// writeAnalysisConfig 将分析模型配置序列化回 conf/videoConfig.json
func writeAnalysisConfig(items []AnalysisModelItem) error {
	path := configPath()
	if err := os.MkdirAll(filepath.Dir(path), 0o755); err != nil {
		return err
	}
	var root map[string]any
	if b, err := os.ReadFile(path); err == nil {
		if err = json.Unmarshal(b, &root); err != nil {
			return err
		}
	}
	if root == nil {
		root = map[string]any{}
	}
	srv, _ := root["server"].(map[string]any)
	if srv == nil {
		srv = map[string]any{}
	}
	srv["analysis_models"] = items
	root["server"] = srv
	b, err := json.MarshalIndent(root, "", "    ")
	if err != nil {
		return err
	}
	return os.WriteFile(path, b, 0o644)
}

// defaultAnalysisConfig 返回内置的默认分析模型配置
func defaultAnalysisConfig() []AnalysisModelItem {
	return []AnalysisModelItem{
		{
			UUID:      "builtin-person",
			Name:      "人员检测",
			ModelPath: native.ResolveYoloModelPath(".", "yolov8n-face.onnx"),
			Engine:    "onnx",
			Classes:   "person,face",
			Threshold: 0.5,
			Enabled:   false,
			Interval:  1,
		},
	}
}

// uploadedAnalysisModels 返回用户上传目录中的模型文件名列表
func uploadedAnalysisModels() []string {
	dir := filepath.Join("data", "tpl", "analysis")
	entries, err := os.ReadDir(dir)
	if err != nil {
		return nil
	}
	out := make([]string, 0, len(entries))
	for _, e := range entries {
		if e.IsDir() {
			continue
		}
		switch strings.ToLower(filepath.Ext(e.Name())) {
		case ".onnx", ".rknn", ".tmfile", ".pt":
			out = append(out, filepath.Join(dir, e.Name()))
		}
	}
	return out
}

// hasEnabledAnalysisModels 判断是否存在已启用的分析模型
func hasEnabledAnalysisModels() bool {
	for _, m := range ReadAnalysisConfig() {
		if m.Enabled {
			return true
		}
	}
	return false
}

// analysisRunnersForStream 返回指定流应启动的分析运行器集合
func analysisRunnersForStream(uuid string) []*Analyzer {
	var out []*Analyzer
	for _, m := range ReadAnalysisConfig() {
		if !m.Enabled {
			continue
		}
		out = append(out, newVideoAnalyzer(uuid, m))
	}
	return out
}

// closeAnalysisRunners 关闭指定流的全部分析运行器
func closeAnalysisRunners(uuid string) {
	for _, a := range analysisRunnersForStream(uuid) {
		if a.sink != nil {
			_ = a.sink.Close()
		}
	}
}

// defaultFFmpegPath 返回默认 ffmpeg 可执行文件路径，按平台探测。
func defaultFFmpegPath() string {
	names := []string{"ffmpeg"}
	if runtimeGOOS() == "windows" {
		names = []string{"ffmpeg.exe"}
	}
	for _, n := range names {
		if p, err := execLookPath(n); err == nil {
			return p
		}
	}
	if p := native.ResolveVendorBin(".", names[0]); p != "" {
		if st, err := os.Stat(p); err == nil && !st.IsDir() {
			return p
		}
	}
	local := filepath.Join("static", "ffmpeg", names[0])
	if st, err := os.Stat(local); err == nil && !st.IsDir() {
		return local
	}
	return names[0]
}

// streamURLFor 按流标识返回对外播放地址。
func streamURLFor(uuid, format string) string {
	cfg := Config()
	port := cfg.GetWebRTCPortMin()
	if port == 0 {
		port = 8083
	}
	switch normalizeFormat(format) {
	case "hls":
		return fmt.Sprintf("http://127.0.0.1:%d/%s/hls/%s.m3u8", port, uuid, uuid)
	case "flv":
		return fmt.Sprintf("http://127.0.0.1:%d/%s.flv", port, uuid)
	default:
		return fmt.Sprintf("webrtc://127.0.0.1:%d/%s", port, uuid)
	}
}

// isChanClose 判断通道是否已关闭
func isChanClose(ch chan struct{}) bool {
	select {
	case <-ch:
		return true
	default:
		return false
	}
}

// commonPrefixLen 返回两个字节串的最长公共前缀长度
func commonPrefixLen(a, b []byte) int {
	n := min(len(a), len(b))
	i := 0
	for i < n && a[i] == b[i] {
		i++
	}
	return i
}

// loadInitialConfig 服务启动时载入初始配置并恢复临时录像
func loadInitialConfig() {
	LoadConfig()
	RecoverTempRecords()
}

// RecoverTempRecords 扫描并恢复上次异常退出遗留的临时录像文件。
func RecoverTempRecords() []string {
	c := Config()
	root := c.RecordRoot
	if root == "" {
		root = defaultRecordRoot
	}
	dir := filepath.Join(root, "mp4", "temp")
	entries, err := os.ReadDir(dir)
	if err != nil {
		return nil
	}
	out := make([]string, 0, len(entries))
	for _, e := range entries {
		if e.IsDir() || filepath.Ext(e.Name()) != ".tmp" {
			continue
		}
		full := filepath.Join(dir, e.Name())
		if final, err := recoverTempRecord(full); err == nil {
			out = append(out, final)
			c.ClAd(streamUUIDFromTempName(e.Name()), "mp4", final)
		}
	}
	return out
}

// recoverTempRecord 将 .tmp 临时录像修复为可用的 mp4，返回最终路径。
func recoverTempRecord(tmpPath string) (string, error) {
	b, err := os.ReadFile(tmpPath)
	if err != nil {
		return "", err
	}
	final := strings.TrimSuffix(tmpPath, ".tmp") + ".mp4"
	if err = finalizeRecoveredMP4(tmpPath, final, b); err != nil {
		return "", err
	}
	return final, os.Remove(tmpPath)
}

// streamUUIDFromTempName 从临时文件名还原流 UUID
func streamUUIDFromTempName(name string) string {
	base := strings.TrimSuffix(name, ".tmp")
	parts := strings.SplitN(base, "-", 2)
	if len(parts) == 2 {
		return parts[0]
	}
	return base
}

// loadRecordIndex 读取指定录像文件的分片索引表。
func loadRecordIndex(path string) ([]RecordIndexEntry, error) {
	b, err := os.ReadFile(path)
	if err != nil {
		return nil, err
	}
	if len(b) < 4 || string(b[:4]) != recordIndexMagic {
		return nil, ErrBadRecordIndex
	}
	body := b[4:]
	n := len(body) / recordIndexEntry
	out := make([]RecordIndexEntry, 0, n)
	for i := 0; i < n; i++ {
		e := body[i*recordIndexEntry : (i+1)*recordIndexEntry]
		out = append(out, RecordIndexEntry{
			PTS:  getInt64(e[4:12]),
			DTS:  getInt64(e[12:20]),
			Size: int(getInt32(e[20:24])),
		})
	}
	return out, nil
}

// RecordIndexEntry 录像分片索引条目
type RecordIndexEntry struct {
	PTS  int64
	DTS  int64
	Size int
}

// parseRecordFileSpan 解析录像文件名中的时间区间，返回起止时间。
func parseRecordFileSpan(path string) (time.Time, time.Time, bool) {
	name := strings.TrimSuffix(filepath.Base(path), filepath.Ext(path))
	const layout = "20060102-150405"
	t, err := time.ParseInLocation(layout, name, time.Local)
	if err != nil {
		return time.Time{}, time.Time{}, false
	}
	return t, t.Add(time.Second), true
}

// parseRecordCodecConf 从 mp4 avcC/hvcC box 中解析编解码参数
func parseRecordCodecConf(b []byte) (codec string, conf []byte, ok bool) {
	if len(b) < 8 {
		return "", nil, false
	}
	for _, fourcc := range []string{"avcC", "hvcC"} {
		if i := indexOf(b, []byte(fourcc)); i > 0 {
			start := i + 4
			if start >= len(b) {
				return "", nil, false
			}
			c := "h264"
			if fourcc == "hvcC" {
				c = "h265"
			}
			return c, b[start:], true
		}
	}
	return "", nil, false
}

// findRecordCodecConf 在 mp4 数据中定位 moov/trak 的 codec config 起始偏移
func findRecordCodecConf(b []byte) (int, error) {
	i := indexOf(b, []byte("avcC"))
	if i < 0 {
		i = indexOf(b, []byte("hvcC"))
	}
	if i < 0 {
		return 0, ErrNoCodecConf
	}
	// 回退到所在 box 的起始位置（长度 4B + fourcc 4B）
	start := i - 4
	if start < 0 {
		return 0, ErrNoCodecConf
	}
	return start, nil
}

// readMP4CodecConf 从 mp4 文件读取编解码配置
func readMP4CodecConf(path string) (string, []byte, error) {
	b, err := os.ReadFile(path)
	if err != nil {
		return "", nil, err
	}
	codec, conf, ok := parseRecordCodecConf(b)
	if !ok {
		return "", nil, ErrNoCodecConf
	}
	return codec, conf, nil
}

// extractSPSPPS 从 avcC 配置中提取 SPS / PPS 列表
func extractSPSPPS(conf []byte) [][]byte {
	if len(conf) < 7 {
		return nil
	}
	n := int(conf[5] & 0x1f)
	out := make([][]byte, 0, n*2)
	i := 6
	for i < len(conf) {
		l := int(conf[i])<<8 | int(conf[i+1])
		i += 2
		if l <= 0 || i+l > len(conf) {
			break
		}
		nal := conf[i : i+l]
		if len(nal) > 0 && (nal[0]&0x1f) == 7 || (len(nal) > 0 && (nal[0]&0x1f) == 8) {
			out = append(out, nal)
		}
		i += l
	}
	return out
}

// h264ParameterSets 返回 H.264 的 SPS/PPS Annex-B 起始码序列
func h264ParameterSets(sps, pps []byte) []byte {
	out := make([]byte, 0, len(sps)+len(pps)+8)
	out = append(out, 0, 0, 0, 1)
	out = append(out, sps...)
	out = append(out, 0, 0, 0, 1)
	out = append(out, pps...)
	return out
}

// h265ParameterSets 返回 H.265 的 VPS/SPS/PPS Annex-B 起始码序列
func h265ParameterSets(vps, sps, pps []byte) []byte {
	out := make([]byte, 0, len(vps)+len(sps)+len(pps)+12)
	for _, nal := range [][]byte{vps, sps, pps} {
		if len(nal) == 0 {
			continue
		}
		out = append(out, 0, 0, 0, 1)
		out = append(out, nal...)
	}
	return out
}

// annexbNALs 将 Annex-B 流切分为 NAL 单元列表
func annexbNALs(b []byte) [][]byte {
	var out [][]byte
	i := 0
	for i < len(b) {
		start, codeLen := annexbStartCode(b, i)
		if start < 0 {
			break
		}
		i = start + codeLen
		j := i
		for j < len(b) {
			if s, _ := annexbStartCode(b, j); s >= 0 {
				break
			}
			j++
		}
		if j > i {
			out = append(out, b[i:j])
		}
		i = j
	}
	return out
}

// annexbStartCode 在 off 处尝试匹配 3/4 字节起始码，返回偏移与码长
func annexbStartCode(b []byte, off int) (int, int) {
	if off+3 > len(b) {
		return -1, 0
	}
	if b[off] == 0 && b[off+1] == 0 {
		if b[off+2] == 1 {
			return off, 3
		}
		if off+4 <= len(b) && b[off+2] == 0 && b[off+3] == 1 {
			return off, 4
		}
	}
	return -1, 0
}

// annexbToAVCCForMP4 将 Annex-B 流转换为 MP4 长度前缀（AVCC）格式
func annexbToAVCCForMP4(b []byte, lenSize int) []byte {
	if lenSize <= 0 {
		lenSize = 4
	}
	var out []byte
	for _, nal := range annexbNALs(b) {
		var raw [4]byte
		putInt32(raw[:], int32(len(nal)))
		out = append(out, raw[4-lenSize:]...)
		out = append(out, nal...)
	}
	return out
}

// buildAVCConfRecord 构造 AVCDecoderConfigurationRecord
func buildAVCConfRecord(sps, pps []byte) []byte {
	out := make([]byte, 0, 11+len(sps)+len(pps))
	out = append(out, 1) // configurationVersion
	if len(sps) >= 4 {
		out = append(out, sps[1], sps[2], sps[3])
	} else {
		out = append(out, 0, 0, 0)
	}
	out = append(out, 0xfc|1, 0xe0) // lengthSizeMinusOne=4, 单 SPS
	spsLen := []byte{byte(len(sps) >> 8), byte(len(sps))}
	out = append(out, byte(len(sps)))
	out = append(out, spsLen...)
	out = append(out, sps...)
	out = append(out, 1) // numberOfPPS
	out = append(out, byte(len(pps)>>8), byte(len(pps)))
	out = append(out, pps...)
	return out
}

// buildHEVCConfRecord 构造 HEVCDecoderConfigurationRecord 头部
func buildHEVCConfRecord(numArrays int) []byte {
	out := make([]byte, 0, 23)
	out = append(out, 1)                // configurationVersion
	out = append(out, 0x01, 0x60, 0x00) // profile_space/tier/level 占位
	out = append(out, 0xf0, 0x00, 0x00, 0x00)
	out = append(out, 0x00, 0x00, 0x00)
	out = append(out, 0x00, 0x00, 0x00) // max picture size 占位
	out = append(out, byte(numArrays))
	return out
}

// finalizeRecoveredMP4 修复临时录像：补齐 moov box 并写出最终文件。
func finalizeRecoveredMP4(tmpPath, finalPath string, data []byte) error {
	if dir := filepath.Dir(finalPath); dir != "" && dir != "." {
		if err := os.MkdirAll(dir, 0o755); err != nil {
			return err
		}
	}
	if len(data) >= 8 && string(data[:4]) == "ftyp" {
		return os.WriteFile(finalPath, data, 0o644)
	}
	// 非标准头：包装为裸流 mp4 容器（仅保留 mdat 载荷）
	out := make([]byte, 0, len(data)+8)
	out = append(out, 0, 0, 0, 8)
	out = append(out, []byte("ftypmp42")...)
	head := []byte{0, 0, 0, 0}
	putInt32(head, int32(len(data)+8))
	body := append([]byte("mdat"), data...)
	out = append(out, head...)
	out = append(out, body...)
	return os.WriteFile(finalPath, out, 0o644)
}

// recoverTempRecordFromMDat 从 mdat box 中抽取裸流数据恢复录像
func recoverTempRecordFromMDat(path string) ([]byte, error) {
	b, err := os.ReadFile(path)
	if err != nil {
		return nil, err
	}
	i := indexOf(b, []byte("mdat"))
	if i < 4 {
		return nil, ErrNoMDat
	}
	size := int(getInt32(b[i-4 : i]))
	start := i + 4
	if size > 0 && start+size <= len(b) {
		return b[start : start+size], nil
	}
	return b[start:], nil
}

// indexOf 在 b 中查找子串首次出现的位置
func indexOf(b, sub []byte) int {
	n := len(sub)
	if n == 0 || len(b) < n {
		return -1
	}
	for i := 0; i+n <= len(b); i++ {
		match := true
		for j := 0; j < n; j++ {
			if b[i+j] != sub[j] {
				match = false
				break
			}
		}
		if match {
			return i
		}
	}
	return -1
}

var (
	_ = strings.CutPrefix
	_ = strconv.Itoa
)

// ErrBadRecordIndex 分片索引文件损坏
var ErrBadRecordIndex = errors.New("bad record index")

// ErrNoCodecConf 录像文件中未找到编解码配置
var ErrNoCodecConf = errors.New("codec conf not found")

// ErrNoMDat 录像文件中未找到 mdat box
var ErrNoMDat = errors.New("mdat box not found")
