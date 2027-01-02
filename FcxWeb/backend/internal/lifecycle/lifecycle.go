// Package lifecycle —— 统一运行生命周期状态机（主/备/fencing 节点切换）。
//
// 语义：集群冗余（redundancy）场景下标记当前节点角色：
//   - StateStandby 备节点（任务与协议采集不运行）
//   - StateActive 主节点（任务与协议采集运行）
//   - StateFencing 隔离/切换中（停止任务与采集，拒绝重复切换）
//
// 任务调度、协议采集与历史落库通过 IsActive/WaitActive 等待运行许可，
// 通过 Subscribe/WaitChange 订阅状态变更，切换不需要重启进程。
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
	// StateFencing 隔离中（停止任务与采集，等待切换完成）
	StateFencing
)

var (
	mu      sync.RWMutex
	current = StateStandby
	changed = make(chan struct{})
	subs    = map[chan State]struct{}{}
)

// ParseState 解析状态字符串：active/standby/fencing（非法返回 standby）。
func ParseState(text string) State {
	switch text {
	case "active", "ACTIVE", "Active", "primary", "master":
		return StateActive
	case "fencing", "FENCING", "Fencing", "isolated":
		return StateFencing
	default:
		return StateStandby
	}
}

// Current 返回当前状态。
func Current() State {
	mu.RLock()
	defer mu.RUnlock()
	return current
}

// IsActive 是否为活动节点。
func IsActive() bool { return Current() == StateActive }

// IsFencing 是否处于 fencing 隔离态。
func IsFencing() bool { return Current() == StateFencing }

// Active 返回状态字符串（active/standby/fencing），供日志与接口展示。
func Active() string {
	switch Current() {
	case StateActive:
		return "active"
	case StateFencing:
		return "fencing"
	default:
		return "standby"
	}
}

// SetActive 设置状态并广播变化（状态未变化时不广播）。
func SetActive(currentState State) {
	mu.Lock()
	old := current
	current = currentState
	var notify chan struct{}
	var recipients []chan State
	if old != currentState {
		notify = changed
		changed = make(chan struct{})
		recipients = make([]chan State, 0, len(subs))
		for sub := range subs {
			recipients = append(recipients, sub)
		}
	}
	mu.Unlock()
	if notify != nil {
		close(notify)
		for _, sub := range recipients {
			select {
			case sub <- currentState:
			default:
				// 订阅者未及时消费时丢弃旧事件，状态以 Current() 为准。
				select {
				case <-sub:
				default:
				}
				select {
				case sub <- currentState:
				default:
				}
			}
		}
	}
}

// SetRole 按字符串角色切换状态。
func SetRole(role string) { SetActive(ParseState(role)) }

// Enter 切换为活动节点并广播。
func Enter() { SetActive(StateActive) }

// Standby 切换为备节点并广播。
func Standby() { SetActive(StateStandby) }

// Fence 进入 fencing 隔离态并广播。
func Fence() { SetActive(StateFencing) }

// Subscribe 订阅角色状态变更：返回事件通道与取消订阅函数。
func Subscribe(buffer int) (<-chan State, func()) {
	if buffer <= 0 {
		buffer = 1
	}
	sub := make(chan State, buffer)
	mu.Lock()
	subs[sub] = struct{}{}
	mu.Unlock()
	cancel := func() {
		mu.Lock()
		if _, ok := subs[sub]; ok {
			delete(subs, sub)
			close(sub)
		}
		mu.Unlock()
	}
	return sub, cancel
}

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
