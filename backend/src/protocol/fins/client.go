// Package fins —— ISMServer 逆向还原（client.go）。
package fins

import (
	"encoding/binary"
	"errors"
	"fmt"
	"net"
	"strconv"
	"strings"
	"sync"
	"time"

	"ISMServer/protocol/common"
)

// 采集/重连默认节奏。
const (
	finsGatherInterval     = time.Second
	finsReconnectBaseDelay = 2 * time.Second
	finsReconnectMaxDelay  = 30 * time.Second
	finsWaitTimeout        = 5 * time.Second
)

// finsDefaultPLCAddr 默认 PLC 地址（FINS TCP 端口 9600）。
const finsDefaultPLCAddr = "127.0.0.1:9600"

type Client struct {
	mu        sync.Mutex
	tcp       *tcpTransport
	udp       *udpTransport
	closed    bool
	sid       byte
	addr      string
	transport string
	// failedTimes 连续读失败计数
	failedTimes int
	// node PLC 节点地址（网络/节点/单元）
	node finsAddr
}

type EndCodeError struct {
	EndCode byte
	Message string
}

// Error 实现 error 接口。
func (e *EndCodeError) Error() string {
	if e == nil {
		return "fins: end code error"
	}
	if e.Message == "" {
		return "fins: end code 0x" + hexByte(e.EndCode)
	}
	return e.Message
}

type tcpTransport struct {
	mu     sync.Mutex
	conn   *finsTCPConnHost
	addr   string
	sid    byte
	closed bool
}

type udpTransport struct {
	mu     sync.Mutex
	conn   *finsUDPConnHost
	addr   string
	sid    byte
	closed bool
}

// finsClientMu 保护进程级 FINS 客户端表。
var finsClientMu sync.RWMutex

// finsClients 已建连客户端表：设备标识 → 客户端。
var finsClients = map[string]*Client{}

// finsCloseSignal FINS 采集关闭信号。
var (
	finsCloseMu     sync.Mutex
	finsCloseSignal = make(chan struct{})
)

// FinsCloseChan 触发 FINS 采集关闭。
func FinsCloseChan() {
	finsCloseMu.Lock()
	defer finsCloseMu.Unlock()
	select {
	case <-finsCloseSignal:
	default:
		close(finsCloseSignal)
	}
}

// isFinsChanClosed 判断 FINS 关闭通道是否已有信号。
func isFinsChanClosed() bool {
	select {
	case <-finsCloseSignal:
		return true
	default:
		return false
	}
}

// closeFinsChan 关闭所有已建连客户端并清空客户端表。
func closeFinsChan() {
	finsClientMu.Lock()
	clients := make([]*Client, 0, len(finsClients))
	for _, c := range finsClients {
		clients = append(clients, c)
	}
	finsClients = map[string]*Client{}
	finsClientMu.Unlock()
	for _, c := range clients {
		_ = c.Close()
	}
}

// closeFinsClientSession 关闭客户端并从进程表移除。
func closeFinsClientSession(deviceKey string) {
	finsClientMu.Lock()
	c, ok := finsClients[deviceKey]
	if ok {
		delete(finsClients, deviceKey)
	}
	finsClientMu.Unlock()
	if ok {
		_ = c.Close()
	}
}

// NewClient 建立 FINS TCP 客户端（默认 TCP 传输，地址缺省为本机回环）。
func NewClient() *Client {
	return newClientTransport(finsDefaultPLCAddr, "tcp")
}

// newClientTransport 按地址与传输类型建立客户端。
func newClientTransport(addr string, transport string) *Client {
	if strings.TrimSpace(addr) == "" {
		addr = finsDefaultPLCAddr
	}
	c := &Client{addr: addr, transport: strings.ToLower(strings.TrimSpace(transport))}
	switch c.transport {
	case "udp":
		c.udp = newUDPTransport()
	default:
		c.transport = "tcp"
		c.tcp = newTCPTransport()
	}
	return c
}

// TestDeviceConnection 探测设备连接可达性（连一次并读一个字后关闭）。
func TestDeviceConnection(addr string) error {
	c := newClientTransport(addr, "tcp")
	if err := c.connect(); err != nil {
		return err
	}
	defer func() { _ = c.Close() }()
	_, err := c.ReadWords(finsAreaDM, 0, 1)
	return err
}

// TriggerRealDataType 按点触发类型把一次读取结果写入实时数据总线。
func TriggerRealDataType(deviceUUID, pointUUID, value string, numeric float64) {
	common.SetRealPoint(deviceUUID, pointUUID, value, numeric, common.QualityGood, time.Now(), true, finsGatherInterval)
}

// applyFinsReadFailure 记一次读失败并在超过阈值时置设备离线。
func applyFinsReadFailure(deviceUUID string) {
	finsClientMu.Lock()
	failed := finsFailedTimes[deviceUUID] + 1
	finsFailedTimes[deviceUUID] = failed
	finsClientMu.Unlock()
	if failed >= finsFailureThreshold {
		setFinsOffline(deviceUUID)
	}
}

// finsFailedTimes 各设备连续读失败计数。
var finsFailedTimes = map[string]int{}

// finsFailureThreshold 离线判定阈值。
const finsFailureThreshold = 3

// buildMemoryAreaRead 组装内存区读取命令（区码 + 字地址 + 字数）。
func buildMemoryAreaRead(sid byte, area byte, wordAddr, words int) []byte {
	return finsReadPayload(sid, area, wordAddr, words)
}

// buildMemoryAreaWrite 组装内存区写入命令（含写数据区）。
func buildMemoryAreaWrite(sid byte, area byte, wordAddr int, data []byte) []byte {
	words := (len(data) + 1) / 2
	out := finsWritePayload(sid, area, wordAddr, words)
	return append(out, data...)
}

// buildMemoryAreaBitWrite 组装内存区位写入命令（按位改写字节后写入整字）。
func buildMemoryAreaBitWrite(sid byte, area byte, wordAddr int, raw []byte, bit, value int) []byte {
	if bit >= 0 && bit/8 < len(raw) {
		mask := byte(1) << (uint(bit) % 8)
		if value != 0 {
			raw[bit/8] |= mask
		} else {
			raw[bit/8] &^= mask
		}
	}
	return finsWritePayload(sid, area, wordAddr, (len(raw)+1)/2)
}

// buildRequest 组装带 SID 的读请求（区/字地址/字数经 finsReadPayload）。
func buildRequest(sid byte, area byte, wordAddr, words int) []byte {
	return finsReadPayload(sid, area, wordAddr, words)
}

// combineWords32 按字序把两个字合成 32 位有符号值。
func combineWords32(hi, lo uint16, wordOrder string) int32 {
	if normalizeWordOrder(wordOrder) == "high" {
		return int32(uint32(hi)<<16 | uint32(lo))
	}
	return int32(uint32(lo)<<16 | uint32(hi))
}

// combineWords64 按字序把四个字合成 64 位有符号值。
func combineWords64(words []uint16, wordOrder string) int64 {
	if len(words) < 4 {
		return 0
	}
	var out uint64
	if normalizeWordOrder(wordOrder) == "high" {
		for _, w := range words[:4] {
			out = out<<16 | uint64(w)
		}
	} else {
		// 小端字序：字本身逆序，字内大端
		for i := 3; i >= 0; i-- {
			out = out<<16 | uint64(words[i])
		}
	}
	return int64(out)
}

// decodeHeader 解析 FINS 响应头：返回终码与命令码。
func decodeHeader(frame []byte) (endCode, cmd byte, err error) {
	if len(frame) < 15 {
		return 0, 0, errFinsShortRead
	}
	return frame[13], frame[12], nil
}

// decodeWordsWithOptions 把字节流按字序解成 uint16 序列。
func decodeWordsWithOptions(raw []byte, wordOrder string) []uint16 {
	words := make([]uint16, 0, len(raw)/2)
	for i := 0; i+1 < len(raw); i += 2 {
		w := binary.BigEndian.Uint16(raw[i : i+2])
		words = append(words, w)
	}
	if normalizeWordOrder(wordOrder) == "low" && len(words) > 1 {
		// 低字在前：整体反转字序
		for i, j := 0, len(words)-1; i < j; i, j = i+1, j-1 {
			words[i], words[j] = words[j], words[i]
		}
	}
	return words
}

// encodeFINSTCPFrame 给 FINS 命令体加 Host Node 8 字节头。
func encodeFINSTCPFrame(payload []byte) []byte {
	if len(payload) > finsTCPMaxFrame-finsTCPHeaderLen {
		return nil
	}
	head := make([]byte, finsTCPHeaderLen)
	binary.BigEndian.PutUint32(head[0:4], uint32(len(payload)))
	out := make([]byte, 0, finsTCPHeaderLen+len(payload))
	out = append(out, head...)
	return append(out, payload...)
}

// encodeHeader 组装 FINS 命令头（网关/响应等待/长度/SID/命令/校验位 8 字节起始段）。
func encodeHeader(sid, cmd byte) []byte {
	out := make([]byte, 0, 8)
	out = append(out, finsGatewayCPU, finsResponseWait, 0x02, sid)
	out = append(out, cmd, finsResponseWait)
	out = append(out, 0x02, 0x00)
	return out
}

// finsByteWriteBits 按字节位置序把位序列打包成字节。
func finsByteWriteBits(bits []bool, bytePosition string) []byte {
	out := make([]byte, (len(bits)+7)/8)
	for i, b := range bits {
		if !b {
			continue
		}
		idx := i
		if normalizeBytePosition(bytePosition) == "high" {
			idx = len(bits) - 1 - i
		}
		out[idx/8] |= 1 << (uint(idx) % 8)
	}
	return out
}

// finsDeviceOperationLock 获取 FINS 设备操作锁。
func finsDeviceOperationLock() { finsDeviceOpMu.Lock() }

// finsDeviceOpMu FINS 设备操作互斥量。
var finsDeviceOpMu sync.Mutex

// finsEngineeringDataType 归一化工程数据类型别名到规范类型名。
func finsEngineeringDataType(dataType string) string {
	switch strings.ToLower(strings.TrimSpace(dataType)) {
	case "bool", "bit":
		return "bool"
	case "int16", "short", "word":
		return "int16"
	case "uint16":
		return "uint16"
	case "int32", "dint":
		return "int32"
	case "uint32", "dword":
		return "uint32"
	case "int64", "lint":
		return "int64"
	case "uint64":
		return "uint64"
	case "float", "float32", "real":
		return "float32"
	case "double", "float64", "lreal":
		return "float64"
	case "string":
		return "string"
	}
	return strings.TrimSpace(dataType)
}

// finsPointTriggerDataType 点触发读取的数据类型（缺省按字处理）。
func finsPointTriggerDataType(dataType string) string {
	t := finsEngineeringDataType(dataType)
	if t == "" {
		return "int16"
	}
	return t
}

// finsErrorProvesConnectivity 判定某错误是否证明链路可达（终码错误说明 PLC 已应答）。
func finsErrorProvesConnectivity(err error) bool {
	var endErr *EndCodeError
	return errors.As(err, &endErr)
}

// finsNodeDebugTarget 生成节点调试目标描述（addr|area:offset）。
func finsNodeDebugTarget(addr string, area byte, offset int) string {
	return addr + "|" + finsAreaName(area) + ":" + strconv.Itoa(offset)
}

// finsPollingInterval 采集轮询间隔（秒，来自配置，缺省 1s）。
func finsPollingInterval() time.Duration {
	return time.Duration(finsGatherIntervalSeconds()) * time.Second
}

// finsGatherIntervalSeconds 读配置轮询秒数。
func finsGatherIntervalSeconds() int {
	return finsPollSeconds
}

// finsPollSeconds 轮询秒数（可被配置覆盖）。
var finsPollSeconds = 1

// finsReconnectInterval 重连退避间隔。
func finsReconnectInterval(attempt int) time.Duration {
	return common.ReconnectBackoff(attempt, finsReconnectBaseDelay, finsReconnectMaxDelay)
}

// finsRuntimeEvent 运行事件上报：通道已关闭时清理客户端表。
func finsRuntimeEvent(deviceKey string) {
	if !isFinsChanClosed() {
		return
	}
	closeFinsClientSession(deviceKey)
}

// finsWordLimits 返回数据类型对应的字数（含长度前缀的字符串加 1）。
func finsWordLimits(dataType string, strLen int) int {
	switch finsEngineeringDataType(dataType) {
	case "int64", "uint64", "float64", "double":
		return 2
	case "int32", "uint32", "float32":
		return 1
	case "string":
		return strLen/2 + 1
	}
	return 1
}

// finsWriteError 包装写失败错误。
func finsWriteError(err error) error {
	if err == nil {
		return nil
	}
	return fmt.Errorf("fins write: %w", err)
}

// finsWriteFailureCode 返回写失败的协议错误码（终码错误的 EndCode，其它为 0xFF）。
func finsWriteFailureCode(err error) byte {
	var endErr *EndCodeError
	if errors.As(err, &endErr) {
		return endErr.EndCode
	}
	return 0xFF
}

// ipv4Node 解析 IPv4 节点串为 FINS 节点地址；失败返回 false。
func ipv4Node(target string) (finsAddr, bool) {
	host, _, err := net.SplitHostPort(strings.TrimSpace(target))
	if err != nil {
		host = strings.TrimSpace(target)
	}
	ip := net.ParseIP(host)
	if ip == nil || ip.To4() == nil {
		return finsAddr{}, false
	}
	v4 := ip.To4()
	return finsAddr{DA: v4[0], GA: v4[1], SA: v4[2], DA1: finsUnitDefault, SA1: finsUnitDefault}, true
}

// isByteDataType 判断数据类型是否按字节（而非字）处理。
func isByteDataType(dataType string) bool {
	switch finsEngineeringDataType(dataType) {
	case "bool", "byte", "sbyte", "string":
		return true
	}
	return false
}

// markFinsOnline 标记设备在线（清空失败计数并更新设备状态）。
func markFinsOnline(deviceUUID string) {
	finsClientMu.Lock()
	delete(finsFailedTimes, deviceUUID)
	finsClientMu.Unlock()
	common.SetDeviceStatus(deviceUUID, true, "")
}

// memoryAreaBitCode 位区码（位操作与字同区）。
func memoryAreaBitCode(area byte) byte {
	return area
}

// memoryAreaCode 归一化内存区码（别名映射到规范码）。
func memoryAreaCode(area byte) byte {
	return area
}

// newTCPTransport 新建 FINS TCP 传输。
func newTCPTransport() *tcpTransport {
	return &tcpTransport{addr: finsDefaultPLCAddr}
}

// newUDPTransport 新建 FINS UDP 传输。
func newUDPTransport() *udpTransport {
	return &udpTransport{addr: finsDefaultPLCAddr}
}

// normalizeBytePosition 归一化字节位置（low/high，缺省 low）。
func normalizeBytePosition(pos string) string {
	if strings.EqualFold(strings.TrimSpace(pos), "high") {
		return "high"
	}
	return "low"
}

// normalizeFinsPLCSeries 归一化 PLC 系列（CP/CJ/CS/NJ/NX 等，缺省 CP）。
func normalizeFinsPLCSeries(series string) string {
	s := strings.ToUpper(strings.TrimSpace(series))
	switch s {
	case "CP", "CJ", "CS", "NJ", "NX", "CP1", "CP2", "CJ2":
		return s
	}
	return "CP"
}

// normalizeWordOrder 归一化字序（low/high，缺省 low）。
func normalizeWordOrder(order string) string {
	if strings.EqualFold(strings.TrimSpace(order), "high") {
		return "high"
	}
	return "low"
}

// parseResponse 解析响应帧：校验终码后返回数据段。
func parseResponse(frame []byte) ([]byte, error) {
	if err := finsCheckEndCode(frame); err != nil {
		return nil, err
	}
	if len(frame) < 17 {
		return nil, errFinsShortRead
	}
	return frame[17:], nil
}

// prepareFinsBitWrite 准备位写：把目标字读回并置/清指定位，返回待写字节。
func prepareFinsBitWrite(t *tcpTransport, area byte, offset, bit int, value bool) ([]byte, error) {
	word := bit / 16
	raw, err := readFinsWords(t, area, offset+word*2, 1)
	if err != nil {
		return nil, err
	}
	for len(raw) < 2 {
		raw = append(raw, 0)
	}
	w := binary.BigEndian.Uint16(raw)
	mask := uint16(1) << (uint(bit) % 16)
	if value {
		w |= mask
	} else {
		w &^= mask
	}
	binary.BigEndian.PutUint16(raw, w)
	return raw, nil
}

// probeFinsClient 探测客户端连接：建连后读一个字验证。
func probeFinsClient(addr string) error {
	return TestDeviceConnection(addr)
}

// publishFinsDeviceStatus 发布设备在线状态到实时总线。
func publishFinsDeviceStatus(deviceUUID string, online bool, message string) {
	common.SetDeviceStatus(deviceUUID, online, message)
}

// publishFinsWrite 发布一次写值结果（成功即标记在线）。
func publishFinsWrite(deviceUUID string, ok bool) {
	if ok {
		markFinsOnline(deviceUUID)
	}
}

// putByte 按字节位置序把字节放入缓冲区。
func putByte(buf []byte, pos int, v byte) []byte {
	if pos < 0 || pos >= len(buf) {
		return buf
	}
	buf[pos] = v
	return buf
}

// putWords32 把 32 位值按字序写入两个字节位。
func putWords32(buf []byte, v int32, wordOrder string) {
	if len(buf) < 4 {
		return
	}
	u := uint32(v)
	hi := uint16(u >> 16)
	lo := uint16(u)
	if normalizeWordOrder(wordOrder) == "high" {
		binary.BigEndian.PutUint16(buf, hi)
		binary.BigEndian.PutUint16(buf[2:], lo)
	} else {
		binary.BigEndian.PutUint16(buf, lo)
		binary.BigEndian.PutUint16(buf[2:], hi)
	}
}

// putWords64 把 64 位值按字序写入四个字节字。
func putWords64(buf []byte, v int64, wordOrder string) {
	if len(buf) < 8 {
		return
	}
	u := uint64(v)
	w := [4]uint16{uint16(u >> 48), uint16(u >> 32), uint16(u >> 16), uint16(u)}
	if normalizeWordOrder(wordOrder) != "high" {
		w[0], w[3] = w[3], w[0]
		w[1], w[2] = w[2], w[1]
	}
	for i, x := range w {
		binary.BigEndian.PutUint16(buf[i*2:], x)
	}
}

// queueFinsDerivedData 把派生数据写入实时总线。
func queueFinsDerivedData(deviceUUID, pointUUID, value string, numeric float64) {
	common.SetRealPoint(deviceUUID, pointUUID, value, numeric, common.QualityGood, time.Now(), true, finsGatherInterval)
}

// readFINSTCPFrame 从 TCP 连接读取一帧 FINS（经 Host Node 头拆帧）。
func readFINSTCPFrame(t *tcpTransport) ([]byte, error) {
	if t == nil {
		return nil, errFinsTransportClosed
	}
	t.mu.Lock()
	conn := t.conn
	t.mu.Unlock()
	if conn == nil {
		return nil, errFinsTransportClosed
	}
	return conn.readFrame()
}

// runFinsDevice 运行单台 FINS 设备采集：轮询读字并写实时总线，断线按退避重连。
func runFinsDevice(deviceKey, addr string, points []finsPoint, done <-chan struct{}) {
	if len(points) == 0 {
		return
	}
	client := newClientTransport(addr, "tcp")
	attempt := 0
	interval := finsPollingInterval()
	if interval <= 0 {
		interval = finsGatherInterval
	}
	for {
		if isFinsChanClosed() {
			return
		}
		select {
		case <-done:
			return
		default:
		}
		if err := client.connect(); err != nil {
			attempt++
			setFinsOffline(deviceKey)
			if !waitFinsTransportInterval(finsReconnectInterval(attempt), done) {
				return
			}
			continue
		}
		attempt = 0
		ok := true
		for _, p := range points {
			value, err := readPointValue(client, p)
			if err != nil {
				ok = false
				break
			}
			queueFinsDerivedData(p.DeviceUUID, p.PointUUID, value, parseFloatOrZero(value))
		}
		if ok {
			markFinsOnline(deviceKey)
		} else {
			applyFinsReadFailure(deviceKey)
		}
		if !waitFinsTransportInterval(interval, done) {
			return
		}
	}
}

// finsPoint 一个 FINS 采集点定义。
type finsPoint struct {
	DeviceUUID string
	PointUUID  string
	Area       byte
	Offset     int
	Words      int
}

// readPointValue 读取采集点值（按字数解析为首字十进制）。
func readPointValue(c *Client, p finsPoint) (string, error) {
	raw, err := c.ReadWords(p.Area, p.Offset, p.Words)
	if err != nil {
		return "", err
	}
	if len(raw) < 2 {
		return "", errFinsShortRead
	}
	return strconv.Itoa(int(int16(binary.BigEndian.Uint16(raw)))), nil
}

// parseFloatOrZero 解析浮点，失败返回 0。
func parseFloatOrZero(s string) float64 {
	v, err := strconv.ParseFloat(strings.TrimSpace(s), 64)
	if err != nil {
		return 0
	}
	return v
}

// setFinsOffline 标记设备离线。
func setFinsOffline(deviceUUID string) {
	common.SetDeviceStatus(deviceUUID, false, "fins: read failure")
}

// supportedFinsDataType 判断数据类型是否支持。
func supportedFinsDataType(dataType string) bool {
	switch finsEngineeringDataType(dataType) {
	case "bool", "int16", "uint16", "int32", "uint32", "int64", "uint64", "float32", "float64", "string":
		return true
	}
	return false
}

// validFinsNodeTarget 校验节点目标合法（IPv4 或空）。
func validFinsNodeTarget(target string) bool {
	if strings.TrimSpace(target) == "" {
		return true
	}
	_, ok := ipv4Node(target)
	return ok
}

// validateFinsAddress 校验 FINS 地址（TCP host:port 形式）。
func validateFinsAddress(addr string) error {
	if strings.TrimSpace(addr) == "" {
		return errFinsArgs
	}
	if _, _, err := net.SplitHostPort(strings.TrimSpace(addr)); err != nil {
		return errFinsArgs
	}
	return nil
}

// validateResponseRoute 校验响应路由与请求一致（目的节点回显）。
func validateResponseRoute(req, resp []byte) bool {
	if len(req) < 5 || len(resp) < 5 {
		return false
	}
	return req[0] == resp[1] && req[1] == resp[0]
}

// waitFinsInterval 按间隔等待或提前退出，返回是否等待完成。
func waitFinsInterval(d time.Duration, done <-chan struct{}) bool {
	return waitFinsTransportInterval(d, done)
}

// wordsForTypeWithLength 数据类型加字符串长度对应的字数。
func wordsForTypeWithLength(dataType string, strLen int) int {
	return finsWordLimits(dataType, strLen)
}

// writeFull 完整写出缓冲区（写完为止）。
func writeFull(conn net.Conn, buf []byte) error {
	written := 0
	for written < len(buf) {
		n, err := conn.Write(buf[written:])
		written += n
		if err != nil {
			return err
		}
		if n == 0 {
			return errors.New("fins: short write")
		}
	}
	return nil
}

// connect 建立底层 TCP 连接。
func (c *Client) connect() error {
	if c == nil {
		return errFinsClientClosed
	}
	c.mu.Lock()
	if c.closed {
		c.mu.Unlock()
		return errFinsClientClosed
	}
	addr := c.addr
	c.mu.Unlock()
	if c.tcp != nil {
		return c.tcp.connect(addr)
	}
	if c.udp != nil {
		return c.udp.connect(addr)
	}
	return errFinsTransportClosed
}

// Close 关闭客户端并释放底层传输连接。
func (c *Client) Close() error {
	if c == nil {
		return nil
	}
	c.mu.Lock()
	c.closed = true
	c.mu.Unlock()
	var err error
	if c.tcp != nil {
		c.tcp.mu.Lock()
		c.tcp.closed = true
		if c.tcp.conn != nil {
			err = c.tcp.conn.closeFrameConn()
			c.tcp.conn = nil
		}
		c.tcp.mu.Unlock()
	}
	if c.udp != nil {
		if uerr := c.udp.Close(); uerr != nil {
			err = uerr
		}
	}
	return err
}

// ReadTag 按标签读取一个值（标签格式 AREA:offset，如 DM:100）。
func (c *Client) ReadTag(tag string) (string, error) {
	if c == nil {
		return "", errFinsClientClosed
	}
	area, offset, ok := parseFinsTag(tag)
	if !ok {
		return "", errFinsArgs
	}
	raw, err := readFinsWords(c.tcp, area, offset, 1)
	if err != nil {
		return "", err
	}
	if len(raw) < 2 {
		return "", errFinsShortRead
	}
	return fmt.Sprintf("%d", binary.BigEndian.Uint16(raw)), nil
}

// ReadWords 从指定内存区读取若干字。
func (c *Client) ReadWords(area byte, offset, words int) ([]byte, error) {
	if c == nil {
		return nil, errFinsClientClosed
	}
	return readFinsWords(c.tcp, area, offset, words)
}

// ReadBits 从指定内存区位读取若干位。
func (c *Client) ReadBits(area byte, offset, bits int) ([]bool, error) {
	if c == nil {
		return nil, errFinsClientClosed
	}
	return readFinsBits(c.tcp, area, offset, bits)
}

// WriteTag 按标签写入一个值（标签格式 AREA:offset）。
func (c *Client) WriteTag(tag string, value string) error {
	if c == nil {
		return errFinsClientClosed
	}
	area, offset, ok := parseFinsTag(tag)
	if !ok {
		return errFinsArgs
	}
	v, err := strconv.ParseInt(strings.TrimSpace(value), 10, 64)
	if err != nil {
		return err
	}
	buf := make([]byte, 2)
	binary.BigEndian.PutUint16(buf, uint16(v))
	return writeFinsWords(c.tcp, area, offset, buf)
}

// WriteWords 向指定内存区写入若干字。
func (c *Client) WriteWords(area byte, offset int, data []byte) error {
	if c == nil {
		return errFinsClientClosed
	}
	return writeFinsWords(c.tcp, area, offset, data)
}

// WriteBits 向指定内存区位写入若干位。
func (c *Client) WriteBits(area byte, offset int, bits []bool) error {
	if c == nil {
		return errFinsClientClosed
	}
	return writeFinsBits(c.tcp, area, offset, bits)
}

// exchange 通过 TCP 传输交换一帧 FINS 命令并读回应答。
func (t *tcpTransport) exchange(payload []byte) ([]byte, error) {
	if t == nil || t.closed || t.conn == nil {
		return nil, errFinsTransportClosed
	}
	if len(payload) == 0 {
		return nil, errors.New("fins: empty payload")
	}
	t.mu.Lock()
	defer t.mu.Unlock()
	t.sid = nextFinsSID(t.sid)
	frame := applyDirectTCPUnit(payload, finsUnitDefault)
	if err := t.conn.setDeadline(time.Now().Add(finsTimeoutDefault)); err != nil {
		return nil, err
	}
	if err := t.conn.writeFrame(frame); err != nil {
		t.dropConnection()
		return nil, err
	}
	return t.conn.readFrame()
}

// connect 建立 FINS TCP 连接。
func (t *tcpTransport) connect(addr string) error {
	if t == nil {
		return errFinsTransportClosed
	}
	host, err := connectFinsTCP(addr, finsTimeoutDefault)
	if err != nil {
		return err
	}
	t.mu.Lock()
	defer t.mu.Unlock()
	if t.conn != nil {
		_ = t.conn.closeFrameConn()
	}
	t.conn = host
	t.addr = addr
	t.closed = false
	return nil
}

// dropConnection 丢弃当前 TCP 连接（下次访问重连）。
func (t *tcpTransport) dropConnection() {
	if t == nil {
		return
	}
	t.mu.Lock()
	defer t.mu.Unlock()
	if t.conn != nil {
		_ = t.conn.closeFrameConn()
		t.conn = nil
	}
	t.closed = true
}

// ConnectUDP 建立 FINS UDP 连接。
func (t *udpTransport) ConnectUDP(addr string) error {
	if t == nil {
		return errFinsTransportClosed
	}
	host, err := newFinsUDPConnHost(addr)
	if err != nil {
		return err
	}
	t.mu.Lock()
	defer t.mu.Unlock()
	if t.conn != nil {
		_ = t.conn.closeFrameConn()
	}
	t.conn = host
	t.addr = addr
	t.closed = false
	return nil
}

// Exchange 通过 UDP 传输交换一帧 FINS 命令。
func (t *udpTransport) Exchange(payload []byte) ([]byte, error) {
	if t == nil || t.closed || t.conn == nil {
		return nil, errFinsTransportClosed
	}
	if len(payload) == 0 {
		return nil, errors.New("fins: empty payload")
	}
	t.mu.Lock()
	defer t.mu.Unlock()
	t.sid = nextFinsSID(t.sid)
	frame := applyDirectUDPRoute(payload, t.directNodes())
	return t.conn.exchange(frame)
}

// Close 关闭 UDP 传输并释放连接。
func (t *udpTransport) Close() error {
	if t == nil {
		return nil
	}
	t.mu.Lock()
	defer t.mu.Unlock()
	t.closed = true
	if t.conn == nil {
		return nil
	}
	return t.conn.closeFrameConn()
}

// directNodes 返回 UDP 直连节点（本机节点，非路由转发）。
func (t *udpTransport) directNodes() finsAddr {
	return finsAddr{DA: 0, GA: 0, SA: 0, DA1: finsUnitDefault, SA1: finsUnitDefault}
}

// connect 建立 UDP 连接。
func (t *udpTransport) connect(addr string) error {
	return t.ConnectUDP(addr)
}

func hexByte(v byte) string {
	const digits = "0123456789abcdef"
	return string([]byte{digits[v>>4], digits[v&0x0F]})
}
