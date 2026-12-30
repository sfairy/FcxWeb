// Package comli —— ISMServer 逆向还原（client.go）。
package comli

import (
	"io"
	"strconv"
	"strings"
	"sync"
	"time"

	"ISMServer/protocol/common"
)

// 采集/重连默认节奏。
const (
	comliGatherInterval     = time.Second
	comliReconnectBaseDelay = 2 * time.Second
	comliReconnectMaxDelay  = 30 * time.Second
)

// comliFailureThreshold 离线判定阈值。
const comliFailureThreshold = 3

// COMLINode COMLI 从站节点（站号 + 表名）。
type COMLINode struct {
	// Station 从站地址（0~255）
	Station int
	// Table 数据表名
	Table string
	// Offset 表内寄存器偏移
	Offset int
	// Count 寄存器数量
	Count int
}

// Client COMLI 客户端。
type Client struct {
	mu       sync.Mutex
	tcp      *tcpTransport
	serial   *serialTransport
	closed   bool
	stamp    int
	addr     string
	interval time.Duration
}

type tcpTransport struct {
	mu     sync.Mutex
	conn   *comliTCPConnHost
	addr   string
	closed bool
	stamp  int
}

type serialTransport struct {
	mu     sync.Mutex
	conn   *comliSerialConnHost
	addr   string
	closed bool
	stamp  int
}

// comliClientMu 保护进程级 COMLI 客户端表。
var comliClientMu sync.RWMutex

// comliClients 已建连客户端表：设备标识 → 客户端。
var comliClients = map[string]*Client{}

// comliFailedTimes 各设备连续读失败计数。
var comliFailedTimes = map[string]int{}

// comliDeviceOpMu 设备操作互斥量：写寄存器/回读与采集轮询串行化。
var comliDeviceOpMu sync.Mutex

// comliDeviceOperationLock 获取设备操作锁。
func comliDeviceOperationLock() { comliDeviceOpMu.Lock() }

// comliDeviceOperationUnlock 释放设备操作锁（write_value.go 的 defer 使用）。
func comliDeviceOperationUnlock() { comliDeviceOpMu.Unlock() }

// comliCloseSignal COMLI 采集关闭通道。
var (
	comliCloseMu     sync.Mutex
	comliCloseSignal = make(chan struct{})
)

func COMLICloseChan() {
	comliCloseMu.Lock()
	defer comliCloseMu.Unlock()
	select {
	case <-comliCloseSignal:
	default:
		close(comliCloseSignal)
	}
}

// isCOMLIChanClosed 判断 COMLI 关闭通道是否已有信号。
func isCOMLIChanClosed() bool {
	select {
	case <-comliCloseSignal:
		return true
	default:
		return false
	}
}

// NewClient 建立 COMLI TCP 客户端。
func NewClient(addr string) *Client {
	client := &Client{addr: addr, interval: comliGatherInterval}
	client.tcp = newTCPTransport()
	return client
}

// newSerialClient 建立 COMLI 串口客户端（addr 为串口设备路径）。
func newSerialClient(addr string) *Client {
	client := &Client{addr: addr, interval: comliGatherInterval}
	client.serial = newSerialTransport()
	return client
}

// RegisterCount 返回当前已注册客户端数量。
func RegisterCount() int {
	comliClientMu.RLock()
	defer comliClientMu.RUnlock()
	return len(comliClients)
}

// TestDeviceConnection 探测设备连接：读一个寄存器验证。
func TestDeviceConnection(addr string, station int) error {
	value := NewClient(addr)
	defer func() { _ = value.Close() }()
	_, err := value.ReadRegisters(COMLINode{Station: station, Offset: 0, Count: 1})
	return err
}

// applyCOMLIReadFailure 记一次读失败并在超阈值时置离线。
func applyCOMLIReadFailure(deviceUUID string) {
	comliClientMu.Lock()
	failed := comliFailedTimes[deviceUUID] + 1
	comliFailedTimes[deviceUUID] = failed
	comliClientMu.Unlock()
	if failed >= comliFailureThreshold {
		setCOMLIOffline(deviceUUID)
	}
}

// buildTransfer 组装一次传输请求：请求帧 + 期望应答校验。
func buildTransfer(station int, cmd byte, offset, count int) []byte {
	return buildRequest(station, cmd, offset, count)
}

// bytePermutation 按字节序（low/high）重排字节。
func bytePermutation(payload []byte, order string) []byte {
	out := make([]byte, len(payload))
	copy(out, payload)
	if strings.EqualFold(strings.TrimSpace(order), "low") {
		for i, value := 0, len(out)-1; i < value; i, value = i+1, value-1 {
			out[i], out[value] = out[value], out[i]
		}
	}
	return out
}

// checksum 计算帧校验和（与 comliChecksum 同语义的公共入口）。
func checksum(buf []byte) byte {
	return comliChecksum(buf)
}

// closeCOMLIConnection 关闭并移除指定设备客户端。
func closeCOMLIConnection(deviceKey string) {
	comliClientMu.Lock()
	item, ok := comliClients[deviceKey]
	if ok {
		delete(comliClients, deviceKey)
	}
	comliClientMu.Unlock()
	if ok {
		_ = item.Close()
	}
}

// closeCOMLIConnectionLocked 关闭客户端（调用方无需持锁；与上一个入口区分加锁路径）。
func closeCOMLIConnectionLocked(deviceKey string) {
	closeCOMLIConnection(deviceKey)
}

// decodeString 从寄存器字节序列解出 ASCII 字符串（剔除填充零）。
func decodeString(values []uint16) string {
	var buf []byte
	for _, value := range values {
		buf = append(buf, byte(value>>8), byte(value))
	}
	return strings.TrimRight(string(buf), "\x00")
}

// encodeString 把字符串编码为寄存器字节序列（尾部补零）。
func encodeString(text string, count int) []uint16 {
	data := []byte(text)
	padded := make([]byte, ((len(data)+1)/2)*2)
	copy(padded, data)
	out := make([]uint16, 0, count)
	for i := 0; i+1 < len(padded) && len(out) < count; i += 2 {
		out = append(out, uint16(padded[i])<<8|uint16(padded[i+1]))
	}
	return out
}

// inverseNumericBytes 逆序数值字节（大小端转换）。
func inverseNumericBytes(payload []byte) []byte {
	out := make([]byte, len(payload))
	for i, value := 0, len(payload)-1; i < value; i, value = i+1, value-1 {
		out[i], out[value] = out[value], out[i]
	}
	return out
}

// markCOMLIOnline 标记设备在线（清空失败计数并更新设备状态）。
func markCOMLIOnline(deviceUUID string) {
	comliClientMu.Lock()
	delete(comliFailedTimes, deviceUUID)
	comliClientMu.Unlock()
	common.SetDeviceStatus(deviceUUID, true, "")
}

// newSerialTransport 新建 COMLI 串口传输。
func newSerialTransport() *serialTransport {
	return &serialTransport{}
}

// newTCPTransport 新建 COMLI TCP 传输。
func newTCPTransport() *tcpTransport {
	return &tcpTransport{}
}

// normalizeFailedTimes 规整失败计数：负值归零。
func normalizeFailedTimes(count int) int {
	if count < 0 {
		return 0
	}
	return count
}

// normalizeInterval 规整轮询间隔：非正值取默认。
func normalizeInterval(duration time.Duration) time.Duration {
	if duration <= 0 {
		return comliGatherInterval
	}
	return duration
}

// numericBytes 把数值编码为 16 位寄存器大端字节。
func numericBytes(count uint16) []byte {
	return []byte{byte(count >> 8), byte(count)}
}

// parseASCIIHex 解析 ASCII 十六进制串为字节。
func parseASCIIHex(text string) ([]byte, bool) {
	text = strings.TrimSpace(text)
	if len(text)%2 != 0 {
		return nil, false
	}
	out := make([]byte, len(text)/2)
	for i := 0; i < len(out); i++ {
		hi, ok1 := hexVal(text[2*i])
		lo, ok2 := hexVal(text[2*i+1])
		if !ok1 || !ok2 {
			return nil, false
		}
		out[i] = hi<<4 | lo
	}
	return out, true
}

// hexVal 十六进制字符转值。
func hexVal(data byte) (byte, bool) {
	switch {
	case data >= '0' && data <= '9':
		return data - '0', true
	case data >= 'a' && data <= 'f':
		return data - 'a' + 10, true
	case data >= 'A' && data <= 'F':
		return data - 'A' + 10, true
	}
	return 0, false
}

// publishCOMLIStatus 发布设备在线状态。
func publishCOMLIStatus(deviceUUID string, online bool, message string) {
	common.SetDeviceStatus(deviceUUID, online, message)
}

// readNode 读取节点寄存器并发布到实时总线。
func readNode(deviceUUID string, client *Client, node COMLINode) error {
	values, err := client.ReadRegisters(node)
	if err != nil {
		return err
	}
	for i, value := range values {
		point := pointKeyFor(node, i)
		common.SetRealPoint(deviceUUID, point, itoaSigned(int16(value)), float64(int16(value)), common.QualityGood, time.Now(), true, comliGatherInterval)
	}
	return nil
}

// pointKeyFor 节点内第 i 个寄存器的点位键。
func pointKeyFor(node COMLINode, i int) string {
	return node.Table + ":" + strconv.Itoa(node.Offset+i)
}

// itoaSigned 有符号数十进制串。
func itoaSigned(count int16) string {
	if count == 0 {
		return "0"
	}
	neg := count < 0
	if neg {
		count = -count
	}
	var buf [6]byte
	i := len(buf)
	for count > 0 {
		i--
		buf[i] = byte('0' + count%10)
		count /= 10
	}
	if neg {
		i--
		buf[i] = '-'
	}
	return string(buf[i:])
}

// reverseMessageBits 反转报文位序（低位在前的位编码转换）。
func reverseMessageBits(data byte) byte {
	var out byte
	for i := 0; i < 8; i++ {
		if data&(1<<uint(i)) != 0 {
			out |= 1 << uint(7-i)
		}
	}
	return out
}

// runCOMLIDevice 运行单台 COMLI 设备采集：轮询读寄存器，断线按退避重连。
func runCOMLIDevice(deviceKey, addr string, nodes []COMLINode, done <-chan struct{}) {
	if len(nodes) == 0 {
		return
	}
	client := NewClient(addr)
	attempt := 0
	interval := comliGatherInterval
	for {
		if isCOMLIChanClosed() {
			return
		}
		select {
		case <-done:
			return
		default:
		}
		if err := client.tcp.connect(addr); err != nil {
			attempt++
			setCOMLIOffline(deviceKey)
			if !waitCOMLIInterval(comliBackoff(attempt), done) {
				return
			}
			continue
		}
		attempt = 0
		ok := true
		for _, node := range nodes {
			if err := readNode(deviceKey, client, node); err != nil {
				ok = false
				break
			}
		}
		if ok {
			markCOMLIOnline(deviceKey)
		} else {
			applyCOMLIReadFailure(deviceKey)
		}
		if !waitCOMLIInterval(interval, done) {
			return
		}
	}
}

// comliBackoff 重连退避间隔。
func comliBackoff(attempt int) time.Duration {
	return common.ReconnectBackoff(attempt, comliReconnectBaseDelay, comliReconnectMaxDelay)
}

// serialParity 解析串口校验位名（none/odd/even）为位数值。
func serialParity(name string) byte {
	switch strings.ToLower(strings.TrimSpace(name)) {
	case "odd":
		return 1
	case "even":
		return 2
	}
	return 0
}

// serialStopBits 解析串口停止位数（1/2，缺省 1）。
func serialStopBits(name string) int {
	if strings.TrimSpace(name) == "2" {
		return 2
	}
	return 1
}

// setCOMLIOffline 标记设备离线。
func setCOMLIOffline(deviceUUID string) {
	common.SetDeviceStatus(deviceUUID, false, "comli: read failure")
}

// validateNetworkAddress 校验网络地址（host:port）。
func validateNetworkAddress(addr string) error {
	if strings.TrimSpace(addr) == "" {
		return errCOMLIArgs
	}
	if !strings.Contains(addr, ":") {
		return errCOMLIArgs
	}
	return nil
}

// waitCOMLI 按间隔等待或提前退出（进程级关闭通道兜底）。
func waitCOMLI(duration time.Duration) bool {
	timer := time.NewTimer(duration)
	defer timer.Stop()
	select {
	case <-timer.C:
		return true
	case <-comliCloseSignal:
		return false
	}
}

// writeAll 完整写出缓冲区。
func writeAll(writer io.Writer, buf []byte) error {
	written := 0
	for written < len(buf) {
		value, err := writer.Write(buf[written:])
		written += value
		if err != nil {
			return err
		}
		if value == 0 {
			return errCOMLIShortRead
		}
	}
	return nil
}

// connect 确保 TCP 连接可用（惰性建连）。
func (tcpTransport2 *tcpTransport) ensureConnected(addr string) error {
	if tcpTransport2 == nil {
		return errCOMLIClosed
	}
	tcpTransport2.mu.Lock()
	connected := tcpTransport2.conn != nil && !tcpTransport2.closed
	tcpTransport2.mu.Unlock()
	if connected {
		return nil
	}
	return tcpTransport2.connect(addr)
}

// TableName 返回节点的数据表名。
func (cOMLINode COMLINode) TableName() string {
	if strings.TrimSpace(cOMLINode.Table) == "" {
		return ""
	}
	return cOMLINode.Table
}

// Close 关闭客户端与底层传输。
func (client *Client) Close() error {
	if client == nil {
		return nil
	}
	client.mu.Lock()
	client.closed = true
	client.mu.Unlock()
	var err error
	if client.tcp != nil {
		err = client.tcp.Close()
	}
	if client.serial != nil {
		if serr := client.serial.Close(); serr != nil {
			err = serr
		}
	}
	return err
}

// Probe 探测连接可达性（发一次读命令并校验应答）。
func (client *Client) Probe(node COMLINode) error {
	if client == nil {
		return errCOMLIClosed
	}
	if _, err := client.ReadRegisters(node); err != nil {
		return err
	}
	return nil
}

// ReadRegisters 读取节点寄存器，返回寄存器值序列。
func (client *Client) ReadRegisters(node COMLINode) ([]uint16, error) {
	if client == nil {
		return nil, errCOMLIClosed
	}
	if node.Count <= 0 {
		return nil, errCOMLIArgs
	}
	frame, err := client.exchange(buildRequest(node.Station, comliCmdRead, node.Offset, node.Count))
	if err != nil {
		return nil, err
	}
	return decodeRegisters(frame)
}

// ReadBit 读取单个位寄存器。
func (client *Client) ReadBit(node COMLINode, bit int) (bool, error) {
	if client == nil {
		return false, errCOMLIClosed
	}
	values, err := client.ReadRegisters(node)
	if err != nil {
		return false, err
	}
	if bit < 0 || bit >= len(values)*16 {
		return false, errCOMLIArgs
	}
	return values[bit/16]&(1<<(uint(bit)%16)) != 0, nil
}

// WriteRegisters 写入寄存器值序列。
func (client *Client) WriteRegisters(node COMLINode, values []uint16) error {
	if client == nil {
		return errCOMLIClosed
	}
	if len(values) == 0 {
		return errCOMLIArgs
	}
	payload := make([]byte, 0, len(values)*2)
	for _, value := range values {
		payload = append(payload, byte(value>>8), byte(value))
	}
	_, err := client.exchange(append(buildRequest(node.Station, comliCmdWrite, node.Offset, len(values)), payload...))
	return err
}

// WriteBit 写入单个位寄存器（读改写）。
func (client *Client) WriteBit(node COMLINode, bit int, value bool) error {
	if client == nil {
		return errCOMLIClosed
	}
	if bit < 0 {
		return errCOMLIArgs
	}
	word := bit / 16
	values, err := client.ReadRegisters(COMLINode{Station: node.Station, Table: node.Table, Offset: node.Offset, Count: word + 1})
	if err != nil {
		return err
	}
	if word >= len(values) {
		return errCOMLIArgs
	}
	mask := uint16(1) << (uint(bit) % 16)
	if value {
		values[word] |= mask
	} else {
		values[word] &^= mask
	}
	return client.WriteRegisters(node, values)
}

// exchange 交换一帧并返回应答载荷（经 TCP 传输，惰性建连）。
func (client *Client) exchange(payload []byte) ([]byte, error) {
	if client == nil || client.closed {
		return nil, errCOMLIClosed
	}
	client.mu.Lock()
	defer client.mu.Unlock()
	client.stamp++
	if client.tcp != nil {
		if err := client.tcp.ensureConnected(client.addr); err != nil {
			return nil, err
		}
		return client.tcp.Exchange(payload)
	}
	if client.serial != nil {
		if err := client.serial.connect(client.addr); err != nil {
			return nil, err
		}
		return client.serial.Exchange(payload)
	}
	return payload, nil
}

// nextStamp 递增事务序号（0~255 回绕）。
func (client *Client) nextStamp() int {
	client.stamp++
	if client.stamp > 255 {
		client.stamp = 1
	}
	return client.stamp
}

// waitCommandInterval 按命令间隔等待，避免过载从站。
func (client *Client) waitCommandInterval() {
	if client == nil || client.interval <= 0 {
		return
	}
	time.Sleep(client.interval)
}

// Exchange 通过 TCP 传输交换一帧。
func (tcpTransport2 *tcpTransport) Exchange(payload []byte) ([]byte, error) {
	if tcpTransport2 == nil || tcpTransport2.closed || tcpTransport2.conn == nil {
		return nil, errCOMLIClosed
	}
	tcpTransport2.mu.Lock()
	defer tcpTransport2.mu.Unlock()
	_ = tcpTransport2.conn.setDeadline(time.Now().Add(comliTCPDefaultTimeout))
	if err := tcpTransport2.conn.writeFrame(payload); err != nil {
		tcpTransport2.drop()
		return nil, err
	}
	return tcpTransport2.conn.readFrame()
}

// Close 关闭 TCP 传输。
func (tcpTransport2 *tcpTransport) Close() error {
	if tcpTransport2 == nil {
		return nil
	}
	tcpTransport2.mu.Lock()
	defer tcpTransport2.mu.Unlock()
	tcpTransport2.closed = true
	if tcpTransport2.conn == nil {
		return nil
	}
	return tcpTransport2.conn.closeFrameConn()
}

// connect 建立 TCP 连接。
func (tcpTransport2 *tcpTransport) connect(addr string) error {
	if tcpTransport2 == nil {
		return errCOMLIClosed
	}
	host, err := connectCOMLITCP(addr, comliTCPDefaultTimeout)
	if err != nil {
		return err
	}
	tcpTransport2.mu.Lock()
	defer tcpTransport2.mu.Unlock()
	if tcpTransport2.conn != nil {
		_ = tcpTransport2.conn.closeFrameConn()
	}
	tcpTransport2.conn = host
	tcpTransport2.addr = addr
	tcpTransport2.closed = false
	return nil
}

// drop 丢弃当前 TCP 连接。
func (tcpTransport2 *tcpTransport) drop() {
	if tcpTransport2 == nil {
		return
	}
	tcpTransport2.mu.Lock()
	defer tcpTransport2.mu.Unlock()
	if tcpTransport2.conn != nil {
		_ = tcpTransport2.conn.closeFrameConn()
		tcpTransport2.conn = nil
	}
	tcpTransport2.closed = true
}

// Exchange 通过串口传输交换一帧。
func (serialTransport2 *serialTransport) Exchange(payload []byte) ([]byte, error) {
	if serialTransport2 == nil || serialTransport2.closed || serialTransport2.conn == nil {
		return nil, errCOMLIClosed
	}
	serialTransport2.mu.Lock()
	defer serialTransport2.mu.Unlock()
	if err := serialTransport2.conn.writeFrame(payload); err != nil {
		serialTransport2.drop()
		return nil, err
	}
	return serialTransport2.conn.readFrame()
}

// Close 关闭串口传输。
func (serialTransport2 *serialTransport) Close() error {
	if serialTransport2 == nil {
		return nil
	}
	serialTransport2.mu.Lock()
	defer serialTransport2.mu.Unlock()
	serialTransport2.closed = true
	if serialTransport2.conn == nil {
		return nil
	}
	return serialTransport2.conn.closeFrameConn()
}

// connect 建立串口连接。
func (serialTransport2 *serialTransport) connect(addr string) error {
	if serialTransport2 == nil {
		return errCOMLIClosed
	}
	serialTransport2.mu.Lock()
	defer serialTransport2.mu.Unlock()
	serialTransport2.addr = addr
	host, err := openCOMLISerial(addr, 9600)
	if err != nil {
		serialTransport2.closed = true
		return err
	}
	serialTransport2.conn = host
	serialTransport2.closed = false
	return nil
}

// drop 丢弃当前串口连接。
func (serialTransport2 *serialTransport) drop() {
	if serialTransport2 == nil {
		return
	}
	serialTransport2.mu.Lock()
	defer serialTransport2.mu.Unlock()
	if serialTransport2.conn != nil {
		_ = serialTransport2.conn.closeFrameConn()
		serialTransport2.conn = nil
	}
	serialTransport2.closed = true
}
