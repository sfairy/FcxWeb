// Package common —— ISMServer 逆向还原（Common.go）。
// 保留pclntab确证的类型与骨架结构；函数实现见 Realtime.go / Historybuffer.go /
// Historyleveldb.go / influx_helper.go。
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
func (currentPointOrder *pointOrder) acceptRemoteEpoch(epoch, ts int64) bool {
	currentPointOrder.mu.Lock()
	defer currentPointOrder.mu.Unlock()
	if epoch > currentPointOrder.remoteEpoch || (epoch == currentPointOrder.remoteEpoch && ts > currentPointOrder.remoteTS) {
		currentPointOrder.remoteEpoch = epoch
		currentPointOrder.remoteTS = ts
		return true
	}
	return false
}

// writeGeneration 返回并递增本地写代际计数（原子自增）。
func (currentPointOrder *pointOrder) writeGeneration() uint64 {
	return atomic.AddUint64(&currentPointOrder.generation, 1)
}

type timedHistoryWriteSession struct {
	mu           sync.Mutex
	sessionState map[string]int64 // 点键 -> 最新写入时间戳
	started      bool
}

// add 添加一条定时历史写入：仅当时间戳比已记录的更新时记录，返回是否接受。
func (timedHistoryWriteSession2 *timedHistoryWriteSession) add(lookupKey string, ts int64) bool {
	timedHistoryWriteSession2.mu.Lock()
	defer timedHistoryWriteSession2.mu.Unlock()
	if timedHistoryWriteSession2.sessionState == nil {
		timedHistoryWriteSession2.sessionState = make(map[string]int64)
	}
	if prev, ok := timedHistoryWriteSession2.sessionState[lookupKey]; ok && ts <= prev {
		return false
	}
	timedHistoryWriteSession2.sessionState[lookupKey] = ts
	return true
}

// commit 提交会话内累积的写入状态，返回提交条目数。
func (timedHistoryWriteSession2 *timedHistoryWriteSession) commit() int {
	timedHistoryWriteSession2.mu.Lock()
	defer timedHistoryWriteSession2.mu.Unlock()
	count := len(timedHistoryWriteSession2.sessionState)
	if count > 0 {
		snapshot := make(map[string]int64, count)
		for commitKey, commitValue := range timedHistoryWriteSession2.sessionState {
			snapshot[commitKey] = commitValue
		}
		go saveTimedHistoryState(snapshot)
		putTimedHistoryState()
		timedHistoryWriteSession2.sessionState = make(map[string]int64)
	}
	timedHistoryWriteSession2.started = false
	return count
}

// setState 用给定快照整体替换会话状态，返回替换条目数。
func (timedHistoryWriteSession2 *timedHistoryWriteSession) setState(currentState map[string]int64) int {
	timedHistoryWriteSession2.mu.Lock()
	defer timedHistoryWriteSession2.mu.Unlock()
	timedHistoryWriteSession2.sessionState = make(map[string]int64, len(currentState))
	for sessionKey, sessionValue := range currentState {
		timedHistoryWriteSession2.sessionState[sessionKey] = sessionValue
	}
	timedHistoryWriteSession2.started = true
	return len(timedHistoryWriteSession2.sessionState)
}

// timedHistorySessionPool 定时历史写会话对象池（减少高频采集下的分配）。
var timedHistorySessionPool = sync.Pool{New: func() any { return &timedHistoryWriteSession{} }}

// putTimedHistoryState 归还会话到对象池
func putTimedHistoryState() {
	timedHistorySessionPool.Put(&timedHistoryWriteSession{})
}

// putTimedHistoryStateFresh 归还一个全新会话（调用方已清理状态）
func putTimedHistoryStateFresh(timedHistoryWriteSession2 *timedHistoryWriteSession) {
	if timedHistoryWriteSession2 == nil {
		return
	}
	timedHistoryWriteSession2.sessionState = nil
	timedHistoryWriteSession2.started = false
	timedHistorySessionPool.Put(timedHistoryWriteSession2)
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
