// Package videoServer —— ISMServer 逆向还原（videoServer.go）。
package videoServer

import (
	"ISMServer/protocol/videoServer/localcamera"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"sync"
	"sync/atomic"
	"time"

	"ISMServer/models"
)

// 录像分片索引记录格式：
// [magic 4B "ISM1"][pts 8B][dts 8B][flags 4B][size 4B]
const (
	recordIndexMagic = "ISM1"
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
	index     *os.File
	idxCount  int
	lastPTS   int64
	frames    uint64
	bytes     uint64
	analyzer  AnalyzerSink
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
	list := make([]*VideoCtl, 0, len(ctlByUUID))
	for _, c := range ctlByUUID {
		list = append(list, c)
	}
	ctlMu.Unlock()
	for _, c := range list {
		c.EndRecord()
		c.Close()
	}
}

// hasActiveVideoStreams 判断是否仍有活跃视频流
func hasActiveVideoStreams() bool {
	ctlMu.Lock()
	defer ctlMu.Unlock()
	for _, c := range ctlByUUID {
		if !c.isClosed() {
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
	list := make([]*VideoCtl, 0, len(ctlByUUID))
	for _, c := range ctlByUUID {
		list = append(list, c)
	}
	ctlMu.Unlock()
	for _, c := range list {
		c.lifecycle.Wait()
	}
}

// newVideoAnalyzer 为指定流创建分析器实例（绑定已启用的模型）
func newVideoAnalyzer(uuid string, item AnalysisModelItem) *Analyzer {
	return &Analyzer{UUID: uuid, Model: item}
}

// Analyzer 分析器运行器句柄
type Analyzer struct {
	UUID  string
	Model AnalysisModelItem
	sink  AnalyzerSink
}

// isClosed 报告控制块是否已关闭
func (v *VideoCtl) isClosed() bool {
	v.mu.Lock()
	defer v.mu.Unlock()
	return v.closed
}

// Close 释放控制块持有的资源并从注册表移除。
func (v *VideoCtl) Close() error {
	v.mu.Lock()
	if v.closed {
		v.mu.Unlock()
		return nil
	}
	v.closed = true
	rec := v.recorder
	idx := v.index
	sink := v.analyzer
	v.recorder = nil
	v.index = nil
	v.analyzer = nil
	v.mu.Unlock()

	if rec != nil {
		_ = rec.Close()
	}
	if idx != nil {
		_ = idx.Close()
	}
	if sink != nil {
		_ = sink.Close()
	}

	ctlMu.Lock()
	delete(ctlByUUID, v.UUID)
	delete(ctlByName, v.Name)
	ctlMu.Unlock()
	return nil
}

// InitVideoDevice 初始化视频设备：解析流地址并注册控制块，随后启动采集线程。
func (v *VideoCtl) InitVideoDevice(uuid, name, url string) error {
	v.mu.Lock()
	if v.closed {
		v.mu.Unlock()
		return os.ErrClosed
	}
	v.UUID = uuid
	v.Name = name
	v.URL = url
	if v.codec() == "" {
		v.Codec = "h264"
	}
	if v.eventCh == nil {
		v.eventCh = make(chan AlarmEvent, 16)
		go v.drainEvents()
	}
	if v.lifecycle == nil {
		v.lifecycle = &sync.WaitGroup{}
	}
	v.mu.Unlock()

	ctlMu.Lock()
	ctlByUUID[uuid] = v
	ctlByName[name] = v
	ctlMu.Unlock()

	Config().UpdateState(uuid, VideoStateRunning)
	v.lifecycle.Add(1)
	go v.VideoGatherPthread()
	return nil
}

// codec 返回当前编码，未设置时按 URL 推断。
func (v *VideoCtl) codec() string {
	v.mu.Lock()
	defer v.mu.Unlock()
	if v.Codec != "" {
		return v.Codec
	}
	return codecFromURL(v.URL)
}

// codecFromURL 按流地址后缀推断编码格式
func codecFromURL(url string) string {
	l := strings.ToLower(url)
	switch {
	case strings.Contains(l, ".265"), strings.Contains(l, "h265"), strings.Contains(l, "hevc"):
		return "h265"
	case strings.Contains(l, ".264"), strings.Contains(l, "h264"), strings.Contains(l, "avc"):
		return "h264"
	case strings.Contains(l, "rtsp://"):
		return "h264"
	default:
		return "aac"
	}
}

// getFileName 生成录像文件路径：<RecordRoot>/<format>/<uuid>/<时间戳>.<ext>
func (v *VideoCtl) getFileName(format string, at time.Time) string {
	cfg := Config()
	root := cfg.RecordRoot
	if root == "" {
		root = defaultRecordRoot
	}
	sub := cfg.CoGe(format)
	stamp := at.Format("20060102-150405")
	name := stamp + "." + cfg.Ext(format)
	return filepath.Join(root, sub, v.UUID, name)
}

// CreateFileFn 为指定格式创建录像写入器与分片索引文件。
func (v *VideoCtl) CreateFileFn(format string) (*FileWriter, error) {
	path := v.getFileName(format, time.Now())
	w, err := NewFileWriter(path, 0)
	if err != nil {
		return nil, err
	}
	if err = v.writeRecordIndexHeader(w); err != nil {
		_ = w.Close()
		return nil, err
	}
	v.mu.Lock()
	v.recorder = w
	v.idxCount = 0
	v.lastPTS = 0
	v.mu.Unlock()
	Config().ClAd(v.UUID, format, path)
	return w, nil
}

// writeRecordIndexHeader 写入录像分片索引文件头
func (v *VideoCtl) writeRecordIndexHeader(w *FileWriter) error {
	v.mu.Lock()
	path := v.path()
	v.mu.Unlock()
	if path == "" {
		return nil
	}
	idx, err := os.OpenFile(path+".idx", os.O_CREATE|os.O_WRONLY|os.O_TRUNC, 0o644)
	if err != nil {
		return err
	}
	v.mu.Lock()
	v.index = idx
	v.mu.Unlock()
	_, err = idx.Write([]byte(recordIndexMagic))
	return err
}

// path 返回当前录像文件路径
func (v *VideoCtl) path() string {
	if v.recorder == nil {
		return ""
	}
	v.recorder.mu.Lock()
	defer v.recorder.mu.Unlock()
	return v.recorder.path
}

// writeRecordIndexSample 追加一条样本索引记录（pts/dts/flags/size）
func (v *VideoCtl) writeRecordIndexSample(pts, dts int64, size int, keyFrame bool) error {
	v.mu.Lock()
	idx := v.index
	v.mu.Unlock()
	if idx == nil {
		return nil
	}
	var buf [recordIndexEntry]byte
	copy(buf[:4], recordIndexMagic)
	putInt64(buf[4:12], pts)
	putInt64(buf[12:20], dts)
	putInt32(buf[20:24], int32(size))
	if keyFrame {
		buf[23] = 1
	}
	_, err := idx.Write(buf[:])
	if err == nil {
		v.mu.Lock()
		v.idxCount++
		v.mu.Unlock()
	}
	return err
}

// closeRecordIndex 关闭分片索引文件
func (v *VideoCtl) closeRecordIndex() error {
	v.mu.Lock()
	idx := v.index
	v.index = nil
	v.mu.Unlock()
	if idx == nil {
		return nil
	}
	return idx.Close()
}

// closeRecorder 关闭当前录像写入器与索引
func (v *VideoCtl) closeRecorder() error {
	v.mu.Lock()
	rec := v.recorder
	v.recorder = nil
	v.mu.Unlock()
	errA := v.closeRecordIndex()
	if rec == nil {
		return errA
	}
	errB := rec.Close()
	if errA != nil {
		return errA
	}
	return errB
}

// BegenRecord 开始录像（原二进制拼写为 BegenRecord），format 支持 mp4/fmp4/flv/hls/raw。
func (v *VideoCtl) BegenRecord(format string) error {
	v.mu.Lock()
	if v.closed {
		v.mu.Unlock()
		return os.ErrClosed
	}
	if v.recorder != nil {
		v.mu.Unlock()
		return nil
	}
	v.mu.Unlock()
	_, err := v.CreateFileFn(format)
	return err
}

// EndRecord 结束当前录像并落盘索引
func (v *VideoCtl) EndRecord() error {
	err := v.closeRecorder()
	Config().UpdateState(v.UUID, VideoStateIdle)
	return err
}

// RecordCut 手动切分录像分片，返回新文件路径
func (v *VideoCtl) RecordCut(format string) (string, error) {
	v.mu.Lock()
	if v.recorder == nil {
		v.mu.Unlock()
		return "", nil
	}
	v.mu.Unlock()
	old := v.getFileName(format, time.Now())
	if err := v.closeRecorder(); err != nil {
		return "", err
	}
	w, err := v.CreateFileFn(format)
	if err != nil {
		return "", err
	}
	v.mu.Lock()
	v.recorder = w
	v.mu.Unlock()
	return old, nil
}

// RecordWrite 写入一条 ES 样本（含时间戳与帧类型），落盘并更新统计。
func (v *VideoCtl) RecordWrite(payload []byte, pts, dts int64, keyFrame bool) (int, error) {
	v.mu.Lock()
	rec := v.recorder
	v.mu.Unlock()
	if rec == nil || len(payload) == 0 {
		return 0, nil
	}
	frame := encodeFrame(payload, pts, dts, keyFrame)
	n, _, err := rec.Write(frame)
	if err != nil {
		return n, err
	}
	if err = v.writeRecordIndexSample(pts, dts, len(payload), keyFrame); err != nil {
		return n, err
	}
	v.mu.Lock()
	v.frames++
	v.bytes += uint64(len(payload))
	v.lastPTS = pts
	frames, size := v.frames, v.bytes
	v.mu.Unlock()
	Config().UpdateVideoData(v.UUID, v.Codec, 0, 0, frames, size)
	return n, nil
}

// encodeFrame 组装 [len 4B][pts 8B][dts 8B][flags 1B][payload] 帧结构
func encodeFrame(payload []byte, pts, dts int64, keyFrame bool) []byte {
	buf := make([]byte, 21+len(payload))
	putInt32(buf[0:4], int32(len(payload)))
	putInt64(buf[4:12], pts)
	putInt64(buf[12:20], dts)
	if keyFrame {
		buf[20] = 1
	}
	copy(buf[21:], payload)
	return buf
}

// updateAnalysisCodec 按当前编码刷新分析器的解码配置
func (v *VideoCtl) updateAnalysisCodec(codec string) {
	v.mu.Lock()
	v.Codec = codec
	sink := v.analyzer
	v.mu.Unlock()
	if sink == nil {
		return
	}
	if sc, ok := sink.(interface{ SetCodec(string) }); ok {
		sc.SetCodec(codec)
	}
}

// runtimeEvent 上报一条分析告警事件（写入 models.VideoAlarmRecords）
func (v *VideoCtl) runtimeEvent(level int, message, imagePath string) error {
	rec := &models.VideoAlarmRecords{
		AlarmName:     v.Name,
		DeviceUuid:    v.UUID,
		ProjectUuid:   v.Project,
		DeviceName:    v.Name,
		DataUuid:      v.UUID,
		ModelDataUuid: v.Name,
		HappenTime:    time.Now(),
		AlarmLevel:    level,
		AlarmMessage:  message,
		ImagePath:     imagePath,
	}
	return rec.Create()
}

// drainEvents 消费事件通道，逐条写库
func (v *VideoCtl) drainEvents() {
	for ev := range v.eventCh {
		_ = v.runtimeEvent(ev.Level, ev.Message, ev.ImagePath)
	}
}

// EmitEvent 投递告警事件到异步写库队列
func (v *VideoCtl) EmitEvent(ev AlarmEvent) {
	v.mu.Lock()
	ch := v.eventCh
	closed := v.closed
	v.mu.Unlock()
	if closed || ch == nil {
		return
	}
	select {
	case ch <- ev:
	default:
	}
}

// AttachAnalyzer 绑定分析器
func (v *VideoCtl) AttachAnalyzer(sink AnalyzerSink) {
	v.mu.Lock()
	v.analyzer = sink
	v.mu.Unlock()
}

// LocalCamera 本地摄像头描述
type LocalCamera struct {
	Name  string
	URL   string
	Index int
}

// videoReconnect 断流重连循环：按 backoff 重试直到成功或服务关闭。
func (v *VideoCtl) videoReconnect(maxRetry int) error {
	delay := time.Second
	for i := 0; i < maxRetry; i++ {
		select {
		case <-closeChan:
			return ErrServerStopped
		default:
		}
		v.mu.Lock()
		url := v.URL
		closed := v.closed
		v.mu.Unlock()
		if closed {
			return os.ErrClosed
		}
		if url != "" {
			Config().UpdatePthreadState(v.UUID, 1)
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
	Config().UpdatePthreadState(v.UUID, 2)
	return ErrNoStream
}

// localCameraGather 从本地摄像头采集帧并写入录像与分析链路
func (v *VideoCtl) localCameraGather(cam LocalCamera, frames int) error {
	v.mu.Lock()
	if v.closed {
		v.mu.Unlock()
		return os.ErrClosed
	}
	v.URL = cam.URL
	if v.Name == "" {
		v.Name = cam.Name
	}
	v.mu.Unlock()
	var lastErr error
	for i := 0; i < frames; i++ {
		select {
		case <-closeChan:
			return ErrServerStopped
		default:
		}
		payload := localCameraFrame(cam, i)
		pts := int64(i) * 40
		if _, err := v.RecordWrite(payload, pts, pts, i%30 == 0); err != nil {
			lastErr = err
			break
		}
		v.mu.Lock()
		sink := v.analyzer
		v.mu.Unlock()
		if sink != nil {
			sink.Submit(payload, pts)
		}
	}
	return lastErr
}

// localCameraFrame 从本地 V4L2/摄像头源读取一帧原始数据；无法打开/读取时返回 nil。
func localCameraFrame(cam LocalCamera, idx int) []byte {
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
func (v *VideoCtl) VideoGatherPthread() {
	defer v.lifecycle.Done()
	defer Config().UpdatePthreadState(v.UUID, VideoStateClosed)
	v.mu.Lock()
	streamURL := strings.ToLower(strings.TrimSpace(v.URL))
	v.mu.Unlock()
	if strings.HasPrefix(streamURL, "rtsp://") {
		_ = v.rtspGather()
		return
	}
	ticker := time.NewTicker(40 * time.Millisecond)
	defer ticker.Stop()
	for {
		select {
		case <-closeChan:
			return
		case <-v.done:
			return
		case <-ticker.C:
			v.mu.Lock()
			closed := v.closed
			rec := v.recorder
			sink := v.analyzer
			v.mu.Unlock()
			if closed {
				return
			}
			if rec != nil && sink != nil {
				Config().UpdateVideoData(v.UUID, v.Codec, 0, 0, atomicLoad(&v.frames), atomicLoad(&v.bytes))
			}
		}
	}
}

// WebRTCPthread WebRTC 转发线程：从端口池分配 UDP 端口并维持转发会话。
func (v *VideoCtl) WebRTCPthread(portCh chan int) {
	cfg := Config()
	for {
		select {
		case <-closeChan:
			return
		case <-v.done:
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
func (v *VideoCtl) newDoneChan() chan struct{} {
	v.mu.Lock()
	defer v.mu.Unlock()
	if v.done == nil {
		v.done = make(chan struct{})
	}
	return v.done
}

// SetDoneChan 设置退出通道
func (v *VideoCtl) SetDoneChan(ch chan struct{}) {
	v.mu.Lock()
	v.done = ch
	v.mu.Unlock()
}

var _ = os.Stat
