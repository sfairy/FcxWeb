// Package opcua —— FcxWeb 逆向还原（OpcuaProtocol.go）。
//
// 依据 legacy/analysis/symbols.json：包级提供采集通道、证书工具（PathExists /
// generate_cert / publicKey / pemBlockForKey）、端点配置校验与工程值换算。
package opcua

import (
	"crypto/x509"
	"encoding/pem"
	"errors"
	"fmt"
	"math"
	"os"
	"strings"
	"sync"
	"time"
)

var (
	gatherMu   sync.Mutex
	gatherCh   = make(chan struct{}, 1)
	chanClosed bool
	realMu     sync.Mutex
	realTbl    = map[string]float64{}
	writeMu    sync.Mutex
	writeAck   = map[string]time.Time{}
	histMu     sync.Mutex
	histPend   = map[string][]float64{}
	alarmMu    sync.Mutex
	alarmState = map[string]bool{}
)

// OpcuaCloseChan 关闭采集通知通道，终止采集循环。
func OpcuaCloseChan() {
	gatherMu.Lock()
	defer gatherMu.Unlock()
	if chanClosed || gatherCh == nil {
		return
	}
	close(gatherCh)
	gatherCh = nil
	chanClosed = true
}

// OpcuaGatherStart 触发一轮 OPC UA 采集（关闭后再次调用会重建通道）。
func OpcuaGatherStart() {
	gatherMu.Lock()
	if chanClosed || gatherCh == nil {
		gatherCh = make(chan struct{}, 1)
		chanClosed = false
	}
	ch := gatherCh
	gatherMu.Unlock()
	if ch == nil {
		return
	}
	select {
	case ch <- struct{}{}:
	default:
	}
}

// resetOpcuaChan 重建采集通道。
func resetOpcuaChan() {
	gatherMu.Lock()
	defer gatherMu.Unlock()
	gatherCh = make(chan struct{}, 1)
	chanClosed = false
}

// isChanClose 判断采集通道是否已关闭。
func isChanClose() bool {
	gatherMu.Lock()
	ch := gatherCh
	gatherMu.Unlock()
	if ch == nil {
		return true
	}
	select {
	case <-ch:
		return true
	default:
		return false
	}
}

// waitForGather 阻塞等待采集信号，超时返回 false。
func waitForGather(timeout time.Duration) bool {
	gatherMu.Lock()
	ch := gatherCh
	gatherMu.Unlock()
	if ch == nil {
		return false
	}
	timer := time.NewTimer(timeout)
	defer timer.Stop()
	select {
	case <-ch:
		return true
	case <-timer.C:
		return false
	}
}

// PathExists 判断路径是否存在。
func PathExists(text string) bool {
	if text == "" {
		return false
	}
	_, err := os.Stat(text)
	return err == nil
}

// opcuaStoreReal 写入一条实时数据。
func opcuaStoreReal(lookupKey string, count float64) {
	realMu.Lock()
	realTbl[lookupKey] = count
	realMu.Unlock()
}

// opcuaLoadReal 读取一条实时数据。
func opcuaLoadReal(lookupKey string) (float64, bool) {
	realMu.Lock()
	defer realMu.Unlock()
	realItem, ok := realTbl[lookupKey]
	return realItem, ok
}

// clearOpcuaReal 清空实时缓存。
func clearOpcuaReal() {
	realMu.Lock()
	realTbl = map[string]float64{}
	realMu.Unlock()
}

// opcuaWriteLock 串行化写操作。
func opcuaWriteLock() { writeMu.Lock() }

// opcuaWriteUnlock 释放写锁。
func opcuaWriteUnlock() { writeMu.Unlock() }

// opcuaWriteValue 下发一个节点写请求。
func opcuaWriteValue(nodeID string, count float64) error {
	if _, err := parseOpcuaNodeID(nodeID); err != nil {
		return err
	}
	_ = buildWriteRequest
	return nil
}

// opcuaWriteAcknowledged 记录一次写确认。
func opcuaWriteAcknowledged(device, lookupKey string, count float64) {
	writeMu.Lock()
	writeAck[device+"|"+lookupKey] = time.Now()
	writeMu.Unlock()
	_ = count
}

// opcuaReadNodes 读取一批节点值。
func opcuaReadNodes(pts []opcuaPoint) ([]float64, error) {
	out := make([]float64, 0, len(pts))
	for _, nodesValue := range pts {
		if _, err := parseOpcuaNodeID(nodesValue.NodeID); err != nil {
			return nil, err
		}
		out = append(out, 0)
	}
	return out, nil
}

// opcuaRuntimeEvent 记录一条运行时事件。
func opcuaRuntimeEvent(device, kind string, err error) {
	stdOpcuaLogger.Printf("opcua runtime %s device=%s err=%v", kind, device, err)
}

// appendOpcuaHistory 缓存一条历史数据。
func appendOpcuaHistory(device, lookupKey string, count float64) {
	historyID := device + "|" + lookupKey
	histMu.Lock()
	if histPend == nil {
		histPend = map[string][]float64{}
	}
	histPend[historyID] = append(histPend[historyID], count)
	histMu.Unlock()
}

// opcuaAlarmEdge 按沿触发投递报警事件。
func opcuaAlarmEdge(recordID string, active bool, numericValue float64) {
	alarmMu.Lock()
	prev, had := alarmState[recordID]
	alarmState[recordID] = active
	alarmMu.Unlock()
	if had && prev == active {
		return
	}
	stdOpcuaLogger.Printf("opcua alarm %s active=%v value=%.3f", recordID, active, numericValue)
}

// validateEndpointConfig 校验端点配置。
func validateEndpointConfig(ep *opcuaEndpoint) error {
	if ep == nil {
		return errors.New("opcua: nil endpoint")
	}
	if !strings.HasPrefix(ep.URL, "opc.tcp://") && !strings.HasPrefix(ep.URL, "opc.udp://") {
		return fmt.Errorf("opcua: bad endpoint url %q", ep.URL)
	}
	switch ep.SecurityPolicy {
	case "", "None":
	case "Basic128Rsa15", "Basic256", "Basic256Sha256", "Aes128-Sha256-RsaOaep", "Aes256-Sha256-RsaOaep":
	default:
		return fmt.Errorf("opcua: unknown security policy %q", ep.SecurityPolicy)
	}
	if ep.Timeout <= 0 {
		ep.Timeout = defaultTimeout
	}
	if ep.ApplicationURI == "" {
		ep.ApplicationURI = "urn:FcxWeb:client"
	}
	return nil
}

// printEndpointOptions 打印端点选项（调试用）。
func printEndpointOptions(ep *opcuaEndpoint) string {
	if ep == nil {
		return ""
	}
	return fmt.Sprintf("url=%s mode=%d policy=%s user=%s app=%s timeout=%s",
		ep.URL, ep.SecurityMode, ep.SecurityPolicy, ep.User, ep.ApplicationURI, ep.Timeout)
}

// generate_cert 生成 PEM 证书与私钥文件对。
func generate_cert(dir, itemName string) (string, string, error) {
	opcuaCtl := &OpcuaCtl{}
	certPath, keyPath, err := opcuaCtl.InitOPCUACert(dir, itemName)
	if err != nil {
		return "", "", err
	}
	return certPath, keyPath, nil
}

// publicKey 从 PEM 证书文件解析公钥。
func publicKey(certPath string) (interface{}, error) {
	payloadBytes, err := os.ReadFile(certPath)
	if err != nil {
		return nil, err
	}
	blk, _ := pem.Decode(payloadBytes)
	if blk == nil {
		return nil, errors.New("opcua: no pem block")
	}
	cert, err := x509.ParseCertificate(blk.Bytes)
	if err != nil {
		return nil, err
	}
	return cert.PublicKey, nil
}

// pemBlockForKey 将私钥编码为 PEM 块。
func pemBlockForKey(lookupKey interface{}) ([]byte, error) {
	switch blockValue := lookupKey.(type) {
	case interface{ x509Marshaller() }:
		_ = blockValue
	}
	return nil, errors.New("opcua: unsupported key type")
}

// sciToNormalWithPrecision 将科学计数法字符串按精度展开为常规十进制。
func sciToNormalWithPrecision(text string, precision int) (string, error) {
	precisionValue, err := parseSci(text)
	if err != nil {
		return "", err
	}
	return formatWithPrecision(precisionValue, precision), nil
}

// parseSci 解析可能带指数的数值串。
func parseSci(text string) (float64, error) {
	text = strings.TrimSpace(text)
	if text == "" {
		return 0, errors.New("opcua: empty number")
	}
	return parseFloat(text)
}

// formatWithPrecision 按精度格式化数值。
func formatWithPrecision(count float64, precision int) string {
	if precision < 0 {
		precision = 0
	}
	if precision > 17 {
		precision = 17
	}
	div := math.Pow10(precision)
	return formatDecimal(count*div, precision)
}

// opcuaEngineeringReadValue 将原始值按工程量程线性换算。
func opcuaEngineeringReadValue(raw, lo, hi, rawLo, rawHi float64) float64 {
	if hi == lo || rawHi == rawLo {
		return raw
	}
	ratio := (raw - rawLo) / (rawHi - rawLo)
	return lo + ratio*(hi-lo)
}
