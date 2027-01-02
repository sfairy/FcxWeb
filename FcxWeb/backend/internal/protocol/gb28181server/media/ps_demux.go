// Package media —— FcxWeb 逆向还原（PsDemux.go）。
//
// PS（Program Stream）解封装：解析 pack header / PSM / PES，
// 从 PS 流中还原 H264/H265/AAC ES 帧供上层分发。
package media

import (
	"encoding/binary"
	"sync"
)

// PSFrame 解出的一帧 ES 数据。
type PSFrame struct {
	IsVideo bool
	Codec   byte   // 0x09 H264 / 0x0C H265 / 0x0A AAC ...
	Data    []byte // Annex-B 帧
	PTS     uint32 // 毫秒
}

// FrameSink PS 解出帧的回调。
type FrameSink func(f PSFrame)

// PSDemuxer PS 解封装器（有状态：缓存 pack header、PSM 表与未完成 PES）。
type PSDemuxer struct {
	mu         sync.Mutex
	videoPID   uint16
	audioPID   uint16
	videoCodec byte
	pcmReady   bool

	pesBuf  map[uint16][]byte // 按 PID 缓存 PES 分片
	frames  uint64
	sink    FrameSink
	fragBuf []byte // 跨 chunk 未完成片段
}

// NewPSDemuxer 创建 PS 解封装器，可选 sink 回调收帧。
func NewPSDemuxer(sink FrameSink) *PSDemuxer {
	return &PSDemuxer{pesBuf: map[uint16][]byte{}, sink: sink, videoCodec: 0x09}
}

// nextPSStartCode 查找下一个 3 字节 MPEG start code prefix (00 00 01)。
func nextPSStartCode(payload []byte, from int) int {
	for i := from; i+3 <= len(payload); i++ {
		if payload[i] == 0 && payload[i+1] == 0 && payload[i+2] == 1 {
			return i
		}
	}
	return -1
}

// psSegmentNeed 返回当前起始码段的完整字节数（0 表示需由下一个起始码界定）。
func psSegmentNeed(seg []byte) int {
	if len(seg) < 4 {
		return 4
	}
	switch seg[3] {
	case 0xBA:
		return 14
	case 0xBB, 0xBC:
		if len(seg) < 6 {
			return 6
		}
		return 6 + int(binary.BigEndian.Uint16(seg[4:6]))
	case 0xBD, 0xE0, 0xC0, 0x10:
		if len(seg) < 9 {
			return 9
		}
		declared := int(binary.BigEndian.Uint16(seg[4:6]))
		if declared > 0 {
			return 6 + declared
		}
		return 0
	}
	return 0
}

// Push 输入一段 PS 字节流，按 3 字节起始码切分并分发解析，保留残缺尾段。
func (pSDemuxer *PSDemuxer) Push(payloadBytes []byte) {
	pSDemuxer.mu.Lock()
	defer pSDemuxer.mu.Unlock()
	buf := make([]byte, 0, len(pSDemuxer.fragBuf)+len(payloadBytes))
	buf = append(buf, pSDemuxer.fragBuf...)
	buf = append(buf, payloadBytes...)
	pSDemuxer.fragBuf = nil
	if len(buf) < 4 {
		pSDemuxer.fragBuf = append(pSDemuxer.fragBuf, buf...)
		return
	}
	first := nextPSStartCode(buf, 0)
	if first < 0 {
		// 无起始码：最多保留末尾 2 字节，防止跨包前缀被截断
		if len(buf) > 2 {
			buf = buf[len(buf)-2:]
		}
		pSDemuxer.fragBuf = append(pSDemuxer.fragBuf, buf...)
		return
	}
	pos := first
	for pos >= 0 && pos < len(buf) {
		need := psSegmentNeed(buf[pos:])
		if need > 0 {
			if pos+need > len(buf) {
				// 当前段不完整，等待后续字节
				pSDemuxer.fragBuf = append(pSDemuxer.fragBuf, buf[pos:]...)
				return
			}
			pSDemuxer.parseSegmentLocked(buf[pos : pos+need])
			pos += need
			// 跳到下一个起始码（跳过段间可选填充/空隙）
			next := nextPSStartCode(buf, pos)
			if next < 0 {
				pSDemuxer.fragBuf = append(pSDemuxer.fragBuf, buf[pos:]...)
				return
			}
			pos = next
			continue
		}
		// 未知长度段：由下一个起始码（或流结束）界定
		next := nextPSStartCode(buf, pos+3)
		if next < 0 {
			pSDemuxer.fragBuf = append(pSDemuxer.fragBuf, buf[pos:]...)
			return
		}
		pSDemuxer.parseSegmentLocked(buf[pos:next])
		pos = next
	}
}

// parseSegmentLocked 解析单个 PS 段（pack header / system / PSM / PES）。
func (pSDemuxer *PSDemuxer) parseSegmentLocked(seg []byte) {
	if len(seg) < 4 || seg[0] != 0 || seg[1] != 0 || seg[2] != 1 {
		return
	}
	switch seg[3] {
	case 0xBA, 0xB9, 0xBB: // pack header / end code / system header
		return
	case 0xBC: // PSM
		if len(seg) > 6 {
			pSDemuxer.parsePSM(seg[6:])
		}
		return
	case 0xE0: // video PES
		pSDemuxer.handlePESLocked(seg[3], seg, true)
	case 0xC0, 0xBD, 0x10: // audio PES / 私有音频
		pSDemuxer.handlePESLocked(seg[3], seg, false)
	}
}

// parsePSM 解析 PSM section，登记 video/audio PID 及 stream_type。
func (pSDemuxer *PSDemuxer) parsePSM(sec []byte) {
	if len(sec) < 6 || sec[0]&0x80 == 0 {
		return
	}
	progInfoLen := int(binary.BigEndian.Uint16(sec[2:4]))
	esMapLen := int(binary.BigEndian.Uint16(sec[4:6]))
	start := 6 + progInfoLen
	if start < 0 || start > len(sec) {
		return
	}
	end := start + esMapLen
	if end > len(sec) {
		end = len(sec)
	}
	pos := start
	for pos+4 <= end {
		st := sec[pos]
		esID := uint16(sec[pos+1])
		descLen := int(binary.BigEndian.Uint16(sec[pos+2:pos+4]) & 0x0FFF)
		pos += 4 + descLen
		switch st {
		case 0x1B:
			pSDemuxer.videoPID = esID
			pSDemuxer.videoCodec = 0x09
			pSDemuxer.pcmReady = true
		case 0x24: // HEVC
			pSDemuxer.videoPID = esID
			pSDemuxer.videoCodec = 0x0C
			pSDemuxer.pcmReady = true
		case 0x03, 0x04, 0x0F, 0x11: // audio
			pSDemuxer.audioPID = esID
			pSDemuxer.pcmReady = true
		}
	}
}

// handlePESLocked 将 PES 段 payload 转为 ES 帧推送 sink。
func (pSDemuxer *PSDemuxer) handlePESLocked(streamID byte, seg []byte, isVideo bool) {
	if len(seg) < 9 {
		return
	}
	payloadStart := 9 + int(seg[8]) // PES_header_data_length
	if payloadStart >= len(seg) {
		return
	}
	payloadEnd := len(seg)
	if declared := int(binary.BigEndian.Uint16(seg[4:6])); declared > 0 && 6+declared < payloadEnd {
		payloadEnd = 6 + declared
	}
	if payloadEnd <= payloadStart {
		return
	}
	payload := seg[payloadStart:payloadEnd]
	pts, _ := parsePTS(seg)
	codec := byte(0x0A) // audio 默认 AAC
	if isVideo {
		codec = pSDemuxer.videoCodec
		if codec == 0 {
			codec = 0x09
		}
	}
	if pSDemuxer.sink != nil {
		cloned := append([]byte(nil), payload...)
		pSDemuxer.sink(PSFrame{IsVideo: isVideo, Codec: codec, Data: cloned, PTS: pts})
		pSDemuxer.frames++
	}
}

// parsePES 解析 PES 包体（不含起始码段头），返回 stream 类型、PTS（ms）与 payload。
func (pSDemuxer *PSDemuxer) parsePES(seg []byte) (isVideo bool, pts uint32, payload []byte, operationOK bool) {
	if len(seg) < 9 || seg[0] != 0x00 || seg[1] != 0x00 || seg[2] != 0x01 {
		return false, 0, nil, false
	}
	isVideo = seg[3] == 0xE0
	pts, _ = parsePTS(seg)
	start := 9 + int(seg[8])
	if start >= len(seg) {
		return isVideo, pts, nil, false
	}
	end := len(seg)
	if declared := int(binary.BigEndian.Uint16(seg[4:6])); declared > 0 && 6+declared < end {
		end = 6 + declared
	}
	if end <= start {
		return isVideo, pts, nil, false
	}
	return isVideo, pts, seg[start:end], true
}

// Stats 返回已解帧数。
func (pSDemuxer *PSDemuxer) Stats() uint64 {
	pSDemuxer.mu.Lock()
	defer pSDemuxer.mu.Unlock()
	return pSDemuxer.frames
}

// psHeaderLength 返回 PS/PES 头总长度（起始码 4 + 固定段长 + PES header data）。
func psHeaderLength(seg []byte) int {
	if len(seg) < 9 {
		return -1
	}
	return 9 + int(seg[8])
}
