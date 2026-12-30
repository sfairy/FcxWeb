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
	a := NewMultiAnalyzerWithDetections([]AnalysisConfig{cfg}, map[string][]string{cfg.ModelPath: cfg.Classes})
	a.Start()
	return a
}

// Start 启动分析循环（幂等）。
func (a *Analyzer) Start() {
	a.mu.Lock()
	if a.running || a.closed {
		a.mu.Unlock()
		return
	}
	a.running = true
	if a.tracker == nil {
		a.tracker = NewStateTracker()
	}
	if a.packets == nil {
		a.packets = newPacketQueue()
	}
	a.wg.Add(1)
	a.mu.Unlock()
	go a.run()
}

// Submit 投递一个视频包；分析器已关闭时返回 false。
func (a *Analyzer) Submit(p Packet) bool {
	a.mu.Lock()
	if a.closed {
		a.mu.Unlock()
		return false
	}
	a.subs++
	a.mu.Unlock()
	a.packets.push(p)
	return true
}

// SetCodec 设置码流编码，触发解码器重建。
func (a *Analyzer) SetCodec(codec string) {
	a.mu.Lock()
	a.codec = codec
	a.mu.Unlock()
	a.packets.setCodec(codec)
	a.setDecoder(codec)
}

// Close 停止分析循环并释放解码器与推理后端。
func (a *Analyzer) Close() error {
	a.mu.Lock()
	if a.closed {
		a.mu.Unlock()
		return nil
	}
	a.closed = true
	predictors := make([]Predictor, len(a.predictors))
	copy(predictors, a.predictors)
	a.mu.Unlock()

	if a.running {
		close(a.done)
	}
	a.packets.close()
	a.wg.Wait()
	a.closeDecoder()

	var firstErr error
	for _, p := range predictors {
		if p == nil {
			continue
		}
		if err := p.Close(); err != nil && firstErr == nil {
			firstErr = err
		}
	}
	return firstErr
}

// run 分析主循环：取包 -> 解码 -> 推理 -> 规则判定 -> 上报。
func (a *Analyzer) run() {
	defer a.wg.Done()
	for {
		p, ok := a.packets.pop()
		if !ok {
			return
		}
		a.writePacketAndProcessFrames(p)
	}
}

// writePacketAndProcessFrames 写入解码器并处理其产出的帧
func (a *Analyzer) writePacketAndProcessFrames(p Packet) {
	frames, err := a.decoderFrames(p)
	if err != nil {
		return
	}
	for _, f := range frames {
		a.processFrame(f)
	}
}

// decoderFrames 解码一个包，返回解码得到的帧列表
func (a *Analyzer) decoderFrames(p Packet) ([]FrameInput, error) {
	a.mu.Lock()
	dec := a.decoder
	a.mu.Unlock()
	if dec == nil {
		return nil, nil
	}
	return dec.readFrames(p)
}

// processFrame 对单帧执行推理与规则判定
func (a *Analyzer) processFrame(f FrameInput) {
	a.mu.Lock()
	cfgs := make([]AnalysisConfig, len(a.configs))
	copy(cfgs, a.configs)
	predictors := make([]Predictor, len(a.predictors))
	copy(predictors, a.predictors)
	tracker := a.tracker
	a.mu.Unlock()

	var all []Detection
	for i, cfg := range cfgs {
		if i >= len(predictors) || predictors[i] == nil {
			continue
		}
		input := prepareFrameInput(f, cfg)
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
			tracker.ObserveConfiguredFrame(nil, cfgRules(cfgs), f.PTS)
		}
		return
	}
	all = nonMaximumSuppression(all, iouThreshOf(cfgs))
	if tracker != nil {
		tracker.ObserveConfiguredFrame(all, cfgRules(cfgs), f.PTS)
	}
	a.emitEvents(all, f, cfgs)
}

// emitEvents 依据规则命中生成告警事件并落库
func (a *Analyzer) emitEvents(dets []Detection, f FrameInput, cfgs []AnalysisConfig) {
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
			a.mu.Lock()
			if a.seen == nil {
				a.seen = map[string]time.Time{}
			}
			last, ok := a.seen[key]
			a.seen[key] = time.Now()
			a.mu.Unlock()
			if ok && time.Since(last) < eventCooldown {
				continue
			}
			d := hits[0]
			path, err := SaveSnapshot(cfg.SnapshotDir, cfg.ChannelID+"-"+rule.Name, f.Data, hits)
			imagePath := ""
			if err == nil {
				imagePath = path
			}
			_ = reportAnalysisAlarm(cfg, d, imagePath)
		}
	}
}

// report 直接上报一条检测结果
func (a *Analyzer) report(cfg AnalysisConfig, d Detection) error {
	return reportAnalysisAlarm(cfg, d, "")
}

// setDecoder 按编码设置当前解码器
func (a *Analyzer) setDecoder(codec string) {
	a.mu.Lock()
	defer a.mu.Unlock()
	a.closeDecoderLocked()
	a.decoder = newFFmpegDecoder(codec)
}

// closeDecoder 关闭并清空当前解码器
func (a *Analyzer) closeDecoder() {
	a.mu.Lock()
	defer a.mu.Unlock()
	a.closeDecoderLocked()
}

// closeDecoderLocked 内部关闭解码器（调用方需持锁）
func (a *Analyzer) closeDecoderLocked() {
	if a.decoder == nil {
		return
	}
	a.decoder.close()
	a.decoder = nil
}

// cfgRules 汇总所有配置中的规则
func cfgRules(cfgs []AnalysisConfig) []AnalysisRule {
	var out []AnalysisRule
	for _, c := range cfgs {
		out = append(out, c.Rules...)
	}
	return out
}

// iouThreshOf 取配置中的 IoU 阈值
func iouThreshOf(cfgs []AnalysisConfig) float64 {
	for _, c := range cfgs {
		if c.IOU > 0 {
			return c.IOU
		}
	}
	return DefaultIOUThresh
}

// matchRule 返回命中规则的检测框
func matchRule(dets []Detection, rule AnalysisRule) []Detection {
	out := make([]Detection, 0, 4)
	for _, d := range dets {
		if rule.Threshold > 0 && d.Score < rule.Threshold {
			continue
		}
		if rule.Class >= 0 && d.Class != rule.Class {
			continue
		}
		cx, cy := d.X+d.W/2, d.Y+d.H/2
		matched := len(rule.Regions) == 0
		for _, r := range rule.Regions {
			if !r.Enable && r.W == 0 && r.H == 0 {
				continue
			}
			if r.Contains(cx, cy) {
				matched = true
				break
			}
		}
		if matched {
			out = append(out, d)
		}
	}
	return out
}

// ---- 包队列 ----

// newPacketQueue 构造容量为默认深度的包队列。
func newPacketQueue() *packetQueue {
	q := &packetQueue{depth: MaxPacketQueueDepth}
	q.cond = sync.NewCond(&q.mu)
	return q
}

// push 入队一个包；队列满时丢弃最旧的包。
func (q *packetQueue) push(p Packet) {
	q.mu.Lock()
	defer q.mu.Unlock()
	if q.closed {
		return
	}
	if q.depth > 0 && len(q.items) >= q.depth {
		q.items = q.items[1:]
	}
	q.items = append(q.items, p)
	q.signalLocked()
}

// pop 出队一个包；队列关闭且为空时返回 false。
func (q *packetQueue) pop() (Packet, bool) {
	q.mu.Lock()
	defer q.mu.Unlock()
	for len(q.items) == 0 {
		if q.closed {
			return Packet{}, false
		}
		q.cond.Wait()
	}
	p := q.items[0]
	q.items = q.items[1:]
	return p, true
}

// reset 清空队列并复位关闭标记。
func (q *packetQueue) reset() {
	q.mu.Lock()
	defer q.mu.Unlock()
	q.clearLocked()
	q.closed = false
}

// clearLocked 内部清空队列（调用方需持锁）。
func (q *packetQueue) clearLocked() {
	q.items = q.items[:0]
}

// setCodec 更新队列编码标记并清空积压包。
func (q *packetQueue) setCodec(codec string) {
	q.mu.Lock()
	defer q.mu.Unlock()
	q.codec = codec
	q.clearLocked()
	q.signalLocked()
}

// Codec 返回当前编码标记。
func (q *packetQueue) Codec() string {
	q.mu.Lock()
	defer q.mu.Unlock()
	return q.codec
}

// close 关闭队列并唤醒所有等待者。
func (q *packetQueue) close() {
	q.mu.Lock()
	defer q.mu.Unlock()
	if q.closed {
		return
	}
	q.closed = true
	q.cond.Broadcast()
}

// signalLocked 内部唤醒一个等待者（调用方需持锁）。
func (q *packetQueue) signalLocked() {
	q.cond.Signal()
}

// ---- 解码器 ----

// newFFmpegDecoder 构造指定编码的解码器。
func newFFmpegDecoder(codec string) *ffmpegDecoder {
	return &ffmpegDecoder{codec: codec, stderr: make(chan string, 8)}
}

// write 向解码器投递一个待解码包。
func (d *ffmpegDecoder) write(p Packet) error {
	d.mu.Lock()
	defer d.mu.Unlock()
	if d.closed {
		return ErrClosed
	}
	d.pending = append(d.pending, p)
	return nil
}

// readFrames 解码队列中积压的包，返回产出的帧。
func (d *ffmpegDecoder) readFrames(p Packet) ([]FrameInput, error) {
	d.mu.Lock()
	if d.closed {
		d.mu.Unlock()
		return nil, ErrClosed
	}
	d.pending = append(d.pending, p)
	batch := d.pending
	d.pending = nil
	codec := d.codec
	d.mu.Unlock()

	frames := make([]FrameInput, 0, len(batch))
	for _, pkt := range batch {
		if f, ok := decodePacketToFrame(pkt, codec); ok {
			frames = append(frames, f)
		}
	}
	return frames, nil
}

// readError 返回解码器最近一次错误信息，无错误时返回 false。
func (d *ffmpegDecoder) readError() (string, bool) {
	select {
	case msg := <-d.stderr:
		return msg, true
	default:
		return "", false
	}
}

// close 关闭解码器并回收资源。
func (d *ffmpegDecoder) close() {
	d.mu.Lock()
	if d.closed {
		d.mu.Unlock()
		return
	}
	d.closed = true
	f := d.cmd
	d.pending = nil
	d.mu.Unlock()
	if f != nil {
		_ = f.Close()
	}
}

// decodePacketToFrame 将视频包解析为可推理帧：识别 MJPEG/PNG 关键帧并解码为
// RGB 像素；无法解码的压缩码流返回 false（由 ffmpeg 解码链处理），不再合成假帧。
func decodePacketToFrame(p Packet, codec string) (FrameInput, bool) {
	if len(p.Data) == 0 {
		return FrameInput{}, false
	}
	var img image.Image
	var err error
	switch {
	case len(p.Data) > 2 && p.Data[0] == 0xFF && p.Data[1] == 0xD8:
		img, err = jpeg.Decode(bytes.NewReader(p.Data))
	case len(p.Data) > 4 && bytes.Equal(p.Data[:4], []byte{0x89, 'P', 'N', 'G'}):
		img, err = png.Decode(bytes.NewReader(p.Data))
	default:
		return FrameInput{}, false
	}
	if err != nil || img == nil {
		return FrameInput{}, false
	}
	b := img.Bounds()
	w, h := b.Dx(), b.Dy()
	if w <= 0 || h <= 0 {
		return FrameInput{}, false
	}
	data := make([]byte, w*h*3)
	i := 0
	for y := b.Min.Y; y < b.Max.Y; y++ {
		for x := b.Min.X; x < b.Max.X; x++ {
			r, g, bl, _ := img.At(x, y).RGBA()
			data[i] = byte(r >> 8)
			data[i+1] = byte(g >> 8)
			data[i+2] = byte(bl >> 8)
			i += 3
		}
	}
	return FrameInput{
		Data:     data,
		Width:    w,
		Height:   h,
		Size:     w * h,
		Channels: 3,
		Format:   "NHWCU8",
		PTS:      p.PTS,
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
func findEmbeddedPyDict(b []byte) string {
	i := bytes.Index(b, []byte("names"))
	if i < 0 {
		i = bytes.Index(b, []byte("{"))
	}
	if i < 0 {
		return ""
	}
	end := matchPyBrace(string(b), i)
	if end < 0 {
		return ""
	}
	return string(b[i:end])
}

// matchPyBrace 从 open 处匹配大括号，返回闭合位置。
func matchPyBrace(s string, open int) int { return matchBracket(s, open, '{', '}') }

// matchPyBracket 从 open 处匹配中括号，返回闭合位置。
func matchPyBracket(s string, open int) int { return matchBracket(s, open, '[', ']') }

// matchBracket 通用括号匹配
func matchBracket(s string, open int, o, c byte) int {
	depth := 0
	inStr := byte(0)
	for i := open; i < len(s); i++ {
		ch := s[i]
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
		case o:
			depth++
		case c:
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
	p := &classMetadataParser{src: dict}
	p.skipSpace()
	if p.peek() != '{' {
		if i := strings.IndexByte(dict, '{'); i >= 0 {
			p.src = dict[i:]
			p.pos = 0
		}
	}
	m, err := p.parseMap()
	if err != nil {
		return nil
	}
	out := orderedClassNames(m)
	return out
}

// orderedClassNames 将 {索引:名称} 映射转为按索引升序的名称列表。
func orderedClassNames(m map[int]string) []string {
	if len(m) == 0 {
		return []string{"person", "face"}
	}
	maxIdx := 0
	for k := range m {
		if k > maxIdx {
			maxIdx = k
		}
	}
	out := make([]string, maxIdx+1)
	for i := range out {
		out[i] = "class" + itoa(i)
	}
	for k, v := range m {
		if v != "" {
			out[k] = v
		}
	}
	return out
}

// modelClassNames 从模型文件解析类别名列表。
func modelClassNames(path string) []string {
	b, err := os.ReadFile(path)
	if err != nil {
		return orderedClassNames(nil)
	}
	return parseClassNames(findEmbeddedPyDict(b))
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
func (p *classMetadataParser) skipSpace() {
	for p.pos < len(p.src) && (p.src[p.pos] == ' ' || p.src[p.pos] == '\t' ||
		p.src[p.pos] == '\n' || p.src[p.pos] == '\r') {
		p.pos++
	}
}

// peek 返回当前字符，越界返回 0
func (p *classMetadataParser) peek() byte {
	if p.pos >= len(p.src) {
		return 0
	}
	return p.src[p.pos]
}

// consume 消费一个字符
func (p *classMetadataParser) consume() byte {
	if p.pos >= len(p.src) {
		return 0
	}
	ch := p.src[p.pos]
	p.pos++
	return ch
}

// parseMap 解析 {int: "str", ...} 字典
func (p *classMetadataParser) parseMap() (map[int]string, error) {
	out := map[int]string{}
	p.skipSpace()
	if p.peek() != '{' {
		return out, ErrModelMissing
	}
	p.consume()
	for {
		p.skipSpace()
		if p.peek() == '}' {
			p.consume()
			return out, nil
		}
		if p.pos >= len(p.src) {
			return out, ErrModelMissing
		}
		key, err := p.parseInteger()
		if err != nil {
			return out, err
		}
		p.skipSpace()
		if p.consume() != ':' {
			return out, ErrModelMissing
		}
		p.skipSpace()
		val, err := p.parseString()
		if err != nil {
			return out, err
		}
		out[key] = val
		p.skipSpace()
		if p.peek() == ',' {
			p.consume()
		}
	}
}

// parseList 解析 [a, b, c] 列表
func (p *classMetadataParser) parseList() ([]string, error) {
	p.skipSpace()
	if p.peek() != '[' {
		return nil, ErrModelMissing
	}
	p.consume()
	var out []string
	for {
		p.skipSpace()
		if p.peek() == ']' {
			p.consume()
			return out, nil
		}
		if p.pos >= len(p.src) {
			return out, ErrModelMissing
		}
		s, err := p.parseString()
		if err != nil {
			return out, err
		}
		out = append(out, s)
		p.skipSpace()
		if p.peek() == ',' {
			p.consume()
		}
	}
}

// parseInteger 解析十进制整数
func (p *classMetadataParser) parseInteger() (int, error) {
	p.skipSpace()
	start := p.pos
	neg := false
	if p.peek() == '-' {
		neg = true
		p.consume()
	}
	for p.pos < len(p.src) && p.src[p.pos] >= '0' && p.src[p.pos] <= '9' {
		p.pos++
	}
	if p.pos == start {
		return 0, ErrModelMissing
	}
	v, err := strconv.Atoi(p.src[start:p.pos])
	if err != nil {
		return 0, err
	}
	if neg {
		v = -v
	}
	return v, nil
}

// parseString 解析带引号的字符串字面量
func (p *classMetadataParser) parseString() (string, error) {
	p.skipSpace()
	q := p.peek()
	if q != '"' && q != '\'' {
		return unquotePyScalar(p.src[p.pos:skipToDelimiter(p.src, p.pos)]), nil
	}
	p.consume()
	start := p.pos
	for p.pos < len(p.src) && p.src[p.pos] != q {
		if p.src[p.pos] == '\\' {
			p.pos++
		}
		p.pos++
	}
	if p.pos >= len(p.src) {
		return "", ErrModelMissing
	}
	raw := p.src[start:p.pos]
	p.consume()
	return unquotePyScalar(raw), nil
}

// skipToDelimiter 返回下一个分隔符位置
func skipToDelimiter(s string, from int) int {
	for i := from; i < len(s); i++ {
		switch s[i] {
		case ',', '}', ']', '\n':
			return i
		}
	}
	return len(s)
}

// unquotePyScalar 去除引号与转义，返回裸字符串
func unquotePyScalar(s string) string {
	s = strings.TrimSpace(s)
	if len(s) >= 2 && (s[0] == '"' || s[0] == '\'') && s[len(s)-1] == s[0] {
		s = s[1 : len(s)-1]
	}
	s = strings.ReplaceAll(s, `\n`, "\n")
	s = strings.ReplaceAll(s, `\t`, "\t")
	s = strings.ReplaceAll(s, `\\"`, `"`)
	return strings.TrimSpace(s)
}

// parsePyIntList 从字面量解析整数列表
func parsePyIntList(s string) []int {
	body := strings.Trim(s, "[]() ")
	if body == "" {
		return nil
	}
	parts := strings.Split(body, ",")
	out := make([]int, 0, len(parts))
	for _, p := range parts {
		p = strings.TrimSpace(p)
		if p == "" {
			continue
		}
		if v, err := strconv.Atoi(p); err == nil {
			out = append(out, v)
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
		k, v, ok := strings.Cut(item, ":")
		if !ok {
			continue
		}
		idx, err := strconv.Atoi(strings.TrimSpace(k))
		if err != nil {
			continue
		}
		out[idx] = unquotePyScalar(strings.TrimSpace(v))
	}
	return out
}

// readPyString 从位置 pos 读取一个 Python 字符串字面量，返回内容与新位置。
func readPyString(s string, pos int) (string, int) {
	p := &classMetadataParser{src: s, pos: pos}
	v, _ := p.parseString()
	return v, p.pos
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
		n := 0
		for k := 0; k < lenSize; k++ {
			n = n<<8 | int(avcc[i+k])
		}
		i += lenSize
		if n <= 0 || i+n > len(avcc) {
			break
		}
		out = append(out, annexB()...)
		out = append(out, avcc[i:i+n]...)
		i += n
	}
	return out
}

// init 进程启动时预加载推理运行时库路径。
func init() {
	_ = initializeRuntime()
}
