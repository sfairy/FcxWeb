// Package media —— ISMServer 逆向还原（PsDemux.go）。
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
	mu       sync.Mutex
	videoPID uint16
	audioPID uint16
	pcmReady bool

	pesBuf  map[uint16][]byte // 按 PID 缓存 PES 分片
	frames  uint64
	sink    FrameSink
	fragBuf []byte // 跨 chunk 剩余数据
}

// NewPSDemuxer 创建 PS 解封装器，可选 sink 回调收帧。
func NewPSDemuxer(sink FrameSink) *PSDemuxer {
	return &PSDemuxer{pesBuf: map[uint16][]byte{}, sink: sink}
}

// Push 输入一段 PS 字节流，内部按 0x000001xxx 起始码切分并分发解析。
func (pSDemuxer *PSDemuxer) Push(payloadBuffer []byte) {
	pSDemuxer.mu.Lock()
	defer pSDemuxer.mu.Unlock()
	payloadBuffer = append(pSDemuxer.fragBuf, payloadBuffer...)
	pSDemuxer.fragBuf = pSDemuxer.fragBuf[:0]
	i := 0
	for i < len(payloadBuffer) {
		// 查找下一个起始码
		pushIndex := -1
		for pushValue := i; pushValue+3 <= len(payloadBuffer); pushValue++ {
			if payloadBuffer[pushValue] == 0 && payloadBuffer[pushValue+1] == 0 && payloadBuffer[pushValue+2] == 0 && payloadBuffer[pushValue+3] == 1 {
				pushIndex = pushValue
				break
			}
		}
		if pushIndex < 0 {
			break
		}
		if pushIndex > i {
			// 前一段无主数据丢弃（PS 起始码对齐段）
		}
		// 找到下一个起始码界定本段
		end := len(payloadBuffer)
		for currentPushValue := pushIndex + 4; currentPushValue+3 <= len(payloadBuffer); currentPushValue++ {
			if payloadBuffer[currentPushValue] == 0 && payloadBuffer[currentPushValue+1] == 0 && payloadBuffer[currentPushValue+2] == 0 && payloadBuffer[currentPushValue+3] == 1 {
				end = currentPushValue
				break
			}
		}
		seg := payloadBuffer[pushIndex:end]
		pSDemuxer.parseSegmentLocked(seg)
		i = end
	}
	if i < len(payloadBuffer) {
		// 保留尾部残缺片段
		pSDemuxer.fragBuf = append(pSDemuxer.fragBuf, payloadBuffer[i:]...)
	}
}

// parseSegmentLocked 解析单个 PS 段（pack header / system / PSM / PES）。
func (pSDemuxer *PSDemuxer) parseSegmentLocked(seg []byte) {
	if len(seg) < 4 {
		return
	}
	switch seg[3] {
	case 0xBA, 0xB9: // pack header / system header
		return
	case 0xBB: // system header：内含 PSM
		if len(seg) > 6 {
			pSDemuxer.parsePSM(seg[12:])
		}
		return
	case 0xBC: // PSM PES
		pSDemuxer.parsePSM(seg[9:])
		return
	case 0xBD: // program stream map (旧 stream_id)
		pSDemuxer.parsePSM(seg[9:])
		return
	case 0xE0: // video PES
		pSDemuxer.handlePESLocked(0, seg, true)
	case 0xC0, 0x10: // audio PES / 私有音频
		pSDemuxer.handlePESLocked(0, seg, false)
	}
}

// parsePSM 解析 PSM section，登记 video/audio PID 及 stream_type。
func (pSDemuxer *PSDemuxer) parsePSM(sec []byte) {
	if len(sec) < 7 || sec[0] != 0xE2 {
		return
	}
	secLen := int(binary.BigEndian.Uint16(sec[1:3]) & 0x3FF)
	if len(sec) < 3+secLen {
		return
	}
	// 跳过 current_next + section_length 后的节目流信息
	number := 8
	streamMap := sec[number:]
	for len(streamMap) >= 4 {
		st := streamMap[0]
		pid := uint16(streamMap[1])<<8 | uint16(streamMap[2])
		descLen := int(streamMap[3] & 0x0F)
		streamMap = streamMap[4+descLen:]
		switch st {
		case 0x1B, 0x24: // H264 / H265（HEVC 常见用 0x24 私用）
			pSDemuxer.videoPID = pid
			pSDemuxer.pcmReady = true
		case 0x03, 0x04, 0x0F, 0x11: // audio
			pSDemuxer.audioPID = pid
			pSDemuxer.pcmReady = true
		}
		if len(streamMap) < 2 {
			break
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
	payload := seg[payloadStart:]
	pts, _ := parsePTS(seg)
	if pSDemuxer.sink != nil {
		pSDemuxer.sink(PSFrame{IsVideo: isVideo, Codec: 0x09, Data: payload, PTS: pts})
		pSDemuxer.frames++
	}
}

// parsePES 解析 PES 包体（不含起始码段头），返回 stream 类型、PTS（ms）与 payload。
func (pSDemuxer *PSDemuxer) parsePES(seg []byte) (isVideo bool, pts uint32, payload []byte, operationSucceeded bool) {
	if len(seg) < 9 || seg[0] != 0x00 || seg[1] != 0x00 || seg[2] != 0x01 {
		return false, 0, nil, false
	}
	isVideo = seg[3] >= 0xBD && seg[3] <= 0xFF || seg[3] == 0xE0
	pts, _ = parsePTS(seg)
	start := 9 + int(seg[8])
	if start >= len(seg) {
		return isVideo, pts, nil, false
	}
	return isVideo, pts, seg[start:], true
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
