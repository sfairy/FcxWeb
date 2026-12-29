// Package media —— ISMServer 逆向还原（jitter.go）。
//
// RTP 抖动缓冲：按序列号重排乱序报文、去重、超时排空。
package media

import (
	"sync"
)

// rtpEntry 缓冲的一个 RTP 包。
type rtpEntry struct {
	seq  uint16
	data []byte
}

// rtpJitterBuffer 乱序重排缓冲。
type rtpJitterBuffer struct {
	mu      sync.Mutex
	pending map[uint16][]byte
	next    uint16
	hasInit bool
	total   uint64
	dup     uint64
	ordered [][]byte
}

// newRTPJitterBuffer 创建抖动缓冲。
func newRTPJitterBuffer() *rtpJitterBuffer {
	return &rtpJitterBuffer{pending: map[uint16][]byte{}}
}

// Push 输入一个 RTP payload（seq 序列号）。乱序时暂存，连续时按序排出。
func (b *rtpJitterBuffer) Push(seq uint16, data []byte) {
	b.mu.Lock()
	defer b.mu.Unlock()
	if !b.hasInit {
		b.next = seq
		b.hasInit = true
	} else if int16(seq-b.next) < 0 {
		return // 过旧包丢弃（16bit 回绕保护）
	}
	if _, dup := b.pending[seq]; dup {
		b.dup++
		return
	}
	b.pending[seq] = data
	b.total++
	for {
		payload, ok := b.pending[b.next]
		if !ok {
			break
		}
		delete(b.pending, b.next)
		b.ordered = append(b.ordered, payload)
		b.next++
	}
}

// Drain 取出全部按序数据并清空。
func (b *rtpJitterBuffer) Drain() [][]byte {
	b.mu.Lock()
	defer b.mu.Unlock()
	return b.drain()
}

func (b *rtpJitterBuffer) drain() [][]byte {
	out := b.ordered
	b.ordered = nil
	return out
}

// Stats 返回（总包数，重复计数）。
func (b *rtpJitterBuffer) Stats() (uint64, uint64) {
	b.mu.Lock()
	defer b.mu.Unlock()
	return b.total, b.dup
}
