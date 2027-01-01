// Package fins —— ISMServer 逆向还原（Codec.go 续）。
// FINS 编解码与传输公共片段：区码、SID、内存区读写组包。
package fins

import (
	"encoding/binary"
	"errors"
	"strconv"
	"strings"
	"sync"
	"time"
)

// FINS 内存区码（Area Code）。
const (
	finsAreaCIO       byte = 0x10 // I/O 继电器
	finsAreaWR        byte = 0x11 // 工作继电器 W
	finsAreaH         byte = 0x12 // 保持继电器 H
	finsAreaA         byte = 0x30 // 辅助继电器 A
	finsAreaDM        byte = 0x02 // 数据存储器 DM
	finsAreaDR        byte = 0x20 // 计数器/定时器当前值
	finsAreaExtension byte = 0x13 // 扩展存储器
)

// FINS 命令码。
const (
	finsCmdMultiRead  byte = 0x01
	finsCmdMultiWrite byte = 0x02
	finsCmdFill       byte = 0x03
	finsCmdAreaChange byte = 0x05
)

// 单位标识与 SID 范围。
const (
	finsUnitDefault    byte = 0x00
	finsGatewayCPU     byte = 0x02
	finsResponseWait   byte = 0x02
	finsMaxSID         byte = 0xFF
	finsFirstSID       byte = 0x01
	finsTimeoutDefault      = 3 * time.Second
)

// errFinsClientClosed 客户端已关闭。
var errFinsClientClosed = errors.New("fins: client closed")

// errFinsTransportClosed 传输层已关闭。
var errFinsTransportClosed = errors.New("fins: transport closed")

// errFinsArgs 参数非法。
var errFinsArgs = errors.New("fins: invalid arguments")

// finsAddr FINS 节点寻址（网络/节点/单元）。
type finsAddr struct {
	DA  byte // 目的网络号
	GA  byte // 目的节点号
	SA  byte // 源节点号
	DA1 byte // 目的单元号
	SA1 byte // 源单元号
}

// nextFinsSID 递增 SID（0 保留，0x01~0xFF 循环）。
func nextFinsSID(cur byte) byte {
	if cur >= finsMaxSID {
		return finsFirstSID
	}
	return cur + 1
}

// applyDirectTCPUnit 写入 FINS TCP 单元标识。
func applyDirectTCPUnit(frame []byte, unit byte) []byte {
	if len(frame) < 13 {
		return frame
	}
	out := make([]byte, len(frame))
	copy(out, frame)
	out[12] = unit
	return out
}

// applyDirectUDPRoute 写入 FINS UDP 路由（网络/节点/单元）。
func applyDirectUDPRoute(frame []byte, route finsAddr) []byte {
	if len(frame) < 11 {
		return frame
	}
	out := make([]byte, len(frame))
	copy(out, frame)
	out[0], out[1], out[2] = route.DA, route.GA, route.SA
	out[3], out[4] = route.DA1, route.SA1
	return out
}

// finsAddressWord 将字节偏移转为字地址。
func finsAddressWord(offset int) int {
	if offset < 0 {
		return 0
	}
	return offset / 2
}

// finsAreaCodeForArea 按内存区名返回 FINS 区码。
func finsAreaCodeForArea(itemName string) (byte, bool) {
	switch itemName {
	case "CIO":
		return finsAreaCIO, true
	case "WR":
		return finsAreaWR, true
	case "HR", "H":
		return finsAreaH, true
	case "AR", "A":
		return finsAreaA, true
	case "DM":
		return finsAreaDM, true
	case "DR":
		return finsAreaDR, true
	}
	return 0, false
}

// parseFinsTag 解析标签为 (区码, 字偏移)。支持 "DM:100" / "CIO:10"。
func parseFinsTag(tag string) (byte, int, bool) {
	parts := strings.SplitN(strings.TrimSpace(tag), ":", 2)
	if len(parts) != 2 {
		return 0, 0, false
	}
	area, ok := finsAreaCodeForArea(strings.TrimSpace(parts[0]))
	if !ok {
		return 0, 0, false
	}
	offset, err := strconv.Atoi(strings.TrimSpace(parts[1]))
	if err != nil || offset < 0 {
		return 0, 0, false
	}
	return area, offset, true
}

// waitFinsTransportInterval 按间隔等待或提前退出，返回是否等待完成。
func waitFinsTransportInterval(duration time.Duration, done <-chan struct{}) bool {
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

// finsReadPayload 组装多点读取命令（FINS 头 10 字节 + 命令 + 区/位/字 + 字数）。
func finsReadPayload(sid byte, area byte, wordAddr, words int) []byte {
	out := make([]byte, 0, 20)
	out = append(out, finsGatewayCPU, finsResponseWait, 0x02, sid)
	out = append(out, finsCmdMultiRead, finsResponseWait)
	out = append(out, area)
	out = binary.BigEndian.AppendUint16(out, uint16(wordAddr&0xFFFF))
	out = binary.BigEndian.AppendUint16(out, uint16(words&0xFFFF))
	return out
}

// finsWritePayload 组装多点写入命令头（后接数据区）。
func finsWritePayload(sid byte, area byte, wordAddr int, count int) []byte {
	out := make([]byte, 0, 20)
	out = append(out, finsGatewayCPU, finsResponseWait, 0x02, sid)
	out = append(out, finsCmdMultiWrite, finsResponseWait)
	out = append(out, area)
	out = binary.BigEndian.AppendUint16(out, uint16(wordAddr&0xFFFF))
	out = binary.BigEndian.AppendUint16(out, uint16(count&0xFFFF))
	return out
}

// finsCheckEndCode 校验 FINS 终码，非 0 返回 EndCodeError。
func finsCheckEndCode(frame []byte) error {
	if len(frame) < 15 {
		return nil
	}
	if code := frame[13]; code != 0 {
		return &EndCodeError{EndCode: code}
	}
	return nil
}

// readFinsWords 从指定区读取若干字（经 TCP 传输）。
func readFinsWords(currentTcpTransport *tcpTransport, area byte, offset, words int) ([]byte, error) {
	if currentTcpTransport == nil {
		return nil, errFinsTransportClosed
	}
	if words <= 0 || words > 0x24F {
		return nil, errFinsArgs
	}
	payload := finsReadPayload(0x01, area, finsAddressWord(offset), words)
	frame, err := currentTcpTransport.exchange(payload)
	if err != nil {
		return nil, err
	}
	if err := finsCheckEndCode(frame); err != nil {
		return nil, err
	}
	if len(frame) < 17 {
		return nil, errFinsShortRead
	}
	return frame[17:], nil
}

// writeFinsWords 向指定区写入若干字。
func writeFinsWords(currentTcpTransport *tcpTransport, area byte, offset int, payloadBuffer []byte) error {
	if currentTcpTransport == nil {
		return errFinsTransportClosed
	}
	if len(payloadBuffer) == 0 || len(payloadBuffer)%2 != 0 {
		return errFinsArgs
	}
	words := len(payloadBuffer) / 2
	payload := finsWritePayload(0x01, area, finsAddressWord(offset), words)
	payload = append(payload, payloadBuffer...)
	frame, err := currentTcpTransport.exchange(payload)
	if err != nil {
		return err
	}
	return finsCheckEndCode(frame)
}

// readFinsBits 从指定区位读取若干位。
func readFinsBits(currentTcpTransport *tcpTransport, area byte, offset, bits int) ([]bool, error) {
	if currentTcpTransport == nil {
		return nil, errFinsTransportClosed
	}
	if bits <= 0 || bits > 0x24F*16 {
		return nil, errFinsArgs
	}
	words := (bits + 15) / 16
	raw, err := readFinsWords(currentTcpTransport, area, offset, words)
	if err != nil {
		return nil, err
	}
	out := make([]bool, 0, bits)
	for i := 0; i < bits; i++ {
		byteIdx := i / 8
		if byteIdx >= len(raw) {
			break
		}
		out = append(out, raw[byteIdx]&(1<<(uint(i)%8)) != 0)
	}
	return out, nil
}

// writeFinsBits 向指定区位写入若干位（读改写）。
func writeFinsBits(currentTcpTransport *tcpTransport, area byte, offset int, bits []bool) error {
	if currentTcpTransport == nil {
		return errFinsTransportClosed
	}
	if len(bits) == 0 || len(bits) > 0x24F*16 {
		return errFinsArgs
	}
	words := (len(bits) + 15) / 16
	raw, err := readFinsWords(currentTcpTransport, area, offset, words)
	if err != nil {
		return err
	}
	for len(raw) < words*2 {
		raw = append(raw, 0)
	}
	for i, bitsValue := range bits {
		byteIdx := i / 8
		if byteIdx >= len(raw) {
			break
		}
		mask := byte(1) << (uint(i) % 8)
		if bitsValue {
			raw[byteIdx] |= mask
		} else {
			raw[byteIdx] &^= mask
		}
	}
	return writeFinsWords(currentTcpTransport, area, offset, raw)
}

// 进程级 FINS 会话 ID 状态。
var (
	nodeSID   byte = finsFirstSID
	nodeSIDMu sync.Mutex
)

// nextSID 返回下一次可用的 FINS 会话 ID。
func nextSID() byte {
	nodeSIDMu.Lock()
	defer nodeSIDMu.Unlock()
	nodeSID = nextFinsSID(nodeSID)
	return nodeSID
}
