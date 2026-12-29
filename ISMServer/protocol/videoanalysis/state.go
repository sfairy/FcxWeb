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
func (t *StateTracker) ObserveConfiguredFrame(dets []Detection, rules []AnalysisRule, pts int64) []string {
	t.mu.Lock()
	defer t.mu.Unlock()
	now := time.Now()
	t.last = now
	for _, d := range dets {
		id := d.TrackID
		if id == 0 {
			id = d.Class + 1
		}
		list := append(t.obs[id], Observation{
			TrackID: id,
			Class:   d.Class,
			X:       d.X,
			Y:       d.Y,
			W:       d.W,
			H:       d.H,
			Score:   d.Score,
			At:      now,
		})
		if len(list) > maxObservationsPerTrack {
			list = list[len(list)-maxObservationsPerTrack:]
		}
		t.obs[id] = list
	}
	var fired []string
	for _, r := range rules {
		if !r.Enabled {
			continue
		}
		if hits := matchRule(dets, r); len(hits) > 0 {
			t.counts[r.Name] += len(hits)
			if r.Duration <= 0 || t.counts[r.Name] >= r.Duration {
				fired = append(fired, r.Name)
				t.counts[r.Name] = 0
			}
		} else {
			t.counts[r.Name] = 0
		}
	}
	return fired
}

// ObserveConfigured 批量观测目标轨迹，返回各规则当前累计命中数。
func (t *StateTracker) ObserveConfigured(observations []Observation) map[string]int {
	t.mu.Lock()
	defer t.mu.Unlock()
	for _, o := range observations {
		list := append(t.obs[o.TrackID], o)
		if len(list) > maxObservationsPerTrack {
			list = list[len(list)-maxObservationsPerTrack:]
		}
		t.obs[o.TrackID] = list
	}
	out := make(map[string]int, len(t.counts))
	for k, v := range t.counts {
		out[k] = v
	}
	return out
}

// ResetObservations 重置全部观测记录与规则计数。
func (t *StateTracker) ResetObservations() {
	t.mu.Lock()
	defer t.mu.Unlock()
	t.obs = map[int][]Observation{}
	t.counts = map[string]int{}
	t.last = time.Now()
}

// Clear 清理存活时长超过 olderThan 的目标观测记录。
func (t *StateTracker) Clear(olderThan time.Duration) {
	t.mu.Lock()
	defer t.mu.Unlock()
	cutoff := time.Now().Add(-olderThan)
	for id, list := range t.obs {
		keep := list[:0]
		for _, o := range list {
			if o.At.After(cutoff) {
				keep = append(keep, o)
			}
		}
		if len(keep) == 0 {
			delete(t.obs, id)
			continue
		}
		t.obs[id] = keep
	}
}
