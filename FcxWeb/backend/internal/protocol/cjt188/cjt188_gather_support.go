package cjt188

import (
	"fmt"
	"time"
)

// cjt188SleepOrStop 等待给定时间；采集通道关闭时提前返回 true。
func cjt188SleepOrStop(duration time.Duration) bool {
	if duration < 0 {
		duration = 0
	}
	gatherMu.Lock()
	ch := gatherCh
	gatherMu.Unlock()
	timer := time.NewTimer(duration)
	defer timer.Stop()
	select {
	case <-ch:
		return true
	case <-timer.C:
		return false
	}
}

// discardCjt188TCPClient 关闭并移除当前 concentrator 客户端连接。
func discardCjt188TCPClient() {
	clientMu.Lock()
	clientValue := client
	client = nil
	clientMu.Unlock()
	if clientValue != nil {
		_ = clientValue.Close()
	}
}

// safeCjt188Gather 在 recover 保护下执行一次采集回调，将 panic 转为错误。
func safeCjt188Gather(callbackFunc func() error) (err error) {
	if callbackFunc == nil {
		return nil
	}
	defer func() {
		if recovered := recover(); recovered != nil {
			err = fmt.Errorf("cjt188: gather panic: %v", recovered)
		}
	}()
	return callbackFunc()
}
