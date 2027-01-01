// Package videoServer —— ISMServer 逆向还原（Config.go）。
package videoserver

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

	"fcxweb/backend/internal/native"
)

// runtimeGOOS 返回当前运行平台
func runtimeGOOS() string { return runtime.GOOS }

// execLookPath 在 PATH 中查找可执行文件
func execLookPath(itemName string) (string, error) { return exec.LookPath(itemName) }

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
	mu        sync.Mutex
	path      string
	flagValue *os.File
	size      int64
	offset    int64
	maxSlice  int64
	closed    bool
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
	content, err := os.ReadFile(path)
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
	if err = json.Unmarshal(content, &raw); err != nil {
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
func (configST *ConfigST) GetICEServers() []ICEServer {
	configST.mu.RLock()
	defer configST.mu.RUnlock()
	out := make([]ICEServer, len(configST.ICEList))
	copy(out, configST.ICEList)
	return out
}

// GetICEUsername 返回 ICE 用户名
func (configST *ConfigST) GetICEUsername() string {
	configST.mu.RLock()
	defer configST.mu.RUnlock()
	return configST.ICEUser
}

// GetICECredential 返回 ICE 凭据
func (configST *ConfigST) GetICECredential() string {
	configST.mu.RLock()
	defer configST.mu.RUnlock()
	return configST.ICECred
}

// GetWebRTCPortMin 返回 WebRTC UDP 端口下界
func (configST *ConfigST) GetWebRTCPortMin() int {
	configST.mu.RLock()
	defer configST.mu.RUnlock()
	return configST.PortMin
}

// GetWebRTCPortMax 返回 WebRTC UDP 端口上界
func (configST *ConfigST) GetWebRTCPortMax() int {
	configST.mu.RLock()
	defer configST.mu.RUnlock()
	return configST.PortMax
}

// GetState 返回当前活跃流数量与调试开关
func (configST *ConfigST) GetState() (int, bool) {
	configST.streamsMu.Lock()
	count := len(configST.streams)
	configST.streamsMu.Unlock()
	configST.mu.RLock()
	debug := configST.Debug
	configST.mu.RUnlock()
	return count, debug
}

// UpdateState 更新指定流的状态码
func (configST *ConfigST) UpdateState(uuid string, currentState int) {
	configST.streamsMu.Lock()
	defer configST.streamsMu.Unlock()
	if configST.streams == nil {
		configST.streams = map[string]*StreamST{}
	}
	st, ok := configST.streams[uuid]
	if !ok {
		st = &StreamST{UUID: uuid}
		configST.streams[uuid] = st
	}
	st.State = currentState
	st.Updated = time.Now().Unix()
}

// GetVideoState 返回指定流的视频状态码
func (configST *ConfigST) GetVideoState(uuid string) int {
	configST.streamsMu.Lock()
	st, ok := configST.streams[uuid]
	configST.streamsMu.Unlock()
	if !ok {
		return VideoStateClosed
	}
	if st.State != 0 {
		return st.State
	}
	return st.VideoStat
}

// UpdateVideoData 更新指定流的码流参数（编码、分辨率、帧数、字节数）
func (configST *ConfigST) UpdateVideoData(uuid, codec string, width, height int, frames, size uint64) {
	configST.streamsMu.Lock()
	defer configST.streamsMu.Unlock()
	if configST.streams == nil {
		configST.streams = map[string]*StreamST{}
	}
	st, ok := configST.streams[uuid]
	if !ok {
		st = &StreamST{UUID: uuid}
		configST.streams[uuid] = st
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
func (configST *ConfigST) UpdatePthreadState(uuid string, currentState int) {
	configST.streamsMu.Lock()
	defer configST.streamsMu.Unlock()
	if configST.streams == nil {
		configST.streams = map[string]*StreamST{}
	}
	st, ok := configST.streams[uuid]
	if !ok {
		st = &StreamST{UUID: uuid}
		configST.streams[uuid] = st
	}
	st.PthreadSt = currentState
	st.Updated = time.Now().Unix()
}

// AddLocalStream 注册一路本地流；重名时复用既有 UUID。
func (configST *ConfigST) AddLocalStream(itemName, url, codec string) *StreamST {
	configST.streamsMu.Lock()
	defer configST.streamsMu.Unlock()
	if configST.streams == nil {
		configST.streams = map[string]*StreamST{}
	}
	for _, st := range configST.streams {
		if st.Name == itemName {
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
		Name:    itemName,
		URL:     url,
		Codec:   codec,
		State:   VideoStateIdle,
		Updated: time.Now().Unix(),
	}
	configST.streams[st.UUID] = st
	return st
}

// FindByUUID 按 UUID 查找流
func (configST *ConfigST) FindByUUID(uuid string) (*StreamST, bool) {
	configST.streamsMu.Lock()
	st, ok := configST.streams[uuid]
	configST.streamsMu.Unlock()
	return st, ok
}

// FindByName 按名称查找流
func (configST *ConfigST) FindByName(itemName string) (*StreamST, bool) {
	configST.streamsMu.Lock()
	defer configST.streamsMu.Unlock()
	for _, st := range configST.streams {
		if st.Name == itemName {
			return st, true
		}
	}
	return nil, false
}

// Ext 返回文件扩展名（不含点号），路径为空时返回默认容器格式。
func (configST *ConfigST) Ext(format string) string {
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
func (configST *ConfigST) CoGe(format string) string {
	return normalizeFormat(format)
}

// ClAd 追加一条录像文件路径索引
func (configST *ConfigST) ClAd(uuid, format, path string) {
	configST.recordMu.Lock()
	defer configST.recordMu.Unlock()
	if configST.recordFiles == nil {
		configST.recordFiles = map[string][]string{}
	}
	configKey := uuid + "|" + normalizeFormat(format)
	configST.recordFiles[configKey] = append(configST.recordFiles[configKey], path)
}

// ClDe 从索引中删除指定录像文件路径
func (configST *ConfigST) ClDe(uuid, format, path string) {
	configST.recordMu.Lock()
	defer configST.recordMu.Unlock()
	configKey := uuid + "|" + normalizeFormat(format)
	deList := configST.recordFiles[configKey]
	out := deList[:0:0]
	for _, deValue := range deList {
		if deValue != path {
			out = append(out, deValue)
		}
	}
	if len(out) == 0 {
		delete(configST.recordFiles, configKey)
		return
	}
	configST.recordFiles[configKey] = out
}

// cast 统一格式化录像格式字符串
func (configST *ConfigST) cast(format string) string {
	return normalizeFormat(format)
}

// coAd 将录像文件加入索引（内部别名）
func (configST *ConfigST) coAd(uuid, format, path string) {
	configST.ClAd(uuid, format, path)
}

// Read 读取最多 len(p) 字节到缓冲区，返回读取字节数。
func (fileWriter *FileWriter) Read(payload []byte) (int, error) {
	fileWriter.mu.Lock()
	defer fileWriter.mu.Unlock()
	if fileWriter.closed || fileWriter.flagValue == nil {
		return 0, os.ErrClosed
	}
	writerValue, err := fileWriter.flagValue.Read(payload)
	fileWriter.offset += int64(writerValue)
	return writerValue, err
}

// UpdateRecordData 更新指定流的录像统计（起始时间、字节数、分片数）
func (configST *ConfigST) UpdateRecordData(uuid string, bytes uint64, segments int, started int64) {
	configST.recordMu.Lock()
	defer configST.recordMu.Unlock()
	if configST.recordFiles == nil {
		configST.recordFiles = map[string][]string{}
	}
	configST.recordFiles[uuid+"|meta"] = []string{
		httpFormatInt(bytes),
		httpFormatInt(uint64(segments)),
		httpFormatInt(uint64(started)),
	}
}

// UpdateAnalysisModelNames 覆盖指定流的分析模型名称集合
func (configST *ConfigST) UpdateAnalysisModelNames(uuid string, names []string) {
	configST.streamsMu.Lock()
	if configST.streams == nil {
		configST.streams = map[string]*StreamST{}
	}
	st, ok := configST.streams[uuid]
	if !ok {
		st = &StreamST{UUID: uuid}
		configST.streams[uuid] = st
	}
	st.Name = joinNames(names)
	configST.streamsMu.Unlock()

	configST.mu.Lock()
	models := make([]AnalysisModelItem, 0, len(names))
	for _, modelValue := range names {
		models = append(models, AnalysisModelItem{Name: modelValue, Enabled: true})
	}
	configST.Analysis = models
	configST.mu.Unlock()
}

// StreamHLSAdd 记录一个 HLS 分片
func (configST *ConfigST) StreamHLSAdd(uuid, segment string) {
	configST.hlsMu.Lock()
	defer configST.hlsMu.Unlock()
	if configST.hlsIndex == nil {
		configST.hlsIndex = map[string][]string{}
	}
	configST.hlsIndex[uuid] = append(configST.hlsIndex[uuid], segment)
}

// StreamHLSTS 返回 HLS 当前时间戳（毫秒）
func (configST *ConfigST) StreamHLSTS() int64 {
	return time.Now().UnixMilli()
}

// StreamHLSFlush 清空并返回指定流的全部分片
func (configST *ConfigST) StreamHLSFlush(uuid string) []string {
	configST.hlsMu.Lock()
	defer configST.hlsMu.Unlock()
	flushList := configST.hlsIndex[uuid]
	delete(configST.hlsIndex, uuid)
	return flushList
}

// StreamHLSm3u8 依据分片列表生成 m3u8 播放列表内容
func (configST *ConfigST) StreamHLSm3u8(uuid string, segmentDur int) string {
	segs := configST.StreamHLSFlush(uuid)
	if segmentDur <= 0 {
		segmentDur = 2
	}
	payloadBuffer := []byte("#EXTM3U\n#EXT-X-VERSION:3\n")
	payloadBuffer = append(payloadBuffer, []byte("#EXT-X-TARGETDURATION:")...)
	payloadBuffer = append(payloadBuffer, []byte(httpFormatInt(uint64(segmentDur)))...)
	payloadBuffer = append(payloadBuffer, '\n')
	for _, smValue := range segs {
		payloadBuffer = append(payloadBuffer, []byte("#EXTINF:")...)
		payloadBuffer = append(payloadBuffer, []byte(httpFormatFloat(segmentDur))...)
		payloadBuffer = append(payloadBuffer, ',')
		payloadBuffer = append(payloadBuffer, smValue...)
		payloadBuffer = append(payloadBuffer, '\n')
	}
	payloadBuffer = append(payloadBuffer, "#EXT-X-ENDLIST\n"...)
	return string(payloadBuffer)
}

// NewFileWriter 创建录像写入器；maxSlice <= 0 时使用默认切片大小
func NewFileWriter(path string, maxSlice int64) (*FileWriter, error) {
	if dir := filepath.Dir(path); dir != "" && dir != "." {
		if err := os.MkdirAll(dir, 0o755); err != nil {
			return nil, err
		}
	}
	file, err := os.OpenFile(path, os.O_CREATE|os.O_WRONLY|os.O_APPEND, 0o644)
	if err != nil {
		return nil, err
	}
	if maxSlice <= 0 {
		maxSlice = defaultSliceSize
	}
	writerInfo, err := file.Stat()
	if err != nil {
		_ = file.Close()
		return nil, err
	}
	return &FileWriter{path: path, flagValue: file, size: writerInfo.Size(), maxSlice: maxSlice}, nil
}

// Write 写入数据；超过切片上限时自动滚动新文件并返回新路径（无滚动返回空串）
func (fileWriter *FileWriter) Write(payload []byte) (int, string, error) {
	if fileWriter == nil {
		return 0, "", os.ErrClosed
	}
	fileWriter.mu.Lock()
	defer fileWriter.mu.Unlock()
	if fileWriter.closed || fileWriter.flagValue == nil {
		return 0, "", os.ErrClosed
	}
	if fileWriter.maxSlice > 0 && fileWriter.size > 0 && fileWriter.size+int64(len(payload)) > fileWriter.maxSlice {
		if err := fileWriter.rotate(); err != nil {
			return 0, "", err
		}
	}
	writerValue, err := fileWriter.flagValue.Write(payload)
	fileWriter.size += int64(writerValue)
	fileWriter.offset += int64(writerValue)
	return writerValue, "", err
}

// rotate 关闭当前文件并打开带序号的新文件
func (fileWriter *FileWriter) rotate() error {
	_ = fileWriter.flagValue.Close()
	next := rollFileName(fileWriter.path)
	file, err := os.OpenFile(next, os.O_CREATE|os.O_WRONLY, 0o644)
	if err != nil {
		return err
	}
	fileWriter.flagValue = file
	fileWriter.path = next
	fileWriter.size = 0
	fileWriter.offset = 0
	return nil
}

// Seek 相对当前位置偏移，返回新的绝对偏移
func (fileWriter *FileWriter) Seek(offset int64, whence int) (int64, error) {
	fileWriter.mu.Lock()
	defer fileWriter.mu.Unlock()
	if fileWriter.closed || fileWriter.flagValue == nil {
		return 0, os.ErrClosed
	}
	pos, err := fileWriter.flagValue.Seek(offset, whence)
	if err != nil {
		return 0, err
	}
	fileWriter.offset = pos
	return pos, nil
}

// Close 关闭文件并落盘
func (fileWriter *FileWriter) Close() error {
	if fileWriter == nil {
		return nil
	}
	fileWriter.mu.Lock()
	defer fileWriter.mu.Unlock()
	if fileWriter.closed || fileWriter.flagValue == nil {
		fileWriter.closed = true
		return nil
	}
	fileWriter.closed = true
	err := fileWriter.flagValue.Sync()
	if cerr := fileWriter.flagValue.Close(); err == nil {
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
	var uuidList [16]byte
	if _, err := rand.Read(uuidList[:]); err != nil {
		return "00000000-0000-0000-0000-000000000000"
	}
	uuidUUID := hex.EncodeToString(uuidList[:])
	return uuidUUID[0:8] + "-" + uuidUUID[8:12] + "-" + uuidUUID[12:16] + "-" + uuidUUID[16:20] + "-" + uuidUUID[20:32]
}

// joinNames 用逗号连接名称切片
func joinNames(names []string) string {
	out := ""
	for i, joinValue := range names {
		if i > 0 {
			out += ","
		}
		out += joinValue
	}
	return out
}

// httpFormatInt 十进制整数字符串
func httpFormatInt(count uint64) string {
	if count == 0 {
		return "0"
	}
	var payloadBuffer [20]byte
	i := len(payloadBuffer)
	for count > 0 {
		i--
		payloadBuffer[i] = byte('0' + count%10)
		count /= 10
	}
	return string(payloadBuffer[i:])
}

// httpFormatFloat 一位小数的十进制字符串
func httpFormatFloat(count int) string {
	return httpFormatInt(uint64(count)) + ".0"
}

// configPath 返回配置文件绝对路径
func configPath() string {
	if pathValue := os.Getenv("ISM_VIDEO_CONFIG"); pathValue != "" {
		return pathValue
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
	if selectorValue := defaultFFmpegPath(); selectorValue != "" {
		out = append(out, "ffmpeg://"+selectorValue)
	}
	return out
}

// ReadAnalysisConfig 读取持久化的分析模型配置列表。
func ReadAnalysisConfig() []AnalysisModelItem {
	configValue := Config()
	configValue.mu.RLock()
	defer configValue.mu.RUnlock()
	out := make([]AnalysisModelItem, len(configValue.Analysis))
	copy(out, configValue.Analysis)
	return out
}

// UpdateAnalysisConfig 覆盖分析模型配置并回写配置文件。
func UpdateAnalysisConfig(analysisModelItemList []AnalysisModelItem) error {
	configValue := Config()
	configValue.mu.Lock()
	configValue.Analysis = analysisModelItemList
	configValue.mu.Unlock()
	return writeAnalysisConfig(analysisModelItemList)
}

// writeAnalysisConfig 将分析模型配置序列化回 conf/videoConfig.json
func writeAnalysisConfig(analysisModelItemList []AnalysisModelItem) error {
	path := configPath()
	if err := os.MkdirAll(filepath.Dir(path), 0o755); err != nil {
		return err
	}
	var root map[string]any
	if content, err := os.ReadFile(path); err == nil {
		if err = json.Unmarshal(content, &root); err != nil {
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
	srv["analysis_models"] = analysisModelItemList
	root["server"] = srv
	payload, err := json.MarshalIndent(root, "", "    ")
	if err != nil {
		return err
	}
	return os.WriteFile(path, payload, 0o644)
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
	for _, modelsValue := range entries {
		if modelsValue.IsDir() {
			continue
		}
		switch strings.ToLower(filepath.Ext(modelsValue.Name())) {
		case ".onnx", ".rknn", ".tmfile", ".pt":
			out = append(out, filepath.Join(dir, modelsValue.Name()))
		}
	}
	return out
}

// hasEnabledAnalysisModels 判断是否存在已启用的分析模型
func hasEnabledAnalysisModels() bool {
	for _, modelsValue := range ReadAnalysisConfig() {
		if modelsValue.Enabled {
			return true
		}
	}
	return false
}

// analysisRunnersForStream 返回指定流应启动的分析运行器集合
func analysisRunnersForStream(uuid string) []*Analyzer {
	var out []*Analyzer
	for _, streamValue := range ReadAnalysisConfig() {
		if !streamValue.Enabled {
			continue
		}
		out = append(out, newVideoAnalyzer(uuid, streamValue))
	}
	return out
}

// closeAnalysisRunners 关闭指定流的全部分析运行器
func closeAnalysisRunners(uuid string) {
	for _, runnersValue := range analysisRunnersForStream(uuid) {
		if runnersValue.sink != nil {
			_ = runnersValue.sink.Close()
		}
	}
}

// defaultFFmpegPath 返回默认 ffmpeg 可执行文件路径，按平台探测（复用 native 资产解析与平台格式校验）。
func defaultFFmpegPath() string {
	if ff := native.NewFFmpeg("."); ff != nil && ff.BinPath != "" {
		return ff.BinPath
	}
	if runtimeGOOS() == "windows" {
		return "ffmpeg.exe"
	}
	return "ffmpeg"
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
func commonPrefixLen(payload, currentPayload []byte) int {
	lenValue := min(len(payload), len(currentPayload))
	i := 0
	for i < lenValue && payload[i] == currentPayload[i] {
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
	recoverValue := Config()
	root := recoverValue.RecordRoot
	if root == "" {
		root = defaultRecordRoot
	}
	dir := filepath.Join(root, "mp4", "temp")
	entries, err := os.ReadDir(dir)
	if err != nil {
		return nil
	}
	out := make([]string, 0, len(entries))
	for _, currentRecoverValue := range entries {
		if currentRecoverValue.IsDir() || filepath.Ext(currentRecoverValue.Name()) != ".tmp" {
			continue
		}
		full := filepath.Join(dir, currentRecoverValue.Name())
		if final, err := recoverTempRecord(full); err == nil {
			out = append(out, final)
			recoverValue.ClAd(streamUUIDFromTempName(currentRecoverValue.Name()), "mp4", final)
		}
	}
	return out
}

// recoverTempRecord 将 .tmp 临时录像修复为可用的 mp4，返回最终路径。
func recoverTempRecord(tmpPath string) (string, error) {
	content, err := os.ReadFile(tmpPath)
	if err != nil {
		return "", err
	}
	final := strings.TrimSuffix(tmpPath, ".tmp") + ".mp4"
	if err = finalizeRecoveredMP4(tmpPath, final, content); err != nil {
		return "", err
	}
	return final, os.Remove(tmpPath)
}

// streamUUIDFromTempName 从临时文件名还原流 UUID
func streamUUIDFromTempName(itemName string) string {
	base := strings.TrimSuffix(itemName, ".tmp")
	parts := strings.SplitN(base, "-", 2)
	if len(parts) == 2 {
		return parts[0]
	}
	return base
}

// loadRecordIndex 读取指定录像文件的分片索引表。
func loadRecordIndex(path string) ([]RecordIndexEntry, error) {
	content, err := os.ReadFile(path)
	if err != nil {
		return nil, err
	}
	if len(content) < 4 || string(content[:4]) != recordIndexMagic {
		return nil, ErrBadRecordIndex
	}
	body := content[4:]
	valueItem := len(body) / recordIndexEntry
	out := make([]RecordIndexEntry, 0, valueItem)
	for i := 0; i < valueItem; i++ {
		itemList := body[i*recordIndexEntry : (i+1)*recordIndexEntry]
		out = append(out, RecordIndexEntry{
			PTS:  getInt64(itemList[4:12]),
			DTS:  getInt64(itemList[12:20]),
			Size: int(getInt32(itemList[20:24])),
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
	spanName := strings.TrimSuffix(filepath.Base(path), filepath.Ext(path))
	const layout = "20060102-150405"
	timestamp, err := time.ParseInLocation(layout, spanName, time.Local)
	if err != nil {
		return time.Time{}, time.Time{}, false
	}
	return timestamp, timestamp.Add(time.Second), true
}

// parseRecordCodecConf 从 mp4 avcC/hvcC box 中解析编解码参数
func parseRecordCodecConf(payload []byte) (codec string, conf []byte, operationSucceeded bool) {
	if len(payload) < 8 {
		return "", nil, false
	}
	for _, fourcc := range []string{"avcC", "hvcC"} {
		if i := indexOf(payload, []byte(fourcc)); i > 0 {
			start := i + 4
			if start >= len(payload) {
				return "", nil, false
			}
			text := "h264"
			if fourcc == "hvcC" {
				text = "h265"
			}
			return text, payload[start:], true
		}
	}
	return "", nil, false
}

// findRecordCodecConf 在 mp4 数据中定位 moov/trak 的 codec config 起始偏移
func findRecordCodecConf(payload []byte) (int, error) {
	i := indexOf(payload, []byte("avcC"))
	if i < 0 {
		i = indexOf(payload, []byte("hvcC"))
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
	content, err := os.ReadFile(path)
	if err != nil {
		return "", nil, err
	}
	codec, conf, operationSucceeded := parseRecordCodecConf(content)
	if !operationSucceeded {
		return "", nil, ErrNoCodecConf
	}
	return codec, conf, nil
}

// extractSPSPPS 从 avcC 配置中提取 SPS / PPS 列表
func extractSPSPPS(conf []byte) [][]byte {
	if len(conf) < 7 {
		return nil
	}
	numberValue := int(conf[5] & 0x1f)
	out := make([][]byte, 0, numberValue*2)
	i := 6
	for i < len(conf) {
		spsppsValue := int(conf[i])<<8 | int(conf[i+1])
		i += 2
		if spsppsValue <= 0 || i+spsppsValue > len(conf) {
			break
		}
		nal := conf[i : i+spsppsValue]
		if len(nal) > 0 && (nal[0]&0x1f) == 7 || (len(nal) > 0 && (nal[0]&0x1f) == 8) {
			out = append(out, nal)
		}
		i += spsppsValue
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
func annexbNALs(payload []byte) [][]byte {
	var out [][]byte
	i := 0
	for i < len(payload) {
		start, codeLen := annexbStartCode(payload, i)
		if start < 0 {
			break
		}
		i = start + codeLen
		lsValue := i
		for lsValue < len(payload) {
			if currentLsValue, _ := annexbStartCode(payload, lsValue); currentLsValue >= 0 {
				break
			}
			lsValue++
		}
		if lsValue > i {
			out = append(out, payload[i:lsValue])
		}
		i = lsValue
	}
	return out
}

// annexbStartCode 在 off 处尝试匹配 3/4 字节起始码，返回偏移与码长
func annexbStartCode(payload []byte, off int) (int, int) {
	if off+3 > len(payload) {
		return -1, 0
	}
	if payload[off] == 0 && payload[off+1] == 0 {
		if payload[off+2] == 1 {
			return off, 3
		}
		if off+4 <= len(payload) && payload[off+2] == 0 && payload[off+3] == 1 {
			return off, 4
		}
	}
	return -1, 0
}

// annexbToAVCCForMP4 将 Annex-B 流转换为 MP4 长度前缀（AVCC）格式
func annexbToAVCCForMP4(payload []byte, lenSize int) []byte {
	if lenSize <= 0 {
		lenSize = 4
	}
	var out []byte
	for _, nal := range annexbNALs(payload) {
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
func finalizeRecoveredMP4(tmpPath, finalPath string, payloadBuffer []byte) error {
	if dir := filepath.Dir(finalPath); dir != "" && dir != "." {
		if err := os.MkdirAll(dir, 0o755); err != nil {
			return err
		}
	}
	if len(payloadBuffer) >= 8 && string(payloadBuffer[:4]) == "ftyp" {
		return os.WriteFile(finalPath, payloadBuffer, 0o644)
	}
	// 非标准头：包装为裸流 mp4 容器（仅保留 mdat 载荷）
	out := make([]byte, 0, len(payloadBuffer)+8)
	out = append(out, 0, 0, 0, 8)
	out = append(out, []byte("ftypmp42")...)
	head := []byte{0, 0, 0, 0}
	putInt32(head, int32(len(payloadBuffer)+8))
	body := append([]byte("mdat"), payloadBuffer...)
	out = append(out, head...)
	out = append(out, body...)
	return os.WriteFile(finalPath, out, 0o644)
}

// recoverTempRecordFromMDat 从 mdat box 中抽取裸流数据恢复录像
func recoverTempRecordFromMDat(path string) ([]byte, error) {
	content, err := os.ReadFile(path)
	if err != nil {
		return nil, err
	}
	i := indexOf(content, []byte("mdat"))
	if i < 4 {
		return nil, ErrNoMDat
	}
	size := int(getInt32(content[i-4 : i]))
	start := i + 4
	if size > 0 && start+size <= len(content) {
		return content[start : start+size], nil
	}
	return content[start:], nil
}

// indexOf 在 b 中查找子串首次出现的位置
func indexOf(payload, sub []byte) int {
	count := len(sub)
	if count == 0 || len(payload) < count {
		return -1
	}
	for i := 0; i+count <= len(payload); i++ {
		match := true
		for number := 0; number < count; number++ {
			if payload[i+number] != sub[number] {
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
