// Package mqtt —— FcxWeb 逆向还原（MqttClient.go）。
// MQTT 3.1.1 报文编解码与客户端管理（net 实现，无 paho 依赖）。
package mqtt

import (
	"crypto/tls"
	"encoding/binary"
	"encoding/json"
	"errors"
	"fmt"
	"net"
	"strings"
	"sync"
	"time"

	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/protocol/common"
)

// MQTT 3.1.1 控制包类型。
const (
	mqttCmdConnect     byte = 1
	mqttCmdConnack     byte = 2
	mqttCmdPublish     byte = 3
	mqttCmdPuback      byte = 4
	mqttCmdSubscribe   byte = 8
	mqttCmdSuback      byte = 9
	mqttCmdUnsubscribe byte = 10
	mqttCmdPingreq     byte = 12
	mqttCmdPingresp    byte = 13
	mqttCmdDisconnect  byte = 14
)

// mqttKeepAliveSeconds 默认保活间隔（秒）。
const mqttKeepAliveSeconds = 30

// mqttConnTimeout 连接/收发超时。
const mqttConnTimeout = 5 * time.Second

// mqttGatherInterval 采集轮询间隔。
const mqttGatherInterval = time.Second

// errMqttClosed 客户端已关闭。
var errMqttClosed = errors.New("mqtt: client closed")

// errMqttArgs 参数非法。
var errMqttArgs = errors.New("mqtt: invalid arguments")

// mqttClientConnMu 保护进程级 MQTT 连接表。
var mqttClientConnMu sync.RWMutex

// mqttClientConns 进程级 MQTT 连接表：设备标识 → 连接。
var mqttClientConns = map[string]net.Conn{}

// mqttCloseSignal MQTT 采集关闭通道。
var (
	mqttCloseMu      sync.Mutex
	mqttCloseSignal  = make(chan struct{})
	mqttStartedMu    sync.Mutex
	mqttStartedDevs  = map[string]bool{}
	mqttSupervisorOn bool
	mqttSupervisorWG sync.WaitGroup
)

// mqttPubDataContext MQTT 发布上下文。
type mqttPubDataContext struct {
	// Broker 目标地址
	Broker string
	// Topic 发布主题
	Topic string
	// QoS 服务等级
	QoS byte
	// ClientID 客户端标识
	ClientID string
}

// MqttCtl MQTT 协议控制器（字段与写值线程见 write_Value.go）。
type MqttCtl struct {
	// mu 保护 realData 的并发读写
	mu sync.RWMutex
	// realData 实时数据缓存：topic/点位 key → 最近值
	realData map[string]string
	// topicCh 订阅消息通道（MqttGatherStart 注入）
	topicCh chan mqttMessage
	// done 线程退出信号
	done chan struct{}
	// closed 关闭标记
	closed bool
}

// mqttPubCtx 进程级发布上下文。
var (
	mqttPubCtxMu  sync.RWMutex
	mqttPubCtxVal = mqttPubDataContext{QoS: 0}
)

// GetAllClientStatus 返回全部 MQTT 客户端连接状态（设备 → 是否在线）。
func GetAllClientStatus() map[string]bool {
	mqttClientConnMu.RLock()
	defer mqttClientConnMu.RUnlock()
	out := make(map[string]bool, len(mqttClientConns))
	for recordID, conn := range mqttClientConns {
		out[recordID] = conn != nil
	}
	return out
}

// MqttClientConnect 建立到 Broker 的 MQTT 连接（CONNECT/CONNACK 握手）。
func MqttClientConnect(broker, clientID string) (net.Conn, error) {
	if strings.TrimSpace(broker) == "" {
		return nil, errMqttArgs
	}
	conn, err := net.DialTimeout("tcp", broker, mqttConnTimeout)
	if err != nil {
		return nil, err
	}
	_ = conn.SetDeadline(time.Now().Add(mqttConnTimeout))
	if _, err := conn.Write(encodeMqttConnect(clientID)); err != nil {
		_ = conn.Close()
		return nil, err
	}
	head := make([]byte, 2)
	if _, err := readFullConn(conn, head); err != nil {
		_ = conn.Close()
		return nil, err
	}
	if head[0]>>4 != mqttCmdConnack {
		_ = conn.Close()
		return nil, errors.New("mqtt: unexpected CONNACK")
	}
	body := make([]byte, int(head[1]))
	if _, err := readFullConn(conn, body); err != nil {
		_ = conn.Close()
		return nil, err
	}
	if len(body) < 2 || body[1] != 0 {
		_ = conn.Close()
		return nil, fmt.Errorf("mqtt: CONNACK rejected (code=%d)", connackCode(body))
	}
	_ = conn.SetDeadline(time.Time{})
	mqttClientConnMu.Lock()
	mqttClientConns[clientID] = conn
	mqttClientConnMu.Unlock()
	return conn, nil
}

// connackCode 解析 CONNACK 返回码。
func connackCode(body []byte) byte {
	if len(body) < 2 {
		return 0xFF
	}
	return body[1]
}

// readFullConn 读满 len(buf) 字节。
func readFullConn(conn net.Conn, payloadBytes []byte) (int, error) {
	total := 0
	for total < len(payloadBytes) {
		connValue, err := conn.Read(payloadBytes[total:])
		total += connValue
		if err != nil {
			return total, err
		}
	}
	return total, nil
}

// encodeMqttConnect 组装 CONNECT 报文（MQTT 3.1.1，clean session）。
func encodeMqttConnect(clientID string) []byte {
	variable := encodeMqttString("MQTT")
	variable = append(variable, 0x04)       // 协议级别 4 = 3.1.1
	variable = append(variable, 0x02, 0x00) // clean session + QoS0
	variable = append(variable, byte(mqttKeepAliveSeconds>>8), byte(mqttKeepAliveSeconds))
	variable = append(variable, encodeMqttString(clientID)...)
	return encodeMqttPacket(mqttCmdConnect<<4, variable)
}

// encodeMqttPublish 组装 PUBLISH 报文。
func encodeMqttPublish(topic string, payload []byte, qos byte, retain bool) []byte {
	head := byte(mqttCmdPublish<<4) | (qos << 3)
	if retain {
		head |= 1
	}
	body := encodeMqttString(topic)
	if qos > 0 {
		body = append(body, 0x00, 0x01) // 报文标识占位
	}
	body = append(body, payload...)
	return encodeMqttPacket(head, body)
}

// encodeMqttSubscribe 组装 SUBSCRIBE 报文。
func encodeMqttSubscribe(packetID uint16, topic string, qos byte) []byte {
	body := []byte{byte(packetID >> 8), byte(packetID)}
	body = append(body, encodeMqttString(topic)...)
	body = append(body, qos)
	return encodeMqttPacket(mqttCmdSubscribe<<4|0x02, body)
}

// encodeMqttDisconnect 组装 DISCONNECT 报文。
func encodeMqttDisconnect() []byte {
	return encodeMqttPacket(mqttCmdDisconnect<<4, nil)
}

// encodeMqttString 编码 MQTT UTF-8 字符串（2 字节长度前缀）。
func encodeMqttString(text string) []byte {
	out := []byte{byte(len(text) >> 8), byte(len(text))}
	return append(out, text...)
}

// encodeMqttPacket 组装控制报文：固定头 + 剩余长度（变长编码）。
func encodeMqttPacket(header byte, body []byte) []byte {
	out := []byte{header}
	rest := len(body)
	for {
		digit := rest % 128
		rest /= 128
		if rest > 0 {
			digit |= 0x80
		}
		out = append(out, byte(digit))
		if rest == 0 {
			break
		}
	}
	return append(out, body...)
}

// decodeMqttRemainingLength 解析变长剩余长度，返回 (值, 消耗字节数)。
func decodeMqttRemainingLength(payloadBytes []byte) (int, int, error) {
	multiplier := 1
	numberValue := 0
	for i, lengthValue := range payloadBytes {
		if i >= 4 {
			return 0, 0, errors.New("mqtt: malformed remaining length")
		}
		numberValue += int(lengthValue&0x7F) * multiplier
		if lengthValue&0x80 == 0 {
			return numberValue, i + 1, nil
		}
		multiplier *= 128
	}
	return 0, 0, errors.New("mqtt: truncated remaining length")
}

// MqttCloseChan 触发 MQTT 采集关闭并断开全部客户端连接（可重入）。
func MqttCloseChan() {
	mqttCloseMu.Lock()
	select {
	case <-mqttCloseSignal:
	default:
		close(mqttCloseSignal)
	}
	mqttCloseMu.Unlock()
	mqttClientConnMu.Lock()
	conns := make([]net.Conn, 0, len(mqttClientConns))
	for key, conn := range mqttClientConns {
		if conn != nil {
			conns = append(conns, conn)
		}
		delete(mqttClientConns, key)
	}
	mqttClientConnMu.Unlock()
	for _, conn := range conns {
		_ = conn.SetDeadline(time.Now().Add(100 * time.Millisecond))
		_ = conn.Close()
	}
	mqttStartedMu.Lock()
	hadSupervisor := mqttSupervisorOn
	mqttStartedDevs = map[string]bool{}
	mqttStartedMu.Unlock()
	if hadSupervisor {
		mqttSupervisorWG.Wait()
	}
}

// isMqttChanClosed 判断 MQTT 关闭通道是否已有信号。
func isMqttChanClosed() bool {
	select {
	case <-mqttCloseSignal:
		return true
	default:
		return false
	}
}

// MqttConfigCheck 校验 MQTT 设备配置：标识与鉴权非空。
func MqttConfigCheck(device models.MqttDevicesDataModel) error {
	if strings.TrimSpace(device.Identifier) == "" {
		return errMqttArgs
	}
	if strings.TrimSpace(device.Auth) == "" {
		return errMqttArgs
	}
	return nil
}

// MqttDisconnect 断开指定客户端并发送 DISCONNECT。
func MqttDisconnect(clientID string) {
	mqttClientConnMu.Lock()
	conn, ok := mqttClientConns[clientID]
	if ok {
		delete(mqttClientConns, clientID)
	}
	mqttClientConnMu.Unlock()
	if !ok || conn == nil {
		return
	}
	_ = conn.SetDeadline(time.Now().Add(time.Second))
	_, _ = conn.Write(encodeMqttDisconnect())
	_ = conn.Close()
}

// MqttGatherStart 启动 MQTT 采集：拉起订阅消息处理线程（可重入）。
func MqttGatherStart() {
	mqttCloseMu.Lock()
	select {
	case <-mqttCloseSignal:
		mqttCloseSignal = make(chan struct{})
	default:
	}
	signal := mqttCloseSignal
	mqttCloseMu.Unlock()

	mqttStartedMu.Lock()
	if mqttSupervisorOn {
		mqttStartedMu.Unlock()
		return
	}
	mqttSupervisorOn = true
	mqttStartedDevs = map[string]bool{}
	mqttSupervisorWG.Add(1)
	mqttStartedMu.Unlock()

	go func() {
		defer mqttSupervisorWG.Done()
		mqttGatherSupervisor(signal)
	}()
}

// mqttGatherSupervisor 周期扫描 mqtt_devices_data_model，按设备启动订阅线程。
func mqttGatherSupervisor(signal <-chan struct{}) {
	defer func() {
		mqttStartedMu.Lock()
		mqttSupervisorOn = false
		mqttStartedMu.Unlock()
	}()
	mqttScanDevices()
	ticker := time.NewTicker(5 * time.Second)
	defer ticker.Stop()
	for {
		select {
		case <-signal:
			return
		case <-ticker.C:
			mqttScanDevices()
		}
	}
}

// mqttScanDevices 扫描设备表并拉起尚未启动的订阅循环。
func mqttScanDevices() {
	if isMqttChanClosed() || models.DB == nil {
		return
	}
	var devices []models.MqttDevicesDataModel
	if err := models.DB.Find(&devices).Error; err != nil || len(devices) == 0 {
		return
	}
	for _, device := range devices {
		devicesKey := device.Uuid
		if devicesKey == "" {
			devicesKey = device.Identifier
		}
		if devicesKey == "" {
			continue
		}
		mqttStartedMu.Lock()
		if mqttStartedDevs[devicesKey] {
			mqttStartedMu.Unlock()
			continue
		}
		mqttStartedDevs[devicesKey] = true
		mqttStartedMu.Unlock()
		ctl := &MqttCtl{
			realData: map[string]string{},
			topicCh:  make(chan mqttMessage, 64),
			done:     make(chan struct{}),
		}
		go ctl.DealWithDeviceDataPthread()
		go mqttSubscribeLoop(ctl, device)
	}
}

// mqttSubscribeLoop 连接 Broker 并循环订阅设备主题，断线按退避重连。
func mqttSubscribeLoop(ctl *MqttCtl, device models.MqttDevicesDataModel) {
	if ctl == nil {
		return
	}
	attempt := 0
	for {
		if isMqttChanClosed() {
			return
		}
		select {
		case <-ctl.done:
			return
		default:
		}
		conn, err := MqttClientConnect(device.Auth, device.Identifier)
		if err != nil {
			attempt++
			pushStaticMqttDeviceOffline(device.Uuid)
			delay := common.ReconnectBackoff(attempt, mqttConnTimeout, 30*time.Second)
			if !waitMqttInterval(delay, ctl.done) {
				return
			}
			continue
		}
		attempt = 0
		pushStaticMqttDeviceOnline(device.Uuid)
		topic := device.Identifier
		if _, err := conn.Write(encodeMqttSubscribe(1, topic, 0)); err != nil {
			MqttDisconnect(device.Identifier)
			continue
		}
		if !mqttReadLoop(conn, ctl, topic) {
			MqttDisconnect(device.Identifier)
			if isMqttChanClosed() {
				return
			}
		}
	}
}

// mqttReadLoop 循环读取 Broker 下行报文并投递到订阅通道，返回是否继续。
func mqttReadLoop(conn net.Conn, ctl *MqttCtl, topic string) bool {
	if conn == nil || ctl == nil {
		return false
	}
	for {
		if isMqttChanClosed() {
			return false
		}
		header := make([]byte, 1)
		if _, err := readFullConn(conn, header); err != nil {
			return false
		}
		lenBuf := make([]byte, 1)
		for {
			if _, err := readFullConn(conn, lenBuf); err != nil {
				return false
			}
			rest := lenBuf[0]
			if rest&0x80 == 0 {
				body := make([]byte, rest)
				if _, err := readFullConn(conn, body); err != nil {
					return false
				}
				if header[0]>>4 == mqttCmdPublish {
					deliverMqttMessage(ctl, topic, body)
				}
				break
			}
		}
	}
}

// deliverMqttMessage 从 PUBLISH 体解析主题与负载并投递。
func deliverMqttMessage(ctl *MqttCtl, fallbackTopic string, body []byte) {
	if len(body) < 2 {
		return
	}
	topicLen := int(binary.BigEndian.Uint16(body))
	if 2+topicLen > len(body) {
		return
	}
	topic := string(body[2 : 2+topicLen])
	if topic == "" {
		topic = fallbackTopic
	}
	payload := body[2+topicLen:]
	select {
	case ctl.topicCh <- mqttMessage{Topic: topic, Payload: payload}:
	default:
	}
}

// waitMqttInterval 按间隔等待或提前退出。
func waitMqttInterval(duration time.Duration, done <-chan struct{}) bool {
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
	case <-mqttCloseSignal:
		return false
	}
}

// MqttSetPubDataContext 设置进程级 MQTT 发布上下文。
func MqttSetPubDataContext(broker, topic, clientID string, qos byte) {
	mqttPubCtxMu.Lock()
	defer mqttPubCtxMu.Unlock()
	mqttPubCtxVal = mqttPubDataContext{Broker: broker, Topic: topic, ClientID: clientID, QoS: qos}
}

// mqttPubContext 返回当前发布上下文快照。
func mqttPubContext() mqttPubDataContext {
	mqttPubCtxMu.RLock()
	defer mqttPubCtxMu.RUnlock()
	return mqttPubCtxVal
}

// NewTLSConfig 构造 MQTT over TLS 客户端配置（跳过服务端校验的内网场景）。
func NewTLSConfig() *tls.Config {
	return &tls.Config{
		InsecureSkipVerify: true, //nolint:gosec // 内网 broker 自签证书场景
		MinVersion:         tls.VersionTLS12,
	}
}

// clearAllMqttDeviceMap 清空进程级 MQTT 连接表。
func clearAllMqttDeviceMap() {
	mqttClientConnMu.Lock()
	defer mqttClientConnMu.Unlock()
	for _, conn := range mqttClientConns {
		if conn != nil {
			_ = conn.Close()
		}
	}
	mqttClientConns = map[string]net.Conn{}
}

// clearMqttRealData 清空 MQTT 实时数据缓存表。
func clearMqttRealData() {
	common.LockRealDataWrite()
	defer common.UnlockRealDataWrite()
	// 实时总线按 key 维护，这里通过离线标记让消费方感知清空。
	common.BeginRealDataOffline(nil, time.Now())
}

// mqttCommandValue 解析 MQTT 下行命令值为字符串。
func mqttCommandValue(payload []byte) string {
	return strings.TrimSpace(string(payload))
}

// mqttWarnThrottled 节流告警：同一键在间隔内只输出一次。
func mqttWarnThrottled(lookupKey string, interval time.Duration) bool {
	mqttWarnMu.Lock()
	defer mqttWarnMu.Unlock()
	last, ok := mqttWarnLast[lookupKey]
	if ok && time.Since(last) < interval {
		return false
	}
	mqttWarnLast[lookupKey] = time.Now()
	return true
}

// mqttWarnMu / mqttWarnLast 告警节流状态。
var (
	mqttWarnMu   sync.Mutex
	mqttWarnLast = map[string]time.Time{}
)

// pushStaticMqttDeviceOffline 推送静态 MQTT 设备离线状态。
func pushStaticMqttDeviceOffline(deviceUUID string) {
	common.SetDeviceStatus(deviceUUID, false, "mqtt: disconnected")
}

// pushStaticMqttDeviceOnline 推送静态 MQTT 设备在线状态。
func pushStaticMqttDeviceOnline(deviceUUID string) {
	common.SetDeviceStatus(deviceUUID, true, "")
}

// resetMqttChan 复位 MQTT 关闭通道（重启采集时使用）。
func resetMqttChan() {
	mqttCloseMu.Lock()
	defer mqttCloseMu.Unlock()
	mqttCloseSignal = make(chan struct{})
}

// str2bytes 字符串转字节（等价于 []byte(s)，保留符号还原名）。
func str2bytes(text string) []byte {
	return []byte(text)
}

// bytes2str 字节转字符串。
func bytes2str(payload []byte) string {
	return string(payload)
}

// traverseJSON 深度优先遍历 JSON，把标量路径与值收集为映射。
func traverseJSON(payloadBytes []byte, out map[string]string, prefix string) {
	var jsonValue any
	if err := json.Unmarshal(payloadBytes, &jsonValue); err != nil {
		return
	}
	collectJSONValue(jsonValue, out, prefix)
}

// collectJSONValue 递归收集 JSON 值。
func collectJSONValue(rawFieldValue any, out map[string]string, prefix string) {
	switch jsonValue := rawFieldValue.(type) {
	case map[string]any:
		for jsonKey, child := range jsonValue {
			currentJsonKey := jsonKey
			if prefix != "" {
				currentJsonKey = prefix + "/" + jsonKey
			}
			collectJSONValue(child, out, currentJsonKey)
		}
	case []any:
		for i, child := range jsonValue {
			previousJsonKey := fmt.Sprintf("%s/%d", prefix, i)
			collectJSONValue(child, out, previousJsonKey)
		}
	default:
		out[prefix] = fmt.Sprintf("%v", rawFieldValue)
	}
}

// waitMQTTCommandContext 等待 MQTT 命令上下文可用（发布上下文非空即就绪）。
func waitMQTTCommandContext(done <-chan struct{}) bool {
	for {
		ctx := mqttPubContext()
		if ctx.Broker != "" {
			return true
		}
		select {
		case <-done:
			return false
		case <-time.After(200 * time.Millisecond):
		}
	}
}
