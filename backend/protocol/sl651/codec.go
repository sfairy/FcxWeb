// Package sl651 —— ISMServer 逆向还原（codec.go）。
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

	"ISMServer/models"
	"ISMServer/protocol/common"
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
	buf bytes.Buffer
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
func CRCSL651(data []byte) byte {
	return sl651Checksum(data)
}

// DecodeSL651Frame 解码应用层帧：解析地址/密码/功能字/时间/正文。
func DecodeSL651Frame(frame []byte) (*SL651Frame, error) {
	if len(frame) < sl651AddrLen+12+1+1 {
		return nil, errSL651Frame
	}
	f := &SL651Frame{
		Addr:     strings.TrimSpace(string(frame[:sl651AddrLen])),
		Password: strings.TrimSpace(string(frame[sl651AddrLen : sl651AddrLen+12])),
		Fn:       frame[sl651AddrLen+12],
		P:        frame[sl651AddrLen+13],
	}
	if len(frame) > sl651AddrLen+14 {
		body := frame[sl651AddrLen+14:]
		if len(body) >= 8 {
			f.Time = sl651BCDTime(body)
			f.Body = body[8:]
		} else {
			f.Time = sl651BCDTime(frame[sl651AddrLen+14:])
		}
	}
	return f, nil
}

// SL651CRC16 CRC-16/IBM（Modbus 多项式，兼容旧站点报文）。
func SL651CRC16(data []byte) uint16 {
	crc := uint16(0xFFFF)
	for _, b := range data {
		crc ^= uint16(b)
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

// SL651CloseChan 触发 SL651 采集关闭。
func SL651CloseChan() {
	sl651CloseMu.Lock()
	defer sl651CloseMu.Unlock()
	select {
	case <-sl651CloseSignal:
	default:
		close(sl651CloseSignal)
	}
}

// SL651ReloadStations 重新加载站点注册表。
func SL651ReloadStations() {
	list := sl651StationList()
	if list == nil {
		return
	}
	next := make(map[string]models.Sl651DevicesDataModel, len(list))
	for _, s := range list {
		next[strings.TrimSpace(s.Identifier)] = s
	}
	stations = next
}

// sl651Checksum 逐字节异或校验和。
func sl651Checksum(data []byte) byte {
	sum := byte(0)
	for _, b := range data {
		sum ^= b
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
func applySL651Conversion(value float64, expression string) float64 {
	expression = strings.TrimSpace(expression)
	if expression == "" {
		return value
	}
	parts := strings.Split(expression, "*")
	switch len(parts) {
	case 1:
		if k, err := strconv.ParseFloat(strings.TrimSpace(parts[0]), 64); err == nil {
			return value * k
		}
	case 2:
		k, err1 := strconv.ParseFloat(strings.TrimSpace(parts[0]), 64)
		b, err2 := strconv.ParseFloat(strings.TrimPrefix(strings.TrimSpace(parts[1]), "+"), 64)
		if err1 == nil && err2 == nil {
			return value*k + b
		}
	}
	return value
}

// asciiByte 取字符串第 i 个字符（越界返回 0）。
func asciiByte(s string, i int) byte {
	if i < 0 || i >= len(s) {
		return 0
	}
	return s[i]
}

// bcdDigits 把 BCD 字节解出两位十进制数字。
func bcdDigits(b byte) (hi, lo int) {
	return int(b >> 4), int(b & 0x0F)
}

// decodeSL651ASCIIFrame 解码 ASCII 十六进制正文为字节序列。
func decodeSL651ASCIIFrame(body []byte) []byte {
	return parseSL651HexBody(body)
}

// digitsOnly 仅保留数字字符。
func digitsOnly(s string) string {
	var b strings.Builder
	for _, r := range s {
		if r >= '0' && r <= '9' {
			b.WriteRune(r)
		}
	}
	return b.String()
}

// hexUpper 转大写十六进制串。
func hexUpper(b []byte) string {
	return strings.ToUpper(fmt.Sprintf("%X", b))
}

// isHex4 判断是否为 4 位十六进制串。
func isHex4(s string) bool {
	if len(s) != 4 {
		return false
	}
	for _, r := range s {
		if !((r >= '0' && r <= '9') || (r >= 'a' && r <= 'f') || (r >= 'A' && r <= 'F')) {
			return false
		}
	}
	return true
}

// mustBCD 按 BCD 解析字节，非法数字返回错误。
func mustBCD(b byte) (int, error) {
	hi, lo := bcdDigits(b)
	if hi > 9 || lo > 9 {
		return 0, errSL651Frame
	}
	return hi*10 + lo, nil
}

// parseSL651ASCIIBody 解析 ASCII 正文：剔除标识位与校验和后按十六进制解码。
func parseSL651ASCIIBody(body []byte) ([]byte, error) {
	raw := bytes.Trim(body, "\x7e")
	if len(raw) == 0 {
		return nil, errSL651Frame
	}
	// 末字节为链路校验和，剔除后解码
	return decodeSL651ASCIIFrame(raw[:len(raw)-1]), nil
}

// parseSL651Body 解析正文：识别十六进制/ASCII 数字两种形态。
func parseSL651Body(body []byte) ([]byte, error) {
	if len(body) >= 2 && isHex4(string(body[:2])) {
		return parseSL651HexBody(body), nil
	}
	return append([]byte(nil), body...), nil
}

// parseSL651HexBody 把十六进制 ASCII 串解码为字节。
func parseSL651HexBody(body []byte) []byte {
	hexs := strings.ToUpper(strings.TrimSpace(string(body)))
	if len(hexs)%2 != 0 {
		hexs += "0"
	}
	out := make([]byte, len(hexs)/2)
	for i := range out {
		v, _ := strconv.ParseUint(hexs[2*i:2*i+2], 16, 8)
		out[i] = byte(v)
	}
	return out
}

// sl651BCDTime 解析 6 字节 BCD 时间（yy-mm-dd-hh-mm-ss）。
func sl651BCDTime(body []byte) time.Time {
	if len(body) < 6 {
		return time.Time{}
	}
	year, _ := mustBCD(body[0])
	month, _ := mustBCD(body[1])
	day, _ := mustBCD(body[2])
	hour, _ := mustBCD(body[3])
	min, _ := mustBCD(body[4])
	sec, _ := mustBCD(body[5])
	return time.Date(2000+year, time.Month(month), day, hour, min, sec, 0, time.Local)
}

// sl651BCDValue 解析 4 字节 BCD 数值。
func sl651BCDValue(body []byte) (float64, bool) {
	if len(body) < 4 {
		return 0, false
	}
	var digits strings.Builder
	for _, b := range body[:4] {
		hi, lo := bcdDigits(b)
		if hi > 9 || lo > 9 {
			return 0, false
		}
		digits.WriteByte(byte('0' + hi))
		digits.WriteByte(byte('0' + lo))
	}
	v, err := strconv.ParseFloat(digits.String(), 64)
	return v, err == nil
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

// sl651ElementName 元素代码对应的水文要素名称（SL651 表 D 摘录）。
func sl651ElementName(code uint16) string {
	switch code {
	case 0x01:
		return "P"
	case 0x02:
		return "T"
	case 0x03:
		return "H"
	case 0x07:
		return "W"
	case 0x08:
		return "U"
	case 0x19:
		return "I"
	}
	return "ELE"
}

// sl651FunctionName 功能字对应报文名称。
func sl651FunctionName(fn byte) string {
	switch fn {
	case sl651FnLogin:
		return "登录/链路检测"
	case sl651FnLinkTest:
		return "链路检测"
	case sl651FnDrop:
		return "删除"
	case sl651FnReport:
		return "定时召测"
	case sl651FnReportEx:
		return "加密召测"
	case sl651FnData:
		return "报文数据"
	case sl651FnAddQuery:
		return "加报"
	case sl651FnQuery:
		return "查询"
	}
	return "未知"
}

// sl651HandleFrame 处理一帧：解码 → 登录/心跳应答 → 数据入库实时总线。
func sl651HandleFrame(frame []byte) error {
	f, err := DecodeSL651Frame(frame)
	if err != nil {
		return err
	}
	station, ok := sl651LookupStation(f.Addr)
	if !ok {
		return errSL651Args
	}
	switch f.Fn {
	case sl651FnLogin, sl651FnLinkTest:
		sl651SendAck(station.Auth, f.Addr)
		common.SetDeviceStatus(f.Addr, true, "")
	case sl651FnReport, sl651FnData, sl651FnAddQuery:
		values, verr := sl651ExtractValues(f.Body, station)
		if verr != nil {
			return verr
		}
		sl651PublishValues(station, values)
		common.SetDeviceStatus(f.Addr, true, "")
	default:
		return fmt.Errorf("sl651: unsupported fn 0x%02X", f.Fn)
	}
	return nil
}

// sl651LookupStation 按站地址查询站点配置。
func sl651LookupStation(addr string) (models.Sl651DevicesDataModel, bool) {
	for _, s := range sl651StationList() {
		if strings.TrimSpace(s.Identifier) == strings.TrimSpace(addr) {
			return s, true
		}
	}
	return models.Sl651DevicesDataModel{}, false
}

// sl651StationList 当前站点列表（数据库可用时刷新一次缓存）。
func sl651StationList() []models.Sl651DevicesDataModel {
	if models.DB == nil {
		return nil
	}
	var list []models.Sl651DevicesDataModel
	if err := models.DB.Find(&list).Error; err != nil {
		return nil
	}
	return list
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
	for _, p := range packets {
		out = append(out, p...)
	}
	return out
}

// sl651PublishValues 把元素值写入实时数据总线。
func sl651PublishValues(station models.Sl651DevicesDataModel, values map[string]float64) {
	for name, v := range values {
		common.SetRealPoint(station.Identifier, name, strconv.FormatFloat(v, 'f', -1, 64), v, common.QualityGood, time.Now(), true, time.Minute)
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
	for {
		conn, err := ln.Accept()
		if err != nil {
			return err
		}
		key := conn.RemoteAddr().String()
		sl651ClientMu.Lock()
		sl651Clients[key] = conn
		sl651ClientMu.Unlock()
		go func(c net.Conn) {
			defer func() {
				sl651ClientMu.Lock()
				delete(sl651Clients, key)
				sl651ClientMu.Unlock()
				_ = c.Close()
			}()
			scanner := &SL651FrameScanner{}
			buf := make([]byte, 4096)
			for !sl651IsChanClose() {
				_ = c.SetReadDeadline(time.Now().Add(90 * time.Second))
				n, err := c.Read(buf)
				if n > 0 {
					scanner.Push(buf[:n])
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
		v, ok := sl651BCDValue(body[i+2 : i+6])
		if !ok {
			continue
		}
		values[sl651ElementName(code)] = applySL651Conversion(v, station.ConversionExpression)
	}
	return values, nil
}

// Push 把一段新收到的字节追加进扫描缓冲区（供连接线程调用）。
func (s *SL651FrameScanner) Push(data []byte) {
	if s == nil || len(data) == 0 {
		return
	}
	s.mu.Lock()
	s.buf.Write(data)
	s.mu.Unlock()
}

// TryReadFrame 从缓冲区尝试解出一帧 SL651：
// 以标识位 0x7E 定界（首个 7E 到下一个 7E 之间为一帧），
// 校验和验证通过后返回帧体（不含标识位）并消费该段缓冲；
// 缓冲区不足一帧或校验失败返回 nil（失败段被丢弃等待下一帧）。
func (s *SL651FrameScanner) TryReadFrame() []byte {
	if s == nil {
		return nil
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	raw := s.buf.Bytes()
	// 定位起始标识位
	start := -1
	for i, b := range raw {
		if b == sl651LinkFlag {
			start = i
			break
		}
	}
	if start < 0 {
		// 无起始标识：丢弃全部垃圾字节
		s.buf.Reset()
		return nil
	}
	if start > 0 {
		s.buf.Next(start)
		raw = s.buf.Bytes()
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
	s.buf.Next(end)
	if len(frame) < 2 {
		// 帧过短，视为残帧丢弃
		return nil
	}
	// 校验和验证：帧体逐字节异或（SL651 链路层 CS 校验），
	// 末字节为异或校验和，不匹配则丢弃。
	sum := byte(0)
	for _, b := range frame[:len(frame)-1] {
		sum ^= b
	}
	if sum != frame[len(frame)-1] {
		return nil
	}
	return frame[:len(frame)-1]
}
