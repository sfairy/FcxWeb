package dlt645

import (
	"fmt"
	"time"
)

// sleepOrStop 等待给定时间；采集停止时提前返回。
func (dLT645Ctl *DLT645Ctl) sleepOrStop(duration time.Duration) bool {
	if duration < 0 {
		duration = 0
	}
	timer := time.NewTimer(duration)
	defer timer.Stop()
	<-timer.C
	return false
}

// safeDlt645Gather 在 recover 保护下执行一次 DL/T645 采集，将 panic 转为错误。
func safeDlt645Gather(callbackFunc func() error) (err error) {
	if callbackFunc == nil {
		return nil
	}
	defer func() {
		if recovered := recover(); recovered != nil {
			err = fmt.Errorf("dlt645: gather panic: %v", recovered)
		}
	}()
	return callbackFunc()
}
