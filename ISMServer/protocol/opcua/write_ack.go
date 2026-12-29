// Package opcua —— ISMServer 逆向还原（write_ack.go）。
//
// 依据 analysis/symbols.json：opcuaWriteAcknowledged 为写确认记录（已在
// opcuaProtocol.go 中实现，本文件保留写确认查询能力）。
package opcua

import "time"

// opcuaWriteAckAge 返回一条写确认距今时长，不存在时 ok=false。
func opcuaWriteAckAge(device, key string) (time.Duration, bool) {
	writeMu.Lock()
	at, ok := writeAck[device+"|"+key]
	writeMu.Unlock()
	if !ok {
		return 0, false
	}
	return time.Since(at), true
}
