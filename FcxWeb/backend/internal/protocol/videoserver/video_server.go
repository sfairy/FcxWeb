// Package videoServer —— FcxWeb 逆向还原（VideoServer.go）。
package videoserver

import (
	"errors"
	"fcxweb/backend/internal/protocol/videoserver/localcamera"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"sync"
	"sync/atomic"
	"time"

	"fcxweb/backend/internal/models"
	videorepo "fcxweb/backend/internal/repository/video"
)

// 录像分片索引记录格式：
// [magic 4B "FCXW"][pts 8B][dts 8B][flags 4B][size 4B]
const (
	recordIndexMagic = "FCXW"
	recordIndexEntry = 24
)

// VideoCtl 单路视频流的采集 / 录制 / 转发控制块
type VideoCtl struct {
	UUID    string
	Name    string
	URL     string
	Codec   string
	Project string

	mu        sync.Mutex
	closed    bool
	recorder  *FileWriter
	ctlIndex  *os.File
	idxCount  int
	lastPTS   int64
	frames    uint64
	bytes     uint64
	analyzer  AnalyzerSink
	lastFrame []byte
	eventCh   chan AlarmEvent
	lifecycle *sync.WaitGroup
	done      chan struct{}
}

// AnalyzerSink 视频分析器接入点（由 videoanalysis 包实现）
type AnalyzerSink interface {
	Submit(payload []byte, pts int64)
	Close() error
}

// AlarmEvent 分析产生的告警事件
type AlarmEvent struct {
	UUID       string
	Name       string
	Project    string
	Level      int
	Message    string
	ImagePath  string
	HappenTime time.Time
}

var (
	ctlMu      sync.Mutex
	ctlByName  = map[string]*VideoCtl{}
	ctlByUUID  = map[string]*VideoCtl{}
	closeChan  = make(chan struct{})
	closedOnce sync.Once
)

// Server 返回全局视频流服务配置对象。
func Server() *ConfigST { return Config() }

// VideoCloseChan 返回服务关闭通知通道
func VideoCloseChan() <-chan struct{} { return closeChan }

// WaitStop 阻塞至服务停止信号到达。
func WaitStop() {
	<-closeChan
}

// StopLifecycle 触发服务关闭：广播停止信号并回收全部视频控制块。
func StopLifecycle() {
	closedOnce.Do(func() { close(closeChan) })
	ctlMu.Lock()
	lifecycleList := make([]*VideoCtl, 0, len(ctlByUUID))
	for _, lifecycleValue := range ctlByUUID {
		lifecycleList = append(lifecycleList, lifecycleValue)
	}
	ctlMu.Unlock()
	for _, currentLifecycleValue := range lifecycleList {
		currentLifecycleValue.EndRecord()
		currentLifecycleValue.Close()
	}
}

// hasActiveVideoStreams 判断是否仍有活跃视频流
func hasActiveVideoStreams() bool {
	ctlMu.Lock()
	defer ctlMu.Unlock()
	for _, streamsValue := range ctlByUUID {
		if !streamsValue.isClosed() {
			return true
		}
	}
	return false
}

// resetVideoChan 重建关闭通道（服务重启时调用）
func resetVideoChan() {
	closedOnce = sync.Once{}
	closeChan = make(chan struct{})
}

// waitVideoLifecycle 等待全部视频控制块退出
func waitVideoLifecycle() {
	ctlMu.Lock()
	lifecycleList := make([]*VideoCtl, 0, len(ctlByUUID))
	for _, lifecycleValue := range ctlByUUID {
		lifecycleList = append(lifecycleList, lifecycleValue)
	}
	ctlMu.Unlock()
	for _, currentLifecycleValue := range lifecycleList {
		currentLifecycleValue.lifecycle.Wait()
	}
}

// newVideoAnalyzer 为指定流创建分析器实例（绑定已启用的模型）
func newVideoAnalyzer(uuid string, currentItem AnalysisModelItem) *Analyzer {
	return &Analyzer{UUID: uuid, Model: currentItem}
}

// Analyzer 分析器运行器句柄
type Analyzer struct {
	UUID  string
	Model AnalysisModelItem
	sink  AnalyzerSink
}

// isClosed 报告控制块是否已关闭
func (videoCtl *VideoCtl) isClosed() bool {
	videoCtl.mu.Lock()
	defer videoCtl.mu.Unlock()
	return videoCtl.closed
}

// Close 释放控制块持有的资源并从注册表移除。
func (videoCtl *VideoCtl) Close() error {
	videoCtl.mu.Lock()
	if videoCtl.closed {
		videoCtl.mu.Unlock()
		return nil
	}
	videoCtl.closed = true
	rec := videoCtl.recorder
	ctlIndex := videoCtl.ctlIndex
	sink := videoCtl.analyzer
	ch := videoCtl.eventCh
	videoCtl.recorder = nil
	videoCtl.ctlIndex = nil
	videoCtl.analyzer = nil
	videoCtl.eventCh = nil
	videoCtl.mu.Unlock()
	if ch != nil {
		close(ch)
	}

	if rec != nil {
		_ = rec.Close()
	}
	if ctlIndex != nil {
		_ = ctlIndex.Close()
	}
	if sink != nil {
		_ = sink.Close()
	}

	ctlMu.Lock()
	delete(ctlByUUID, videoCtl.UUID)
	delete(ctlByName, videoCtl.Name)
	ctlMu.Unlock()
	return nil
}

// InitVideoDevice 初始化视频设备：解析流地址并注册控制块，随后启动采集线程。
func (videoCtl *VideoCtl) InitVideoDevice(uuid, itemName, url string) error {
	videoCtl.mu.Lock()
	if videoCtl.closed {
		videoCtl.mu.Unlock()
		return os.ErrClosed
	}
	videoCtl.UUID = uuid
	videoCtl.Name = itemName
	videoCtl.URL = url
	if videoCtl.Codec == "" {
		if deviceValue := codecFromURL(videoCtl.URL); deviceValue != "" {
			videoCtl.Codec = deviceValue
		} else {
			videoCtl.Codec = "h264"
		}
	}
	if videoCtl.eventCh == nil {
		videoCtl.eventCh = make(chan AlarmEvent, 16)
		go videoCtl.drainEvents()
	}
	if videoCtl.lifecycle == nil {
		videoCtl.lifecycle = &sync.WaitGroup{}
	}
	videoCtl.mu.Unlock()

	ctlMu.Lock()
	if existing, ok := ctlByUUID[uuid]; ok && existing != nil && !existing.isClosed() {
		ctlMu.Unlock()
		return nil
	}
	ctlByUUID[uuid] = videoCtl
	ctlByName[itemName] = videoCtl
	ctlMu.Unlock()

	Config().UpdateState(uuid, VideoStateRunning)
	videoCtl.lifecycle.Add(1)
	go videoCtl.VideoGatherPthread()
	return nil
}

// StartVideoChannel 启动一路视频通道采集：注册控制块并拉起采集线程。
func StartVideoChannel(uuid, itemName, url, codec, project string) error {
	if strings.TrimSpace(uuid) == "" {
		return errors.New("video uuid required")
	}
	if strings.TrimSpace(url) == "" {
		return ErrNoStream
	}
	ctlMu.Lock()
	existing := ctlByUUID[uuid]
	ctlMu.Unlock()
	if existing != nil && !existing.isClosed() {
		return nil
	}
	vc := &VideoCtl{
		UUID:      uuid,
		Name:      itemName,
		URL:       url,
		Codec:     codec,
		Project:   project,
		done:      make(chan struct{}),
		lifecycle: &sync.WaitGroup{},
		eventCh:   make(chan AlarmEvent, 16),
	}
	if err := vc.InitVideoDevice(uuid, itemName, url); err != nil {
		return err
	}
	Config().UpdateState(uuid, VideoStateRunning)
	Config().UpdatePthreadState(uuid, 1)
	return nil
}

// StopVideoChannel 停止一路视频通道采集并释放控制块。
func StopVideoChannel(uuid string) error {
	ctlMu.Lock()
	vc := ctlByUUID[uuid]
	ctlMu.Unlock()
	if vc != nil {
		_ = vc.EndRecord()
		_ = vc.Close()
	}
	Config().UpdateState(uuid, VideoStateClosed)
	Config().UpdatePthreadState(uuid, 0)
	return nil
}

// ActiveVideoChannel 返回正在运行的视频控制块（不存在或已关闭返回 nil）。
func ActiveVideoChannel(uuid string) *VideoCtl {
	ctlMu.Lock()
	vc := ctlByUUID[uuid]
	ctlMu.Unlock()
	if vc == nil || vc.isClosed() {
		return nil
	}
	return vc
}

// ActiveVideoChannels 返回全部运行中的视频通道 UUID 列表。
func ActiveVideoChannels() []string {
	ctlMu.Lock()
	defer ctlMu.Unlock()
	out := make([]string, 0, len(ctlByUUID))
	for uuid, vc := range ctlByUUID {
		if vc != nil && !vc.isClosed() {
			out = append(out, uuid)
		}
	}
	return out
}

// codec 返回当前编码，未设置时按 URL 推断。
func (videoCtl *VideoCtl) codec() string {
	videoCtl.mu.Lock()
	defer videoCtl.mu.Unlock()
	if videoCtl.Codec != "" {
		return videoCtl.Codec
	}
	return codecFromURL(videoCtl.URL)
}

// codecFromURL 按流地址后缀推断编码格式
func codecFromURL(url string) string {
	text := strings.ToLower(url)
	switch {
	case strings.Contains(text, ".265"), strings.Contains(text, "h265"), strings.Contains(text, "hevc"):
		return "h265"
	case strings.Contains(text, ".264"), strings.Contains(text, "h264"), strings.Contains(text, "avc"):
		return "h264"
	case strings.Contains(text, "rtsp://"):
		return "h264"
	default:
		return "aac"
	}
}

// getFileName 生成录像文件路径：<RecordRoot>/<format>/<uuid>/<时间戳>.<ext>
func (videoCtl *VideoCtl) getFileName(format string, at time.Time) string {
	cfg := Config()
	root := cfg.RecordRoot
	if root == "" {
		root = defaultRecordRoot
	}
	sub := cfg.CoGe(format)
	stamp := at.Format("20060102-150405")
	fileName := stamp + "." + cfg.Ext(format)
	return filepath.Join(root, sub, videoCtl.UUID, fileName)
}

// CreateFileFn 为指定格式创建录像写入器与分片索引文件。
func (videoCtl *VideoCtl) CreateFileFn(format string) (*FileWriter, error) {
	path := videoCtl.getFileName(format, time.Now())
	fnValue, err := NewFileWriter(path, 0)
	if err != nil {
		return nil, err
	}
	if err = videoCtl.writeRecordIndexHeader(fnValue); err != nil {
		_ = fnValue.Close()
		return nil, err
	}
	videoCtl.mu.Lock()
	videoCtl.recorder = fnValue
	videoCtl.idxCount = 0
	videoCtl.lastPTS = 0
	videoCtl.mu.Unlock()
	Config().ClAd(videoCtl.UUID, format, path)
	return fnValue, nil
}

// writeRecordIndexHeader 写入录像分片索引文件头
func (videoCtl *VideoCtl) writeRecordIndexHeader(fileWriter *FileWriter) error {
	videoCtl.mu.Lock()
	path := videoCtl.path()
	videoCtl.mu.Unlock()
	if path == "" {
		return nil
	}
	headerIndex, err := os.OpenFile(path+".idx", os.O_CREATE|os.O_WRONLY|os.O_TRUNC, 0o644)
	if err != nil {
		return err
	}
	videoCtl.mu.Lock()
	videoCtl.ctlIndex = headerIndex
	videoCtl.mu.Unlock()
	_, err = headerIndex.Write([]byte(recordIndexMagic))
	return err
}

// path 返回当前录像文件路径
func (videoCtl *VideoCtl) path() string {
	if videoCtl.recorder == nil {
		return ""
	}
	videoCtl.recorder.mu.Lock()
	defer videoCtl.recorder.mu.Unlock()
	return videoCtl.recorder.path
}

// writeRecordIndexSample 追加一条样本索引记录（pts/dts/flags/size）
func (videoCtl *VideoCtl) writeRecordIndexSample(pts, dts int64, size int, keyFrame bool) error {
	videoCtl.mu.Lock()
	sampleIndex := videoCtl.ctlIndex
	videoCtl.mu.Unlock()
	if sampleIndex == nil {
		return nil
	}
	var writeBuffer [recordIndexEntry]byte
	copy(writeBuffer[:4], recordIndexMagic)
	putInt64(writeBuffer[4:12], pts)
	putInt64(writeBuffer[12:20], dts)
	putInt32(writeBuffer[20:24], int32(size))
	if keyFrame {
		writeBuffer[23] = 1
	}
	_, err := sampleIndex.Write(writeBuffer[:])
	if err == nil {
		videoCtl.mu.Lock()
		videoCtl.idxCount++
		videoCtl.mu.Unlock()
	}
	return err
}

// closeRecordIndex 关闭分片索引文件
func (videoCtl *VideoCtl) closeRecordIndex() error {
	videoCtl.mu.Lock()
	ctlIndex := videoCtl.ctlIndex
	videoCtl.ctlIndex = nil
	videoCtl.mu.Unlock()
	if ctlIndex == nil {
		return nil
	}
	return ctlIndex.Close()
}

// closeRecorder 关闭当前录像写入器与索引
func (videoCtl *VideoCtl) closeRecorder() error {
	videoCtl.mu.Lock()
	rec := videoCtl.recorder
	videoCtl.recorder = nil
	videoCtl.mu.Unlock()
	errA := videoCtl.closeRecordIndex()
	if rec == nil {
		return errA
	}
	errB := rec.Close()
	if errA != nil {
		return errA
	}
	return errB
}

// IsRecording 返回当前通道是否正在录像。
func (videoCtl *VideoCtl) IsRecording() bool {
	if videoCtl == nil {
		return false
	}
	videoCtl.mu.Lock()
	defer videoCtl.mu.Unlock()
	return videoCtl.recorder != nil
}

// ApplyRecording 按开关同步录像器运行状态；失败返回明确错误。
func (videoCtl *VideoCtl) ApplyRecording(enabled bool, format string) error {
	if videoCtl == nil {
		return os.ErrClosed
	}
	if !enabled {
		return videoCtl.EndRecord()
	}
	if strings.TrimSpace(format) == "" {
		format = "mp4"
	}
	return videoCtl.BegenRecord(format)
}

// BegenRecord 开始录像（原二进制拼写为 BegenRecord），format 支持 mp4/fmp4/flv/hls/raw。
func (videoCtl *VideoCtl) BegenRecord(format string) error {
	videoCtl.mu.Lock()
	if videoCtl.closed {
		videoCtl.mu.Unlock()
		return os.ErrClosed
	}
	if videoCtl.recorder != nil {
		videoCtl.mu.Unlock()
		return nil
	}
	videoCtl.mu.Unlock()
	_, err := videoCtl.CreateFileFn(format)
	return err
}

// EndRecord 结束当前录像并落盘索引
func (videoCtl *VideoCtl) EndRecord() error {
	err := videoCtl.closeRecorder()
	Config().UpdateState(videoCtl.UUID, VideoStateIdle)
	return err
}

// RecordCut 手动切分录像分片，返回新文件路径
func (videoCtl *VideoCtl) RecordCut(format string) (string, error) {
	videoCtl.mu.Lock()
	if videoCtl.recorder == nil {
		videoCtl.mu.Unlock()
		return "", nil
	}
	videoCtl.mu.Unlock()
	old := videoCtl.getFileName(format, time.Now())
	if err := videoCtl.closeRecorder(); err != nil {
		return "", err
	}
	cutValue, err := videoCtl.CreateFileFn(format)
	if err != nil {
		return "", err
	}
	videoCtl.mu.Lock()
	videoCtl.recorder = cutValue
	videoCtl.mu.Unlock()
	return old, nil
}

// RecordWrite 写入一条 ES 样本（含时间戳与帧类型），落盘并更新统计。
func (videoCtl *VideoCtl) RecordWrite(payload []byte, pts, dts int64, keyFrame bool) (int, error) {
	videoCtl.mu.Lock()
	rec := videoCtl.recorder
	videoCtl.mu.Unlock()
	if rec == nil || len(payload) == 0 {
		return 0, nil
	}
	frame := encodeFrame(payload, pts, dts, keyFrame)
	ctlValue, _, err := rec.Write(frame)
	if err != nil {
		return ctlValue, err
	}
	if err = videoCtl.writeRecordIndexSample(pts, dts, len(payload), keyFrame); err != nil {
		return ctlValue, err
	}
	videoCtl.mu.Lock()
	videoCtl.frames++
	videoCtl.bytes += uint64(len(payload))
	videoCtl.lastPTS = pts
	frames, size := videoCtl.frames, videoCtl.bytes
	videoCtl.mu.Unlock()
	Config().UpdateVideoData(videoCtl.UUID, videoCtl.Codec, 0, 0, frames, size)
	return ctlValue, nil
}

// encodeFrame 组装 [len 4B][pts 8B][dts 8B][flags 1B][payload] 帧结构
func encodeFrame(payload []byte, pts, dts int64, keyFrame bool) []byte {
	writeBuffer := make([]byte, 21+len(payload))
	putInt32(writeBuffer[0:4], int32(len(payload)))
	putInt64(writeBuffer[4:12], pts)
	putInt64(writeBuffer[12:20], dts)
	if keyFrame {
		writeBuffer[20] = 1
	}
	copy(writeBuffer[21:], payload)
	return writeBuffer
}

// updateAnalysisCodec 按当前编码刷新分析器的解码配置
func (videoCtl *VideoCtl) updateAnalysisCodec(codec string) {
	videoCtl.mu.Lock()
	videoCtl.Codec = codec
	sink := videoCtl.analyzer
	videoCtl.mu.Unlock()
	if sink == nil {
		return
	}
	if sc, ok := sink.(interface{ SetCodec(string) }); ok {
		sc.SetCodec(codec)
	}
}

// runtimeEvent 上报一条分析告警事件（写入 models.VideoAlarmRecords）
func (videoCtl *VideoCtl) runtimeEvent(level int, message, imagePath string) error {
	rec := &models.VideoAlarmRecords{
		AlarmName:     videoCtl.Name,
		DeviceUuid:    videoCtl.UUID,
		ProjectUuid:   videoCtl.Project,
		DeviceName:    videoCtl.Name,
		DataUuid:      videoCtl.UUID,
		ModelDataUuid: videoCtl.Name,
		HappenTime:    time.Now(),
		AlarmLevel:    level,
		AlarmMessage:  message,
		ImagePath:     imagePath,
	}
	return videorepo.VideoAlarmRecordAdd(rec)
}

// drainEvents 消费事件通道，逐条写库
func (videoCtl *VideoCtl) drainEvents() {
	for ev := range videoCtl.eventCh {
		_ = videoCtl.runtimeEvent(ev.Level, ev.Message, ev.ImagePath)
	}
}

// EmitEvent 投递告警事件到异步写库队列
func (videoCtl *VideoCtl) EmitEvent(ev AlarmEvent) {
	videoCtl.mu.Lock()
	ch := videoCtl.eventCh
	closed := videoCtl.closed
	videoCtl.mu.Unlock()
	if closed || ch == nil {
		return
	}
	select {
	case ch <- ev:
	default:
	}
}

// AttachAnalyzer 绑定分析器
func (videoCtl *VideoCtl) AttachAnalyzer(sink AnalyzerSink) {
	videoCtl.mu.Lock()
	videoCtl.analyzer = sink
	videoCtl.mu.Unlock()
}

// LocalCamera 本地摄像头描述
type LocalCamera struct {
	Name  string
	URL   string
	Index int
}

// videoReconnect 断流重连循环：按 backoff 重试直到成功或服务关闭。
func (videoCtl *VideoCtl) videoReconnect(maxRetry int) error {
	delay := time.Second
	for i := 0; i < maxRetry; i++ {
		select {
		case <-closeChan:
			return ErrServerStopped
		default:
		}
		videoCtl.mu.Lock()
		url := videoCtl.URL
		closed := videoCtl.closed
		videoCtl.mu.Unlock()
		if closed {
			return os.ErrClosed
		}
		if url != "" {
			Config().UpdatePthreadState(videoCtl.UUID, 1)
			return nil
		}
		select {
		case <-closeChan:
			return ErrServerStopped
		case <-time.After(delay):
		}
		if delay < 30*time.Second {
			delay *= 2
		}
	}
	Config().UpdatePthreadState(videoCtl.UUID, 2)
	return ErrNoStream
}

// localCameraGather 从本地摄像头采集帧并写入录像与分析链路
func (videoCtl *VideoCtl) localCameraGather(cam LocalCamera, frames int) error {
	videoCtl.mu.Lock()
	if videoCtl.closed {
		videoCtl.mu.Unlock()
		return os.ErrClosed
	}
	videoCtl.URL = cam.URL
	if videoCtl.Name == "" {
		videoCtl.Name = cam.Name
	}
	videoCtl.mu.Unlock()
	var lastErr error
	for i := 0; i < frames; i++ {
		select {
		case <-closeChan:
			return ErrServerStopped
		default:
		}
		payload := localCameraFrame(cam, i)
		if len(payload) > 0 {
			videoCtl.mu.Lock()
			videoCtl.lastFrame = append(videoCtl.lastFrame[:0], payload...)
			videoCtl.mu.Unlock()
		}
		pts := int64(i) * 40
		if _, err := videoCtl.RecordWrite(payload, pts, pts, i%30 == 0); err != nil {
			lastErr = err
			break
		}
		videoCtl.mu.Lock()
		sink := videoCtl.analyzer
		videoCtl.mu.Unlock()
		if sink != nil {
			sink.Submit(payload, pts)
		}
	}
	return lastErr
}

// localCameraFrame 从本地 V4L2/摄像头源读取一帧原始数据；无法打开/读取时返回 nil。
func localCameraFrame(cam LocalCamera, itemIndex int) []byte {
	sel := strings.TrimSpace(cam.URL)
	if sel == "" {
		sel = "/dev/video" + strconv.Itoa(cam.Index)
	}
	src, err := localcamera.OpenDevice(sel, 640, 480, 25)
	if err != nil {
		return nil
	}
	defer src.Close()
	frame, err := src.ReadFrame()
	if err != nil {
		return nil
	}
	return frame
}

// VideoGatherPthread 视频采集线程主循环：读流 -> 录制 -> 分析 -> 状态上报。
func (videoCtl *VideoCtl) VideoGatherPthread() {
	defer videoCtl.lifecycle.Done()
	defer Config().UpdatePthreadState(videoCtl.UUID, VideoStateClosed)
	videoCtl.mu.Lock()
	rawURL := strings.TrimSpace(videoCtl.URL)
	streamURL := strings.ToLower(rawURL)
	videoCtl.mu.Unlock()
	if strings.HasPrefix(streamURL, "rtsp://") {
		delay := time.Second
		for {
			videoCtl.mu.Lock()
			closed := videoCtl.closed
			videoCtl.mu.Unlock()
			if closed {
				return
			}
			if err := videoCtl.rtspGather(); err == nil {
				return
			}
			Config().UpdatePthreadState(videoCtl.UUID, VideoStateError)
			select {
			case <-closeChan:
				return
			case <-videoCtl.done:
				return
			case <-time.After(delay):
			}
			if delay < 30*time.Second {
				delay *= 2
			}
		}
	}
	if strings.HasPrefix(streamURL, "localcam://") {
		cam, ok := parseLocalCameraURL(rawURL)
		if !ok {
			if pthreadKey := strings.TrimPrefix(rawURL, "localcam://"); pthreadKey != "" {
				cam, ok = LookupLocalCamera(pthreadKey)
			}
		}
		if !ok {
			Config().UpdatePthreadState(videoCtl.UUID, VideoStateError)
			return
		}
		ticker := time.NewTicker(40 * time.Millisecond)
		defer ticker.Stop()
		for {
			select {
			case <-closeChan:
				return
			case <-videoCtl.done:
				return
			case <-ticker.C:
				videoCtl.mu.Lock()
				closed := videoCtl.closed
				videoCtl.mu.Unlock()
				if closed {
					return
				}
				_ = videoCtl.localCameraGather(cam, 1)
			}
		}
	}
	ticker := time.NewTicker(40 * time.Millisecond)
	defer ticker.Stop()
	for {
		select {
		case <-closeChan:
			return
		case <-videoCtl.done:
			return
		case <-ticker.C:
			videoCtl.mu.Lock()
			closed := videoCtl.closed
			rec := videoCtl.recorder
			sink := videoCtl.analyzer
			videoCtl.mu.Unlock()
			if closed {
				return
			}
			if rec != nil && sink != nil {
				Config().UpdateVideoData(videoCtl.UUID, videoCtl.Codec, 0, 0, atomicLoad(&videoCtl.frames), atomicLoad(&videoCtl.bytes))
			}
		}
	}
}

// WebRTCPthread WebRTC 转发线程：从端口池分配 UDP 端口并维持转发会话。
func (videoCtl *VideoCtl) WebRTCPthread(portCh chan int) {
	cfg := Config()
	for {
		select {
		case <-closeChan:
			return
		case <-videoCtl.done:
			return
		case portCh <- nextWebRTCPort(cfg):
		}
	}
}

// 端口池分配游标
var portCursor int64

// nextWebRTCPort 轮询分配一个 WebRTC UDP 端口
func nextWebRTCPort(cfg *ConfigST) int {
	lo, hi := cfg.GetWebRTCPortMin(), cfg.GetWebRTCPortMax()
	if hi < lo {
		return lo
	}
	span := hi - lo + 1
	i := atomic.AddInt64(&portCursor, 1)
	return lo + int(i%int64(span))
}

// newDoneChan 返回控制块的退出通道
func (videoCtl *VideoCtl) newDoneChan() chan struct{} {
	videoCtl.mu.Lock()
	defer videoCtl.mu.Unlock()
	if videoCtl.done == nil {
		videoCtl.done = make(chan struct{})
	}
	return videoCtl.done
}

// SetDoneChan 设置退出通道
func (videoCtl *VideoCtl) SetDoneChan(ch chan struct{}) {
	videoCtl.mu.Lock()
	videoCtl.done = ch
	videoCtl.mu.Unlock()
}

var _ = os.Stat
