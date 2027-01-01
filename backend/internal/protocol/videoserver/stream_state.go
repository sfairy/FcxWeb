// Package videoserver —— 按职责拆分的运行时辅助实现。
package videoserver

import (
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"time"

	"fcxweb/backend/internal/native"
)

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
