// Package videoanalysis —— ISMServer 逆向还原（state.go）。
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
	for _, value := range dets {
		id := value.TrackID
		if id == 0 {
			id = value.Class + 1
		}
		list := append(stateTracker.obs[id], Observation{
			TrackID: id,
			Class:   value.Class,
			X:       value.X,
			Y:       value.Y,
			W:       value.W,
			H:       value.H,
			Score:   value.Score,
			At:      now,
		})
		if len(list) > maxObservationsPerTrack {
			list = list[len(list)-maxObservationsPerTrack:]
		}
		stateTracker.obs[id] = list
	}
	var fired []string
	for _, value2 := range rules {
		if !value2.Enabled {
			continue
		}
		if hits := matchRule(dets, value2); len(hits) > 0 {
			stateTracker.counts[value2.Name] += len(hits)
			if value2.Duration <= 0 || stateTracker.counts[value2.Name] >= value2.Duration {
				fired = append(fired, value2.Name)
				stateTracker.counts[value2.Name] = 0
			}
		} else {
			stateTracker.counts[value2.Name] = 0
		}
	}
	return fired
}

// ObserveConfigured 批量观测目标轨迹，返回各规则当前累计命中数。
func (stateTracker *StateTracker) ObserveConfigured(observations []Observation) map[string]int {
	stateTracker.mu.Lock()
	defer stateTracker.mu.Unlock()
	for _, value := range observations {
		list := append(stateTracker.obs[value.TrackID], value)
		if len(list) > maxObservationsPerTrack {
			list = list[len(list)-maxObservationsPerTrack:]
		}
		stateTracker.obs[value.TrackID] = list
	}
	out := make(map[string]int, len(stateTracker.counts))
	for key, value2 := range stateTracker.counts {
		out[key] = value2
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
	for id, list := range stateTracker.obs {
		keep := list[:0]
		for _, value := range list {
			if value.At.After(cutoff) {
				keep = append(keep, value)
			}
		}
		if len(keep) == 0 {
			delete(stateTracker.obs, id)
			continue
		}
		stateTracker.obs[id] = keep
	}
}
