// Package common —— ISMServer 逆向还原（common.go）。
// 保留pclntab确证的类型与骨架结构；函数实现见 realtime.go / historybuffer.go /
// historyleveldb.go / influx_helper.go。
package common

import (
	"sync"
	"sync/atomic"
)

type pointOrder struct {
	mu          sync.Mutex
	remoteEpoch int64  // 远端已接受的纪元
	remoteTS    int64  // 远端最新时间戳（同纪元下比较）
	generation  uint64 // 本地写代际
}

// acceptRemoteEpoch 尝试接受远端纪元推进：纪元更大，或同纪元下时间戳更新时生效，
// 返回是否接受。用于乱序/回退远端数据的丢弃判定。
func (p *pointOrder) acceptRemoteEpoch(epoch, ts int64) bool {
	p.mu.Lock()
	defer p.mu.Unlock()
	if epoch > p.remoteEpoch || (epoch == p.remoteEpoch && ts > p.remoteTS) {
		p.remoteEpoch = epoch
		p.remoteTS = ts
		return true
	}
	return false
}

// writeGeneration 返回并递增本地写代际计数（原子自增）。
func (p *pointOrder) writeGeneration() uint64 {
	return atomic.AddUint64(&p.generation, 1)
}

type timedHistoryWriteSession struct {
	mu      sync.Mutex
	state   map[string]int64 // 点键 -> 最新写入时间戳
	started bool
}

// add 添加一条定时历史写入：仅当时间戳比已记录的更新时记录，返回是否接受。
func (s *timedHistoryWriteSession) add(key string, ts int64) bool {
	s.mu.Lock()
	defer s.mu.Unlock()
	if s.state == nil {
		s.state = make(map[string]int64)
	}
	if prev, ok := s.state[key]; ok && ts <= prev {
		return false
	}
	s.state[key] = ts
	return true
}

// commit 提交会话内累积的写入状态，返回提交条目数。
func (s *timedHistoryWriteSession) commit() int {
	s.mu.Lock()
	defer s.mu.Unlock()
	n := len(s.state)
	if n > 0 {
		snapshot := make(map[string]int64, n)
		for k, v := range s.state {
			snapshot[k] = v
		}
		go saveTimedHistoryState(snapshot)
		putTimedHistoryState()
		s.state = make(map[string]int64)
	}
	s.started = false
	return n
}

// setState 用给定快照整体替换会话状态，返回替换条目数。
func (s *timedHistoryWriteSession) setState(state map[string]int64) int {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.state = make(map[string]int64, len(state))
	for k, v := range state {
		s.state[k] = v
	}
	s.started = true
	return len(s.state)
}

// timedHistorySessionPool 定时历史写会话对象池（减少高频采集下的分配）。
var timedHistorySessionPool = sync.Pool{New: func() any { return &timedHistoryWriteSession{} }}

// putTimedHistoryState 归还会话到对象池
func putTimedHistoryState() {
	timedHistorySessionPool.Put(&timedHistoryWriteSession{})
}

// putTimedHistoryStateFresh 归还一个全新会话（调用方已清理状态）
func putTimedHistoryStateFresh(s *timedHistoryWriteSession) {
	if s == nil {
		return
	}
	s.state = nil
	s.started = false
	timedHistorySessionPool.Put(s)
}

// takeTimedHistoryState 从池中取会话
func takeTimedHistoryState() *timedHistoryWriteSession {
	return timedHistorySessionPool.Get().(*timedHistoryWriteSession)
}

// busy 标记总线的初始化/关闭状态（供 historyleveldb 与 buffer 共用）
var busBusy int32

// isBusBusy 总线是否已关闭或正在关闭
func isBusBusy() bool {
	return atomic.LoadInt32(&busBusy) != 0
}
