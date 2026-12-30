// Package videoanalysis —— ISMServer 逆向还原（analyzer.go）。
package videoanalysis

import (
	"bytes"
	"image"
	"image/jpeg"
	"image/png"
	"os"
	"strconv"
	"strings"
	"sync"
	"time"
)

// Analyzer 视频流 AI 分析器：解码 -> 推理 -> 规则判定 -> 告警上报。
type Analyzer struct {
	mu           sync.Mutex
	configs      []AnalysisConfig
	predictors   []Predictor
	capabilities map[string][]string
	packets      *packetQueue
	frames       *packetQueue
	decoder      *ffmpegDecoder
	codec        string
	tracker      *StateTracker
	running      bool
	closed       bool
	done         chan struct{}
	wg           sync.WaitGroup
	subs         uint64
	seen         map[string]time.Time
}

// Predictor 推理后端接口
type Predictor interface {
	Predict(input *FrameInput) (*Prediction, error)
	Close() error
	Names() []string
}

// 事件抑制窗口
const eventCooldown = 3 * time.Second

// NewMultiAnalyzer 构造单模型分析器并立即启动分析循环。
func NewMultiAnalyzer(cfg AnalysisConfig) *Analyzer {
	value := NewMultiAnalyzerWithDetections([]AnalysisConfig{cfg}, map[string][]string{cfg.ModelPath: cfg.Classes})
	value.Start()
	return value
}

// Start 启动分析循环（幂等）。
func (analyzer *Analyzer) Start() {
	analyzer.mu.Lock()
	if analyzer.running || analyzer.closed {
		analyzer.mu.Unlock()
		return
	}
	analyzer.running = true
	if analyzer.tracker == nil {
		analyzer.tracker = NewStateTracker()
	}
	if analyzer.packets == nil {
		analyzer.packets = newPacketQueue()
	}
	analyzer.wg.Add(1)
	analyzer.mu.Unlock()
	go analyzer.run()
}

// Submit 投递一个视频包；分析器已关闭时返回 false。
func (analyzer *Analyzer) Submit(packet Packet) bool {
	analyzer.mu.Lock()
	if analyzer.closed {
		analyzer.mu.Unlock()
		return false
	}
	analyzer.subs++
	analyzer.mu.Unlock()
	analyzer.packets.push(packet)
	return true
}

// SetCodec 设置码流编码，触发解码器重建。
func (analyzer *Analyzer) SetCodec(codec string) {
	analyzer.mu.Lock()
	analyzer.codec = codec
	analyzer.mu.Unlock()
	analyzer.packets.setCodec(codec)
	analyzer.setDecoder(codec)
}

// Close 停止分析循环并释放解码器与推理后端。
func (analyzer *Analyzer) Close() error {
	analyzer.mu.Lock()
	if analyzer.closed {
		analyzer.mu.Unlock()
		return nil
	}
	analyzer.closed = true
	predictors := make([]Predictor, len(analyzer.predictors))
	copy(predictors, analyzer.predictors)
	analyzer.mu.Unlock()

	if analyzer.running {
		close(analyzer.done)
	}
	analyzer.packets.close()
	analyzer.wg.Wait()
	analyzer.closeDecoder()

	var firstErr error
	for _, value := range predictors {
		if value == nil {
			continue
		}
		if err := value.Close(); err != nil && firstErr == nil {
			firstErr = err
		}
	}
	return firstErr
}

// run 分析主循环：取包 -> 解码 -> 推理 -> 规则判定 -> 上报。
func (analyzer *Analyzer) run() {
	defer analyzer.wg.Done()
	for {
		value, ok := analyzer.packets.pop()
		if !ok {
			return
		}
		analyzer.writePacketAndProcessFrames(value)
	}
}

// writePacketAndProcessFrames 写入解码器并处理其产出的帧
func (analyzer *Analyzer) writePacketAndProcessFrames(packet Packet) {
	frames, err := analyzer.decoderFrames(packet)
	if err != nil {
		return
	}
	for _, value := range frames {
		analyzer.processFrame(value)
	}
}

// decoderFrames 解码一个包，返回解码得到的帧列表
func (analyzer *Analyzer) decoderFrames(packet Packet) ([]FrameInput, error) {
	analyzer.mu.Lock()
	dec := analyzer.decoder
	analyzer.mu.Unlock()
	if dec == nil {
		return nil, nil
	}
	return dec.readFrames(packet)
}

// processFrame 对单帧执行推理与规则判定
func (analyzer *Analyzer) processFrame(frameInput FrameInput) {
	analyzer.mu.Lock()
	cfgs := make([]AnalysisConfig, len(analyzer.configs))
	copy(cfgs, analyzer.configs)
	predictors := make([]Predictor, len(analyzer.predictors))
	copy(predictors, analyzer.predictors)
	tracker := analyzer.tracker
	analyzer.mu.Unlock()

	var all []Detection
	for i, cfg := range cfgs {
		if i >= len(predictors) || predictors[i] == nil {
			continue
		}
		input := prepareFrameInput(frameInput, cfg)
		if input == nil {
			continue
		}
		pred, err := predictors[i].Predict(input)
		if err != nil || pred == nil {
			continue
		}
		all = append(all, pred.Detections...)
	}
	if len(all) == 0 {
		if tracker != nil {
			tracker.ObserveConfiguredFrame(nil, cfgRules(cfgs), frameInput.PTS)
		}
		return
	}
	all = nonMaximumSuppression(all, iouThreshOf(cfgs))
	if tracker != nil {
		tracker.ObserveConfiguredFrame(all, cfgRules(cfgs), frameInput.PTS)
	}
	analyzer.emitEvents(all, frameInput, cfgs)
}

// emitEvents 依据规则命中生成告警事件并落库
func (analyzer *Analyzer) emitEvents(dets []Detection, frameInput FrameInput, cfgs []AnalysisConfig) {
	for _, cfg := range cfgs {
		for _, rule := range cfg.Rules {
			if !rule.Enabled {
				continue
			}
			hits := matchRule(dets, rule)
			if len(hits) == 0 {
				continue
			}
			key := cfg.ChannelID + "|" + rule.Name
			analyzer.mu.Lock()
			if analyzer.seen == nil {
				analyzer.seen = map[string]time.Time{}
			}
			last, ok := analyzer.seen[key]
			analyzer.seen[key] = time.Now()
			analyzer.mu.Unlock()
			if ok && time.Since(last) < eventCooldown {
				continue
			}
			item := hits[0]
			path, err := SaveSnapshot(cfg.SnapshotDir, cfg.ChannelID+"-"+rule.Name, frameInput.Data, hits)
			imagePath := ""
			if err == nil {
				imagePath = path
			}
			_ = reportAnalysisAlarm(cfg, item, imagePath)
		}
	}
}

// report 直接上报一条检测结果
func (analyzer *Analyzer) report(cfg AnalysisConfig, detection Detection) error {
	return reportAnalysisAlarm(cfg, detection, "")
}

// setDecoder 按编码设置当前解码器
func (analyzer *Analyzer) setDecoder(codec string) {
	analyzer.mu.Lock()
	defer analyzer.mu.Unlock()
	analyzer.closeDecoderLocked()
	analyzer.decoder = newFFmpegDecoder(codec)
}

// closeDecoder 关闭并清空当前解码器
func (analyzer *Analyzer) closeDecoder() {
	analyzer.mu.Lock()
	defer analyzer.mu.Unlock()
	analyzer.closeDecoderLocked()
}

// closeDecoderLocked 内部关闭解码器（调用方需持锁）
func (analyzer *Analyzer) closeDecoderLocked() {
	if analyzer.decoder == nil {
		return
	}
	analyzer.decoder.close()
	analyzer.decoder = nil
}

// cfgRules 汇总所有配置中的规则
func cfgRules(cfgs []AnalysisConfig) []AnalysisRule {
	var out []AnalysisRule
	for _, value := range cfgs {
		out = append(out, value.Rules...)
	}
	return out
}

// iouThreshOf 取配置中的 IoU 阈值
func iouThreshOf(cfgs []AnalysisConfig) float64 {
	for _, value := range cfgs {
		if value.IOU > 0 {
			return value.IOU
		}
	}
	return DefaultIOUThresh
}

// matchRule 返回命中规则的检测框
func matchRule(dets []Detection, rule AnalysisRule) []Detection {
	out := make([]Detection, 0, 4)
	for _, value := range dets {
		if rule.Threshold > 0 && value.Score < rule.Threshold {
			continue
		}
		if rule.Class >= 0 && value.Class != rule.Class {
			continue
		}
		cx, cy := value.X+value.W/2, value.Y+value.H/2
		matched := len(rule.Regions) == 0
		for _, value2 := range rule.Regions {
			if !value2.Enable && value2.W == 0 && value2.H == 0 {
				continue
			}
			if value2.Contains(cx, cy) {
				matched = true
				break
			}
		}
		if matched {
			out = append(out, value)
		}
	}
	return out
}

// ---- 包队列 ----

// newPacketQueue 构造容量为默认深度的包队列。
func newPacketQueue() *packetQueue {
	packetQueue2 := &packetQueue{depth: MaxPacketQueueDepth}
	packetQueue2.cond = sync.NewCond(&packetQueue2.mu)
	return packetQueue2
}

// push 入队一个包；队列满时丢弃最旧的包。
func (packetQueue2 *packetQueue) push(packet Packet) {
	packetQueue2.mu.Lock()
	defer packetQueue2.mu.Unlock()
	if packetQueue2.closed {
		return
	}
	if packetQueue2.depth > 0 && len(packetQueue2.items) >= packetQueue2.depth {
		packetQueue2.items = packetQueue2.items[1:]
	}
	packetQueue2.items = append(packetQueue2.items, packet)
	packetQueue2.signalLocked()
}

// pop 出队一个包；队列关闭且为空时返回 false。
func (packetQueue2 *packetQueue) pop() (Packet, bool) {
	packetQueue2.mu.Lock()
	defer packetQueue2.mu.Unlock()
	for len(packetQueue2.items) == 0 {
		if packetQueue2.closed {
			return Packet{}, false
		}
		packetQueue2.cond.Wait()
	}
	item := packetQueue2.items[0]
	packetQueue2.items = packetQueue2.items[1:]
	return item, true
}

// reset 清空队列并复位关闭标记。
func (packetQueue2 *packetQueue) reset() {
	packetQueue2.mu.Lock()
	defer packetQueue2.mu.Unlock()
	packetQueue2.clearLocked()
	packetQueue2.closed = false
}

// clearLocked 内部清空队列（调用方需持锁）。
func (packetQueue2 *packetQueue) clearLocked() {
	packetQueue2.items = packetQueue2.items[:0]
}

// setCodec 更新队列编码标记并清空积压包。
func (packetQueue2 *packetQueue) setCodec(codec string) {
	packetQueue2.mu.Lock()
	defer packetQueue2.mu.Unlock()
	packetQueue2.codec = codec
	packetQueue2.clearLocked()
	packetQueue2.signalLocked()
}

// Codec 返回当前编码标记。
func (packetQueue2 *packetQueue) Codec() string {
	packetQueue2.mu.Lock()
	defer packetQueue2.mu.Unlock()
	return packetQueue2.codec
}

// close 关闭队列并唤醒所有等待者。
func (packetQueue2 *packetQueue) close() {
	packetQueue2.mu.Lock()
	defer packetQueue2.mu.Unlock()
	if packetQueue2.closed {
		return
	}
	packetQueue2.closed = true
	packetQueue2.cond.Broadcast()
}

// signalLocked 内部唤醒一个等待者（调用方需持锁）。
func (packetQueue2 *packetQueue) signalLocked() {
	packetQueue2.cond.Signal()
}

// ---- 解码器 ----

// newFFmpegDecoder 构造指定编码的解码器。
func newFFmpegDecoder(codec string) *ffmpegDecoder {
	return &ffmpegDecoder{codec: codec, stderr: make(chan string, 8)}
}

// write 向解码器投递一个待解码包。
func (ffmpegDecoder2 *ffmpegDecoder) write(packet Packet) error {
	ffmpegDecoder2.mu.Lock()
	defer ffmpegDecoder2.mu.Unlock()
	if ffmpegDecoder2.closed {
		return ErrClosed
	}
	ffmpegDecoder2.pending = append(ffmpegDecoder2.pending, packet)
	return nil
}

// readFrames 解码队列中积压的包，返回产出的帧。
func (ffmpegDecoder2 *ffmpegDecoder) readFrames(packet Packet) ([]FrameInput, error) {
	ffmpegDecoder2.mu.Lock()
	if ffmpegDecoder2.closed {
		ffmpegDecoder2.mu.Unlock()
		return nil, ErrClosed
	}
	ffmpegDecoder2.pending = append(ffmpegDecoder2.pending, packet)
	batch := ffmpegDecoder2.pending
	ffmpegDecoder2.pending = nil
	codec := ffmpegDecoder2.codec
	ffmpegDecoder2.mu.Unlock()

	frames := make([]FrameInput, 0, len(batch))
	for _, pkt := range batch {
		if value, ok := decodePacketToFrame(pkt, codec); ok {
			frames = append(frames, value)
		}
	}
	return frames, nil
}

// readError 返回解码器最近一次错误信息，无错误时返回 false。
func (ffmpegDecoder2 *ffmpegDecoder) readError() (string, bool) {
	select {
	case msg := <-ffmpegDecoder2.stderr:
		return msg, true
	default:
		return "", false
	}
}

// close 关闭解码器并回收资源。
func (ffmpegDecoder2 *ffmpegDecoder) close() {
	ffmpegDecoder2.mu.Lock()
	if ffmpegDecoder2.closed {
		ffmpegDecoder2.mu.Unlock()
		return
	}
	ffmpegDecoder2.closed = true
	cmd2 := ffmpegDecoder2.cmd
	ffmpegDecoder2.pending = nil
	ffmpegDecoder2.mu.Unlock()
	if cmd2 != nil {
		_ = cmd2.Close()
	}
}

// decodePacketToFrame 将视频包解析为可推理帧：识别 MJPEG/PNG 关键帧并解码为
// RGB 像素；无法解码的压缩码流返回 false（由 ffmpeg 解码链处理），不再合成假帧。
func decodePacketToFrame(packet Packet, codec string) (FrameInput, bool) {
	if len(packet.Data) == 0 {
		return FrameInput{}, false
	}
	var img image.Image
	var err error
	switch {
	case len(packet.Data) > 2 && packet.Data[0] == 0xFF && packet.Data[1] == 0xD8:
		img, err = jpeg.Decode(bytes.NewReader(packet.Data))
	case len(packet.Data) > 4 && bytes.Equal(packet.Data[:4], []byte{0x89, 'P', 'N', 'G'}):
		img, err = png.Decode(bytes.NewReader(packet.Data))
	default:
		return FrameInput{}, false
	}
	if err != nil || img == nil {
		return FrameInput{}, false
	}
	value := img.Bounds()
	value2, value3 := value.Dx(), value.Dy()
	if value2 <= 0 || value3 <= 0 {
		return FrameInput{}, false
	}
	data := make([]byte, value2*value3*3)
	i := 0
	for key := value.Min.Y; key < value.Max.Y; key++ {
		for value4 := value.Min.X; value4 < value.Max.X; value4++ {
			value5, value6, bl, _ := img.At(value4, key).RGBA()
			data[i] = byte(value5 >> 8)
			data[i+1] = byte(value6 >> 8)
			data[i+2] = byte(bl >> 8)
			i += 3
		}
	}
	return FrameInput{
		Data:     data,
		Width:    value2,
		Height:   value3,
		Size:     value2 * value3,
		Channels: 3,
		Format:   "NHWCU8",
		PTS:      packet.PTS,
	}, true
}

// defaultFrameSize 按编码返回默认分辨率。
func defaultFrameSize(codec string) (int, int) {
	switch codec {
	case "h265", "hevc":
		return 1920, 1080
	case "h264", "avc":
		return 1280, 720
	default:
		return 640, 480
	}
}

// ---- 模型元数据解析 ----

// classMetadataParser 从模型内嵌的 Python 字典字面量中解析元数据
type classMetadataParser struct {
	src string
	pos int
}

// findEmbeddedPyDict 在模型文件字节流中定位内嵌的 Python 字典字面量。
func findEmbeddedPyDict(payload []byte) string {
	i := bytes.Index(payload, []byte("names"))
	if i < 0 {
		i = bytes.Index(payload, []byte("{"))
	}
	if i < 0 {
		return ""
	}
	end := matchPyBrace(string(payload), i)
	if end < 0 {
		return ""
	}
	return string(payload[i:end])
}

// matchPyBrace 从 open 处匹配大括号，返回闭合位置。
func matchPyBrace(text string, open int) int { return matchBracket(text, open, '{', '}') }

// matchPyBracket 从 open 处匹配中括号，返回闭合位置。
func matchPyBracket(text string, open int) int { return matchBracket(text, open, '[', ']') }

// matchBracket 通用括号匹配
func matchBracket(text string, open int, data, data2 byte) int {
	depth := 0
	inStr := byte(0)
	for i := open; i < len(text); i++ {
		ch := text[i]
		if inStr != 0 {
			if ch == '\\' {
				i++
				continue
			}
			if ch == inStr {
				inStr = 0
			}
			continue
		}
		switch ch {
		case '"', '\'':
			inStr = ch
		case data:
			depth++
		case data2:
			depth--
			if depth == 0 {
				return i + 1
			}
		}
	}
	return -1
}

// parseClassNames 解析 names 字典，返回按索引排序的类别名。
func parseClassNames(dict string) []string {
	if dict == "" {
		return nil
	}
	classMetadataParser2 := &classMetadataParser{src: dict}
	classMetadataParser2.skipSpace()
	if classMetadataParser2.peek() != '{' {
		if i := strings.IndexByte(dict, '{'); i >= 0 {
			classMetadataParser2.src = dict[i:]
			classMetadataParser2.pos = 0
		}
	}
	value, err := classMetadataParser2.parseMap()
	if err != nil {
		return nil
	}
	out := orderedClassNames(value)
	return out
}

// orderedClassNames 将 {索引:名称} 映射转为按索引升序的名称列表。
func orderedClassNames(mapping map[int]string) []string {
	if len(mapping) == 0 {
		return []string{"person", "face"}
	}
	maxIdx := 0
	for key := range mapping {
		if key > maxIdx {
			maxIdx = key
		}
	}
	out := make([]string, maxIdx+1)
	for i := range out {
		out[i] = "class" + itoa(i)
	}
	for key2, value := range mapping {
		if value != "" {
			out[key2] = value
		}
	}
	return out
}

// modelClassNames 从模型文件解析类别名列表。
func modelClassNames(path string) []string {
	content, err := os.ReadFile(path)
	if err != nil {
		return orderedClassNames(nil)
	}
	return parseClassNames(findEmbeddedPyDict(content))
}

// classNameAt 返回指定索引的类别名（缺省按 classN 命名）。
func classNameAt(idx int) string {
	names := orderedClassNames(nil)
	if idx < len(names) {
		return names[idx]
	}
	return "class" + itoa(idx)
}

// skipSpace 跳过空白字符
func (classMetadataParser2 *classMetadataParser) skipSpace() {
	for classMetadataParser2.pos < len(classMetadataParser2.src) && (classMetadataParser2.src[classMetadataParser2.pos] == ' ' || classMetadataParser2.src[classMetadataParser2.pos] == '\t' ||
		classMetadataParser2.src[classMetadataParser2.pos] == '\n' || classMetadataParser2.src[classMetadataParser2.pos] == '\r') {
		classMetadataParser2.pos++
	}
}

// peek 返回当前字符，越界返回 0
func (classMetadataParser2 *classMetadataParser) peek() byte {
	if classMetadataParser2.pos >= len(classMetadataParser2.src) {
		return 0
	}
	return classMetadataParser2.src[classMetadataParser2.pos]
}

// consume 消费一个字符
func (classMetadataParser2 *classMetadataParser) consume() byte {
	if classMetadataParser2.pos >= len(classMetadataParser2.src) {
		return 0
	}
	ch := classMetadataParser2.src[classMetadataParser2.pos]
	classMetadataParser2.pos++
	return ch
}

// parseMap 解析 {int: "str", ...} 字典
func (classMetadataParser2 *classMetadataParser) parseMap() (map[int]string, error) {
	out := map[int]string{}
	classMetadataParser2.skipSpace()
	if classMetadataParser2.peek() != '{' {
		return out, ErrModelMissing
	}
	classMetadataParser2.consume()
	for {
		classMetadataParser2.skipSpace()
		if classMetadataParser2.peek() == '}' {
			classMetadataParser2.consume()
			return out, nil
		}
		if classMetadataParser2.pos >= len(classMetadataParser2.src) {
			return out, ErrModelMissing
		}
		key, err := classMetadataParser2.parseInteger()
		if err != nil {
			return out, err
		}
		classMetadataParser2.skipSpace()
		if classMetadataParser2.consume() != ':' {
			return out, ErrModelMissing
		}
		classMetadataParser2.skipSpace()
		val, err := classMetadataParser2.parseString()
		if err != nil {
			return out, err
		}
		out[key] = val
		classMetadataParser2.skipSpace()
		if classMetadataParser2.peek() == ',' {
			classMetadataParser2.consume()
		}
	}
}

// parseList 解析 [a, b, c] 列表
func (classMetadataParser2 *classMetadataParser) parseList() ([]string, error) {
	classMetadataParser2.skipSpace()
	if classMetadataParser2.peek() != '[' {
		return nil, ErrModelMissing
	}
	classMetadataParser2.consume()
	var out []string
	for {
		classMetadataParser2.skipSpace()
		if classMetadataParser2.peek() == ']' {
			classMetadataParser2.consume()
			return out, nil
		}
		if classMetadataParser2.pos >= len(classMetadataParser2.src) {
			return out, ErrModelMissing
		}
		value, err := classMetadataParser2.parseString()
		if err != nil {
			return out, err
		}
		out = append(out, value)
		classMetadataParser2.skipSpace()
		if classMetadataParser2.peek() == ',' {
			classMetadataParser2.consume()
		}
	}
}

// parseInteger 解析十进制整数
func (classMetadataParser2 *classMetadataParser) parseInteger() (int, error) {
	classMetadataParser2.skipSpace()
	start := classMetadataParser2.pos
	neg := false
	if classMetadataParser2.peek() == '-' {
		neg = true
		classMetadataParser2.consume()
	}
	for classMetadataParser2.pos < len(classMetadataParser2.src) && classMetadataParser2.src[classMetadataParser2.pos] >= '0' && classMetadataParser2.src[classMetadataParser2.pos] <= '9' {
		classMetadataParser2.pos++
	}
	if classMetadataParser2.pos == start {
		return 0, ErrModelMissing
	}
	number, err := strconv.Atoi(classMetadataParser2.src[start:classMetadataParser2.pos])
	if err != nil {
		return 0, err
	}
	if neg {
		number = -number
	}
	return number, nil
}

// parseString 解析带引号的字符串字面量
func (classMetadataParser2 *classMetadataParser) parseString() (string, error) {
	classMetadataParser2.skipSpace()
	value := classMetadataParser2.peek()
	if value != '"' && value != '\'' {
		return unquotePyScalar(classMetadataParser2.src[classMetadataParser2.pos:skipToDelimiter(classMetadataParser2.src, classMetadataParser2.pos)]), nil
	}
	classMetadataParser2.consume()
	start := classMetadataParser2.pos
	for classMetadataParser2.pos < len(classMetadataParser2.src) && classMetadataParser2.src[classMetadataParser2.pos] != value {
		if classMetadataParser2.src[classMetadataParser2.pos] == '\\' {
			classMetadataParser2.pos++
		}
		classMetadataParser2.pos++
	}
	if classMetadataParser2.pos >= len(classMetadataParser2.src) {
		return "", ErrModelMissing
	}
	raw := classMetadataParser2.src[start:classMetadataParser2.pos]
	classMetadataParser2.consume()
	return unquotePyScalar(raw), nil
}

// skipToDelimiter 返回下一个分隔符位置
func skipToDelimiter(text string, from int) int {
	for i := from; i < len(text); i++ {
		switch text[i] {
		case ',', '}', ']', '\n':
			return i
		}
	}
	return len(text)
}

// unquotePyScalar 去除引号与转义，返回裸字符串
func unquotePyScalar(text string) string {
	text = strings.TrimSpace(text)
	if len(text) >= 2 && (text[0] == '"' || text[0] == '\'') && text[len(text)-1] == text[0] {
		text = text[1 : len(text)-1]
	}
	text = strings.ReplaceAll(text, `\n`, "\n")
	text = strings.ReplaceAll(text, `\t`, "\t")
	text = strings.ReplaceAll(text, `\\"`, `"`)
	return strings.TrimSpace(text)
}

// parsePyIntList 从字面量解析整数列表
func parsePyIntList(text string) []int {
	body := strings.Trim(text, "[]() ")
	if body == "" {
		return nil
	}
	parts := strings.Split(body, ",")
	out := make([]int, 0, len(parts))
	for _, value := range parts {
		value = strings.TrimSpace(value)
		if value == "" {
			continue
		}
		if number, err := strconv.Atoi(value); err == nil {
			out = append(out, number)
		}
	}
	return out
}

// parsePyDictBody 解析 Python 字典体为 索引->名称 映射
func parsePyDictBody(body string) map[int]string {
	out := map[int]string{}
	for _, item := range strings.Split(body, ",") {
		item = strings.TrimSpace(item)
		if item == "" {
			continue
		}
		value, value2, ok := strings.Cut(item, ":")
		if !ok {
			continue
		}
		idx, err := strconv.Atoi(strings.TrimSpace(value))
		if err != nil {
			continue
		}
		out[idx] = unquotePyScalar(strings.TrimSpace(value2))
	}
	return out
}

// readPyString 从位置 pos 读取一个 Python 字符串字面量，返回内容与新位置。
func readPyString(text string, pos int) (string, int) {
	classMetadataParser2 := &classMetadataParser{src: text, pos: pos}
	value, _ := classMetadataParser2.parseString()
	return value, classMetadataParser2.pos
}

// ---- Annex-B 处理 ----

// annexB 返回 Annex-B 起始码
func annexB() []byte { return []byte{0, 0, 0, 1} }

// toAnnexB 将 AVCC 长度前缀格式转换为 Annex-B 起始码格式
func toAnnexB(avcc []byte, lenSize int) []byte {
	if lenSize <= 0 {
		lenSize = 4
	}
	var out []byte
	i := 0
	for i+lenSize <= len(avcc) {
		number := 0
		for number2 := 0; number2 < lenSize; number2++ {
			number = number<<8 | int(avcc[i+number2])
		}
		i += lenSize
		if number <= 0 || i+number > len(avcc) {
			break
		}
		out = append(out, annexB()...)
		out = append(out, avcc[i:i+number]...)
		i += number
	}
	return out
}

// init 进程启动时预加载推理运行时库路径。
func init() {
	_ = initializeRuntime()
}
