package snmp

import (
	"context"
	"time"
)

// SnmpSet 带确认的 SNMP SET（默认 2 秒上下文超时）。
func (snmpCtl *SnmpCtl) SnmpSet(oid, textContent string) error {
	return snmpCtl.SnmpSetWithFeedback(oid, textContent)
}

// SnmpSetWithFeedback 带反馈确认的 SNMP SET。
func (snmpCtl *SnmpCtl) SnmpSetWithFeedback(oid, textContent string) error {
	ctx, cancel := context.WithTimeout(context.Background(), snmpTimeout)
	defer cancel()
	return snmpCtl.SnmpSetWithFeedbackContext(ctx, oid, textContent)
}

// waitForGather 等待采样信号或退出，期间递减采集等待计数。
func waitForGather() {
	for {
		select {
		case <-time.After(500 * time.Millisecond):
			gatherGuard.Lock()
			running := gatherGuard.running
			gatherGuard.Unlock()
			if !running {
				return
			}
		}
	}
}
