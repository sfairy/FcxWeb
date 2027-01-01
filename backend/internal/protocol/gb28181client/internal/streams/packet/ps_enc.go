// Package packet —— ISMServer 逆向还原（PsEnc.go）。
//
// 依据 legacy/analysis/symbols.json：encPSPacket 提供 encPackHeader / encProgramStreamMap /
// encSystemHeader / encPESPacket，构成 GB28181 点播所需的 MPEG-PS 封装。
//
// MPEG-2 PS（ISO/IEC 13818-1）要点：
//
//	Pack Header:     0000 01BA + marker bits + system clock reference (33bit) + ...
//	System Header:   0000 01BB + header_length + ... + RTP/MPSM 描述符
//	PES Packet:      0000 01E0（视频 stream_id=0xE0）/ 0000 01C0（音频）
//	PAT (0x00) 与 PMT (0xBC) 描述节目组成，PCR_PID / stream_id 与 PS 复用对应
package packet

import (
	"encoding/binary"
)

// PS 起始码前缀与流 ID。
const (
	psPackStartPrefix  = 0xBA
	psSysStartPrefix   = 0xBB
	psProgramStreamMap = 0xBC
	psPatPID           = 0x0000
	psPmtPID           = 0x1000
	psVideoStreamID    = 0xE0
	psAudioStreamID    = 0xC0
	psPadding          = 0xFF
)

// encPSPacket 为 PS 封装器，维护 PCR/SCR 与流映射。
type encPSPacket struct {
	PCRBase  uint64
	StreamID byte
	PMTVer   byte
	PcrPID   uint16
	VideoPID uint16
	AudioPID uint16
	LastPCR  uint64
	Seq      uint32
}

// newEncPSPacket 创建一个 PS 封装器。
func newEncPSPacket(streamID byte) *encPSPacket {
	return &encPSPacket{StreamID: streamID, PMTVer: 0x31, PcrPID: psPmtPID, VideoPID: 0x0100}
}

// encPackHeader 编码 Pack Header（含 90kHz PCR）。
func (currentEncPSPacket *encPSPacket) encPackHeader(pcr uint64) []byte {
	out := make([]byte, 14)
	out[0] = 0x00
	out[1] = 0x00
	out[2] = psPackStartPrefix
	// marker: 0100 01xx，xx 为 SCR base 高 2 位
	out[3] = 0x44 | byte((pcr>>30)&0x03)
	// SCR system clock 90kHz + SCR extension
	binary.BigEndian.PutUint16(out[4:], uint16((pcr>>9)&0x3FF))
	out[6] = byte(pcr>>45)&0x01 | 0x7E
	out[7] = byte(pcr>>7) & 0xFF
	out[8] = byte(pcr<<1)&0xFE | 0x7F
	// SCR extension (9 bits) + marker
	out[9] = 0x7E | byte((pcr>>36)&0x01)
	out[10] = byte(pcr>>28) & 0xFF
	out[11] = byte(pcr>>20)&0xFF | 0x7E
	out[12] = byte(pcr>>13) & 0xFE
	// pack stuff length = 0
	out[13] = 0xF8
	out = append(out, psPadding, psPadding)
	currentEncPSPacket.LastPCR = pcr
	return out
}

// encSystemHeader 编码 System Header（含 PCR_PID 与视频流描述符）。
func (currentEncPSPacket *encPSPacket) encSystemHeader() []byte {
	// 描述符：stream_bound(stream_id, buffer size, bound repeat)
	desc := []byte{0x0E, 0x06, currentEncPSPacket.StreamID, 0xA0, 0x00, 0xA0, 0x00}
	// program stream map 描述符
	pmap := []byte{0x06, byte(2 + len(desc)), byte(currentEncPSPacket.PcrPID>>3) | 0xE0, byte(currentEncPSPacket.PcrPID) | 0x01<<7}
	pmap = append(pmap, desc...)
	// video stream 描述符（H.264 = 0x1B, H.265 = 0x24）
	vs := []byte{0x02, 0x04, byte(currentEncPSPacket.VideoPID>>3) | 0xE0, byte(currentEncPSPacket.VideoPID) | 0x01<<7, 0x1B, 0x00}
	body := append(append([]byte{}, pmap...), vs...)
	out := []byte{0x00, 0x00, 0x01, psSysStartPrefix}
	out = append(out, byte(len(body)>>8), byte(len(body)))
	out = append(out, body...)
	return out
}

// encProgramStreamMap 编码 PAT + PMT（节目关联/映射表）。
func (currentEncPSPacket *encPSPacket) encProgramStreamMap() []byte {
	// PMT：PCR_PID + 视频流描述
	pcrHi := byte(0xE0 | (currentEncPSPacket.PcrPID>>8)&0x01)
	pcrLo := byte(currentEncPSPacket.PcrPID & 0xFF)
	pmtBody := []byte{pcrHi, pcrLo}
	pmtBody = append(pmtBody, 0xF0, 0x00) // program info length
	// ES 描述：stream_type + elementary_PID + ES info length
	vidHi := byte(0xE0 | (currentEncPSPacket.VideoPID>>8)&0x01)
	vidLo := byte(currentEncPSPacket.VideoPID & 0xFF)
	pmtBody = append(pmtBody, 0x1B, vidHi, vidLo)
	pmtBody = append(pmtBody, 0xF0, 0x00)
	// CRC32 占位（MPEG-2 多项式）
	crc := mpegCRC32(pmtBody)
	pmtBody = append(pmtBody, byte(crc>>24), byte(crc>>16), byte(crc>>8), byte(crc))
	// PMT 段头：table_id + section length
	pmt := []byte{0xBC, 0xE0 | byte((len(pmtBody)+4)>>8), byte(len(pmtBody)+4) & 0xFF}
	pmt = append(pmt, 0x01, byte(0xC1|currentEncPSPacket.PMTVer&0x3F)) // program_number
	pmt = append(pmt, 0xE0|byte(psPmtPID>>8), byte(psPmtPID&0xFF))
	pmt = append(pmt, byte(0xC1|currentEncPSPacket.PMTVer&0x3F), 0x00, 0xE0)
	pmt = append(pmt, pmtBody...)
	// PAT：program_number -> PMT_PID
	patBody := []byte{0x00, 0x01, byte(0xC1 | currentEncPSPacket.PMTVer&0x3F), 0xE0 | byte(psPmtPID>>8), byte(psPmtPID & 0xFF)}
	pcrc := mpegCRC32(patBody)
	patBody = append(patBody, byte(pcrc>>24), byte(pcrc>>16), byte(pcrc>>8), byte(pcrc))
	pat := []byte{0x00, 0xE0 | byte((len(patBody)+4)>>8), byte(len(patBody)+4) & 0xFF}
	pat = append(pat, 0x00, 0x01, byte(0xC1|currentEncPSPacket.PMTVer&0x3F))
	pat = append(pat, patBody...)

	out := []byte{0x00, 0x00, 0x01, psProgramStreamMap, byte(len(pat) >> 8), byte(len(pat))}
	out = append(out, pat...)
	currentEncPSPacket.PMTVer++
	out = append(out, 0x00, 0x00, 0x01, 0xBC, byte(len(pmt)>>8), byte(len(pmt)))
	out = append(out, pmt...)
	return out
}

// pesStartCode 返回当前流对应的 PES 起始码前缀字节。
func (currentEncPSPacket *encPSPacket) pesStartCode() byte {
	if currentEncPSPacket.StreamID == psAudioStreamID {
		return psAudioStreamID
	}
	return psVideoStreamID
}

// encPESPacket 将一段 ES 负载封装为 PES 包。
func (currentEncPSPacket *encPSPacket) encPESPacket(payload []byte) []byte {
	if len(payload) == 0 {
		return nil
	}
	body := make([]byte, 0, 16+len(payload))
	body = append(body, 0x80, 0x80, 0x05) // '10' marker
	body = append(body, 0x80)             // PES flags
	body = append(body, 0x00)             // PES header data length（无可变字段）
	// 可选头为 0 长度
	body = append(body, 0x00)
	// PES 长度 0 表示不可计算（视频流常见做法）
	body = append(body, 0x00, 0x00)
	body = append(body, payload...)

	out := make([]byte, 0, 9+len(body))
	out = append(out, 0x00, 0x00, 0x01, currentEncPSPacket.pesStartCode())
	out = append(out, byte(len(body)>>8), byte(len(body)))
	out = append(out, body...)
	return out
}

// mpegCRC32 计算 MPEG-2 CRC32（多项式 0x04C11DB7，初始值 0xFFFFFFFF）。
func mpegCRC32(payload []byte) uint32 {
	crc := uint32(0xFFFFFFFF)
	for _, valueItem := range payload {
		crc ^= uint32(valueItem) << 24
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

// bitsInit 复位位写入器。
type bitsWriter struct {
	payloadBuffer []byte
	cur           byte
	numberValue   int
}

// bitsInit 初始化位写入器。
func bitsInit(currentBitsWriter *bitsWriter) {
	currentBitsWriter.payloadBuffer = currentBitsWriter.payloadBuffer[:0]
	currentBitsWriter.cur = 0
	currentBitsWriter.numberValue = 0
}

// bitsWrite 写入 n 位（值取低 n 位）。
func bitsWrite(currentBitsWriter *bitsWriter, numberValue uint32, count int) {
	for i := count - 1; i >= 0; i-- {
		bit := byte((numberValue >> uint(i)) & 1)
		currentBitsWriter.cur = currentBitsWriter.cur<<1 | bit
		currentBitsWriter.numberValue++
		if currentBitsWriter.numberValue == 8 {
			currentBitsWriter.payloadBuffer = append(currentBitsWriter.payloadBuffer, currentBitsWriter.cur)
			currentBitsWriter.cur = 0
			currentBitsWriter.numberValue = 0
		}
	}
}

// flush 将不足一字的剩余位补 0 写出。
func (currentBitsWriter *bitsWriter) flush() {
	if currentBitsWriter.numberValue > 0 {
		currentBitsWriter.payloadBuffer = append(currentBitsWriter.payloadBuffer, currentBitsWriter.cur<<(8-currentBitsWriter.numberValue))
		currentBitsWriter.cur = 0
		currentBitsWriter.numberValue = 0
	}
}

// extractAudioPES 从 PS 流中抽取音频 PES 负载。
func extractAudioPES(ps []byte) [][]byte {
	var out [][]byte
	for i := 0; i+6 <= len(ps); i++ {
		if ps[i] != 0x00 || ps[i+1] != 0x00 || ps[i+2] != 0x01 {
			continue
		}
		if ps[i+3] != psAudioStreamID && ps[i+3] != 0xBD {
			continue
		}
		ln := int(ps[i+4])<<8 | int(ps[i+5])
		start := i + 9 + int(ps[i+8])
		if start >= len(ps) {
			continue
		}
		end := len(ps)
		if ln > 0 {
			end = i + 6 + ln
			if end > len(ps) {
				end = len(ps)
			}
		}
		if end > start {
			out = append(out, append([]byte(nil), ps[start:end]...))
		}
		i = end - 1
	}
	return out
}

// minInt 返回两者较小值。
func minInt(count, currentCount int) int {
	if count < currentCount {
		return count
	}
	return currentCount
}
