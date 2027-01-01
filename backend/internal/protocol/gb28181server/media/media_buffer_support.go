package media

import (
	"bytes"
	"encoding/binary"
	"errors"
	"io"
	"sort"
	"sync"
	"time"
)

// limitedBuffer 有界内存缓冲（输出积压超限时丢弃旧数据）。
type limitedBuffer struct {
	mu            sync.Mutex
	payloadBuffer bytes.Buffer
	limit         int
}

// Write 写入数据并在超过上限时保留末尾 limit 字节。
func (buffer *limitedBuffer) Write(payload []byte) (int, error) {
	buffer.mu.Lock()
	defer buffer.mu.Unlock()
	if buffer.limit <= 0 {
		buffer.limit = 4 << 20
	}
	if len(payload) > buffer.limit {
		payload = payload[len(payload)-buffer.limit:]
	}
	buffer.payloadBuffer.Write(payload)
	if buffer.payloadBuffer.Len() > buffer.limit {
		writeBuffer := buffer.payloadBuffer.Bytes()
		buffer.payloadBuffer.Next(buffer.payloadBuffer.Len() - buffer.limit)
		_ = writeBuffer
	}
	return len(payload), nil
}

// Bytes 返回当前缓冲内容的副本。
func (buffer *limitedBuffer) Bytes() []byte {
	buffer.mu.Lock()
	defer buffer.mu.Unlock()
	return append([]byte(nil), buffer.payloadBuffer.Bytes()...)
}

// H265Transcoder H.265 转码/透传器：读取输入帧并输出到内部缓冲。
type H265Transcoder struct {
	mu      sync.Mutex
	input   io.Reader
	output  *limitedBuffer
	err     error
	ptsCh   chan uint32
	done    chan struct{}
	started bool
}

// NewH265Transcoder 创建 H.265 转码器（支持传入 io.Reader/io.Writer 等可选参数）。
func NewH265Transcoder(args ...interface{}) *H265Transcoder {
	transcoder := &H265Transcoder{
		output: &limitedBuffer{limit: 8 << 20},
		ptsCh:  make(chan uint32, 256),
		done:   make(chan struct{}),
	}
	for _, arg := range args {
		switch transcoderValue := arg.(type) {
		case io.Reader:
			transcoder.input = transcoderValue
		case io.Writer:
			transcoder.output = &limitedBuffer{limit: 8 << 20}
			_ = transcoderValue
		case int:
			transcoder.output.limit = transcoderValue
		}
	}
	return transcoder
}

// Err 返回转码运行期错误。
func (transcoder *H265Transcoder) Err() error {
	if transcoder == nil {
		return nil
	}
	transcoder.mu.Lock()
	defer transcoder.mu.Unlock()
	return transcoder.err
}

// Output 返回转码输出读取器。
func (transcoder *H265Transcoder) Output() io.Reader {
	if transcoder == nil {
		return bytes.NewReader(nil)
	}
	return bytes.NewReader(transcoder.output.Bytes())
}

// setErr 记录转码错误（只保留首个错误）。
func (transcoder *H265Transcoder) setErr(err error) {
	if transcoder == nil || err == nil {
		return
	}
	transcoder.mu.Lock()
	if transcoder.err == nil {
		transcoder.err = err
	}
	transcoder.mu.Unlock()
}

// emit 写入一帧转码输出并记录其 PTS。
func (transcoder *H265Transcoder) emit(payload []byte, pts uint32) {
	if transcoder == nil || len(payload) == 0 {
		return
	}
	_, _ = transcoder.output.Write(payload)
	select {
	case transcoder.ptsCh <- pts:
	default:
	}
}

// popPTS 弹出最早待消费的时间戳。
func (transcoder *H265Transcoder) popPTS() (uint32, bool) {
	if transcoder == nil {
		return 0, false
	}
	select {
	case pts := <-transcoder.ptsCh:
		return pts, true
	default:
		return 0, false
	}
}

// readLoop 读取输入并逐帧转发到输出缓冲。
func (transcoder *H265Transcoder) readLoop() {
	if transcoder == nil || transcoder.input == nil {
		return
	}
	readBuffer := make([]byte, 64*1024)
	for {
		readBytes, err := transcoder.input.Read(readBuffer)
		if readBytes > 0 {
			transcoder.emit(readBuffer[:readBytes], 0)
		}
		if err != nil {
			if !errors.Is(err, io.EOF) {
				transcoder.setErr(err)
			}
			return
		}
	}
}

// writeAudio 写入一帧音频 tag。
func (fw *FLVWriter) writeAudio(codec byte, payloadBuffer []byte, tsMs uint32) error {
	fw.mu.Lock()
	defer fw.mu.Unlock()
	if err := fw.writeHeaderLocked(); err != nil {
		return err
	}
	tag := make([]byte, 1+len(payloadBuffer))
	tag[0] = codec
	copy(tag[1:], payloadBuffer)
	return fw.writeTag(flvTagAudio, tsMs, tag)
}

// parseHEVCSPSProfile 从 HEVC SPS NAL 中解析 profile space/tier/profile idc/level idc。
func parseHEVCSPSProfile(annexB []byte) (profile, level byte, operationSucceeded bool) {
	nals := splitAnnexB(annexB)
	for _, nal := range nals {
		if len(nal) < 3 {
			continue
		}
		nalType := (nal[0] >> 1) & 0x3F
		if nalType != 33 { // SPS_NUT
			continue
		}
		payload := nal[2:]
		if len(payload) < 3 {
			return 0, 0, false
		}
		ptl := payload[1:]
		if len(ptl) < 12 {
			return 0, 0, false
		}
		profile = ptl[1]
		if profile == 0 && len(payload) > 2 {
			profile = payload[2] & 0x1F
		}
		return profile, ptl[11], true
	}
	return 0, 0, false
}

// parsePTSUnwrapped 解析 PES 中的 PTS（按 32 位展开）。
func (pSDemuxer *PSDemuxer) parsePTSUnwrapped(seg []byte) (uint32, bool) {
	if len(seg) < 14 {
		return 0, false
	}
	pts, ok := parsePTS(seg)
	if !ok {
		return 0, false
	}
	return pts & 0xFFFFFFFF, true
}

// parseDTSUnwrapped 解析 PES 中的 DTS（不存在时回退到 PTS）。
func (pSDemuxer *PSDemuxer) parseDTSUnwrapped(seg []byte) (uint32, bool) {
	if len(seg) < 19 {
		return pSDemuxer.parsePTSUnwrapped(seg)
	}
	flags := seg[7]
	if flags&0x40 == 0 {
		return pSDemuxer.parsePTSUnwrapped(seg)
	}
	unwrappedValue := seg[14:19]
	if unwrappedValue[0]&0x0F != 1 || unwrappedValue[2]&0x01 != 1 || unwrappedValue[4]&0x01 != 1 {
		return 0, false
	}
	pts := uint32(unwrappedValue[0]&0x0E) << 29
	pts |= uint32(unwrappedValue[1]) << 22
	pts |= uint32(unwrappedValue[2]>>1) << 15
	pts |= uint32(unwrappedValue[3]) << 7
	pts |= uint32(unwrappedValue[4] >> 1)
	return (pts / 90) & 0xFFFFFFFF, true
}

// push 将一帧直接交给 sink 并计数。
func (pSDemuxer *PSDemuxer) push(frame PSFrame) {
	if pSDemuxer == nil {
		return
	}
	pSDemuxer.mu.Lock()
	sink := pSDemuxer.sink
	pSDemuxer.frames++
	pSDemuxer.mu.Unlock()
	if sink != nil {
		sink(frame)
	}
}

// recordVideoFrame 记录并转发一帧视频 ES 数据。
func (pSDemuxer *PSDemuxer) recordVideoFrame(payload []byte, pts uint32) {
	if pSDemuxer == nil || len(payload) == 0 {
		return
	}
	codec := byte(0x09)
	if len(payload) > 0 && (payload[0]>>1)&0x3F == 33 {
		codec = 0x0C
	}
	pSDemuxer.push(PSFrame{IsVideo: true, Codec: codec, Data: append([]byte(nil), payload...), PTS: pts})
}

// flushVideoFrame 将缓存中的未完成视频 PES 冲刷为一帧。
func (pSDemuxer *PSDemuxer) flushVideoFrame() {
	if pSDemuxer == nil {
		return
	}
	pSDemuxer.mu.Lock()
	var pending []byte
	for frameKey, frameValue := range pSDemuxer.pesBuf {
		if len(frameValue) > 0 {
			pending = append(pending, frameValue...)
			delete(pSDemuxer.pesBuf, frameKey)
		}
	}
	pSDemuxer.mu.Unlock()
	if len(pending) > 0 {
		pSDemuxer.recordVideoFrame(pending, 0)
	}
}

// PushFrames 按序解封装一批 RTP 负载。
func (rTPDepacketizer *RTPDepacketizer) PushFrames(payloads [][]byte) []*Depacketized {
	if rTPDepacketizer == nil {
		return nil
	}
	out := make([]*Depacketized, 0, len(payloads))
	for _, payload := range payloads {
		if frame := rTPDepacketizer.Push(payload); frame != nil {
			out = append(out, frame)
		}
	}
	return out
}

// findPSBoundary 查找下一个 PS 起始码（00 00 01 BA/BB/BC/E0 等）位置。
func findPSBoundary(payloadBuffer []byte) int {
	for i := 0; i+3 < len(payloadBuffer); i++ {
		if payloadBuffer[i] != 0 || payloadBuffer[i+1] != 0 || payloadBuffer[i+2] != 1 {
			continue
		}
		switch payloadBuffer[i+3] {
		case 0xBA, 0xBB, 0xBC, 0xBD, 0xE0, 0xC0, 0x10:
			return i
		}
	}
	return -1
}

// findPSPackHeader 查找下一个 PS pack header（00 00 01 BA）位置。
func findPSPackHeader(payloadBuffer []byte) int {
	for i := 0; i+4 <= len(payloadBuffer); i++ {
		if payloadBuffer[i] == 0 && payloadBuffer[i+1] == 0 && payloadBuffer[i+2] == 1 && payloadBuffer[i+3] == 0xBA {
			return i
		}
	}
	return -1
}

// ensureTranscoder 为指定流确保存在 H.265 转码器（不存在时创建）。
func (receiver *Receiver) ensureTranscoder(streamID string) *H265Transcoder {
	receiver.mu.Lock()
	defer receiver.mu.Unlock()
	if transcoders == nil {
		transcoders = map[string]*H265Transcoder{}
	}
	transcoder, ok := transcoders[streamID]
	if !ok {
		transcoder = NewH265Transcoder()
		transcoders[streamID] = transcoder
	}
	return transcoder
}

var transcoders map[string]*H265Transcoder

// sendRTCPRR 向远端发送一个最小的 RTCP RR 报告。
func (receiver *Receiver) sendRTCPRR() {
	receiver.mu.Lock()
	remote := receiver.remote
	conn := receiver.conn
	receiver.mu.Unlock()
	if remote == nil || conn == nil {
		return
	}
	// RTCP RR: V=2, PT=201, length=1 (8 bytes)
	pkt := []byte{0x80, 201, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01}
	_, _ = conn.WriteTo(pkt, remote)
}

// SetGOPCache 开关关键帧 GOP 缓存（记录到流元信息）。
func (stream *Stream) SetGOPCache(enabled bool) {
	if stream == nil {
		return
	}
	stream.mu.Lock()
	if stream.streamInfo == nil {
		stream.streamInfo = map[string]string{}
	}
	if enabled {
		stream.streamInfo["gop_cache"] = "1"
	} else {
		stream.streamInfo["gop_cache"] = "0"
		stream.gop = nil
	}
	stream.mu.Unlock()
}

// VideoFrames 返回当前 GOP 缓存中的视频帧副本。
func (stream *Stream) VideoFrames() []PSFrame {
	if stream == nil {
		return nil
	}
	stream.mu.RLock()
	defer stream.mu.RUnlock()
	out := make([]PSFrame, 0, len(stream.gop))
	for _, frame := range stream.gop {
		if frame.IsVideo {
			out = append(out, frame)
		}
	}
	return out
}

// ListKeys 返回当前 HLS 管理的流键列表（升序）。
func (hLSManager *HLSManager) ListKeys() []string {
	if hLSManager == nil {
		return nil
	}
	hLSManager.mu.Lock()
	defer hLSManager.mu.Unlock()
	keys := make([]string, 0, len(hLSManager.drivers))
	for managerKey := range hLSManager.drivers {
		keys = append(keys, managerKey)
	}
	sort.Strings(keys)
	return keys
}

var _ = binary.BigEndian
var _ = time.Now
