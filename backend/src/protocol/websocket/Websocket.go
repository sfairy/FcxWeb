// Package websocket —— ISMServer 逆向还原（Websocket.go 中的连接与队列部分）。
// WebSocket 连接管理：RFC6455 握手与帧编解码、有序发送队列、
// 心跳/实时数据/告警/系统数据的消息分派。
package websocket

import (
	"crypto/sha1"
	"encoding/base64"
	"encoding/binary"
	"errors"
	"io"
	"net"
	"net/http"
	"strings"
	"sync"
	"time"
)

// RFC6455 帧操作码。
const (
	// wsOpContinuation 分片续帧
	wsOpContinuation = 0x0
	// wsOpText 文本帧
	wsOpText = 0x1
	// wsOpBinary 二进制帧
	wsOpBinary = 0x2
	// wsOpClose 关闭帧
	wsOpClose = 0x8
	// wsOpPing 心跳探测
	wsOpPing = 0x9
	// wsOpPong 心跳响应
	wsOpPong = 0xA
)

// wsGUID RFC6455 握手魔法串。
const wsGUID = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11"

// maxWSFramePayload 单帧最大负载（超出按控制帧/分片处理）。
const maxWSFramePayload = 1 << 20

// maxWSSendQueue 有序发送队列容量。
const maxWSSendQueue = 4096

// errWSClosed 连接已关闭。
var errWSClosed = errors.New("websocket: connection closed")

// errWSBadHandshake 握手请求非法。
var errWSBadHandshake = errors.New("websocket: bad handshake")

// wsUpgrader 握手升级器：保存握手期需要的约束。
type wsUpgrader struct {
	// subprotocols 支持的子协议
	subprotocols []string
	// readBufferSize 读缓冲大小
	readBufferSize int
	// handshakeTimeout 握手超时
	handshakeTimeout time.Duration
}

// wsFrame 一个解码后的 WebSocket 帧。
type wsFrame struct {
	// Fin 是否末帧
	Fin bool
	// Opcode 操作码
	Opcode int
	// Payload 负载
	Payload []byte
}

// WsConnection 一个 WebSocket 连接。
type WsConnection struct {
	mu sync.Mutex
	// conn 底层连接
	conn net.Conn
	// id 连接标识
	recordID string
	// closeOnce 关闭幂等保护
	closeOnce sync.Once
	// terminated 是否已关闭
	terminated bool
	// queue 有序发送队列
	queue *orderedWSSendQueue
	// readBuf 读缓冲
	readBuf []byte
}

// WsServer WebSocket 服务端。
type WsServer struct {
	mu sync.Mutex
	// addr 监听地址
	addr string
	// conns 活跃连接
	conns map[string]*WsConnection
	// listener 监听器
	listener net.Listener
	// batches 待批量下发的实时数据
	batches map[string][]byte
	// lastFlush 最近批量下发时间
	lastFlush time.Time
	// upgrader 握手升级器配置
	upgrader wsUpgrader
}

// orderedWSMessage 待发送消息。
type orderedWSMessage struct {
	// Kind 消息类型：data/alarm/system/heart
	Kind string
	// Payload 消息负载
	Payload []byte
}

// orderedWSSendQueue 有序发送队列：保证同一连接的消息按入队顺序下发。
type orderedWSSendQueue struct {
	mu sync.Mutex
	// cond 唤醒发送协程
	cond *sync.Cond
	// items 待发消息
	queueList []orderedWSMessage
	// running 发送协程是否运行
	running bool
	// stopped 队列是否已停止
	stopped bool
}

// newOrderedWSSendQueue 新建有序发送队列。
func newOrderedWSSendQueue() *orderedWSSendQueue {
	queue := &orderedWSSendQueue{queueList: make([]orderedWSMessage, 0, 64)}
	queue.cond = sync.NewCond(&queue.mu)
	return queue
}

// enqueue 将消息按序入队并唤醒发送协程。
func (queue *orderedWSSendQueue) enqueue(message orderedWSMessage) bool {
	queue.mu.Lock()
	defer queue.mu.Unlock()
	if queue.stopped || len(queue.queueList) >= maxWSSendQueue {
		return false
	}
	queue.queueList = append(queue.queueList, message)
	queue.cond.Signal()
	return true
}

// run 发送协程主循环：从队列取消息写入底层连接。
func (queue *orderedWSSendQueue) run(write func([]byte) error) {
	for {
		queue.mu.Lock()
		for len(queue.queueList) == 0 && !queue.stopped {
			queue.cond.Wait()
		}
		if queue.stopped && len(queue.queueList) == 0 {
			queue.mu.Unlock()
			return
		}
		message := queue.queueList[0]
		queue.queueList = queue.queueList[1:]
		queue.mu.Unlock()

		if err := write(message.Payload); err != nil {
			queue.stop()
			return
		}
	}
}

// stop 停止队列并唤醒阻塞的发送协程。
func (queue *orderedWSSendQueue) stop() {
	queue.mu.Lock()
	defer queue.mu.Unlock()
	queue.stopped = true
	queue.queueList = nil
	queue.cond.Broadcast()
}

// closed 标记连接关闭并唤醒队列。
func (conn *WsConnection) closed() bool {
	conn.mu.Lock()
	defer conn.mu.Unlock()
	return conn.terminated
}

// Close 关闭连接。
func (conn *WsConnection) Close() error {
	var err error
	conn.closeOnce.Do(func() {
		conn.mu.Lock()
		conn.terminated = true
		target := conn.conn
		conn.mu.Unlock()
		if conn.queue != nil {
			conn.queue.stop()
		}
		if target != nil {
			err = target.Close()
		}
	})
	return err
}

// WriteToClient 向客户端写入一条消息（经有序队列保序下发）。
func (conn *WsConnection) WriteToClient(kind string, payload []byte) error {
	if conn.closed() {
		return errWSClosed
	}
	conn.mu.Lock()
	queue := conn.queue
	target := conn.conn
	conn.mu.Unlock()
	if queue == nil {
		return errWSClosed
	}
	if !queue.enqueue(orderedWSMessage{Kind: kind, Payload: payload}) {
		return errWSClosed
	}
	if target == nil {
		return nil
	}
	return nil
}

// connHandleHeart 处理心跳消息。
func (conn *WsConnection) connHandleHeart(payload []byte) error {
	return conn.WriteToClient("heart", payload)
}

// connHandleRealData 处理实时数据消息。
func (conn *WsConnection) connHandleRealData(payload []byte) error {
	return conn.WriteToClient("data", payload)
}

// connHandleRealAlarm 处理实时告警消息。
func (conn *WsConnection) connHandleRealAlarm(payload []byte) error {
	return conn.WriteToClient("alarm", payload)
}

// connHandleRealSystemData 处理实时系统数据消息。
func (conn *WsConnection) connHandleRealSystemData(payload []byte) error {
	return conn.WriteToClient("system", payload)
}

// wsAcceptKey 计算 Sec-WebSocket-Accept（SHA1 + base64）。
func wsAcceptKey(lookupKey string) string {
	sum := sha1.Sum([]byte(strings.TrimSpace(lookupKey) + wsGUID))
	return base64.StdEncoding.EncodeToString(sum[:])
}

// wsIsWebSocketUpgrade 判断请求是否为合法的 WebSocket 升级请求。
func wsIsWebSocketUpgrade(header http.Header) bool {
	if !strings.Contains(strings.ToLower(header.Get("Upgrade")), "websocket") {
		return false
	}
	if !strings.Contains(strings.ToLower(header.Get("Connection")), "upgrade") {
		return false
	}
	return header.Get("Sec-WebSocket-Key") != ""
}

// encodeWSFrame 编码一个服务器帧（服务器→客户端不加掩码）。
func encodeWSFrame(opcode int, payload []byte) []byte {
	frame := make([]byte, 2, 2+len(payload))
	frame[0] = byte(0x80 | opcode)
	length := len(payload)
	switch {
	case length < 126:
		frame[1] = byte(length)
	case length <= 0xFFFF:
		frame[1] = 126
		frame = append(frame, 0, 0)
		binary.BigEndian.PutUint16(frame[2:4], uint16(length))
	default:
		frame[1] = 127
		frame = append(frame, 0, 0, 0, 0, 0, 0, 0, 0)
		binary.BigEndian.PutUint64(frame[6:14], uint64(length))
	}
	return append(frame, payload...)
}

// decodeWSFrame 解码一个客户端帧（含掩码还原）。
func decodeWSFrame(reader io.Reader) (wsFrame, error) {
	var frame wsFrame
	header := make([]byte, 2)
	if _, err := io.ReadFull(reader, header); err != nil {
		return frame, err
	}
	frame.Fin = header[0]&0x80 != 0
	frame.Opcode = int(header[0] & 0x0F)
	masked := header[1]&0x80 != 0
	length := uint64(header[1] & 0x7F)
	switch length {
	case 126:
		extended := make([]byte, 2)
		if _, err := io.ReadFull(reader, extended); err != nil {
			return frame, err
		}
		length = uint64(binary.BigEndian.Uint16(extended))
	case 127:
		extended := make([]byte, 8)
		if _, err := io.ReadFull(reader, extended); err != nil {
			return frame, err
		}
		length = binary.BigEndian.Uint64(extended)
	}
	if length > maxWSFramePayload {
		return frame, errors.New("websocket: frame too large")
	}
	frame.Payload = make([]byte, length)
	if _, err := io.ReadFull(reader, frame.Payload); err != nil {
		return frame, err
	}
	var mask [4]byte
	if masked {
		if _, err := io.ReadFull(reader, mask[:]); err != nil {
			return frame, err
		}
		for i := range frame.Payload {
			frame.Payload[i] ^= mask[i%4]
		}
	}
	return frame, nil
}

// WsServer 监听并处理升级请求。
func (server *WsServer) Start(addr string) error {
	listener, err := net.Listen("tcp", addr)
	if err != nil {
		return err
	}
	server.mu.Lock()
	server.addr = addr
	server.listener = listener
	server.mu.Unlock()
	for {
		conn, err := listener.Accept()
		if err != nil {
			return err
		}
		go server.handleConn(conn)
	}
}

// ServeHTTP 将 HTTP 请求升级为 WebSocket 并纳入连接管理。
func (server *WsServer) ServeHTTP(writer http.ResponseWriter, request *http.Request) {
	if !wsIsWebSocketUpgrade(request.Header) {
		http.Error(writer, "websocket handshake required", http.StatusBadRequest)
		return
	}
	httpKey := wsAcceptKey(request.Header.Get("Sec-WebSocket-Key"))
	if request.ProtoMajor == 1 && strings.EqualFold(request.Header.Get("Sec-WebSocket-Version"), "13") {
		hijacker, ok := writer.(http.Hijacker)
		if !ok {
			http.Error(writer, "hijack unsupported", http.StatusInternalServerError)
			return
		}
		conn, bufw, err := hijacker.Hijack()
		if err != nil {
			http.Error(writer, err.Error(), http.StatusInternalServerError)
			return
		}
		_ = bufw.Flush()
		handshake := "HTTP/1.1 101 Switching Protocols\r\n" +
			"Upgrade: websocket\r\n" +
			"Connection: Upgrade\r\n" +
			"Sec-WebSocket-Accept: " + httpKey + "\r\n\r\n"
		if _, err := conn.Write([]byte(handshake)); err != nil {
			_ = conn.Close()
			return
		}
		wsConn := NewWsConnection(conn)
		addWebSocketConnection(wsConn)
		server.readLoop(wsConn)
		return
	}
	http.Error(writer, "unsupported websocket version", http.StatusBadRequest)
}

// readLoop 读取连接上的帧并按消息类型分派。
func (server *WsServer) readLoop(conn *WsConnection) {
	defer func() {
		removeWebSocketConnection(conn.recordID)
		_ = conn.Close()
	}()
	for {
		frame, err := decodeWSFrame(conn.conn)
		if err != nil {
			return
		}
		switch frame.Opcode {
		case wsOpPing:
			if err := conn.writeFrame(wsOpPong, frame.Payload); err != nil {
				return
			}
		case wsOpPong:
			// 心跳响应无需处理
		case wsOpClose:
			_ = conn.writeFrame(wsOpClose, nil)
			return
		case wsOpText, wsOpBinary:
			server.dispatchFrame(conn, frame)
		}
	}
}

// dispatchFrame 按消息首字节分派到对应处理函数。
func (server *WsServer) dispatchFrame(conn *WsConnection, frame wsFrame) {
	if len(frame.Payload) == 0 {
		return
	}
	switch frame.Payload[0] {
	case '1':
		_ = conn.connHandleHeart(frame.Payload[1:])
	case '2':
		_ = conn.connHandleRealData(frame.Payload[1:])
	case '3':
		_ = conn.connHandleRealAlarm(frame.Payload[1:])
	case '4':
		_ = conn.connHandleRealSystemData(frame.Payload[1:])
	default:
		_ = conn.WriteToClient("other", frame.Payload)
	}
}

// handleConn 处理裸 TCP 连接上的握手。
func (server *WsServer) handleConn(conn net.Conn) {
	wsConn := NewWsConnection(conn)
	addWebSocketConnection(wsConn)
	server.readLoop(wsConn)
}

// writeFrame 直接写一个帧（绕过队列，用于控制帧）。
func (conn *WsConnection) writeFrame(opcode int, payload []byte) error {
	conn.mu.Lock()
	target := conn.conn
	conn.mu.Unlock()
	if target == nil {
		return errWSClosed
	}
	_ = target.SetWriteDeadline(time.Now().Add(wsWriteTimeout))
	_, err := target.Write(encodeWSFrame(opcode, payload))
	return err
}

// wsWriteTimeout 单次写超时。
const wsWriteTimeout = 5 * time.Second
