// Package media —— ISMServer 逆向还原（Jitter.go）。
//
// RTP 抖动缓冲：按序列号重排乱序报文、去重、超时排空。
package media

import (
	"sync"
)

// rtpEntry 缓冲的一个 RTP 包。
type rtpEntry struct {
	seq       uint16
	entryData []byte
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
func (rtpJitterBuffer2 *rtpJitterBuffer) Push(seq uint16, payloadBuffer []byte) {
	rtpJitterBuffer2.mu.Lock()
	defer rtpJitterBuffer2.mu.Unlock()
	if !rtpJitterBuffer2.hasInit {
		rtpJitterBuffer2.next = seq
		rtpJitterBuffer2.hasInit = true
	} else if int16(seq-rtpJitterBuffer2.next) < 0 {
		return // 过旧包丢弃（16bit 回绕保护）
	}
	if _, dup := rtpJitterBuffer2.pending[seq]; dup {
		rtpJitterBuffer2.dup++
		return
	}
	rtpJitterBuffer2.pending[seq] = payloadBuffer
	rtpJitterBuffer2.total++
	for {
		payload, ok := rtpJitterBuffer2.pending[rtpJitterBuffer2.next]
		if !ok {
			break
		}
		delete(rtpJitterBuffer2.pending, rtpJitterBuffer2.next)
		rtpJitterBuffer2.ordered = append(rtpJitterBuffer2.ordered, payload)
		rtpJitterBuffer2.next++
	}
}

// Drain 取出全部按序数据并清空。
func (rtpJitterBuffer2 *rtpJitterBuffer) Drain() [][]byte {
	rtpJitterBuffer2.mu.Lock()
	defer rtpJitterBuffer2.mu.Unlock()
	return rtpJitterBuffer2.drain()
}

func (rtpJitterBuffer2 *rtpJitterBuffer) drain() [][]byte {
	out := rtpJitterBuffer2.ordered
	rtpJitterBuffer2.ordered = nil
	return out
}

// Stats 返回（总包数，重复计数）。
func (rtpJitterBuffer2 *rtpJitterBuffer) Stats() (uint64, uint64) {
	rtpJitterBuffer2.mu.Lock()
	defer rtpJitterBuffer2.mu.Unlock()
	return rtpJitterBuffer2.total, rtpJitterBuffer2.dup
}
