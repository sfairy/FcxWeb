// Package invite —— ISMServer 逆向还原（Track.go）。
//
// 依据 legacy/analysis/symbols.json：invite.trackInfo.apply ——
// 将一路媒体流的跟踪信息（SSRC/码流统计/帧计数）应用回 invite 会话。
package invite

import "time"

// trackInfo 一路 RTP 媒体跟踪信息。
type trackInfo struct {
	// SSRC 流同步源标识
	SSRC uint32
	// Codec 编码（PS/H264/H265）
	Codec string
	// Frames 已收帧数
	Frames int
	// Bytes 已收字节数
	Bytes int64
	// LastFrameAt 最近一帧到达时间
	LastFrameAt time.Time
}

// apply 应用跟踪信息到 invite 会话：
// 按 SSRC 在会话表中定位对应 inviteSession，
// 更新其码流统计（帧数/字节数）与活跃状态；
// 会话不存在时静默忽略（流可能已随 BYE 拆除）。
func (currentTrackInfo *trackInfo) apply(iv *Invite, callID string) {
	if currentTrackInfo == nil || iv == nil {
		return
	}
	iv.mu.Lock()
	defer iv.mu.Unlock()
	applyItem, ok := iv.Sessions[callID]
	if !ok || applyItem == nil {
		return
	}
	applyItem.mu.Lock()
	applyItem.Frames = currentTrackInfo.Frames
	applyItem.Bytes = currentTrackInfo.Bytes
	applyItem.Active = true
	applyItem.mu.Unlock()
}
