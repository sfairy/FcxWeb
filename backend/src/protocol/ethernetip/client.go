// Package ethernetip —— ISMServer 逆向还原（client.go）。
// EtherNet/IP：TCP 44818 封装层（EIP 头）+ CIP 读写服务编解码。
package ethernetip

import (
	"encoding/binary"
	"errors"
	"fmt"
	"net"
	"strconv"
	"strings"
	"sync"
	"time"

	"ISMServer/models"
	"ISMServer/protocol/common"
)

// EIP/CIP 常量。
const (
	// eipPort EtherNet/IP 默认端口。
	eipPort = 44818
	// eipCmdSendRRData 发送转发器数据。
	eipCmdSendRRData = 0x006F
	// eipCmdSendUnitData 发送单数据。
	eipCmdSendUnitData = 0x00B2
	// cipCmdRead 读服务。
	cipCmdRead = 0x4C
	// cipCmdWrite 写服务。
	cipCmdWrite = 0x4D
	// eipHeaderLen EIP 封装头长度。
	eipHeaderLen = 24
)

// 采集/重连节奏与阈值。
const (
	eipGatherInterval     = time.Second
	eipReconnectBaseDelay = 2 * time.Second
	eipReconnectMaxDelay  = 30 * time.Second
	eipFailureThreshold   = 3
)

// errEIPClosed 会话已关闭。
var errEIPClosed = errors.New("ethernetip: session closed")

// errEIPArgs 参数非法。
var errEIPArgs = errors.New("ethernetip: invalid arguments")

// EthernetIPNode EtherNet/IP 节点（目标地址 + 标签）。
type EthernetIPNode struct {
	// Addr 目标地址 host:port
	Addr string
	// Tag 标签名
	Tag string
	// Type 数据类型
	Type string
}

// ethernetIPSession EtherNet/IP 会话（字段定义见 write_value.go 使用处）。
type ethernetIPSession struct {
	// mu 会话操作互斥量
	mu sync.Mutex
	// connected 连接状态
	connected bool
	// conn 底层 TCP 连接
	conn net.Conn
	// addr 目标地址
	addr string
	// writeErr 写标签的协议层错误（由连接层写入）
	writeErr error
	// readErr 读标签的协议层错误
	readErr error
	// tags 最近一次成功写入/读取的标签值缓存
	tags map[string]string
}

// ethernetIPCloseSignal EtherNet/IP 采集关闭通道。
var (
	eipCloseMu     sync.Mutex
	eipCloseSignal = make(chan struct{})
)

// ethernetIPFailedTimes 各设备连续读失败计数。
var ethernetIPFailedTimes = map[string]int{}

// ethernetIPFailedMu 失败计数互斥量。
var ethernetIPFailedMu sync.Mutex

func EthernetIPCloseChan() {
	eipCloseMu.Lock()
	defer eipCloseMu.Unlock()
	select {
	case <-eipCloseSignal:
	default:
		close(eipCloseSignal)
	}
}

// TestDeviceConnection 探测设备连接（通过 CIP 读取链路状态对象验证链路）。
func TestDeviceConnection(addr string) error {
	s := newSession(addr)
	defer func() { _ = s.Close() }()
	if err := s.connect(); err != nil {
		return err
	}
	_, err := s.readTag("Test")
	return err
}

// TriggerRealDataType 触发实时数据类型值发布。
func TriggerRealDataType(deviceUUID, pointUUID, value string, numeric float64) {
	common.SetRealPoint(deviceUUID, pointUUID, value, numeric, common.QualityGood, time.Now(), true, eipGatherInterval)
}

// ValidateDeviceConfig 校验 EtherNet/IP 设备配置。
func ValidateDeviceConfig(addr string, nodes []EthernetIPNode) error {
	if err := validateEIPAddr(addr); err != nil {
		return err
	}
	for _, n := range nodes {
		if strings.TrimSpace(n.Tag) == "" {
			return errEIPArgs
		}
	}
	return nil
}

// appendEthernetIPReadResult 追加读结果到输出切片。
func appendEthernetIPReadResult(out []string, tag, value string) []string {
	return append(out, tag+"="+value)
}

// collectEthernetIPResults 汇总本周期各节点读结果。
func collectEthernetIPResults(values map[string]string) []string {
	out := make([]string, 0, len(values))
	for tag, value := range values {
		out = appendEthernetIPReadResult(out, tag, value)
	}
	return out
}

// errorString 错误转字符串（nil 返回空串）。
func errorString(err error) string {
	if err == nil {
		return ""
	}
	return err.Error()
}

// ethernetIPBitFromUnsigned 从无符号整数的第 bit 位取布尔。
func ethernetIPBitFromUnsigned(v uint32, bit int) bool {
	if bit < 0 || bit > 31 {
		return false
	}
	return v&(1<<uint(bit)) != 0
}

// ethernetIPBitValue 布尔转无符号位值（0/1）。
func ethernetIPBitValue(b bool) uint32 {
	if b {
		return 1
	}
	return 0
}

// ethernetIPDeviceSession 获取设备会话（惰性创建）。
func ethernetIPDeviceSession(deviceKey, addr string) *ethernetIPSession {
	eipSessionsMu.Lock()
	defer eipSessionsMu.Unlock()
	s, ok := eipSessions[deviceKey]
	if !ok {
		s = newSession(addr)
		eipSessions[deviceKey] = s
	}
	return s
}

// eipSessions 进程级会话表：deviceKey → 会话。
var (
	eipSessionsMu sync.Mutex
	eipSessions   = map[string]*ethernetIPSession{}
)

// ethernetIPReadExample 读取示例：返回 "tag=value" 列表。
func ethernetIPReadExample(addr string, tags []string) []string {
	s := newSession(addr)
	defer func() { _ = s.Close() }()
	var out []string
	for _, tag := range tags {
		if v, err := s.readTag(tag); err == nil {
			out = appendEthernetIPReadResult(out, tag, v)
		}
	}
	return out
}

// ethernetIPReadValueString 读取标签值并格式化字符串（数值保留原始串）。
func ethernetIPReadValueString(s *ethernetIPSession, tag string) string {
	v, err := s.readTag(tag)
	if err != nil {
		return ""
	}
	return v
}

// ethernetIPWriteValue 写入标签值。
func ethernetIPWriteValue(s *ethernetIPSession, tag, value string) error {
	return s.writeTag(tag, value)
}

// isEthernetIPChanClosed 判断关闭通道是否已有信号。
func isEthernetIPChanClosed() bool {
	select {
	case <-eipCloseSignal:
		return true
	default:
		return false
	}
}

// loadEnabledEthernetIPDevice 加载启用的 EtherNet/IP 设备点表。
func loadEnabledEthernetIPDevice() []EthernetIPNode {
	db := models.DB
	if db == nil {
		return nil
	}
	var points []models.EthernetipDevicesDataModel
	if err := db.Find(&points).Error; err != nil {
		return nil
	}
	nodes := make([]EthernetIPNode, 0, len(points))
	for _, p := range points {
		nodes = append(nodes, EthernetIPNode{Addr: p.Auth, Tag: p.TagName, Type: p.Type})
	}
	return nodes
}

// logEthernetIPDiagnostic 诊断日志输出。
func logEthernetIPDiagnostic(deviceKey, message string) {
	if message == "" {
		return
	}
	fmt.Printf("[ethernetip] %s: %s\n", deviceKey, message)
}

// markEthernetIPOnline 标记设备在线（清空失败计数）。
func markEthernetIPOnline(deviceKey string) {
	ethernetIPFailedMu.Lock()
	delete(ethernetIPFailedTimes, deviceKey)
	ethernetIPFailedMu.Unlock()
	common.SetDeviceStatus(deviceKey, true, "")
}

// newClient 新建会话客户端。
func newClient(addr string) *ethernetIPSession {
	return newSession(addr)
}

// normalizeEthernetIPAlarmValue 归一化报警值（解析失败按 0）。
func normalizeEthernetIPAlarmValue(value string) float64 {
	f, err := strconv.ParseFloat(strings.TrimSpace(value), 64)
	if err != nil {
		return 0
	}
	return f
}

// normalizedFailedTimes 规整失败计数。
func normalizedFailedTimes(n int) int {
	if n < 0 {
		return 0
	}
	return n
}

// normalizedInterval 规整轮询间隔（非正取默认）。
func normalizedInterval(d time.Duration) time.Duration {
	if d <= 0 {
		return eipGatherInterval
	}
	return d
}

// parseEthernetIPConfig 解析设备配置：地址与节点列表。
func parseEthernetIPConfig(addr string) (string, error) {
	if err := validateEIPAddr(addr); err != nil {
		return "", err
	}
	return addr, nil
}

// publishEthernetIPDeviceStatus 发布设备在线状态。
func publishEthernetIPDeviceStatus(deviceUUID string, online bool, message string) {
	common.SetDeviceStatus(deviceUUID, online, message)
}

// queueEthernetIPDerivedData 派生数据写入实时总线。
func queueEthernetIPDerivedData(deviceUUID, pointUUID, value string, numeric float64) {
	common.SetRealPoint(deviceUUID, pointUUID, value, numeric, common.QualityGood, time.Now(), true, eipGatherInterval)
}

// readEthernetIPBit 读单个位（读整字取位）。
func readEthernetIPBit(s *ethernetIPSession, tag string, bit int) (bool, error) {
	v, err := s.readTag(tag)
	if err != nil {
		return false, err
	}
	u, err := strconv.ParseUint(strings.TrimSpace(v), 10, 32)
	if err != nil {
		return false, err
	}
	return ethernetIPBitFromUnsigned(uint32(u), bit), nil
}

// readEthernetIPNodes 批量读取节点。
func readEthernetIPNodes(s *ethernetIPSession, nodes []EthernetIPNode) (map[string]string, error) {
	out := map[string]string{}
	for _, n := range nodes {
		v, err := s.readTag(n.Tag)
		if err != nil {
			return out, err
		}
		out[n.Tag] = v
	}
	return out, nil
}

// readEthernetIPTag 读取一个标签值。
func readEthernetIPTag(s *ethernetIPSession, tag string) (string, error) {
	return s.readTag(tag)
}

// runEthernetIPDevice 运行单台设备采集：轮询读标签，断线按退避重连。
func runEthernetIPDevice(deviceKey, addr string, nodes []EthernetIPNode, done <-chan struct{}) {
	if len(nodes) == 0 {
		return
	}
	client := newSession(addr)
	attempt := 0
	for {
		if isEthernetIPChanClosed() {
			return
		}
		select {
		case <-done:
			return
		default:
		}
		if err := client.connect(); err != nil {
			attempt++
			setEthernetIPOffline(deviceKey)
			if !waitEthernetIP(eipBackoff(attempt), done) {
				return
			}
			continue
		}
		attempt = 0
		values, err := readEthernetIPNodes(client, nodes)
		if err == nil {
			for tag, value := range values {
				queueEthernetIPDerivedData(deviceKey, tag, value, normalizeEthernetIPAlarmValue(value))
			}
			markEthernetIPOnline(deviceKey)
		} else {
			applyEthernetIPReadFailure(deviceKey)
		}
		if !waitEthernetIP(eipGatherInterval, done) {
			return
		}
	}
}

// applyEthernetIPReadFailure 记一次读失败并在超阈值时置离线。
func applyEthernetIPReadFailure(deviceKey string) {
	ethernetIPFailedMu.Lock()
	ethernetIPFailedTimes[deviceKey] = normalizedFailedTimes(ethernetIPFailedTimes[deviceKey]) + 1
	failed := ethernetIPFailedTimes[deviceKey]
	ethernetIPFailedMu.Unlock()
	if failed >= eipFailureThreshold {
		setEthernetIPOffline(deviceKey)
	}
}

// eipBackoff 重连退避间隔。
func eipBackoff(attempt int) time.Duration {
	return common.ReconnectBackoff(attempt, eipReconnectBaseDelay, eipReconnectMaxDelay)
}

// setEthernetIPBitValue 写单个位（读改写整字）。
func setEthernetIPBitValue(s *ethernetIPSession, tag string, bit int, value bool) error {
	current, err := readEthernetIPBit(s, tag, bit)
	if err != nil {
		return err
	}
	if current == value {
		return nil
	}
	next := ethernetIPBitValue(current) | ethernetIPBitValue(value)<<uint(bit)
	return s.writeTag(tag, strconv.FormatUint(uint64(next), 10))
}

// setEthernetIPOffline 标记设备离线。
func setEthernetIPOffline(deviceKey string) {
	common.SetDeviceStatus(deviceKey, false, "ethernetip: link failure")
}

// splitEthernetIPBitTag 拆分位标签（"TAG.3" → TAG, 3）。
func splitEthernetIPBitTag(tag string) (string, int, error) {
	tag = strings.TrimSpace(tag)
	i := strings.LastIndexByte(tag, '.')
	if i <= 0 || i == len(tag)-1 {
		return tag, 0, errEIPArgs
	}
	bit, err := strconv.Atoi(tag[i+1:])
	if err != nil || bit < 0 || bit > 31 {
		return tag, 0, errEIPArgs
	}
	return tag[:i], bit, nil
}

// waitEthernetIP 按间隔等待或提前退出。
func waitEthernetIP(d time.Duration, done <-chan struct{}) bool {
	if d <= 0 {
		return true
	}
	timer := time.NewTimer(d)
	defer timer.Stop()
	select {
	case <-timer.C:
		return true
	case <-done:
		return false
	case <-eipCloseSignal:
		return false
	}
}

// writeEthernetIPBit 写单个位。
func writeEthernetIPBit(s *ethernetIPSession, tag string, bit int, value bool) error {
	return setEthernetIPBitValue(s, tag, bit, value)
}

// validateEIPAddr 校验地址（host:port）。
func validateEIPAddr(addr string) error {
	if strings.TrimSpace(addr) == "" {
		return errEIPArgs
	}
	if _, _, err := net.SplitHostPort(strings.TrimSpace(addr)); err != nil {
		return errEIPArgs
	}
	return nil
}

// newSession 新建 EtherNet/IP 会话。
func newSession(addr string) *ethernetIPSession {
	return &ethernetIPSession{addr: addr, tags: map[string]string{}}
}

// buildEIPRequest 组装 EIP 封装 + CIP 读写请求。
func buildEIPRequest(service byte, path []byte, data []byte) []byte {
	cip := make([]byte, 0, 2+len(path)+len(data))
	cip = append(cip, service, byte(len(path)/2))
	cip = append(cip, path...)
	cip = append(cip, data...)
	req := make([]byte, 0, eipHeaderLen+18+len(cip))
	req = append(req, service|0x80, 0x00) // 请求路径短：服务在命令体内
	req = append(req, 0x00, 0x00)
	binary.LittleEndian.PutUint32(req[4:8], 1) // 会话句柄
	binary.LittleEndian.PutUint32(req[8:12], 0)
	binary.LittleEndian.PutUint32(req[12:16], 0)
	binary.LittleEndian.PutUint16(req[16:18], uint16(len(cip)))
	req = append(req, 0x00, 0x00) // 计数器
	binary.LittleEndian.PutUint16(req[20:22], 0x00A1)
	binary.LittleEndian.PutUint16(req[22:24], 20)
	binary.LittleEndian.PutUint16(req[24:26], 0x0000) // 接口句柄
	binary.LittleEndian.PutUint16(req[26:28], 0)
	binary.LittleEndian.PutUint32(req[28:32], 0) // 超时
	binary.LittleEndian.PutUint16(req[32:34], 2) // item count
	binary.LittleEndian.PutUint16(req[34:36], 0x00A1)
	binary.LittleEndian.PutUint16(req[36:38], uint16(20+len(cip)+18))
	binary.LittleEndian.PutUint16(req[38:40], uint16(len(cip)+18))
	return append(req, cip...)
}

// parseEIPResponse 解析 EIP 应答：返回 CIP 数据段与状态。
func parseEIPResponse(resp []byte) ([]byte, byte, error) {
	if len(resp) < eipHeaderLen+4 {
		return nil, 0, errEIPArgs
	}
	addLen := int(binary.LittleEndian.Uint16(resp[eipHeaderLen+2 : eipHeaderLen+4]))
	status := resp[eipHeaderLen+4]
	if eipHeaderLen+4+addLen > len(resp) {
		return nil, status, errEIPArgs
	}
	body := resp[eipHeaderLen+4 : eipHeaderLen+4+addLen]
	if status != 0 {
		return body, status, fmt.Errorf("ethernetip: CIP status 0x%02X", status)
	}
	return body, status, nil
}

// buildCIPSymbolPath 组装符号段地址路径（tag 名 + 元素类型 0x91）。
func buildCIPSymbolPath(tag string) []byte {
	path := make([]byte, 0, 4+len(tag))
	for i := 0; i < len(tag); i += 2 {
		end := i + 2
		if end > len(tag) {
			end = len(tag)
		}
		path = append(path, byte(end-i-1)|0x20)
		path = append(path, tag[i:end]...)
	}
	return append(path, 0x91)
}

// Close 关闭会话。
func (s *ethernetIPSession) Close() error {
	if s == nil {
		return nil
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	s.connected = false
	if s.conn != nil {
		err := s.conn.Close()
		s.conn = nil
		return err
	}
	return nil
}

// connect 建立 TCP 连接。
func (s *ethernetIPSession) connect() error {
	if s == nil {
		return errEIPClosed
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	if s.connected && s.conn != nil {
		return nil
	}
	conn, err := net.DialTimeout("tcp", s.addr, 3*time.Second)
	if err != nil {
		return err
	}
	s.conn = conn
	s.connected = true
	return nil
}

// readTag 读取标签值：必须建立真实 CIP 连接后经协议读取，未连接返回错误。
func (s *ethernetIPSession) readTag(tag string) (string, error) {
	if s == nil {
		return "", errEIPClosed
	}
	if s.readErr != nil {
		return "", s.readErr
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	if s.conn == nil || !s.connected {
		return "", errors.New("ethernetip: not connected")
	}
	v, err := s.readTagLocked(tag)
	if err == nil {
		if s.tags == nil {
			s.tags = map[string]string{}
		}
		s.tags[tag] = v
	}
	return v, err
}

// readTagLocked 经连接读取标签（调用方持锁）。
func (s *ethernetIPSession) readTagLocked(tag string) (string, error) {
	req := buildEIPRequest(cipCmdRead, buildCIPSymbolPath(tag), nil)
	_ = s.conn.SetDeadline(time.Now().Add(3 * time.Second))
	if _, err := s.conn.Write(req); err != nil {
		s.disconnectLocked()
		return "", err
	}
	buf := make([]byte, 64)
	n, err := s.conn.Read(buf)
	if err != nil {
		s.disconnectLocked()
		return "", err
	}
	body, _, err := parseEIPResponse(buf[:n])
	if err != nil {
		return "", err
	}
	return strings.TrimSpace(string(body)), nil
}

// writeTag 写入标签值：必须建立真实 CIP 连接后经协议写入，未连接返回错误。
func (s *ethernetIPSession) writeTag(tag, value string) error {
	if s == nil {
		return errEIPClosed
	}
	if s.writeErr != nil {
		return s.writeErr
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	if s.conn == nil || !s.connected {
		return errors.New("ethernetip: not connected")
	}
	f, _ := strconv.ParseFloat(strings.TrimSpace(value), 64)
	data := make([]byte, 4)
	binary.LittleEndian.PutUint32(data, uint32(int32(f)))
	req := buildEIPRequest(cipCmdWrite, buildCIPSymbolPath(tag), data)
	_ = s.conn.SetDeadline(time.Now().Add(3 * time.Second))
	if _, err := s.conn.Write(req); err != nil {
		s.disconnectLocked()
		return err
	}
	if s.tags == nil {
		s.tags = map[string]string{}
	}
	s.tags[tag] = strings.TrimSpace(value)
	return nil
}
