// Package media —— ISMServer 逆向还原（Flv.go）。
//
// FLV 封装：将 GB28181 摄像头推送的 PS/RTP 负载解出的 ES 帧（Annex-B H264/H265、
// AAC/G711 裸流）重新打成 FLV Tag，用于 HTTP-FLV / WebSocket-FLV 分发。
package media

import (
	"encoding/binary"
	"fmt"
	"io"
	"sync"
)

const (
	flvSig0Value = 'F'
	flvSig1Value = 'L'
	flvSig2Value = 'V'
	flvVer       = 1
	flvFlagsA    = 0x01 // audio
	flvFlagsV    = 0x04 // video

	flvTagAudio = 8
	flvTagVideo = 9
)

// FLVWriter 将 ES 帧写入 io.Writer 并封装 FLV 容器。
type FLVWriter struct {
	mu           sync.Mutex
	widthValue   io.Writer
	header       []byte
	headerDone   bool
	enhancedAAC  bool
	enhancedHEVC bool
	err          error
	bytes        uint64
	frames       uint64
}

// NewFLVWriter 创建 FLV 封装器（写入时自动带 FLV header 与 PreviousTagSize0）。
func NewFLVWriter(writer io.Writer) *FLVWriter {
	hdr := []byte{flvSig0Value, flvSig1Value, flvSig2Value, flvVer, flvFlagsA | flvFlagsV, 0, 0, 0, 9}
	return &FLVWriter{widthValue: writer, header: hdr}
}

// WriteHeader 写入 FLV 文件头，幂等。
func (fw *FLVWriter) WriteHeader() error {
	fw.mu.Lock()
	defer fw.mu.Unlock()
	return fw.writeHeaderLocked()
}

func (fw *FLVWriter) writeHeaderLocked() error {
	if fw.err != nil {
		return fw.err
	}
	if fw.headerDone {
		return nil
	}
	if _, err := fw.widthValue.Write(fw.header); err != nil {
		fw.err = err
		return err
	}
	fw.headerDone = true
	fw.bytes += uint64(len(fw.header))
	return nil
}

// SetEnhanced 记录 enhanced-RTMP 音视频编码标志（AAC/HEVC），
// 影响后续 VideoTag 的 ExVideoTagHeader 与 codec id 选择。
func (fw *FLVWriter) SetEnhanced(aac, hevc bool) {
	fw.mu.Lock()
	defer fw.mu.Unlock()
	fw.enhancedAAC = aac
	fw.enhancedHEVC = hevc
}

// WriteFrame 写入一帧 ES 数据。isVideo 区分音频/视频 tag，codec 为
// ES codec id（0x09=H264、0x0C=H265、0x0A=AAC、0x87=G711A...），tsMs 毫秒时间戳。
func (fw *FLVWriter) WriteFrame(isVideo bool, codec byte, payloadBuffer []byte, tsMs uint32) error {
	fw.mu.Lock()
	defer fw.mu.Unlock()
	if fw.err != nil {
		return fw.err
	}
	if err := fw.writeHeaderLocked(); err != nil {
		return err
	}
	if isVideo {
		return fw.writeVideoLocked(codec, payloadBuffer, tsMs)
	}
	return fw.writeAudioLocked(codec, payloadBuffer)
}

// writeTag 组装并写出一个 FLV tag（tag header + body + PreviousTagSize）。
func (fw *FLVWriter) writeTag(tagType byte, ts uint32, body []byte) error {
	size := len(body)
	tag := make([]byte, 11+size+4)
	tag[0] = tagType
	tag[1] = byte(size >> 16)
	tag[2] = byte(size >> 8)
	tag[3] = byte(size)
	tag[4] = byte(ts >> 16)
	tag[5] = byte(ts >> 8)
	tag[6] = byte(ts)
	tag[7] = byte(ts >> 24) // timestamp extended
	// [8:11] StreamID = 0
	copy(tag[11:], body)
	binary.BigEndian.PutUint32(tag[11+size:], uint32(11+size))
	if _, err := fw.widthValue.Write(tag); err != nil {
		fw.err = err
		return err
	}
	fw.bytes += uint64(len(tag))
	fw.frames++
	return nil
}

// writeVideoLocked 写视频 tag：H264 使用 AVC sequence header（SPS/PPS），
// H265 使用 FLV 扩展（enhanced-RTMP codec id 12/HEVCDecoderConfigurationRecord）。
func (fw *FLVWriter) writeVideoLocked(codec byte, payloadBuffer []byte, tsMs uint32) error {
	var seq []byte
	var err error
	switch codec {
	case 0x09, 0x0C:
		seq, err = buildAVCSequence(payloadBuffer)
	default:
		return fmt.Errorf("media: unsupported video codec 0x%02x", codec)
	}
	if err != nil {
		return err
	}
	body := make([]byte, 0, len(seq)+5)
	body = append(body, 0x17) // keyframe(1)<<4 | AVC(7)
	body = append(body, seq...)
	body = append(body, 0x00, 0x00, 0x00) // CTAS composition time = 0
	return fw.writeTag(flvTagVideo, tsMs, body)
}

// writeAudioLocked 写音频 tag：AAC raw 或 G711 透传。
func (fw *FLVWriter) writeAudioLocked(codec byte, payloadBuffer []byte) error {
	body := make([]byte, 0, len(payloadBuffer)+2)
	switch codec {
	case 0x0A: // AAC raw
		body = append(body, 0xAF, 0x01) // soundFormat=10 AAC
	default:
		body = append(body, 0x87, 0x01) // soundFormat=8 pcmAlaw 透传
	}
	body = append(body, payloadBuffer...)
	return fw.writeTag(flvTagAudio, 0, body)
}

// writeVideo 写视频 tag（导出包装，供外部复用）。
func (fw *FLVWriter) writeVideo(codec byte, payloadBuffer []byte, tsMs uint32) error {
	fw.mu.Lock()
	defer fw.mu.Unlock()
	if err := fw.writeHeaderLocked(); err != nil {
		return err
	}
	return fw.writeVideoLocked(codec, payloadBuffer, tsMs)
}

// buildAVCSequence 将 Annex-B IDR 帧转换成 AVCDecoderConfigurationRecord (SPS/PPS)。
func buildAVCSequence(annexb []byte) ([]byte, error) {
	nalus := splitAnnexB(annexb)
	var sps, pps []byte
	for _, sequenceValue := range nalus {
		if len(sequenceValue) < 2 {
			continue
		}
		switch sequenceValue[0] & 0x1F {
		case 7:
			sps = sequenceValue
		case 8:
			pps = sequenceValue
		}
	}
	if sps == nil || pps == nil {
		return nil, fmt.Errorf("media: AVC sequence requires SPS+PPS")
	}
	out := make([]byte, 0, 9+len(sps)+len(pps))
	out = append(out, 0x01, sps[1], sps[2], sps[3], 0xFF, 0xE1)
	out = binary.BigEndian.AppendUint16(out, uint16(len(sps)))
	out = append(out, sps...)
	out = append(out, 0x01)
	out = binary.BigEndian.AppendUint16(out, uint16(len(pps)))
	out = append(out, pps...)
	return out, nil
}

// buildHEVCSequence 将 Annex-B HEVC 帧转换成 HEVCDecoderConfigurationRecord。
func buildHEVCSequence(annexb []byte) ([]byte, error) {
	nalus := splitAnnexB(annexb)
	var vps, sps, pps []byte
	for _, sequenceValue := range nalus {
		if len(sequenceValue) < 2 {
			continue
		}
		switch (sequenceValue[0] >> 1) & 0x3F {
		case 32:
			vps = sequenceValue
		case 33:
			sps = sequenceValue
		case 34:
			pps = sequenceValue
		}
	}
	if vps == nil || sps == nil || pps == nil {
		return nil, fmt.Errorf("media: HEVC sequence requires VPS+SPS+PPS")
	}
	type cfg struct {
		cfgValue    byte
		numberValue []byte
	}
	cfgList := []cfg{{32, vps}, {33, sps}, {34, pps}}
	out := make([]byte, 0, 22+len(vps)+len(sps)+len(pps))
	out = append(out, 0x01)
	out = append(out, vps[1], vps[2])
	out = append(out, 0x00, 0x00, 0x00)
	out = append(out, 0xF0, 0x00, 0x12, 0x10)
	out = append(out, 0x00)
	out = append(out, 0xFC)
	out = append(out, 0x00, 0x00)
	out = append(out, 0x0F, 0x03, 0xC0, 0x3C, 0xF0)
	out = append(out, byte(len(cfgList)))
	for _, it := range cfgList {
		out = append(out, it.cfgValue, 0x01)
		out = binary.BigEndian.AppendUint16(out, uint16(len(it.numberValue)))
		out = append(out, it.numberValue...)
	}
	return out, nil
}

// splitAnnexB 按 00 00 01 / 00 00 00 01 起始码切分 Annex-B 流为 NALU 列表。
func splitAnnexB(payloadBuffer []byte) [][]byte {
	var out [][]byte
	i := 0
	start := -1
	for i < len(payloadBuffer) {
		annexValue, ok := findStartCode(payloadBuffer[i:])
		if !ok {
			break
		}
		if start >= 0 {
			out = append(out, payloadBuffer[start:i])
		}
		i += annexValue
		start = i
	}
	if start >= 0 && start < len(payloadBuffer) {
		out = append(out, payloadBuffer[start:])
	}
	return out
}

// findStartCode 返回 data 开头起始码长度（3 或 4），找不到返回 false。
func findStartCode(payloadBuffer []byte) (int, bool) {
	if len(payloadBuffer) >= 4 && payloadBuffer[0] == 0 && payloadBuffer[1] == 0 && payloadBuffer[2] == 0 && payloadBuffer[3] == 1 {
		return 4, true
	}
	if len(payloadBuffer) >= 3 && payloadBuffer[0] == 0 && payloadBuffer[1] == 0 && payloadBuffer[2] == 1 {
		return 3, true
	}
	return 0, false
}

// isKeyFrame 判断 H264/H265 Annex-B 帧是否包含 IDR/IRAP（关键帧）。
func isKeyFrame(payloadBuffer []byte) bool {
	for _, frameValue := range splitAnnexB(payloadBuffer) {
		if len(frameValue) < 2 {
			continue
		}
		if frameValue[0]&0x1F == 5 { // H264 IDR
			return true
		}
		currentFrameValue := (frameValue[0] >> 1) & 0x3F // H265
		if (currentFrameValue >= 16 && currentFrameValue <= 21) || currentFrameValue == 32 {
			return true
		}
	}
	return false
}

// isAudioCodec 判断 codec id 是否属于音频编码（AAC/G711 等）。
func isAudioCodec(codec byte) bool {
	switch codec {
	case 0x07, 0x08, 0x0A, 0x0B, 0x71, 0x70, 0x90, 0x91, 0xAE, 0xC0, 0xFF:
		return true
	}
	return false
}

// parsePTS 从 PES 头解析 PTS（33bit, 90kHz 时钟），返回毫秒。
func parsePTS(pes []byte) (uint32, bool) {
	if len(pes) < 14 || pes[0] != 0x00 || pes[1] != 0x00 || pes[2] != 0x01 {
		return 0, false
	}
	if pes[7]&0xC0 != 0x80 { // PTS_DTS_flags=10
		return 0, false
	}
	ts := uint32(pes[9]&0x0E) >> 1
	ts = ts<<8 | uint32(pes[10])
	ts = ts<<8 | uint32(pes[11])
	ts = ts<<8 | uint32(pes[12])
	ts = ts<<3 | uint32(pes[13])>>5
	return ts / 90, true
}
