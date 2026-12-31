// Package media —— ISMServer 逆向还原（Outputs.go）。
//
// HLS 输出：TSMuxer 将 ES 帧复用为 MPEG-TS（PAT/PMT/PES/TS 包），
// hlsWriter 按 m3u8/ts 分片写盘。
package media

import (
	"encoding/binary"
	"os"
	"path/filepath"
	"sync"
	"time"
)

const (
	tsPacketSize  = 188
	tsPayloadSize = 184
)

// TSMuxer 将 ES 帧复用成 MPEG-TS。
type TSMuxer struct {
	mu            sync.Mutex
	pid           uint16
	cc            uint8
	pcrBase       uint64
	pcrIncr       uint64
	continuity    bool
	audPID        uint16
	payloadBuffer []byte
	bytes         uint64
	segStart      bool
}

// NewTSMuxer 创建 TS 复用器，videoPID 为视频 PES PID。
func NewTSMuxer(videoPID, audioPID uint16) *TSMuxer {
	return &TSMuxer{pid: videoPID, audPID: audioPID, pcrIncr: 1}
}

// HasData 返回是否有未 flush 的数据。
func (tSMuxer *TSMuxer) HasData() bool {
	tSMuxer.mu.Lock()
	defer tSMuxer.mu.Unlock()
	return len(tSMuxer.payloadBuffer) > 0
}

// Bytes 返回已复用字节数。
func (tSMuxer *TSMuxer) Bytes() uint64 {
	tSMuxer.mu.Lock()
	defer tSMuxer.mu.Unlock()
	return tSMuxer.bytes
}

// Reset 重置复用器（新分片）。
func (tSMuxer *TSMuxer) Reset() {
	tSMuxer.mu.Lock()
	defer tSMuxer.mu.Unlock()
	tSMuxer.cc = 0
	tSMuxer.payloadBuffer = tSMuxer.payloadBuffer[:0]
	tSMuxer.segStart = true
}

// WriteFrame 将一个 ES 帧写入 TS 缓冲（含 PAT/PMT/PES/TS 头与连续计数）。
func (tSMuxer *TSMuxer) WriteFrame(pSFrame PSFrame, pts uint64) error {
	tSMuxer.mu.Lock()
	defer tSMuxer.mu.Unlock()
	if tSMuxer.segStart {
		tSMuxer.writePAT()
		tSMuxer.writePMT()
		tSMuxer.segStart = false
	}
	pid := tSMuxer.pid
	if !pSFrame.IsVideo && tSMuxer.audPID != 0 {
		pid = tSMuxer.audPID
	}
	pes := encPSPESPacket(0xE0, uint32(pts), true, pSFrame.Data)
	first := true
	for len(pes) > 0 {
		frameValue := tsPayloadSize
		if frameValue > len(pes) {
			frameValue = len(pes)
		}
		pkt := make([]byte, tsPacketSize)
		pkt[0] = 0x47
		hdr := uint16(pid) | 0x4000
		if first {
			hdr |= 0x20 // payload unit start
		}
		binary.BigEndian.PutUint16(pkt[1:3], hdr)
		pkt[3] = 0x10 | (tSMuxer.cc & 0x0F) // adaptation control=payload only
		tSMuxer.cc = (tSMuxer.cc + 1) & 0x0F
		copy(pkt[4:], pes[:frameValue])
		if frameValue < tsPayloadSize {
			pkt[4+frameValue] = 0xFF
			for i := 5 + frameValue; i < tsPacketSize; i++ {
				pkt[i] = 0xFF
			}
			// 简单 adaptation field 前导
			pkt[4] = 0x00
		}
		tSMuxer.payloadBuffer = append(tSMuxer.payloadBuffer, pkt...)
		pes = pes[frameValue:]
		first = false
	}
	tSMuxer.bytes += uint64(tsPacketSize) * uint64((len(pSFrame.Data)+tsPayloadSize-1)/tsPayloadSize)
	return nil
}

// writePAT 写入 Program Association Table（PID 0）。
func (tSMuxer *TSMuxer) writePAT() {
	sec := make([]byte, 13)
	sec[0] = 0x00
	binary.BigEndian.PutUint16(sec[1:3], 0x0001) // table id
	sec[3] = 0xC1                                // section syntax + reserved
	sec[4] = 0x00
	sec[5] = 0x01 // transport stream id
	sec[6] = 0xC1
	sec[7] = 0x00
	sec[8] = 0xE1 // program 1 -> PMT PID
	binary.BigEndian.PutUint16(sec[9:11], 0x1000)
	sec[11] = 0x00
	sec[12] = 0x00
	sec[1] = byte(7 + 4) // pointer + section bytes after
	tSMuxer.emitTS(0x0000, sec[:13])
}

// writePMT 写入 Program Map Table（PID 0x1000）。
func (tSMuxer *TSMuxer) writePMT() {
	body := make([]byte, 0, 24)
	body = append(body, 0xE1, 0xF0, 0x00)                                               // program_info_length=0
	body = append(body, 0x1B|byte(tSMuxer.pid>>8), byte(tSMuxer.pid), 0xF0, 0x00)       // PCR PID + H264 stream
	body = append(body, 0x03|byte(tSMuxer.audPID>>8), byte(tSMuxer.audPID), 0xF0, 0x00) // audio stream
	tSMuxer.emitTS(0x1000, body)
}

// emitTS 将 PSI section 打成单个 TS 包。
func (tSMuxer *TSMuxer) emitTS(pid uint16, payload []byte) {
	pkt := make([]byte, tsPacketSize)
	pkt[0] = 0x47
	binary.BigEndian.PutUint16(pkt[1:3], pid|0x4000)
	pkt[3] = 0x10 | (tSMuxer.cc & 0x0F)
	tSMuxer.cc = (tSMuxer.cc + 1) & 0x0F
	copy(pkt[4:], payload)
	tSMuxer.payloadBuffer = append(tSMuxer.payloadBuffer, pkt...)
	tSMuxer.bytes += tsPacketSize
}

// writePES 将 PES 数据以单 TS 包写出（PS 到 TS 桥接入口）。
func (tSMuxer *TSMuxer) writePES(pid uint16, payload []byte) error {
	tSMuxer.mu.Lock()
	defer tSMuxer.mu.Unlock()
	for len(payload) > 0 {
		pesValue := tsPayloadSize
		if pesValue > len(payload) {
			pesValue = len(payload)
		}
		pkt := make([]byte, tsPacketSize)
		pkt[0] = 0x47
		binary.BigEndian.PutUint16(pkt[1:3], pid|0x4000)
		pkt[3] = 0x10 | (tSMuxer.cc & 0x0F)
		tSMuxer.cc = (tSMuxer.cc + 1) & 0x0F
		copy(pkt[4:], payload[:pesValue])
		tSMuxer.payloadBuffer = append(tSMuxer.payloadBuffer, pkt...)
		tSMuxer.bytes += tsPacketSize
		payload = payload[pesValue:]
	}
	return nil
}

// writeTSPacket 写入一个原始 TS 包（校验 0x47 同步）。
func (tSMuxer *TSMuxer) writeTSPacket(pkt []byte) error {
	if len(pkt) != tsPacketSize || pkt[0] != 0x47 {
		return errBadTSPacket
	}
	tSMuxer.mu.Lock()
	tSMuxer.payloadBuffer = append(tSMuxer.payloadBuffer, pkt...)
	tSMuxer.bytes += tsPacketSize
	tSMuxer.mu.Unlock()
	return nil
}

// errBadTSPacket 非法 TS 包。
var errBadTSPacket = &tsErr{"invalid TS packet"}

type tsErr struct{ tsMessage string }

func (currentTsErr *tsErr) Error() string { return currentTsErr.tsMessage }

// hlsWriter 写 HLS 分片。
type hlsWriter struct {
	mu        sync.Mutex
	dir       string
	segDur    time.Duration
	seq       int
	m3u8      []byte
	m3u8Path  string
	curTS     []byte
	mux       *TSMuxer
	createdAt time.Time
}

func newHLSWriter(dir string, segDur time.Duration) *hlsWriter {
	return &hlsWriter{dir: dir, segDur: segDur, m3u8Path: filepath.Join(dir, "index.m3u8"), createdAt: time.Now()}
}

// flush 导出并清空当前分片缓冲。
func (currentHlsWriter *hlsWriter) flush() ([]byte, error) {
	currentHlsWriter.mu.Lock()
	defer currentHlsWriter.mu.Unlock()
	out := make([]byte, len(currentHlsWriter.curTS))
	copy(out, currentHlsWriter.curTS)
	currentHlsWriter.curTS = currentHlsWriter.curTS[:0]
	return out, nil
}

// flushLocked 将当前分片写盘并更新 m3u8（调用方持锁）。
func (currentHlsWriter *hlsWriter) flushLocked() error {
	if len(currentHlsWriter.curTS) == 0 {
		return nil
	}
	lockedName := "seg-" + itoa(currentHlsWriter.seq) + ".ts"
	if err := currentHlsWriter.writeLocked(lockedName, currentHlsWriter.curTS); err != nil {
		return err
	}
	currentHlsWriter.m3u8 = append(currentHlsWriter.m3u8, []byte(lockedName)...)
	currentHlsWriter.m3u8 = append(currentHlsWriter.m3u8, '\n')
	currentHlsWriter.curTS = currentHlsWriter.curTS[:0]
	currentHlsWriter.seq++
	return os.WriteFile(currentHlsWriter.m3u8Path, currentHlsWriter.m3u8, 0o644)
}

func (currentHlsWriter *hlsWriter) writeLocked(itemName string, payloadBuffer []byte) error {
	itemName = filepath.Base(itemName)
	if err := os.MkdirAll(currentHlsWriter.dir, 0o755); err != nil {
		return err
	}
	return os.WriteFile(filepath.Join(currentHlsWriter.dir, itemName), payloadBuffer, 0o644)
}
