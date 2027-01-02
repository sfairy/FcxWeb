// Package MqttBroken —— FcxWeb 逆向还原（Mqttbroken.go）。
package mqttbroken

import (
	"encoding/binary"
	"io"
	"net"
	"sync"
	"time"
)

// mqttBrokenListenAddr MQTT 桥接监听地址。
const mqttBrokenListenAddr = "127.0.0.1:1883"

// brokerUpstreams 桥接的上游 Broker 列表（按序故障切换）。
var (
	brokerUpstreamMu sync.RWMutex
	brokerUpstreams  []string
)

// SetBrokerUpstreams 设置上游 Broker 地址列表。
func SetBrokerUpstreams(addrs []string) {
	brokerUpstreamMu.Lock()
	defer brokerUpstreamMu.Unlock()
	brokerUpstreams = append([]string(nil), addrs...)
}

// upstreamForTopic 返回指定主题的上游 Broker（首个配置项；无配置返回空）。
func upstreamForTopic(topic string) string {
	brokerUpstreamMu.RLock()
	defer brokerUpstreamMu.RUnlock()
	if len(brokerUpstreams) == 0 {
		return ""
	}
	return brokerUpstreams[0]
}

var (
	brokerRuntimeMu sync.Mutex
	brokerListener  net.Listener
	brokerConns     = map[net.Conn]struct{}{}
	brokerWG        sync.WaitGroup
	brokerRunning   bool
	brokerDone      chan struct{}
)

// MqttBrokenClose 关闭 MQTT 桥接监听与活跃客户端连接（可重入）。
func MqttBrokenClose() {
	brokerRuntimeMu.Lock()
	ln := brokerListener
	done := brokerDone
	brokerListener = nil
	brokerDone = nil
	brokerRunning = false
	conns := make([]net.Conn, 0, len(brokerConns))
	for conn := range brokerConns {
		conns = append(conns, conn)
		delete(brokerConns, conn)
	}
	brokerRuntimeMu.Unlock()
	if ln != nil {
		_ = ln.Close()
	}
	for _, conn := range conns {
		_ = conn.Close()
	}
	if done != nil {
		<-done
	}
	brokerWG.Wait()
}

// MqttBrokenServer 启动 MQTT 桥接服务：接受本地客户端连接并把 PUBLISH
// 转发到上游 Broker；监听失败或关闭时退出（可重入）。
func MqttBrokenServer() {
	brokerRuntimeMu.Lock()
	if brokerRunning {
		brokerRuntimeMu.Unlock()
		return
	}
	brokerRunning = true
	brokerRuntimeMu.Unlock()
	hook := &FcxWebHook{}
	_ = hook.Init(nil)
	ln, err := net.Listen("tcp", mqttBrokenListenAddr)
	if err != nil {
		brokerRuntimeMu.Lock()
		brokerRunning = false
		brokerRuntimeMu.Unlock()
		return
	}
	done := make(chan struct{})
	brokerRuntimeMu.Lock()
	brokerListener = ln
	brokerDone = done
	brokerRuntimeMu.Unlock()
	defer func() {
		brokerRuntimeMu.Lock()
		if brokerListener == ln {
			brokerListener = nil
		}
		brokerRunning = false
		brokerRuntimeMu.Unlock()
		_ = ln.Close()
		close(done)
	}()
	for {
		conn, err := ln.Accept()
		if err != nil {
			return
		}
		brokerRuntimeMu.Lock()
		brokerConns[conn] = struct{}{}
		brokerRuntimeMu.Unlock()
		brokerWG.Add(1)
		go func() {
			defer brokerWG.Done()
			defer func() {
				brokerRuntimeMu.Lock()
				delete(brokerConns, conn)
				brokerRuntimeMu.Unlock()
			}()
			bridgeConnection(hook, conn)
		}()
	}
}

// bridgeConnection 桥接单条客户端连接：读帧转发生效报文到上游。
func bridgeConnection(hook *FcxWebHook, conn net.Conn) {
	defer func() { _ = conn.Close() }()
	upstream := ""
	clientID := ""
	for {
		_ = conn.SetReadDeadline(time.Now().Add(60 * time.Second))
		connectionValue, err := readMQTTPacket(conn)
		if err != nil {
			if clientID != "" {
				hook.OnDisconnect(clientID, 0)
			}
			return
		}
		switch connectionValue.Type {
		case mqttConnect:
			clientID = connectionValue.Client
			hook.OnConnect(connectionValue)
			if upstream == "" {
				upstream = upstreamForTopic("")
			}
			writeMQTTConnack(conn)
		case mqttPublish:
			if connectionValue.Topic != "" {
				hook.OnSubscribe(connectionValue.Client, connectionValue.Topic, connectionValue.QoS)
			}
			forwardToUpstream(upstream, connectionValue)
		case mqttDisconnect:
			if clientID != "" {
				hook.OnDisconnect(clientID, 0)
			}
			return
		}
	}
}

// forwardToUpstream 把发布报文转发到上游 Broker（尽力而为）。
func forwardToUpstream(upstream string, currentHookPacket *hookPacket) {
	if upstream == "" || currentHookPacket == nil {
		return
	}
	conn, err := net.DialTimeout("tcp", upstream, 3*time.Second)
	if err != nil {
		return
	}
	defer func() { _ = conn.Close() }()
	_ = conn.SetDeadline(time.Now().Add(3 * time.Second))
	_, _ = conn.Write(encodeMQTTDeliver(currentHookPacket))
}

// readMQTTPacket 从连接读取一条 MQTT 控制报文（固定头 + 剩余长度）。
func readMQTTPacket(conn net.Conn) (*hookPacket, error) {
	header := make([]byte, 1)
	if _, err := io.ReadFull(conn, header); err != nil {
		return nil, err
	}
	// 剩余长度（变长编码）
	multiplier := 1
	remaining := 0
	for i := 0; i < 4; i++ {
		lb := make([]byte, 1)
		if _, err := io.ReadFull(conn, lb); err != nil {
			return nil, err
		}
		remaining += int(lb[0]&0x7F) * multiplier
		if lb[0]&0x80 == 0 {
			break
		}
		multiplier *= 128
	}
	body := make([]byte, remaining)
	if remaining > 0 {
		if _, err := io.ReadFull(conn, body); err != nil {
			return nil, err
		}
	}
	currentHookPacket := &hookPacket{Type: header[0] >> 4}
	switch currentHookPacket.Type {
	case mqttConnect:
		currentHookPacket.Client = mqttClientIDFromConnect(body)
	case mqttPublish:
		topicLen := int(binary.BigEndian.Uint16(body))
		if 2+topicLen <= len(body) {
			currentHookPacket.Topic = string(body[2 : 2+topicLen])
			currentHookPacket.Payload = body[2+topicLen:]
		}
		currentHookPacket.QoS = (header[0] >> 1) & 0x03
		currentHookPacket.Retain = header[0]&0x01 != 0
	}
	return currentHookPacket, nil
}

// mqttClientIDFromConnect 从 CONNECT 体解析 ClientID（变体长度前缀）。
func mqttClientIDFromConnect(body []byte) string {
	if len(body) < 2 {
		return ""
	}
	// 跳过协议名（MQTT）：2 字节长度 + 名称
	i := 2 + int(binary.BigEndian.Uint16(body))
	if i+2 > len(body) {
		return ""
	}
	idLen := int(binary.BigEndian.Uint16(body[i : i+2]))
	i += 2
	if i+idLen > len(body) {
		return ""
	}
	return string(body[i : i+idLen])
}

// writeMQTTConnack 写回 CONNACK（接受连接）。
func writeMQTTConnack(conn net.Conn) {
	_, _ = conn.Write([]byte{mqttConnack << 4, 0x02, 0x00, 0x00})
}

// encodeMQTTDeliver 把发布报文编码为可转发的 PUBLISH 帧。
func encodeMQTTDeliver(currentHookPacket *hookPacket) []byte {
	topic := currentHookPacket.Topic
	body := make([]byte, 2+len(topic)+len(currentHookPacket.Payload))
	binary.BigEndian.PutUint16(body, uint16(len(topic)))
	copy(body[2:], topic)
	copy(body[2+len(topic):], currentHookPacket.Payload)
	return append(encodeMQTTVarint(mqttPublish<<4, body), body...)
}

// encodeMQTTVarint 组装 MQTT 控制报文固定头（类型 + 变长剩余长度）。
func encodeMQTTVarint(header byte, body []byte) []byte {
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
	return out
}
