// Package media —— ISMServer 逆向还原（outputs.go）。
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
	mu         sync.Mutex
	pid        uint16
	cc         uint8
	pcrBase    uint64
	pcrIncr    uint64
	continuity bool
	audPID     uint16
	buf        []byte
	bytes      uint64
	segStart   bool
}

// NewTSMuxer 创建 TS 复用器，videoPID 为视频 PES PID。
func NewTSMuxer(videoPID, audioPID uint16) *TSMuxer {
	return &TSMuxer{pid: videoPID, audPID: audioPID, pcrIncr: 1}
}

// HasData 返回是否有未 flush 的数据。
func (m *TSMuxer) HasData() bool {
	m.mu.Lock()
	defer m.mu.Unlock()
	return len(m.buf) > 0
}

// Bytes 返回已复用字节数。
func (m *TSMuxer) Bytes() uint64 {
	m.mu.Lock()
	defer m.mu.Unlock()
	return m.bytes
}

// Reset 重置复用器（新分片）。
func (m *TSMuxer) Reset() {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.cc = 0
	m.buf = m.buf[:0]
	m.segStart = true
}

// WriteFrame 将一个 ES 帧写入 TS 缓冲（含 PAT/PMT/PES/TS 头与连续计数）。
func (m *TSMuxer) WriteFrame(f PSFrame, pts90 uint64) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.segStart {
		m.writePAT()
		m.writePMT()
		m.segStart = false
	}
	pid := m.pid
	if !f.IsVideo && m.audPID != 0 {
		pid = m.audPID
	}
	pes := encPSPESPacket(0xE0, uint32(pts90), true, f.Data)
	first := true
	for len(pes) > 0 {
		n := tsPayloadSize
		if n > len(pes) {
			n = len(pes)
		}
		pkt := make([]byte, tsPacketSize)
		pkt[0] = 0x47
		hdr := uint16(pid) | 0x4000
		if first {
			hdr |= 0x20 // payload unit start
		}
		binary.BigEndian.PutUint16(pkt[1:3], hdr)
		pkt[3] = 0x10 | (m.cc & 0x0F) // adaptation control=payload only
		m.cc = (m.cc + 1) & 0x0F
		copy(pkt[4:], pes[:n])
		if n < tsPayloadSize {
			pkt[4+n] = 0xFF
			for i := 5 + n; i < tsPacketSize; i++ {
				pkt[i] = 0xFF
			}
			// 简单 adaptation field 前导
			pkt[4] = 0x00
		}
		m.buf = append(m.buf, pkt...)
		pes = pes[n:]
		first = false
	}
	m.bytes += uint64(tsPacketSize) * uint64((len(f.Data)+tsPayloadSize-1)/tsPayloadSize)
	return nil
}

// writePAT 写入 Program Association Table（PID 0）。
func (m *TSMuxer) writePAT() {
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
	m.emitTS(0x0000, sec[:13])
}

// writePMT 写入 Program Map Table（PID 0x1000）。
func (m *TSMuxer) writePMT() {
	body := make([]byte, 0, 24)
	body = append(body, 0xE1, 0xF0, 0x00)                                   // program_info_length=0
	body = append(body, 0x1B|byte(m.pid>>8), byte(m.pid), 0xF0, 0x00)       // PCR PID + H264 stream
	body = append(body, 0x03|byte(m.audPID>>8), byte(m.audPID), 0xF0, 0x00) // audio stream
	m.emitTS(0x1000, body)
}

// emitTS 将 PSI section 打成单个 TS 包。
func (m *TSMuxer) emitTS(pid uint16, payload []byte) {
	pkt := make([]byte, tsPacketSize)
	pkt[0] = 0x47
	binary.BigEndian.PutUint16(pkt[1:3], pid|0x4000)
	pkt[3] = 0x10 | (m.cc & 0x0F)
	m.cc = (m.cc + 1) & 0x0F
	copy(pkt[4:], payload)
	m.buf = append(m.buf, pkt...)
	m.bytes += tsPacketSize
}

// writePES 将 PES 数据以单 TS 包写出（PS 到 TS 桥接入口）。
func (m *TSMuxer) writePES(pid uint16, payload []byte) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	for len(payload) > 0 {
		n := tsPayloadSize
		if n > len(payload) {
			n = len(payload)
		}
		pkt := make([]byte, tsPacketSize)
		pkt[0] = 0x47
		binary.BigEndian.PutUint16(pkt[1:3], pid|0x4000)
		pkt[3] = 0x10 | (m.cc & 0x0F)
		m.cc = (m.cc + 1) & 0x0F
		copy(pkt[4:], payload[:n])
		m.buf = append(m.buf, pkt...)
		m.bytes += tsPacketSize
		payload = payload[n:]
	}
	return nil
}

// writeTSPacket 写入一个原始 TS 包（校验 0x47 同步）。
func (m *TSMuxer) writeTSPacket(pkt []byte) error {
	if len(pkt) != tsPacketSize || pkt[0] != 0x47 {
		return errBadTSPacket
	}
	m.mu.Lock()
	m.buf = append(m.buf, pkt...)
	m.bytes += tsPacketSize
	m.mu.Unlock()
	return nil
}

// errBadTSPacket 非法 TS 包。
var errBadTSPacket = &tsErr{"invalid TS packet"}

type tsErr struct{ msg string }

func (e *tsErr) Error() string { return e.msg }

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
func (h *hlsWriter) flush() ([]byte, error) {
	h.mu.Lock()
	defer h.mu.Unlock()
	out := make([]byte, len(h.curTS))
	copy(out, h.curTS)
	h.curTS = h.curTS[:0]
	return out, nil
}

// flushLocked 将当前分片写盘并更新 m3u8（调用方持锁）。
func (h *hlsWriter) flushLocked() error {
	if len(h.curTS) == 0 {
		return nil
	}
	name := "seg-" + itoa(h.seq) + ".ts"
	if err := h.writeLocked(name, h.curTS); err != nil {
		return err
	}
	h.m3u8 = append(h.m3u8, []byte(name)...)
	h.m3u8 = append(h.m3u8, '\n')
	h.curTS = h.curTS[:0]
	h.seq++
	return os.WriteFile(h.m3u8Path, h.m3u8, 0o644)
}

func (h *hlsWriter) writeLocked(name string, data []byte) error {
	name = filepath.Base(name)
	if err := os.MkdirAll(h.dir, 0o755); err != nil {
		return err
	}
	return os.WriteFile(filepath.Join(h.dir, name), data, 0o644)
}
