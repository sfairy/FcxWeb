// Package lifecycle —— 任务层生命周期状态机。
//
// 逆向还原依据：legacy/analysis/symbols.json 的 task/lifecycle 符号族
// （Active/Current/Enter/WaitActive/WaitChange）。
//
// 语义：任务调度层（TaskPlan/alarm/historydata 等）的运行许可状态机，
// 与 protocol/lifecycle 同构；任务协程在 WaitActive 通过后才开始调度。
package lifecycle

import (
	"sync"
	"time"
)

// State 生命周期状态
type State int32

const (
	// StateStandby 备（任务不调度）
	StateStandby State = iota
	// StateActive 主（任务调度中）
	StateActive
)

var (
	mu      sync.RWMutex
	current = StateStandby
	changed = sync.NewCond(&mu)
)

// Current 返回当前状态
func Current() State {
	mu.RLock()
	defer mu.RUnlock()
	return current
}

// Active 返回状态字符串（active/standby）
func Active() string {
	if Current() == StateActive {
		return "active"
	}
	return "standby"
}

// SetActive 设置状态并广播变化
func SetActive(currentState State) {
	mu.Lock()
	old := current
	current = currentState
	mu.Unlock()
	if old != currentState {
		changed.Broadcast()
	}
}

// Enter 切换为活动状态并广播（任务调度启动入口）
func Enter() { SetActive(StateActive) }

// IsActive 是否为活动状态
func IsActive() bool { return Current() == StateActive }

// WaitActive 阻塞直到活动状态或超时（超时返回 false）
func WaitActive(timeout time.Duration) bool {
	deadline := time.Now().Add(timeout)
	mu.Lock()
	defer mu.Unlock()
	for current != StateActive {
		remaining := time.Until(deadline)
		if remaining <= 0 {
			return false
		}
		waitCondTimeout(changed, remaining)
	}
	return true
}

// WaitChange 阻塞直到状态发生变化（old 为调用前状态）或超时
func WaitChange(old State, timeout time.Duration) State {
	deadline := time.Now().Add(timeout)
	mu.Lock()
	defer mu.Unlock()
	for current == old {
		remaining := time.Until(deadline)
		if remaining <= 0 {
			return current
		}
		waitCondTimeout(changed, remaining)
	}
	return current
}

// waitCondTimeout 以定时广播近似超时唤醒（避免依赖平台 API）
func waitCondTimeout(cond *sync.Cond, duration time.Duration) {
	done := make(chan struct{})
	go func() {
		time.Sleep(duration)
		cond.Broadcast()
		close(done)
	}()
	cond.Wait()
	<-done
}
