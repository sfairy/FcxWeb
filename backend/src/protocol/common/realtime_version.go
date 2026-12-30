// Package common —— 实时数据版本（versioned begin/commit 封装）。
//
// 逆向还原依据：analysis/symbols.json 的 PublishVersionedRealData /
// CommitVersionedRealData / CurrentRealDataVersion 符号族。
// 实现位于 realtime.go / historybuffer.go，本文件仅保留版本屏障辅助。
package common

import "time"

// versionBarrier 版本屏障：记录订阅端已消费版本，用于增量同步对账
type versionBarrier struct {
	consumed int64
}

// Observe 记录订阅端已消费版本（取较大值）
func (versionBarrier2 *versionBarrier) Observe(version int64) {
	if version > versionBarrier2.consumed {
		versionBarrier2.consumed = version
	}
}

// Behind 返回落后版本数（>=0）
func (versionBarrier2 *versionBarrier) Behind() int64 {
	value := CurrentRealDataVersion() - versionBarrier2.consumed
	if value < 0 {
		return 0
	}
	return value
}

// RealDataStaleFor 判断点在给定宽限时间内是否有更新（离线判定辅助）
func RealDataStaleFor(pointKey string, grace time.Duration, now time.Time) bool {
	pv, ok := RealDataObservation(pointKey)
	if !ok {
		return true
	}
	return now.UnixNano()-pv.TS > int64(grace)
}
