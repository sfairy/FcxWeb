// Package media —— ISMServer 逆向还原（ps_enc.go）。
//
// MPEG-2 PS（Program Stream）封装：将 ES 帧打包为 GB28181 摄像头侧
// 常见的 PS 结构（pack header / PSM / PES），供 PS 转发与 TS 复用使用。
// 含 MPEG-2 CRC32 与位写工具。
package media

import "encoding/binary"

// encPSBits 位写缓冲。
type encPSBits struct {
	buf []byte
	cur byte
	n   int // 已写入 bit 数（0..8）
}

// encPSBitsInit 初始化位写缓冲。
func encPSBitsInit(encPSBits2 *encPSBits) {
	encPSBits2.buf = encPSBits2.buf[:0]
	encPSBits2.cur = 0
	encPSBits2.n = 0
}

// encPSBitsWrite 写入 nbit 位（value 低 nbit 有效），跨字节自动进位。
func encPSBitsWrite(encPSBits2 *encPSBits, value uint32, nbit int) {
	for i := nbit - 1; i >= 0; i-- {
		encPSBits2.cur = encPSBits2.cur<<1 | byte((value>>uint(i))&1)
		encPSBits2.n++
		if encPSBits2.n == 8 {
			encPSBits2.buf = append(encPSBits2.buf, encPSBits2.cur)
			encPSBits2.cur = 0
			encPSBits2.n = 0
		}
	}
}

// flush 内部：将残余 bit 补零对齐到字节边界。
func (encPSBits2 *encPSBits) flush() {
	if encPSBits2.n > 0 {
		encPSBits2.buf = append(encPSBits2.buf, encPSBits2.cur<<(8-encPSBits2.n))
		encPSBits2.cur, encPSBits2.n = 0, 0
	}
}

// encPSMPEGCRC32 计算 MPEG-2 CRC32（多项式 0x04C11DB7，初始 0xFFFFFFFF，无反射、无异或输出）。
func encPSMPEGCRC32(data []byte) uint32 {
	crc := uint32(0xFFFFFFFF)
	for _, value := range data {
		crc ^= uint32(value) << 24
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
func crc32MPEG(data []byte) uint32 { return encPSMPEGCRC32(data) }

// encPSPackHeader 构造 PS pack header（0x000001BA + SCR(90kHz) + mux rate + stuffing）。
func encPSPackHeader(scr uint32) []byte {
	// 位域：0010 11B SCR[32..30] 111 SCR[29..15] '1' SCR[14..0] '1'
	//       mux_rate(22bit) '1' stuffing_length
	var encPSBits2 encPSBits
	encPSBitsInit(&encPSBits2)
	encPSBitsWrite(&encPSBits2, 0x0B, 4) // 0010 11B
	encPSBitsWrite(&encPSBits2, scr>>29, 3)
	encPSBitsWrite(&encPSBits2, 0x07, 3) // marker 111
	encPSBitsWrite(&encPSBits2, scr&0x7FFF, 15)
	encPSBitsWrite(&encPSBits2, 1, 1)            // marker
	encPSBitsWrite(&encPSBits2, 0x3_FFFF, 22)    // mux_rate 固定 0x3_FFFF (50MB/s 上限)
	encPSBitsWrite(&encPSBits2, 1, 1)            // marker
	encPSBitsWrite(&encPSBits2, 0xFF, 8)         // stuffing_length = 0xFF? 应为 0，补一个字节
	encPSBits2.buf[len(encPSBits2.buf)-1] = 0xF8 // marker 1 + stuffing 0
	return encPSBits2.buf
}

// encPSPESPacket 封装 PES 包（stream_id + 可选 PTS + payload），payload 上限 0xFFFF。
func encPSPESPacket(streamID byte, pts90 uint32, hasPTS bool, data []byte) []byte {
	stuffed := make([]byte, 0, 5)
	if hasPTS {
		value := uint64(pts90)
		stuffed = append(stuffed,
			byte(0x21|((value>>30)&0x0E)),
			byte(value>>22), 0x01,
			byte(value>>14), byte((value>>6)&0xFE), byte((value&0x3F)<<2)|0x01)
	}
	pesLen := 3 + len(stuffed) + len(data) // PES_header_data_length + stuffing + payload
	out := make([]byte, 0, 9+len(stuffed)+len(data))
	out = append(out, 0x00, 0x00, 0x01, streamID)
	if pesLen > 0xFFFF {
		out = append(out, 0xFF) // 长度未知流
	} else {
		out = append(out, byte(pesLen>>8), byte(pesLen))
	}
	out = append(out, 0x80, 0x00, 0x00, byte(len(stuffed)))
	out = append(out, stuffed...)
	out = append(out, data...)
	return out
}

// psStreamEntry PSM 中的 ES 条目。
type psStreamEntry struct {
	streamType byte
	pid        uint16
}

// encPSProgramStreamMap 构造 PSM PES 包（stream_map + descriptor + CRC32）。
func encPSProgramStreamMap(pcrPID uint16, entries ...psStreamEntry) []byte {
	sec := make([]byte, 0, 8+8*len(entries))
	sec = append(sec, 0xE2, 0x00, 0x00) // placeholder，长度后填
	// current_next_marker=01 由 section_end 后固定字节承载
	body := make([]byte, 0, 32)
	for _, value := range entries {
		body = append(body, value.streamType|byte(value.pid>>8), byte(value.pid), 0xF0) // 无描述符长度
	}
	body = append(body, 0xE0|byte(pcrPID>>8), byte(pcrPID), 0xFF) // PCR PID + 无额外信息
	sectionLen := 6 + len(body) + 4                               // 6=固定头+长度+currentnext+info + body + CRC32
	sec = sec[:2]
	sec = append(sec, byte(sectionLen>>8), byte(sectionLen))
	sec = append(sec, body...)
	crc := encPSMPEGCRC32(sec[6:])
	sec = binary.BigEndian.AppendUint32(sec, crc)
	return encPSPESPacket(0xBC, 0, false, sec)
}

// encPSSystemHeader 构造 system header（0x000001BB，携带 PSM section）。
func encPSSystemHeader(psmSection []byte) []byte {
	secLen := len(psmSection) + 6
	out := make([]byte, 0, secLen)
	out = append(out, 0x00, 0x00, 0x01, 0xBB)
	out = append(out, byte(secLen>>8), byte(secLen))
	out = binary.BigEndian.AppendUint32(out, encPSMPEGCRC32(psmSection))
	out = append(out, 0xE2, byte(secLen>>8), byte(secLen))
	out = append(out, psmSection...)
	out = binary.BigEndian.AppendUint32(out, encPSMPEGCRC32(out[6:]))
	return out
}

// buildPSPacket 将 ES 帧打包成完整 PS 单元：pack header + PSM + 首帧对应 PES。
// 以 videoPID/audioPID 标识 ES 流；pts 单位为毫秒。
func buildPSPacket(frame []byte, pts uint32, isVideo bool, withHeader bool) []byte {
	out := encPSPackHeader(pts * 90)
	if withHeader {
		out = append(out, encPSProgramStreamMap(0xE0, psStreamEntry{0x1B, 0xE0})...)
	}
	streamID := byte(0xE0)
	if !isVideo {
		streamID = 0xC0
	}
	return append(out, encPSPESPacket(streamID, pts*90, true, frame)...)
}
