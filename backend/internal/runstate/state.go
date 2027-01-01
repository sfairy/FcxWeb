// Package runstate —— 主/备运行状态机。
// 逆向还原依据：legacy/analysis/symbols.json（Active/Current/Enter/IsActive/SetActive/
// WaitActive/WaitChange/init）。
// 语义：集群冗余（redundancy）场景下标记当前节点是否为活动节点；
// 采集任务据此决定是否运行。Enter 切换状态并唤醒等待者。
package runstate

import (
	"sync"
	"time"
)

// State 运行状态。
type State int32

const (
	// StateStandby 备节点
	StateStandby State = iota
	// StateActive 主节点
	StateActive
)

var (
	mu      sync.RWMutex
	current = StateStandby
	changed = sync.NewCond(&mu)
)

func init() {
	// 初始为备节点，等待冗余协商结果
	current = StateStandby
}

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

// SetActive 直接设置状态（不触发等待语义变化以外的副作用）。
func SetActive(currentState State) {
	mu.Lock()
	old := current
	current = currentState
	mu.Unlock()
	if old != currentState {
		changed.Broadcast()
	}
}

// Enter 切换为活动节点并广播。
func Enter() { SetActive(StateActive) }

// WaitActive 阻塞直到节点变为活动状态（可带超时，超时返回 false）。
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

// WaitChange 阻塞直到状态发生变化（old 为调用前状态）。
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

// waitCondTimeout 简化版条件等待：以轮询近似超时唤醒（避免依赖平台 API）。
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
