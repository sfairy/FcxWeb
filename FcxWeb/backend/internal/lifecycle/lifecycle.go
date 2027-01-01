// Package lifecycle —— 统一运行生命周期状态机（主/备节点切换）。
//
// 语义：集群冗余（redundancy）场景下标记当前节点是否为活动节点；
// 任务调度与协议采集协程通过 WaitActive 等待运行许可，通过 WaitChange
// 等待状态变化。状态切换采用广播通道通知，超时等待不产生额外 goroutine。
package lifecycle

import (
	"sync"
	"time"
)

// State 生命周期状态。
type State int32

const (
	// StateStandby 备节点（任务与采集不运行）
	StateStandby State = iota
	// StateActive 主节点（任务与采集运行）
	StateActive
)

var (
	mu      sync.RWMutex
	current = StateStandby
	changed = make(chan struct{})
)

// Current 返回当前状态。
func Current() State {
	mu.RLock()
	defer mu.RUnlock()
	return current
}

// IsActive 是否为活动节点。
func IsActive() bool { return Current() == StateActive }

// Active 返回状态字符串（active/standby），供日志与接口展示。
func Active() string {
	if IsActive() {
		return "active"
	}
	return "standby"
}

// SetActive 设置状态并广播变化（状态未变化时不广播）。
func SetActive(currentState State) {
	mu.Lock()
	old := current
	current = currentState
	var notify chan struct{}
	if old != currentState {
		notify = changed
		changed = make(chan struct{})
	}
	mu.Unlock()
	if notify != nil {
		close(notify)
	}
}

// Enter 切换为活动节点并广播。
func Enter() { SetActive(StateActive) }

// WaitActive 阻塞直到节点变为活动状态（可带超时，超时返回 false）。
func WaitActive(timeout time.Duration) bool {
	_, ok := waitState(timeout, func(state State) bool { return state == StateActive })
	return ok
}

// WaitChange 阻塞直到状态发生变化（old 为调用前状态）或超时，返回当前状态。
func WaitChange(old State, timeout time.Duration) State {
	state, _ := waitState(timeout, func(state State) bool { return state != old })
	return state
}

// waitState 无额外 goroutine 的条件等待：订阅广播通道并在超时定时器上 select。
func waitState(timeout time.Duration, predicate func(State) bool) (State, bool) {
	deadline := time.Now().Add(timeout)
	for {
		mu.RLock()
		state := current
		wait := changed
		mu.RUnlock()
		if predicate(state) {
			return state, true
		}
		remaining := time.Until(deadline)
		if remaining <= 0 {
			return state, false
		}
		timer := time.NewTimer(remaining)
		select {
		case <-wait:
			if !timer.Stop() {
				select {
				case <-timer.C:
				default:
				}
			}
		case <-timer.C:
			mu.RLock()
			state = current
			mu.RUnlock()
			return state, predicate(state)
		}
	}
}
