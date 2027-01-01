// Package videoanalysis —— ISMServer 逆向还原（State.go）。
package videoanalysis

import (
	"sync"
	"time"
)

// Observation 单个目标的一次观测
type Observation struct {
	TrackID int
	Class   int
	X       float64
	Y       float64
	W       float64
	H       float64
	Score   float64
	At      time.Time
	Inside  bool
	Dwell   time.Duration
}

// StateTracker 目标状态跟踪器（移动侦测 / 区域入侵 / 滞留判定）
type StateTracker struct {
	mu     sync.Mutex
	obs    map[int][]Observation
	rules  map[string][]FrameRect
	counts map[string]int
	last   time.Time
}

// NewStateTracker 构造目标状态跟踪器。
func NewStateTracker() *StateTracker {
	return &StateTracker{
		obs:    map[int][]Observation{},
		rules:  map[string][]FrameRect{},
		counts: map[string]int{},
		last:   time.Now(),
	}
}

// 单目标最多保留的观测数
const maxObservationsPerTrack = 64

// ObserveConfiguredFrame 依据规则配置观测一帧检测结果，返回本次触发的规则名。
func (stateTracker *StateTracker) ObserveConfiguredFrame(dets []Detection, rules []AnalysisRule, pts int64) []string {
	stateTracker.mu.Lock()
	defer stateTracker.mu.Unlock()
	now := time.Now()
	stateTracker.last = now
	for _, frameValue := range dets {
		recordID := frameValue.TrackID
		if recordID == 0 {
			recordID = frameValue.Class + 1
		}
		frameList := append(stateTracker.obs[recordID], Observation{
			TrackID: recordID,
			Class:   frameValue.Class,
			X:       frameValue.X,
			Y:       frameValue.Y,
			W:       frameValue.W,
			H:       frameValue.H,
			Score:   frameValue.Score,
			At:      now,
		})
		if len(frameList) > maxObservationsPerTrack {
			frameList = frameList[len(frameList)-maxObservationsPerTrack:]
		}
		stateTracker.obs[recordID] = frameList
	}
	var fired []string
	for _, currentFrameValue := range rules {
		if !currentFrameValue.Enabled {
			continue
		}
		if hits := matchRule(dets, currentFrameValue); len(hits) > 0 {
			stateTracker.counts[currentFrameValue.Name] += len(hits)
			if currentFrameValue.Duration <= 0 || stateTracker.counts[currentFrameValue.Name] >= currentFrameValue.Duration {
				fired = append(fired, currentFrameValue.Name)
				stateTracker.counts[currentFrameValue.Name] = 0
			}
		} else {
			stateTracker.counts[currentFrameValue.Name] = 0
		}
	}
	return fired
}

// ObserveConfigured 批量观测目标轨迹，返回各规则当前累计命中数。
func (stateTracker *StateTracker) ObserveConfigured(observations []Observation) map[string]int {
	stateTracker.mu.Lock()
	defer stateTracker.mu.Unlock()
	for _, configuredValue := range observations {
		configuredList := append(stateTracker.obs[configuredValue.TrackID], configuredValue)
		if len(configuredList) > maxObservationsPerTrack {
			configuredList = configuredList[len(configuredList)-maxObservationsPerTrack:]
		}
		stateTracker.obs[configuredValue.TrackID] = configuredList
	}
	out := make(map[string]int, len(stateTracker.counts))
	for configuredKey, currentConfiguredValue := range stateTracker.counts {
		out[configuredKey] = currentConfiguredValue
	}
	return out
}

// ResetObservations 重置全部观测记录与规则计数。
func (stateTracker *StateTracker) ResetObservations() {
	stateTracker.mu.Lock()
	defer stateTracker.mu.Unlock()
	stateTracker.obs = map[int][]Observation{}
	stateTracker.counts = map[string]int{}
	stateTracker.last = time.Now()
}

// Clear 清理存活时长超过 olderThan 的目标观测记录。
func (stateTracker *StateTracker) Clear(olderThan time.Duration) {
	stateTracker.mu.Lock()
	defer stateTracker.mu.Unlock()
	cutoff := time.Now().Add(-olderThan)
	for recordID, clearList := range stateTracker.obs {
		keep := clearList[:0]
		for _, clearValue := range clearList {
			if clearValue.At.After(cutoff) {
				keep = append(keep, clearValue)
			}
		}
		if len(keep) == 0 {
			delete(stateTracker.obs, recordID)
			continue
		}
		stateTracker.obs[recordID] = keep
	}
}
