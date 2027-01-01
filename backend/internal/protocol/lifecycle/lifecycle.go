// Package lifecycle —— 协议层生命周期状态机。
//
// 逆向还原依据：legacy/analysis/symbols.json 的 protocol/lifecycle 符号族
// （Active/Current/Enter/WaitActive/WaitChange），与 runstate 同构但独立，
// 供协议采集协程（modbus/mqtt/opcua 等 pthread）判断是否允许运行。
//
// 语义：协议层默认 standby；冗余协商或单机模式调用 Enter 切为 active；
// WaitActive 阻塞到 active（可超时），WaitChange 阻塞到状态变化。
package lifecycle

import (
	"sync"
	"time"
)

// State 生命周期状态
type State int32

const (
	// StateStandby 备（不采集）
	StateStandby State = iota
	// StateActive 主（采集中）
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

// Enter 切换为活动状态并广播（协议采集启动入口）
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
