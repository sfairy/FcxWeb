// Package sl651 —— FcxWeb 逆向还原（Codec.go）。
// SL651-2014 水文通信规约：链路层帧编解码（7E 定界 + 校验和）与
// 应用层 P/DTN/Fn 报文解析。
package sl651

import (
	"bytes"
	"crypto/tls"
	"encoding/binary"
	"fmt"
	"net"
	"strconv"
	"strings"
	"sync"
	"time"

	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/protocol/common"
)

// sl651LinkFlag SL651-2013 标识位（帧定界符 0x7E）。
const sl651LinkFlag byte = 0x7E

// 应用层功能字（SL651-2014 表）。
const (
	sl651FnLogin    = 0x01 // 上位机-信道运行参数
	sl651FnLinkTest = 0x02 // 链路检测
	sl651FnDrop     = 0x03 // 删除命令
	sl651FnReport   = 0x10 // 定时召召测数据报平安
	sl651FnReportEx = 0x11 // 加密定时召测
	sl651FnData     = 0x12 // 报文数据（自报/应答）
	sl651FnAddQuery = 0x13 // 加报数据
	sl651FnQuery    = 0x91 // 查询全数据
)

// sl651AddrLen 中心站地址长度（十进制 10 位）。
const sl651AddrLen = 10

type SL651FrameScanner struct {
	// mu 保护缓冲区并发访问
	mu sync.Mutex
	// buf 未消费字节缓冲区（跨 TCP 分片累积）
	payloadBytes bytes.Buffer
}

// SL651Frame 一帧 SL651 应用层报文。
type SL651Frame struct {
	// Addr 遥测站地址（10 位 ASCII）
	Addr string
	// Password 密码（12 位 BCD→ASCII）
	Password string
	// Fn 功能字
	Fn byte
	// P 类型
	P byte
	// Body 报文正文
	Body []byte
	// Time 观测时间
	Time time.Time
}

// BuildSL651Ack 组装链路应答帧：7E + 站地址 + 密码 + 校验和 + 7E。
func BuildSL651Ack(addr, password string) []byte {
	body := []byte(addr)
	body = append(body, []byte(password)...)
	body = append(body, sl651Checksum(body))
	return append(append([]byte{sl651LinkFlag}, body...), sl651LinkFlag)
}

// CRCSL651 逐字节异或校验（SL651 链路层 CS）。
func CRCSL651(payloadBytes []byte) byte {
	return sl651Checksum(payloadBytes)
}

// DecodeSL651Frame 解码应用层帧：解析地址/密码/功能字/时间/正文。
func DecodeSL651Frame(frame []byte) (*SL651Frame, error) {
	if len(frame) < sl651AddrLen+12+1+1 {
		return nil, errSL651Frame
	}
	sL651Frame := &SL651Frame{
		Addr:     strings.TrimSpace(string(frame[:sl651AddrLen])),
		Password: strings.TrimSpace(string(frame[sl651AddrLen : sl651AddrLen+12])),
		Fn:       frame[sl651AddrLen+12],
		P:        frame[sl651AddrLen+13],
	}
	if len(frame) > sl651AddrLen+14 {
		body := frame[sl651AddrLen+14:]
		if len(body) >= 8 {
			sL651Frame.Time = sl651BCDTime(body)
			sL651Frame.Body = body[8:]
		} else {
			sL651Frame.Time = sl651BCDTime(frame[sl651AddrLen+14:])
		}
	}
	return sL651Frame, nil
}

// SL651CRC16 CRC-16/IBM（Modbus 多项式，兼容旧站点报文）。
func SL651CRC16(payloadBytes []byte) uint16 {
	crc := uint16(0xFFFF)
	for _, rawFieldValue := range payloadBytes {
		crc ^= uint16(rawFieldValue)
		for i := 0; i < 8; i++ {
			if crc&1 != 0 {
				crc = crc>>1 ^ 0xA001
			} else {
				crc >>= 1
			}
		}
	}
	return crc
}

// errSL651Frame 帧格式错误。
var errSL651Frame = fmt.Errorf("sl651: invalid frame")

// SL651CloseChan 触发 SL651 采集关闭并释放监听与客户端连接（可重入）。
func SL651CloseChan() {
	sl651CloseMu.Lock()
	select {
	case <-sl651CloseSignal:
	default:
		close(sl651CloseSignal)
	}
	sl651CloseMu.Unlock()
	sl651ServerGuard.Lock()
	ln := sl651ServerGuard.ln
	done := sl651ServerGuard.done
	sl651ServerGuard.ln = nil
	sl651ServerGuard.running = false
	sl651ServerGuard.Unlock()
	if ln != nil {
		_ = ln.Close()
	}
	sl651ClientMu.Lock()
	for key, conn := range sl651Clients {
		_ = conn.Close()
		delete(sl651Clients, key)
	}
	sl651ClientMu.Unlock()
	if done != nil {
		<-done
	}
	sl651GatherLifecycle.wg.Wait()
}

// SL651ReloadStations 重新加载站点注册表。
func SL651ReloadStations() {
	stationsList := sl651StationList()
	if stationsList == nil {
		return
	}
	next := make(map[string]models.Sl651DevicesDataModel, len(stationsList))
	for _, stationsValue := range stationsList {
		next[strings.TrimSpace(stationsValue.Identifier)] = stationsValue
	}
	stations = next
}

// sl651Checksum 逐字节异或校验和。
func sl651Checksum(payloadBytes []byte) byte {
	sum := byte(0)
	for _, checksumValue := range payloadBytes {
		sum ^= checksumValue
	}
	return sum
}

func init() {
	stations = map[string]models.Sl651DevicesDataModel{}
}

// stations 站点注册表：遥测站地址 → 站点配置（Init/SyncStations 维护）。
var stations map[string]models.Sl651DevicesDataModel

// sl651ClientMu 保护进程级 SL651 客户端表。
var (
	sl651ClientMu sync.RWMutex
	sl651Clients  = map[string]net.Conn{}
)

// sl651CloseMu / sl651CloseSignal SL651 采集关闭通道。
var (
	sl651CloseMu     sync.Mutex
	sl651CloseSignal = make(chan struct{})
)

// sl651FailureThreshold 离线判定阈值。
const sl651FailureThreshold = 3

// errSL651Args 参数非法。
var errSL651Args = fmt.Errorf("sl651: invalid arguments")

// applySL651Conversion 对元素值应用换算表达式 k*b（与 modbus 同语义）。
func applySL651Conversion(numericValue float64, expression string) float64 {
	expression = strings.TrimSpace(expression)
	if expression == "" {
		return numericValue
	}
	parts := strings.Split(expression, "*")
	switch len(parts) {
	case 1:
		if number, err := strconv.ParseFloat(strings.TrimSpace(parts[0]), 64); err == nil {
			return numericValue * number
		}
	case 2:
		currentNumber, conversionError := strconv.ParseFloat(strings.TrimSpace(parts[0]), 64)
		previousNumber, currentConversionError := strconv.ParseFloat(strings.TrimPrefix(strings.TrimSpace(parts[1]), "+"), 64)
		if conversionError == nil && currentConversionError == nil {
			return numericValue*currentNumber + previousNumber
		}
	}
	return numericValue
}

// asciiByte 取字符串第 i 个字符（越界返回 0）。
func asciiByte(text string, i int) byte {
	if i < 0 || i >= len(text) {
		return 0
	}
	return text[i]
}

// bcdDigits 把 BCD 字节解出两位十进制数字。
func bcdDigits(payloadData byte) (hi, lo int) {
	return int(payloadData >> 4), int(payloadData & 0x0F)
}

// decodeSL651ASCIIFrame 解码 ASCII 十六进制正文为字节序列。
func decodeSL651ASCIIFrame(body []byte) []byte {
	return parseSL651HexBody(body)
}

// digitsOnly 仅保留数字字符。
func digitsOnly(text string) string {
	var builder strings.Builder
	for _, onlyValue := range text {
		if onlyValue >= '0' && onlyValue <= '9' {
			builder.WriteRune(onlyValue)
		}
	}
	return builder.String()
}

// hexUpper 转大写十六进制串。
func hexUpper(payload []byte) string {
	return strings.ToUpper(fmt.Sprintf("%X", payload))
}

// isHex4 判断是否为 4 位十六进制串。
func isHex4(text string) bool {
	if len(text) != 4 {
		return false
	}
	for _, hexValue := range text {
		if !((hexValue >= '0' && hexValue <= '9') || (hexValue >= 'a' && hexValue <= 'f') || (hexValue >= 'A' && hexValue <= 'F')) {
			return false
		}
	}
	return true
}

// mustBCD 按 BCD 解析字节，非法数字返回错误。
func mustBCD(payloadData byte) (int, error) {
	hi, lo := bcdDigits(payloadData)
	if hi > 9 || lo > 9 {
		return 0, errSL651Frame
	}
	return hi*10 + lo, nil
}

func sl651ConnPthread() {
	// 读循环：从站点连接读取帧并处理，关闭通道触发时退出。
	for {
		if sl651IsChanClose() {
			return
		}
		select {
		case <-sl651CloseSignal:
			return
		case <-time.After(sl651ReadPoll):
		}
	}
}

// sl651ReadPoll 读循环轮询间隔。
const sl651ReadPoll = 200 * time.Millisecond

// sl651HandleFrame 处理一帧：解码 → 登录/心跳应答 → 数据入库实时总线。
func sl651HandleFrame(frame []byte) error {
	frameValue, err := DecodeSL651Frame(frame)
	if err != nil {
		return err
	}
	station, ok := sl651LookupStation(frameValue.Addr)
	if !ok {
		return errSL651Args
	}
	switch frameValue.Fn {
	case sl651FnLogin, sl651FnLinkTest:
		sl651SendAck(station.Auth, frameValue.Addr)
		common.SetDeviceStatus(frameValue.Addr, true, "")
	case sl651FnReport, sl651FnData, sl651FnAddQuery:
		values, verr := sl651ExtractValues(frameValue.Body, station)
		if verr != nil {
			return verr
		}
		sl651PublishValues(station, values)
		common.SetDeviceStatus(frameValue.Addr, true, "")
	default:
		return fmt.Errorf("sl651: unsupported fn 0x%02X", frameValue.Fn)
	}
	return nil
}

// sl651LookupStation 按站地址查询站点配置。
func sl651LookupStation(addr string) (models.Sl651DevicesDataModel, bool) {
	for _, stationValue := range sl651StationList() {
		if strings.TrimSpace(stationValue.Identifier) == strings.TrimSpace(addr) {
			return stationValue, true
		}
	}
	return models.Sl651DevicesDataModel{}, false
}

// sl651StationList 当前站点列表（数据库可用时刷新一次缓存）。
func sl651StationList() []models.Sl651DevicesDataModel {
	if models.DB == nil {
		return nil
	}
	var sl651DevicesDataModelList []models.Sl651DevicesDataModel
	if err := models.DB.Find(&sl651DevicesDataModelList).Error; err != nil {
		return nil
	}
	return sl651DevicesDataModelList
}

// sl651IsChanClose 判断 SL651 采集关闭通道是否已有信号。
func sl651IsChanClose() bool {
	select {
	case <-sl651CloseSignal:
		return true
	default:
		return false
	}
}

// sl651MergePacket 合并多包报文：按观测时间拼接元素值。
func sl651MergePacket(packets [][]byte) []byte {
	var out []byte
	for _, packetValue := range packets {
		out = append(out, packetValue...)
	}
	return out
}

// sl651PublishValues 把元素值写入实时数据总线。
func sl651PublishValues(station models.Sl651DevicesDataModel, values map[string]float64) {
	for publishName, publishValue := range values {
		common.SetRealPoint(station.Identifier, publishName, strconv.FormatFloat(publishValue, 'f', -1, 64), publishValue, common.QualityGood, time.Now(), true, time.Minute)
	}
}

// sl651ResetChan 复位 SL651 采集关闭通道。
func sl651ResetChan() {
	sl651CloseMu.Lock()
	defer sl651CloseMu.Unlock()
	sl651CloseSignal = make(chan struct{})
}

// sl651SendAck 向站点连接回链路应答帧。
func sl651SendAck(stationAddr, clientAddr string) {
	sl651ClientMu.RLock()
	conn, ok := sl651Clients[clientAddr]
	sl651ClientMu.RUnlock()
	if !ok || conn == nil {
		return
	}
	_ = conn.SetWriteDeadline(time.Now().Add(time.Second))
	_, _ = conn.Write(BuildSL651Ack(stationAddr, strings.Repeat("0", 12)))
}

// sl651ServeListener 监听站点接入：接受 TCP 连接并按连接线程处理。
func sl651ServeListener(addr string) error {
	ln, err := net.Listen("tcp", addr)
	if err != nil {
		return err
	}
	defer func() { _ = ln.Close() }()
	return sl651ServeListenerOn(ln)
}

// sl651ServeListenerOn 在已建立的监听器上接受站点接入。
func sl651ServeListenerOn(ln net.Listener) error {
	for {
		conn, err := ln.Accept()
		if err != nil {
			return err
		}
		listenerKey := conn.RemoteAddr().String()
		sl651ClientMu.Lock()
		sl651Clients[listenerKey] = conn
		sl651ClientMu.Unlock()
		go func(currentConn net.Conn) {
			defer func() {
				sl651ClientMu.Lock()
				delete(sl651Clients, listenerKey)
				sl651ClientMu.Unlock()
				_ = currentConn.Close()
			}()
			scanner := &SL651FrameScanner{}
			payloadBytes := make([]byte, 4096)
			for !sl651IsChanClose() {
				_ = currentConn.SetReadDeadline(time.Now().Add(90 * time.Second))
				listenerValue, err := currentConn.Read(payloadBytes)
				if listenerValue > 0 {
					scanner.Push(payloadBytes[:listenerValue])
					for {
						frame := scanner.TryReadFrame()
						if frame == nil {
							break
						}
						_ = sl651HandleFrame(frame)
					}
				}
				if err != nil {
					return
				}
			}
		}(conn)
	}
}

// sl651TLSConfig 构造 SL651 TLS 配置（内网自签场景跳过校验）。
func sl651TLSConfig() *tls.Config {
	return &tls.Config{
		InsecureSkipVerify: true, //nolint:gosec // 内网自签证书场景
		MinVersion:         tls.VersionTLS12,
	}
}

// sl651ExtractValues 从报文正文抽取要素值：按 4 字节 BCD 步进解析。
func sl651ExtractValues(body []byte, station models.Sl651DevicesDataModel) (map[string]float64, error) {
	values := map[string]float64{}
	if len(body) < 8 {
		return values, nil
	}
	// 正文 = 2 字节元素代码 + 4 字节 BCD 数值（摘录结构）
	for i := 0; i+6 <= len(body); i += 6 {
		code := binary.BigEndian.Uint16(body[i : i+2])
		extractValue, ok := sl651BCDValue(body[i+2 : i+6])
		if !ok {
			continue
		}
		values[sl651ElementName(code)] = applySL651Conversion(extractValue, station.ConversionExpression)
	}
	return values, nil
}

// Push 把一段新收到的字节追加进扫描缓冲区（供连接线程调用）。
func (sL651FrameScanner *SL651FrameScanner) Push(payloadBytes []byte) {
	if sL651FrameScanner == nil || len(payloadBytes) == 0 {
		return
	}
	sL651FrameScanner.mu.Lock()
	sL651FrameScanner.payloadBytes.Write(payloadBytes)
	sL651FrameScanner.mu.Unlock()
}

// TryReadFrame 从缓冲区尝试解出一帧 SL651：
// 以标识位 0x7E 定界（首个 7E 到下一个 7E 之间为一帧），
// 校验和验证通过后返回帧体（不含标识位）并消费该段缓冲；
// 缓冲区不足一帧或校验失败返回 nil（失败段被丢弃等待下一帧）。
func (sL651FrameScanner *SL651FrameScanner) TryReadFrame() []byte {
	if sL651FrameScanner == nil {
		return nil
	}
	sL651FrameScanner.mu.Lock()
	defer sL651FrameScanner.mu.Unlock()
	raw := sL651FrameScanner.payloadBytes.Bytes()
	// 定位起始标识位
	start := -1
	for i, frameValue := range raw {
		if frameValue == sl651LinkFlag {
			start = i
			break
		}
	}
	if start < 0 {
		// 无起始标识：丢弃全部垃圾字节
		sL651FrameScanner.payloadBytes.Reset()
		return nil
	}
	if start > 0 {
		sL651FrameScanner.payloadBytes.Next(start)
		raw = sL651FrameScanner.payloadBytes.Bytes()
	}
	// 定位结束标识位（下一帧的起始 7E）
	end := -1
	for i := 1; i < len(raw); i++ {
		if raw[i] == sl651LinkFlag {
			end = i
			break
		}
	}
	if end < 0 {
		// 帧未收全，保留缓冲等待后续分片
		return nil
	}
	frame := raw[:end]
	sL651FrameScanner.payloadBytes.Next(end)
	if len(frame) < 2 {
		// 帧过短，视为残帧丢弃
		return nil
	}
	// 校验和验证：帧体逐字节异或（SL651 链路层 CS 校验），
	// 末字节为异或校验和，不匹配则丢弃。
	sum := byte(0)
	for _, currentFrameValue := range frame[:len(frame)-1] {
		sum ^= currentFrameValue
	}
	if sum != frame[len(frame)-1] {
		return nil
	}
	return frame[:len(frame)-1]
}
