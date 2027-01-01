// Package iec104 —— ISMServer 逆向还原（Iec104Protocol.go）。
//
// 依据 legacy/analysis/symbols.json：包级提供采集通道生命周期（Iec104GatherStart /
// IEC104CloseChan / resetIEC104Chan / isChanClose / waitForGather）、命令解析
// （parseIEC104Command）、字符串转字节（str2bytes）与运行时事件（iec104RuntimeEvent）。
//
// 平台在本包中作为 IEC 60870-5-104 从站（被控站）侧转发：向下从 models 点表
// 取实时值，向上按 ASDU 语义把点位以 I 帧推送给主站，并处理主站下发的
// 遥控/遥调/总召/计数器请求/时钟同步命令。
package iec104

import (
	"errors"
	"fmt"
	"strconv"
	"strings"
	"sync"
	"time"

	"fcxweb/backend/internal/global"
)

// gatherChanTimeout 单次采集信号等待超时。
const gatherChanTimeout = 5 * time.Second

// 采集通道状态。
var gatherGuard = struct {
	sync.Mutex
	ch     chan struct{}
	closed bool
}{}

// initGatherChan 懒初始化采集通知通道。
func initGatherChan() chan struct{} {
	gatherGuard.Lock()
	defer gatherGuard.Unlock()
	if gatherGuard.ch == nil || gatherGuard.closed {
		gatherGuard.ch = make(chan struct{}, 1)
		gatherGuard.closed = false
	}
	return gatherGuard.ch
}

// IEC104CloseChan 关闭采集通知通道，终止采集循环。
func IEC104CloseChan() {
	gatherGuard.Lock()
	if !gatherGuard.closed && gatherGuard.ch != nil {
		close(gatherGuard.ch)
		gatherGuard.ch = nil
		gatherGuard.closed = true
	}
	gatherGuard.Unlock()
	stopIEC104Server()
}

// Iec104GatherStart 触发一轮 IEC104 采集（信号非阻塞投递）。
func Iec104GatherStart() {
	ch := initGatherChan()
	startIEC104Server()
	select {
	case ch <- struct{}{}:
	default:
	}
}

// resetIEC104Chan 重建采集通知通道。
func resetIEC104Chan() {
	gatherGuard.Lock()
	defer gatherGuard.Unlock()
	if gatherGuard.ch != nil && !gatherGuard.closed {
		close(gatherGuard.ch)
	}
	gatherGuard.ch = make(chan struct{}, 1)
	gatherGuard.closed = false
}

// isChanClose 判断采集通道是否已关闭。
func isChanClose() bool {
	gatherGuard.Lock()
	defer gatherGuard.Unlock()
	return gatherGuard.closed || gatherGuard.ch == nil
}

// waitForGather 阻塞等待采集信号，超时返回 false。
func waitForGather() bool {
	gatherGuard.Lock()
	ch := gatherGuard.ch
	closed := gatherGuard.closed
	gatherGuard.Unlock()
	if ch == nil || closed {
		return false
	}
	timer := time.NewTimer(gatherChanTimeout)
	defer timer.Stop()
	select {
	case <-ch:
		return true
	case <-timer.C:
		return false
	}
}

// parseIEC104Command 解析主站下发命令文本，返回 (类型标识, 信息体地址, 参数)。
// 支持形式：
//
//	"C_SC_NA_1:16#1001=1"    遥控（单点命令）
//	"C_CS_NA_1:16#2001=12.5" 遥调（设点/归一化命令）
//	"C_IC_NA_1:1"            总召
//	"C_CS_NA_1"              时钟同步
func parseIEC104Command(cmd string) (typeID uint8, ioa uint32, numericValue float64, err error) {
	cmd = strings.TrimSpace(cmd)
	if cmd == "" {
		return 0, 0, 0, errors.New("iec104: 命令为空")
	}
	commandName, rest, _ := strings.Cut(cmd, ":")
	typeID = typeIDFromName(strings.TrimSpace(commandName))
	if typeID == 0 {
		return 0, 0, 0, errors.New("iec104: 未知命令 " + cmd)
	}
	if rest == "" {
		return typeID, 0, 0, nil
	}
	addr, commandValue, _ := strings.Cut(rest, "=")
	addr = strings.TrimSpace(addr)
	ioa, err = parseIOA(addr)
	if err != nil {
		return typeID, 0, 0, err
	}
	if strings.TrimSpace(commandValue) == "" {
		return typeID, ioa, 0, nil
	}
	var count float64
	if currentCommandValue, serr := fmt.Sscanf(strings.TrimSpace(commandValue), "%g", &count); serr != nil || currentCommandValue == 0 {
		return typeID, ioa, 0, fmt.Errorf("iec104: 非法参数 %q", commandValue)
	}
	return typeID, ioa, count, nil
}

// parseIOA 解析信息体地址：十进制或 16# 前缀十六进制。
func parseIOA(text string) (uint32, error) {
	text = strings.TrimSpace(text)
	if text == "" {
		return 0, nil
	}
	hexPart := text
	if strings.HasPrefix(strings.ToLower(text), "16#") {
		hexPart = text[3:]
	}
	base, digits := 10, hexPart
	if hexPart != text {
		base = 16
	}
	number, err := strconv.ParseUint(digits, base, 32)
	if err != nil {
		return 0, err
	}
	if number > 0x1FFFFF {
		return 0, errors.New("iec104: 信息体地址越界 " + text)
	}
	return uint32(number), nil
}

// typeIDFromName 按命令名（助记符或编号）解析类型标识。
func typeIDFromName(itemName string) uint8 {
	switch strings.ToUpper(itemName) {
	case "C_SC_NA_1", "45", "KKS":
		return tiCSNDA1
	case "C_DC_NA_1", "46":
		return tiCDCNA1
	case "C_RC_NA_1", "50":
		return tiRCMNA1
	case "C_IC_NA_1", "37", "总召":
		return tiCICNA1
	case "C_CI_NB_1", "38":
		return tiCISNB1
	case "C_CS_NA_1", "103":
		return tiClockSyn
	case "C_RD_NA_1", "105":
		return tiCRNA1
	}
	return 0
}

// str2bytes 把 ASCII 字符串转为字节切片（104 无字符串信息体，仅用于
// 配置项与描述字段的统一字节化，避免各处重复 []byte(s) 转换）。
func str2bytes(text string) []byte {
	out := make([]byte, len(text))
	copy(out, text)
	return out
}

// bytes2str 是 str2bytes 的逆向操作。
func bytes2str(payload []byte) string { return string(payload) }

// iec104RuntimeEvent 记录一条 IEC104 运行时事件（连接/离线/命令/序号异常）。
func iec104RuntimeEvent(kind, device string, err error) {
	eventMessage := kind
	if device != "" {
		eventMessage += " device=" + device
	}
	if err != nil {
		eventMessage += " err=" + err.Error()
	}
	global.GetLogger().Info(eventMessage)
}
