// Package comli —— ISMServer 逆向还原（Frame.go 续）。
// COMLI 帧组包/解析与命令码定义。
package comli

import (
	"encoding/binary"
	"errors"
	"time"
)

// COMLI 命令码。
const (
	comliCmdRead   byte = 0x52 // 'R' 读寄存器
	comliCmdWrite  byte = 0x57 // 'W' 写寄存器
	comliCmdSelect byte = 0x53 // 'S' 选表
	comliCmdAck    byte = 0x41 // 'A' 应答
	comliCmdNAK    byte = 0x4E // 'N' 否认
)

// COMLI 异常终码。
const (
	comliEndOK  byte = 0x00
	comliEndNAK byte = 0x15
)

const (
	// comliMaxRegisters 单帧最大寄存器数。
	comliMaxRegisters = 128
	// comliStampMask 事务序号掩码。
	comliStampMask = 0xFF
)

// errCOMLIClosed 客户端已关闭。
var errCOMLIClosed = errors.New("comli: client closed")

// errCOMLIArgs 参数非法。
var errCOMLIArgs = errors.New("comli: invalid arguments")

// errCOMLIEndCode 从站返回否认终码。
var errCOMLIEndCode = errors.New("comli: negative end code")

// buildRequest 组装 COMLI 请求帧（含校验和）。
func buildRequest(station int, cmd byte, offset, count int) []byte {
	out := make([]byte, 0, 8)
	out = append(out, byte(station&comliStampMask), cmd)
	out = append(out, byte(offset>>8), byte(offset))
	out = append(out, byte(count>>8), byte(count))
	out = append(out, comliChecksum(out))
	return out
}

// comliChecksum 计算帧校验和（字节累加取低 8 位）。
func comliChecksum(payloadBuffer []byte) byte {
	var sum byte
	for _, checksumValue := range payloadBuffer {
		sum += checksumValue
	}
	return sum
}

// decodeRegisters 从应答帧解析寄存器序列。
func decodeRegisters(frame []byte) ([]uint16, error) {
	if len(frame) < 4 {
		return nil, errCOMLIShortRead
	}
	if frame[1] == comliCmdNAK || frame[1] == comliEndNAK {
		return nil, errCOMLIEndCode
	}
	body := frame[2:]
	if len(body)%2 != 0 {
		body = body[:len(body)-1]
	}
	out := make([]uint16, 0, len(body)/2)
	for i := 0; i+1 < len(body); i += 2 {
		out = append(out, binary.BigEndian.Uint16(body[i:i+2]))
	}
	return out, nil
}

// waitCOMLIInterval 按间隔等待或提前退出。
func waitCOMLIInterval(duration time.Duration, done <-chan struct{}) bool {
	if duration <= 0 {
		return true
	}
	timer := time.NewTimer(duration)
	defer timer.Stop()
	select {
	case <-timer.C:
		return true
	case <-done:
		return false
	}
}

// buildFrame 组装 COMLI 帧（站号 + 命令 + 偏移 + 数量 + 校验和）。
func buildFrame(station int, cmd byte, offset, count int) []byte {
	return buildRequest(station, cmd, offset, count)
}

// parseFrame 解析应答帧：校验命令与长度后返回寄存器序列。
func parseFrame(frame []byte) ([]uint16, error) {
	return decodeRegisters(frame)
}
