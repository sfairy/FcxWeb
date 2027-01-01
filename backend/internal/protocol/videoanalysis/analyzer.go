// Package videoanalysis —— ISMServer 逆向还原（Analyzer.go）。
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
	analyzerValue := NewMultiAnalyzerWithDetections([]AnalysisConfig{cfg}, map[string][]string{cfg.ModelPath: cfg.Classes})
	analyzerValue.Start()
	return analyzerValue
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
	for _, analyzerValue := range predictors {
		if analyzerValue == nil {
			continue
		}
		if err := analyzerValue.Close(); err != nil && firstErr == nil {
			firstErr = err
		}
	}
	return firstErr
}

// run 分析主循环：取包 -> 解码 -> 推理 -> 规则判定 -> 上报。
func (analyzer *Analyzer) run() {
	defer analyzer.wg.Done()
	for {
		analyzerValue, ok := analyzer.packets.pop()
		if !ok {
			return
		}
		analyzer.writePacketAndProcessFrames(analyzerValue)
	}
}

// writePacketAndProcessFrames 写入解码器并处理其产出的帧
func (analyzer *Analyzer) writePacketAndProcessFrames(packet Packet) {
	frames, err := analyzer.decoderFrames(packet)
	if err != nil {
		return
	}
	for _, framesValue := range frames {
		analyzer.processFrame(framesValue)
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
			eventsKey := cfg.ChannelID + "|" + rule.Name
			analyzer.mu.Lock()
			if analyzer.seen == nil {
				analyzer.seen = map[string]time.Time{}
			}
			last, ok := analyzer.seen[eventsKey]
			analyzer.seen[eventsKey] = time.Now()
			analyzer.mu.Unlock()
			if ok && time.Since(last) < eventCooldown {
				continue
			}
			eventsItem := hits[0]
			path, err := SaveSnapshot(cfg.SnapshotDir, cfg.ChannelID+"-"+rule.Name, frameInput.Data, hits)
			imagePath := ""
			if err == nil {
				imagePath = path
			}
			_ = reportAnalysisAlarm(cfg, eventsItem, imagePath)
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
	for _, rulesValue := range cfgs {
		out = append(out, rulesValue.Rules...)
	}
	return out
}

// iouThreshOf 取配置中的 IoU 阈值
func iouThreshOf(cfgs []AnalysisConfig) float64 {
	for _, threshValue := range cfgs {
		if threshValue.IOU > 0 {
			return threshValue.IOU
		}
	}
	return DefaultIOUThresh
}

// matchRule 返回命中规则的检测框
func matchRule(dets []Detection, rule AnalysisRule) []Detection {
	out := make([]Detection, 0, 4)
	for _, ruleValue := range dets {
		if rule.Threshold > 0 && ruleValue.Score < rule.Threshold {
			continue
		}
		if rule.Class >= 0 && ruleValue.Class != rule.Class {
			continue
		}
		cx, cy := ruleValue.X+ruleValue.W/2, ruleValue.Y+ruleValue.H/2
		matched := len(rule.Regions) == 0
		for _, currentRuleValue := range rule.Regions {
			if !currentRuleValue.Enable && currentRuleValue.W == 0 && currentRuleValue.H == 0 {
				continue
			}
			if currentRuleValue.Contains(cx, cy) {
				matched = true
				break
			}
		}
		if matched {
			out = append(out, ruleValue)
		}
	}
	return out
}

// ---- 包队列 ----

// newPacketQueue 构造容量为默认深度的包队列。
func newPacketQueue() *packetQueue {
	currentPacketQueue := &packetQueue{depth: MaxPacketQueueDepth}
	currentPacketQueue.cond = sync.NewCond(&currentPacketQueue.mu)
	return currentPacketQueue
}

// push 入队一个包；队列满时丢弃最旧的包。
func (currentPacketQueue *packetQueue) push(packet Packet) {
	currentPacketQueue.mu.Lock()
	defer currentPacketQueue.mu.Unlock()
	if currentPacketQueue.closed {
		return
	}
	if currentPacketQueue.depth > 0 && len(currentPacketQueue.queueList) >= currentPacketQueue.depth {
		currentPacketQueue.queueList = currentPacketQueue.queueList[1:]
	}
	currentPacketQueue.queueList = append(currentPacketQueue.queueList, packet)
	currentPacketQueue.signalLocked()
}

// pop 出队一个包；队列关闭且为空时返回 false。
func (currentPacketQueue *packetQueue) pop() (Packet, bool) {
	currentPacketQueue.mu.Lock()
	defer currentPacketQueue.mu.Unlock()
	for len(currentPacketQueue.queueList) == 0 {
		if currentPacketQueue.closed {
			return Packet{}, false
		}
		currentPacketQueue.cond.Wait()
	}
	popItem := currentPacketQueue.queueList[0]
	currentPacketQueue.queueList = currentPacketQueue.queueList[1:]
	return popItem, true
}

// reset 清空队列并复位关闭标记。
func (currentPacketQueue *packetQueue) reset() {
	currentPacketQueue.mu.Lock()
	defer currentPacketQueue.mu.Unlock()
	currentPacketQueue.clearLocked()
	currentPacketQueue.closed = false
}

// clearLocked 内部清空队列（调用方需持锁）。
func (currentPacketQueue *packetQueue) clearLocked() {
	currentPacketQueue.queueList = currentPacketQueue.queueList[:0]
}

// setCodec 更新队列编码标记并清空积压包。
func (currentPacketQueue *packetQueue) setCodec(codec string) {
	currentPacketQueue.mu.Lock()
	defer currentPacketQueue.mu.Unlock()
	currentPacketQueue.codec = codec
	currentPacketQueue.clearLocked()
	currentPacketQueue.signalLocked()
}

// Codec 返回当前编码标记。
func (currentPacketQueue *packetQueue) Codec() string {
	currentPacketQueue.mu.Lock()
	defer currentPacketQueue.mu.Unlock()
	return currentPacketQueue.codec
}

// close 关闭队列并唤醒所有等待者。
func (currentPacketQueue *packetQueue) close() {
	currentPacketQueue.mu.Lock()
	defer currentPacketQueue.mu.Unlock()
	if currentPacketQueue.closed {
		return
	}
	currentPacketQueue.closed = true
	currentPacketQueue.cond.Broadcast()
}

// signalLocked 内部唤醒一个等待者（调用方需持锁）。
func (currentPacketQueue *packetQueue) signalLocked() {
	currentPacketQueue.cond.Signal()
}

// ---- 解码器 ----

// newFFmpegDecoder 构造指定编码的解码器。
func newFFmpegDecoder(codec string) *ffmpegDecoder {
	return &ffmpegDecoder{codec: codec, stderr: make(chan string, 8)}
}

// write 向解码器投递一个待解码包。
func (currentFfmpegDecoder *ffmpegDecoder) write(packet Packet) error {
	currentFfmpegDecoder.mu.Lock()
	defer currentFfmpegDecoder.mu.Unlock()
	if currentFfmpegDecoder.closed {
		return ErrClosed
	}
	currentFfmpegDecoder.pending = append(currentFfmpegDecoder.pending, packet)
	return nil
}

// readFrames 解码队列中积压的包，返回产出的帧。
func (currentFfmpegDecoder *ffmpegDecoder) readFrames(packet Packet) ([]FrameInput, error) {
	currentFfmpegDecoder.mu.Lock()
	if currentFfmpegDecoder.closed {
		currentFfmpegDecoder.mu.Unlock()
		return nil, ErrClosed
	}
	currentFfmpegDecoder.pending = append(currentFfmpegDecoder.pending, packet)
	batch := currentFfmpegDecoder.pending
	currentFfmpegDecoder.pending = nil
	codec := currentFfmpegDecoder.codec
	currentFfmpegDecoder.mu.Unlock()

	frames := make([]FrameInput, 0, len(batch))
	for _, pkt := range batch {
		if framesValue, ok := decodePacketToFrame(pkt, codec); ok {
			frames = append(frames, framesValue)
		}
	}
	return frames, nil
}

// readError 返回解码器最近一次错误信息，无错误时返回 false。
func (currentFfmpegDecoder *ffmpegDecoder) readError() (string, bool) {
	select {
	case decoderMessage := <-currentFfmpegDecoder.stderr:
		return decoderMessage, true
	default:
		return "", false
	}
}

// close 关闭解码器并回收资源。
func (currentFfmpegDecoder *ffmpegDecoder) close() {
	currentFfmpegDecoder.mu.Lock()
	if currentFfmpegDecoder.closed {
		currentFfmpegDecoder.mu.Unlock()
		return
	}
	currentFfmpegDecoder.closed = true
	cmd := currentFfmpegDecoder.cmd
	currentFfmpegDecoder.pending = nil
	currentFfmpegDecoder.mu.Unlock()
	if cmd != nil {
		_ = cmd.Close()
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
	frameValue := img.Bounds()
	currentFrameValue, previousFrameValue := frameValue.Dx(), frameValue.Dy()
	if currentFrameValue <= 0 || previousFrameValue <= 0 {
		return FrameInput{}, false
	}
	frameData := make([]byte, currentFrameValue*previousFrameValue*3)
	i := 0
	for frameKey := frameValue.Min.Y; frameKey < frameValue.Max.Y; frameKey++ {
		for rawFieldValue := frameValue.Min.X; rawFieldValue < frameValue.Max.X; rawFieldValue++ {
			nextFrameValue, selectedFrameValue, bl, _ := img.At(rawFieldValue, frameKey).RGBA()
			frameData[i] = byte(nextFrameValue >> 8)
			frameData[i+1] = byte(selectedFrameValue >> 8)
			frameData[i+2] = byte(bl >> 8)
			i += 3
		}
	}
	return FrameInput{
		Data:     frameData,
		Width:    currentFrameValue,
		Height:   previousFrameValue,
		Size:     currentFrameValue * previousFrameValue,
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
func matchBracket(text string, open int, payloadData, currentPayloadData byte) int {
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
		case payloadData:
			depth++
		case currentPayloadData:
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
	currentClassMetadataParser := &classMetadataParser{src: dict}
	currentClassMetadataParser.skipSpace()
	if currentClassMetadataParser.peek() != '{' {
		if i := strings.IndexByte(dict, '{'); i >= 0 {
			currentClassMetadataParser.src = dict[i:]
			currentClassMetadataParser.pos = 0
		}
	}
	classValue, err := currentClassMetadataParser.parseMap()
	if err != nil {
		return nil
	}
	out := orderedClassNames(classValue)
	return out
}

// orderedClassNames 将 {索引:名称} 映射转为按索引升序的名称列表。
func orderedClassNames(mapping map[int]string) []string {
	if len(mapping) == 0 {
		return []string{"person", "face"}
	}
	maxIdx := 0
	for classKey := range mapping {
		if classKey > maxIdx {
			maxIdx = classKey
		}
	}
	out := make([]string, maxIdx+1)
	for i := range out {
		out[i] = "class" + itoa(i)
	}
	for currentClassKey, classValue := range mapping {
		if classValue != "" {
			out[currentClassKey] = classValue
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
func classNameAt(itemIndex int) string {
	names := orderedClassNames(nil)
	if itemIndex < len(names) {
		return names[itemIndex]
	}
	return "class" + itoa(itemIndex)
}

// skipSpace 跳过空白字符
func (currentClassMetadataParser *classMetadataParser) skipSpace() {
	for currentClassMetadataParser.pos < len(currentClassMetadataParser.src) && (currentClassMetadataParser.src[currentClassMetadataParser.pos] == ' ' || currentClassMetadataParser.src[currentClassMetadataParser.pos] == '\t' ||
		currentClassMetadataParser.src[currentClassMetadataParser.pos] == '\n' || currentClassMetadataParser.src[currentClassMetadataParser.pos] == '\r') {
		currentClassMetadataParser.pos++
	}
}

// peek 返回当前字符，越界返回 0
func (currentClassMetadataParser *classMetadataParser) peek() byte {
	if currentClassMetadataParser.pos >= len(currentClassMetadataParser.src) {
		return 0
	}
	return currentClassMetadataParser.src[currentClassMetadataParser.pos]
}

// consume 消费一个字符
func (currentClassMetadataParser *classMetadataParser) consume() byte {
	if currentClassMetadataParser.pos >= len(currentClassMetadataParser.src) {
		return 0
	}
	ch := currentClassMetadataParser.src[currentClassMetadataParser.pos]
	currentClassMetadataParser.pos++
	return ch
}

// parseMap 解析 {int: "str", ...} 字典
func (currentClassMetadataParser *classMetadataParser) parseMap() (map[int]string, error) {
	out := map[int]string{}
	currentClassMetadataParser.skipSpace()
	if currentClassMetadataParser.peek() != '{' {
		return out, ErrModelMissing
	}
	currentClassMetadataParser.consume()
	for {
		currentClassMetadataParser.skipSpace()
		if currentClassMetadataParser.peek() == '}' {
			currentClassMetadataParser.consume()
			return out, nil
		}
		if currentClassMetadataParser.pos >= len(currentClassMetadataParser.src) {
			return out, ErrModelMissing
		}
		mapKey, err := currentClassMetadataParser.parseInteger()
		if err != nil {
			return out, err
		}
		currentClassMetadataParser.skipSpace()
		if currentClassMetadataParser.consume() != ':' {
			return out, ErrModelMissing
		}
		currentClassMetadataParser.skipSpace()
		textContent, err := currentClassMetadataParser.parseString()
		if err != nil {
			return out, err
		}
		out[mapKey] = textContent
		currentClassMetadataParser.skipSpace()
		if currentClassMetadataParser.peek() == ',' {
			currentClassMetadataParser.consume()
		}
	}
}

// parseList 解析 [a, b, c] 列表
func (currentClassMetadataParser *classMetadataParser) parseList() ([]string, error) {
	currentClassMetadataParser.skipSpace()
	if currentClassMetadataParser.peek() != '[' {
		return nil, ErrModelMissing
	}
	currentClassMetadataParser.consume()
	var out []string
	for {
		currentClassMetadataParser.skipSpace()
		if currentClassMetadataParser.peek() == ']' {
			currentClassMetadataParser.consume()
			return out, nil
		}
		if currentClassMetadataParser.pos >= len(currentClassMetadataParser.src) {
			return out, ErrModelMissing
		}
		textContent, err := currentClassMetadataParser.parseString()
		if err != nil {
			return out, err
		}
		out = append(out, textContent)
		currentClassMetadataParser.skipSpace()
		if currentClassMetadataParser.peek() == ',' {
			currentClassMetadataParser.consume()
		}
	}
}

// parseInteger 解析十进制整数
func (currentClassMetadataParser *classMetadataParser) parseInteger() (int, error) {
	currentClassMetadataParser.skipSpace()
	start := currentClassMetadataParser.pos
	neg := false
	if currentClassMetadataParser.peek() == '-' {
		neg = true
		currentClassMetadataParser.consume()
	}
	for currentClassMetadataParser.pos < len(currentClassMetadataParser.src) && currentClassMetadataParser.src[currentClassMetadataParser.pos] >= '0' && currentClassMetadataParser.src[currentClassMetadataParser.pos] <= '9' {
		currentClassMetadataParser.pos++
	}
	if currentClassMetadataParser.pos == start {
		return 0, ErrModelMissing
	}
	number, err := strconv.Atoi(currentClassMetadataParser.src[start:currentClassMetadataParser.pos])
	if err != nil {
		return 0, err
	}
	if neg {
		number = -number
	}
	return number, nil
}

// parseString 解析带引号的字符串字面量
func (currentClassMetadataParser *classMetadataParser) parseString() (string, error) {
	currentClassMetadataParser.skipSpace()
	parserValue := currentClassMetadataParser.peek()
	if parserValue != '"' && parserValue != '\'' {
		return unquotePyScalar(currentClassMetadataParser.src[currentClassMetadataParser.pos:skipToDelimiter(currentClassMetadataParser.src, currentClassMetadataParser.pos)]), nil
	}
	currentClassMetadataParser.consume()
	start := currentClassMetadataParser.pos
	for currentClassMetadataParser.pos < len(currentClassMetadataParser.src) && currentClassMetadataParser.src[currentClassMetadataParser.pos] != parserValue {
		if currentClassMetadataParser.src[currentClassMetadataParser.pos] == '\\' {
			currentClassMetadataParser.pos++
		}
		currentClassMetadataParser.pos++
	}
	if currentClassMetadataParser.pos >= len(currentClassMetadataParser.src) {
		return "", ErrModelMissing
	}
	raw := currentClassMetadataParser.src[start:currentClassMetadataParser.pos]
	currentClassMetadataParser.consume()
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
	for _, pyValue := range parts {
		pyValue = strings.TrimSpace(pyValue)
		if pyValue == "" {
			continue
		}
		if number, err := strconv.Atoi(pyValue); err == nil {
			out = append(out, number)
		}
	}
	return out
}

// parsePyDictBody 解析 Python 字典体为 索引->名称 映射
func parsePyDictBody(body string) map[int]string {
	out := map[int]string{}
	for _, bodyItem := range strings.Split(body, ",") {
		bodyItem = strings.TrimSpace(bodyItem)
		if bodyItem == "" {
			continue
		}
		bodyValue, currentBodyValue, parseSucceeded := strings.Cut(bodyItem, ":")
		if !parseSucceeded {
			continue
		}
		bodyIndex, err := strconv.Atoi(strings.TrimSpace(bodyValue))
		if err != nil {
			continue
		}
		out[bodyIndex] = unquotePyScalar(strings.TrimSpace(currentBodyValue))
	}
	return out
}

// readPyString 从位置 pos 读取一个 Python 字符串字面量，返回内容与新位置。
func readPyString(text string, pos int) (string, int) {
	currentClassMetadataParser := &classMetadataParser{src: text, pos: pos}
	textContent, _ := currentClassMetadataParser.parseString()
	return textContent, currentClassMetadataParser.pos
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
		for currentNumber := 0; currentNumber < lenSize; currentNumber++ {
			number = number<<8 | int(avcc[i+currentNumber])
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
