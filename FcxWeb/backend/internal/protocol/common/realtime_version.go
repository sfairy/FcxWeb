// Package common —— 实时数据版本（versioned begin/commit 封装）。
//
// 逆向还原依据：legacy/analysis/symbols.json 的 PublishVersionedRealData /
// CommitVersionedRealData / CurrentRealDataVersion 符号族。
// 实现位于 Realtime.go / Historybuffer.go，本文件仅保留版本屏障辅助。
package common

import (
	"sync/atomic"
	"time"
)

// versionBarrier 版本屏障：记录订阅端已消费版本，用于增量同步对账
// nextRealDataVersion 生成下一个全局写版本（原子自增）
func nextRealDataVersion() int64 {
	return atomic.AddInt64(&busVersion, 1)
}

// CurrentRealDataVersion 返回当前实时数据版本（供订阅者判断是否需要同步）
func CurrentRealDataVersion() int64 {
	return atomic.LoadInt64(&busVersion)
}

type versionBarrier struct {
	consumed int64
}

// Observe 记录订阅端已消费版本（取较大值）
func (currentVersionBarrier *versionBarrier) Observe(version int64) {
	if version > currentVersionBarrier.consumed {
		currentVersionBarrier.consumed = version
	}
}

// Behind 返回落后版本数（>=0）
func (currentVersionBarrier *versionBarrier) Behind() int64 {
	behindValue := CurrentRealDataVersion() - currentVersionBarrier.consumed
	if behindValue < 0 {
		return 0
	}
	return behindValue
}

// RealDataStaleFor 判断点在给定宽限时间内是否有更新（离线判定辅助）
func RealDataStaleFor(pointKey string, grace time.Duration, now time.Time) bool {
	pv, ok := RealDataObservation(pointKey)
	if !ok {
		return true
	}
	return now.UnixNano()-pv.TS > int64(grace)
}
