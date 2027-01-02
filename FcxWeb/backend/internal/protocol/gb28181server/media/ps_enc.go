// Package media —— FcxWeb 逆向还原（PsEnc.go）。
//
// MPEG-2 PS（Program Stream）封装：将 ES 帧打包为 GB28181 摄像头侧
// 常见的 PS 结构（pack header / PSM / PES），供 PS 转发与 TS 复用使用。
// 含 MPEG-2 CRC32 与位写工具。
package media

import "encoding/binary"

// encPSBits 位写缓冲。
type encPSBits struct {
	payloadBytes []byte
	cur          byte
	numberValue  int // 已写入 bit 数（0..8）
}

// encPSBitsInit 初始化位写缓冲。
func encPSBitsInit(encPSBits2Value *encPSBits) {
	encPSBits2Value.payloadBytes = encPSBits2Value.payloadBytes[:0]
	encPSBits2Value.cur = 0
	encPSBits2Value.numberValue = 0
}

// encPSBitsWrite 写入 nbit 位（value 低 nbit 有效），跨字节自动进位。
func encPSBitsWrite(encPSBits2Value *encPSBits, numberValue uint32, nbit int) {
	for i := nbit - 1; i >= 0; i-- {
		encPSBits2Value.cur = encPSBits2Value.cur<<1 | byte((numberValue>>uint(i))&1)
		encPSBits2Value.numberValue++
		if encPSBits2Value.numberValue == 8 {
			encPSBits2Value.payloadBytes = append(encPSBits2Value.payloadBytes, encPSBits2Value.cur)
			encPSBits2Value.cur = 0
			encPSBits2Value.numberValue = 0
		}
	}
}

// flush 内部：将残余 bit 补零对齐到字节边界。
func (encPSBits2Value *encPSBits) flush() {
	if encPSBits2Value.numberValue > 0 {
		encPSBits2Value.payloadBytes = append(encPSBits2Value.payloadBytes, encPSBits2Value.cur<<(8-encPSBits2Value.numberValue))
		encPSBits2Value.cur, encPSBits2Value.numberValue = 0, 0
	}
}

// encPSMPEGCRC32 计算 MPEG-2 CRC32（多项式 0x04C11DB7，初始 0xFFFFFFFF，无反射、无异或输出）。
func encPSMPEGCRC32(payloadBytes []byte) uint32 {
	crc := uint32(0xFFFFFFFF)
	for _, rawFieldValue := range payloadBytes {
		crc ^= uint32(rawFieldValue) << 24
		for i := 0; i < 8; i++ {
			if crc&0x80000000 != 0 {
				crc = crc<<1 ^ 0x04C11DB7
			} else {
				crc <<= 1
			}
		}
	}
	return crc
}

// crc32MPEG 兼容别名：MPEG CRC32。
func crc32MPEG(payloadBytes []byte) uint32 { return encPSMPEGCRC32(payloadBytes) }

// encPSPackHeader 构造 MPEG-2 PS pack header（14 字节，含 4 字节起始码）。
func encPSPackHeader(scr uint32) []byte {
	out := []byte{0x00, 0x00, 0x01, 0xBA}
	var bw encPSBits
	encPSBitsInit(&bw)
	encPSBitsWrite(&bw, 0x1, 2)               // '01'
	encPSBitsWrite(&bw, (scr>>30)&0x07, 3)    // SCR[32..30]
	encPSBitsWrite(&bw, 1, 1)                 // marker
	encPSBitsWrite(&bw, (scr>>15)&0x7FFF, 15) // SCR[29..15]
	encPSBitsWrite(&bw, 1, 1)                 // marker
	encPSBitsWrite(&bw, scr&0x7FFF, 15)       // SCR[14..0]
	encPSBitsWrite(&bw, 1, 1)                 // marker
	encPSBitsWrite(&bw, 0, 9)                 // SCR_ext = 0
	encPSBitsWrite(&bw, 1, 1)                 // marker
	encPSBitsWrite(&bw, 0x3FFFF, 22)          // program_mux_rate
	encPSBitsWrite(&bw, 1, 1)                 // marker
	encPSBitsWrite(&bw, 1, 1)                 // marker
	encPSBitsWrite(&bw, 0x1F, 5)              // reserved
	encPSBitsWrite(&bw, 0, 3)                 // pack_stuffing_length = 0
	bw.flush()
	return append(out, bw.payloadBytes...)
}

// encPSPESPacket 封装 PES 包（stream_id + 5 字节 PTS + payload）。
func encPSPESPacket(streamID byte, pts uint32, hasPTS bool, payloadBytes []byte) []byte {
	headerData := make([]byte, 0, 5)
	flags2 := byte(0x00)
	if hasPTS {
		flags2 = 0x80 // PTS_DTS_flags = '10'
		headerData = append(headerData,
			byte(0x21|((pts>>29)&0x0E)),
			byte(pts>>22),
			byte(((pts>>14)&0xFE)|0x01),
			byte(pts>>7),
			byte(((pts<<1)&0xFE)|0x01),
		)
	}
	pesLen := 3 + len(headerData) + len(payloadBytes)
	out := make([]byte, 0, 9+len(headerData)+len(payloadBytes))
	out = append(out, 0x00, 0x00, 0x01, streamID)
	if pesLen > 0xFFFF {
		out = append(out, 0x00, 0x00) // 视频 PES 长度允许为 0（未限定）
	} else {
		out = append(out, byte(pesLen>>8), byte(pesLen))
	}
	out = append(out, 0x80, flags2, byte(len(headerData)))
	out = append(out, headerData...)
	out = append(out, payloadBytes...)
	return out
}

// psStreamEntry PSM 中的 ES 条目。
type psStreamEntry struct {
	streamType byte
	pid        uint16
}

// encPSProgramStreamMap 构造 PSM PES 包（program_stream_map + CRC32，无 PES 可选头）。
func encPSProgramStreamMap(pcrPID uint16, entries ...psStreamEntry) []byte {
	_ = pcrPID
	body := make([]byte, 0, 6+4*len(entries))
	body = append(body, 0xE0)       // current_next_indicator=1, reserved=11, version=0
	body = append(body, 0xFF)       // reserved + marker_bit
	body = append(body, 0x00, 0x00) // program_stream_info_length = 0
	esMapLen := 4 * len(entries)
	body = append(body, byte(esMapLen>>8), byte(esMapLen))
	for _, entry := range entries {
		body = append(body, entry.streamType, byte(entry.pid), 0x00, 0x00)
	}
	body = binary.BigEndian.AppendUint32(body, encPSMPEGCRC32(body))
	out := []byte{0x00, 0x00, 0x01, 0xBC}
	out = append(out, byte(len(body)>>8), byte(len(body)))
	return append(out, body...)
}

// encPSSystemHeader 构造标准 MPEG-2 system header（0x000001BB）。
// 保留原签名用于兼容调用方；psmSection 不嵌入 system header。
func encPSSystemHeader(psmSection []byte) []byte {
	_ = psmSection
	var bw encPSBits
	encPSBitsInit(&bw)
	encPSBitsWrite(&bw, 1, 1)    // marker
	encPSBitsWrite(&bw, 400, 22) // rate_bound
	encPSBitsWrite(&bw, 1, 1)    // marker
	encPSBitsWrite(&bw, 0, 6)    // audio_bound
	encPSBitsWrite(&bw, 0, 1)    // fixed_flag
	encPSBitsWrite(&bw, 0, 1)    // CSPS_flag
	encPSBitsWrite(&bw, 1, 1)    // system_audio_lock_flag
	encPSBitsWrite(&bw, 1, 1)    // system_video_lock_flag
	encPSBitsWrite(&bw, 1, 1)    // marker
	encPSBitsWrite(&bw, 1, 5)    // video_bound
	encPSBitsWrite(&bw, 0, 1)    // packet_rate_restriction_flag
	encPSBitsWrite(&bw, 0x7F, 7) // reserved_bits
	bw.flush()
	content := append([]byte{}, bw.payloadBytes...)
	// stream_id=0xE0(video), '11' scale=0 size_bound=232
	content = append(content, 0xE0, 0xC0, 0xE8)
	out := []byte{0x00, 0x00, 0x01, 0xBB}
	out = append(out, byte(len(content)>>8), byte(len(content)))
	return append(out, content...)
}

// buildPSPacket 将 ES 帧打包成完整 PS 单元：pack header + PSM + 对应 PES。
// pts 单位为毫秒。
func buildPSPacket(frame []byte, pts uint32, isVideo bool, withHeader bool) []byte {
	out := encPSPackHeader(pts * 90)
	streamID := byte(0xE0)
	if !isVideo {
		streamID = 0xC0
	}
	if withHeader {
		out = append(out, encPSSystemHeader(nil)...)
		st := byte(0x1B)
		if !isVideo {
			st = 0x0F
		}
		out = append(out, encPSProgramStreamMap(0xE0, psStreamEntry{st, uint16(streamID)})...)
	}
	return append(out, encPSPESPacket(streamID, pts*90, true, frame)...)
}
