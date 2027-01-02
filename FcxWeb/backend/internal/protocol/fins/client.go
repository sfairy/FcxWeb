// Package fins —— FcxWeb 逆向还原（Client.go）。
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

	"fcxweb/backend/internal/protocol/common"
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
func (endCodeError *EndCodeError) Error() string {
	if endCodeError == nil {
		return "fins: end code error"
	}
	if endCodeError.Message == "" {
		return "fins: end code 0x" + hexByte(endCodeError.EndCode)
	}
	return endCodeError.Message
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

// FinsCloseChan 触发 FINS 采集关闭并关闭全部客户端连接（可重入）。
func FinsCloseChan() {
	finsCloseMu.Lock()
	select {
	case <-finsCloseSignal:
	default:
		close(finsCloseSignal)
	}
	finsCloseMu.Unlock()
	closeFinsChan()
	finsGatherLifecycle.Lock()
	running := finsGatherLifecycle.running
	finsGatherLifecycle.running = false
	finsGatherLifecycle.Unlock()
	if running {
		finsGatherLifecycle.wg.Wait()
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
	for _, chanValue := range finsClients {
		clients = append(clients, chanValue)
	}
	finsClients = map[string]*Client{}
	finsClientMu.Unlock()
	for _, currentChanValue := range clients {
		_ = currentChanValue.Close()
	}
}

// closeFinsClientSession 关闭客户端并从进程表移除。
func closeFinsClientSession(deviceKey string) {
	finsClientMu.Lock()
	sessionItem, ok := finsClients[deviceKey]
	if ok {
		delete(finsClients, deviceKey)
	}
	finsClientMu.Unlock()
	if ok {
		_ = sessionItem.Close()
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
	client := &Client{addr: addr, transport: strings.ToLower(strings.TrimSpace(transport))}
	switch client.transport {
	case "udp":
		client.udp = newUDPTransport()
	default:
		client.transport = "tcp"
		client.tcp = newTCPTransport()
	}
	return client
}

// TestDeviceConnection 探测设备连接可达性（连一次并读一个字后关闭）。
func TestDeviceConnection(addr string) error {
	connectionValue := newClientTransport(addr, "tcp")
	if err := connectionValue.connect(); err != nil {
		return err
	}
	defer func() { _ = connectionValue.Close() }()
	_, err := connectionValue.ReadWords(finsAreaDM, 0, 1)
	return err
}

// TriggerRealDataType 按点触发类型把一次读取结果写入实时数据总线。
func TriggerRealDataType(deviceUUID, pointUUID, textContent string, numeric float64) {
	common.SetRealPoint(deviceUUID, pointUUID, textContent, numeric, common.QualityGood, time.Now(), true, finsGatherInterval)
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
func buildMemoryAreaWrite(sid byte, area byte, wordAddr int, payloadBytes []byte) []byte {
	words := (len(payloadBytes) + 1) / 2
	out := finsWritePayload(sid, area, wordAddr, words)
	return append(out, payloadBytes...)
}

// buildMemoryAreaBitWrite 组装内存区位写入命令（按位改写字节后写入整字）。
func buildMemoryAreaBitWrite(sid byte, area byte, wordAddr int, raw []byte, bit, numberValue int) []byte {
	if bit >= 0 && bit/8 < len(raw) {
		mask := byte(1) << (uint(bit) % 8)
		if numberValue != 0 {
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
		for _, rawFieldValue := range words[:4] {
			out = out<<16 | uint64(rawFieldValue)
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
		numberValue := binary.BigEndian.Uint16(raw[i : i+2])
		words = append(words, numberValue)
	}
	if normalizeWordOrder(wordOrder) == "low" && len(words) > 1 {
		// 低字在前：整体反转字序
		for i, optionsValue := 0, len(words)-1; i < optionsValue; i, optionsValue = i+1, optionsValue-1 {
			words[i], words[optionsValue] = words[optionsValue], words[i]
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
	for i, bitsValue := range bits {
		if !bitsValue {
			continue
		}
		bitsIndex := i
		if normalizeBytePosition(bytePosition) == "high" {
			bitsIndex = len(bits) - 1 - i
		}
		out[bitsIndex/8] |= 1 << (uint(bitsIndex) % 8)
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
	typeValue := finsEngineeringDataType(dataType)
	if typeValue == "" {
		return "int16"
	}
	return typeValue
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
	nodeValue := ip.To4()
	return finsAddr{DA: nodeValue[0], GA: nodeValue[1], SA: nodeValue[2], DA1: finsUnitDefault, SA1: finsUnitDefault}, true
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
	text := strings.ToUpper(strings.TrimSpace(series))
	switch text {
	case "CP", "CJ", "CS", "NJ", "NX", "CP1", "CP2", "CJ2":
		return text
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
func prepareFinsBitWrite(currentTcpTransport *tcpTransport, area byte, offset, bit int, booleanFlag bool) ([]byte, error) {
	word := bit / 16
	raw, err := readFinsWords(currentTcpTransport, area, offset+word*2, 1)
	if err != nil {
		return nil, err
	}
	for len(raw) < 2 {
		raw = append(raw, 0)
	}
	numberValue := binary.BigEndian.Uint16(raw)
	mask := uint16(1) << (uint(bit) % 16)
	if booleanFlag {
		numberValue |= mask
	} else {
		numberValue &^= mask
	}
	binary.BigEndian.PutUint16(raw, numberValue)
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
func publishFinsWrite(deviceUUID string, operationOK bool) {
	if operationOK {
		markFinsOnline(deviceUUID)
	}
}

// putByte 按字节位置序把字节放入缓冲区。
func putByte(payloadBytes []byte, pos int, payloadData byte) []byte {
	if pos < 0 || pos >= len(payloadBytes) {
		return payloadBytes
	}
	payloadBytes[pos] = payloadData
	return payloadBytes
}

// putWords32 把 32 位值按字序写入两个字节位。
func putWords32(payloadBytes []byte, count int32, wordOrder string) {
	if len(payloadBytes) < 4 {
		return
	}
	numberValue := uint32(count)
	hi := uint16(numberValue >> 16)
	lo := uint16(numberValue)
	if normalizeWordOrder(wordOrder) == "high" {
		binary.BigEndian.PutUint16(payloadBytes, hi)
		binary.BigEndian.PutUint16(payloadBytes[2:], lo)
	} else {
		binary.BigEndian.PutUint16(payloadBytes, lo)
		binary.BigEndian.PutUint16(payloadBytes[2:], hi)
	}
}

// putWords64 把 64 位值按字序写入四个字节字。
func putWords64(payloadBytes []byte, count int64, wordOrder string) {
	if len(payloadBytes) < 8 {
		return
	}
	numberValue := uint64(count)
	itemList := [4]uint16{uint16(numberValue >> 48), uint16(numberValue >> 32), uint16(numberValue >> 16), uint16(numberValue)}
	if normalizeWordOrder(wordOrder) != "high" {
		itemList[0], itemList[3] = itemList[3], itemList[0]
		itemList[1], itemList[2] = itemList[2], itemList[1]
	}
	for i, rawFieldValue := range itemList {
		binary.BigEndian.PutUint16(payloadBytes[i*2:], rawFieldValue)
	}
}

// queueFinsDerivedData 把派生数据写入实时总线。
func queueFinsDerivedData(deviceUUID, pointUUID, textContent string, numeric float64) {
	common.SetRealPoint(deviceUUID, pointUUID, textContent, numeric, common.QualityGood, time.Now(), true, finsGatherInterval)
}

// readFINSTCPFrame 从 TCP 连接读取一帧 FINS（经 Host Node 头拆帧）。
func readFINSTCPFrame(currentTcpTransport *tcpTransport) ([]byte, error) {
	if currentTcpTransport == nil {
		return nil, errFinsTransportClosed
	}
	currentTcpTransport.mu.Lock()
	conn := currentTcpTransport.conn
	currentTcpTransport.mu.Unlock()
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
		operationOK := true
		for _, deviceValue := range points {
			numberValue, err := readPointValue(client, deviceValue)
			if err != nil {
				operationOK = false
				break
			}
			queueFinsDerivedData(deviceValue.DeviceUUID, deviceValue.PointUUID, numberValue, parseFloatOrZero(numberValue))
		}
		if operationOK {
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
func readPointValue(client *Client, finsPoint2 finsPoint) (string, error) {
	raw, err := client.ReadWords(finsPoint2.Area, finsPoint2.Offset, finsPoint2.Words)
	if err != nil {
		return "", err
	}
	if len(raw) < 2 {
		return "", errFinsShortRead
	}
	return strconv.Itoa(int(int16(binary.BigEndian.Uint16(raw)))), nil
}

// parseFloatOrZero 解析浮点，失败返回 0。
func parseFloatOrZero(text string) float64 {
	number, err := strconv.ParseFloat(strings.TrimSpace(text), 64)
	if err != nil {
		return 0
	}
	return number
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
func waitFinsInterval(duration time.Duration, done <-chan struct{}) bool {
	return waitFinsTransportInterval(duration, done)
}

// wordsForTypeWithLength 数据类型加字符串长度对应的字数。
func wordsForTypeWithLength(dataType string, strLen int) int {
	return finsWordLimits(dataType, strLen)
}

// writeFull 完整写出缓冲区（写完为止）。
func writeFull(conn net.Conn, payloadBytes []byte) error {
	written := 0
	for written < len(payloadBytes) {
		fullValue, err := conn.Write(payloadBytes[written:])
		written += fullValue
		if err != nil {
			return err
		}
		if fullValue == 0 {
			return errors.New("fins: short write")
		}
	}
	return nil
}

// connect 建立底层 TCP 连接。
func (client *Client) connect() error {
	if client == nil {
		return errFinsClientClosed
	}
	client.mu.Lock()
	if client.closed {
		client.mu.Unlock()
		return errFinsClientClosed
	}
	addr := client.addr
	client.mu.Unlock()
	if client.tcp != nil {
		return client.tcp.connect(addr)
	}
	if client.udp != nil {
		return client.udp.connect(addr)
	}
	return errFinsTransportClosed
}

// Close 关闭客户端并释放底层传输连接。
func (client *Client) Close() error {
	if client == nil {
		return nil
	}
	client.mu.Lock()
	client.closed = true
	client.mu.Unlock()
	var err error
	if client.tcp != nil {
		client.tcp.mu.Lock()
		client.tcp.closed = true
		if client.tcp.conn != nil {
			err = client.tcp.conn.closeFrameConn()
			client.tcp.conn = nil
		}
		client.tcp.mu.Unlock()
	}
	if client.udp != nil {
		if uerr := client.udp.Close(); uerr != nil {
			err = uerr
		}
	}
	return err
}

// ReadTag 按标签读取一个值（标签格式 AREA:offset，如 DM:100）。
func (client *Client) ReadTag(tag string) (string, error) {
	if client == nil {
		return "", errFinsClientClosed
	}
	area, offset, operationOK := parseFinsTag(tag)
	if !operationOK {
		return "", errFinsArgs
	}
	raw, err := readFinsWords(client.tcp, area, offset, 1)
	if err != nil {
		return "", err
	}
	if len(raw) < 2 {
		return "", errFinsShortRead
	}
	return fmt.Sprintf("%d", binary.BigEndian.Uint16(raw)), nil
}

// ReadWords 从指定内存区读取若干字。
func (client *Client) ReadWords(area byte, offset, words int) ([]byte, error) {
	if client == nil {
		return nil, errFinsClientClosed
	}
	return readFinsWords(client.tcp, area, offset, words)
}

// ReadBits 从指定内存区位读取若干位。
func (client *Client) ReadBits(area byte, offset, bits int) ([]bool, error) {
	if client == nil {
		return nil, errFinsClientClosed
	}
	return readFinsBits(client.tcp, area, offset, bits)
}

// WriteTag 按标签写入一个值（标签格式 AREA:offset）。
func (client *Client) WriteTag(tag string, textContent string) error {
	if client == nil {
		return errFinsClientClosed
	}
	area, offset, operationOK := parseFinsTag(tag)
	if !operationOK {
		return errFinsArgs
	}
	number, err := strconv.ParseInt(strings.TrimSpace(textContent), 10, 64)
	if err != nil {
		return err
	}
	writeBuffer := make([]byte, 2)
	binary.BigEndian.PutUint16(writeBuffer, uint16(number))
	return writeFinsWords(client.tcp, area, offset, writeBuffer)
}

// WriteWords 向指定内存区写入若干字。
func (client *Client) WriteWords(area byte, offset int, payloadBytes []byte) error {
	if client == nil {
		return errFinsClientClosed
	}
	return writeFinsWords(client.tcp, area, offset, payloadBytes)
}

// WriteBits 向指定内存区位写入若干位。
func (client *Client) WriteBits(area byte, offset int, bits []bool) error {
	if client == nil {
		return errFinsClientClosed
	}
	return writeFinsBits(client.tcp, area, offset, bits)
}

// exchange 通过 TCP 传输交换一帧 FINS 命令并读回应答。
func (currentTcpTransport *tcpTransport) exchange(payload []byte) ([]byte, error) {
	if currentTcpTransport == nil || currentTcpTransport.closed || currentTcpTransport.conn == nil {
		return nil, errFinsTransportClosed
	}
	if len(payload) == 0 {
		return nil, errors.New("fins: empty payload")
	}
	currentTcpTransport.mu.Lock()
	defer currentTcpTransport.mu.Unlock()
	currentTcpTransport.sid = nextFinsSID(currentTcpTransport.sid)
	frame := applyDirectTCPUnit(payload, finsUnitDefault)
	if err := currentTcpTransport.conn.setDeadline(time.Now().Add(finsTimeoutDefault)); err != nil {
		return nil, err
	}
	if err := currentTcpTransport.conn.writeFrame(frame); err != nil {
		currentTcpTransport.dropConnection()
		return nil, err
	}
	return currentTcpTransport.conn.readFrame()
}

// connect 建立 FINS TCP 连接。
func (currentTcpTransport *tcpTransport) connect(addr string) error {
	if currentTcpTransport == nil {
		return errFinsTransportClosed
	}
	host, err := connectFinsTCP(addr, finsTimeoutDefault)
	if err != nil {
		return err
	}
	currentTcpTransport.mu.Lock()
	defer currentTcpTransport.mu.Unlock()
	if currentTcpTransport.conn != nil {
		_ = currentTcpTransport.conn.closeFrameConn()
	}
	currentTcpTransport.conn = host
	currentTcpTransport.addr = addr
	currentTcpTransport.closed = false
	return nil
}

// dropConnection 丢弃当前 TCP 连接（下次访问重连）。
func (currentTcpTransport *tcpTransport) dropConnection() {
	if currentTcpTransport == nil {
		return
	}
	currentTcpTransport.mu.Lock()
	defer currentTcpTransport.mu.Unlock()
	if currentTcpTransport.conn != nil {
		_ = currentTcpTransport.conn.closeFrameConn()
		currentTcpTransport.conn = nil
	}
	currentTcpTransport.closed = true
}

// ConnectUDP 建立 FINS UDP 连接。
func (currentUdpTransport *udpTransport) ConnectUDP(addr string) error {
	if currentUdpTransport == nil {
		return errFinsTransportClosed
	}
	host, err := newFinsUDPConnHost(addr)
	if err != nil {
		return err
	}
	currentUdpTransport.mu.Lock()
	defer currentUdpTransport.mu.Unlock()
	if currentUdpTransport.conn != nil {
		_ = currentUdpTransport.conn.closeFrameConn()
	}
	currentUdpTransport.conn = host
	currentUdpTransport.addr = addr
	currentUdpTransport.closed = false
	return nil
}

// Exchange 通过 UDP 传输交换一帧 FINS 命令。
func (currentUdpTransport *udpTransport) Exchange(payload []byte) ([]byte, error) {
	if currentUdpTransport == nil || currentUdpTransport.closed || currentUdpTransport.conn == nil {
		return nil, errFinsTransportClosed
	}
	if len(payload) == 0 {
		return nil, errors.New("fins: empty payload")
	}
	currentUdpTransport.mu.Lock()
	defer currentUdpTransport.mu.Unlock()
	currentUdpTransport.sid = nextFinsSID(currentUdpTransport.sid)
	frame := applyDirectUDPRoute(payload, currentUdpTransport.directNodes())
	return currentUdpTransport.conn.exchange(frame)
}

// Close 关闭 UDP 传输并释放连接。
func (currentUdpTransport *udpTransport) Close() error {
	if currentUdpTransport == nil {
		return nil
	}
	currentUdpTransport.mu.Lock()
	defer currentUdpTransport.mu.Unlock()
	currentUdpTransport.closed = true
	if currentUdpTransport.conn == nil {
		return nil
	}
	return currentUdpTransport.conn.closeFrameConn()
}

// directNodes 返回 UDP 直连节点（本机节点，非路由转发）。
func (currentUdpTransport *udpTransport) directNodes() finsAddr {
	return finsAddr{DA: 0, GA: 0, SA: 0, DA1: finsUnitDefault, SA1: finsUnitDefault}
}

// connect 建立 UDP 连接。
func (currentUdpTransport *udpTransport) connect(addr string) error {
	return currentUdpTransport.ConnectUDP(addr)
}

func hexByte(payloadData byte) string {
	const digits = "0123456789abcdef"
	return string([]byte{digits[payloadData>>4], digits[payloadData&0x0F]})
}
