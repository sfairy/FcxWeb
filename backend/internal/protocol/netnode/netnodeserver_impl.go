// Package netnode —— FcxWeb 逆向还原（netnodeServer.go 续）。
// 网络节点服务端：WebSocket 接入、节点连接管理、数据上报与心跳。
package netnode

import (
	"errors"
	"net"
	"sort"
	"strings"
	"sync"
	"time"
)

const (
	// netNodeHeartInterval 心跳间隔。
	netNodeHeartInterval = 15 * time.Second
	// netNodeOfflineAfter 节点离线判定阈值。
	netNodeOfflineAfter = 45 * time.Second
	// netNodeAPIDefaultPath 节点 HTTP API 路径。
	netNodeAPIDefaultPath = "/netnode/api"
	// netNodeMaxPayload 单节点上报载荷上限。
	netNodeMaxPayload = 1 << 20
)

// errNodeClosed 节点通道已关闭。
var errNodeClosed = errors.New("netnode: node closed")

// errNodeArgs 参数非法。
var errNodeArgs = errors.New("netnode: invalid arguments")

// errNodeBufferFull 发送缓冲区已满。
var errNodeBufferFull = errors.New("netnode: buffer full")

// 客户端与服务端共享的运行时参数。
const (
	netNodeDialTimeout    = 5 * time.Second
	netNodeReadBufferSize = 4096
	netNodeReadPoll       = 200 * time.Millisecond
	netNodeOutboxDepth    = 64
	netNodeInboxDepth     = 64
)

var (
	// nodeClientCtl 进程级默认客户端控制器。
	nodeClientCtl *FcxWebNetNodeClientCtl
	// nodeEpoch 全局数据纪元。
	nodeEpoch int64
	// nodeEpochMu 纪元锁。
	nodeEpochMu sync.Mutex
	// nodeServerMu 服务端表锁。
	nodeServerMu sync.RWMutex
	// nodeServerConns 服务端连接表。
	nodeServerConns map[string]*nodeConnection
	// nodeServerRecords 服务端节点注册表。
	nodeServerRecords map[string]*nodeRecord
)

func init() {
	nodeServerConns = make(map[string]*nodeConnection)
	nodeServerRecords = make(map[string]*nodeRecord)
}

// dialNodeServer 建立到节点服务端的连接。
func dialNodeServer(addr string, timeout time.Duration) (*nodeConnection, error) {
	conn, err := net.DialTimeout("tcp", addr, timeout)
	if err != nil {
		return nil, err
	}
	nc := newConnConnection(conn)
	nodeServerMu.Lock()
	nodeServerConns[nc.ID] = nc
	nodeServerMu.Unlock()
	return nc, nil
}

// newConnConnection 包装 net.Conn 为节点连接。
func newConnConnection(conn net.Conn) *nodeConnection {
	return &nodeConnection{
		ID:       conn.RemoteAddr().String(),
		Addr:     conn.LocalAddr().String(),
		Remote:   conn.RemoteAddr().String(),
		Online:   true,
		LastSeen: time.Now(),
		outbox:   make(chan []byte, netNodeOutboxDepth),
		inbox:    make(chan nodeObservation, netNodeInboxDepth),
	}
}

// nodeObservation 节点一次观测数据（时间戳 + 键值）。
type nodeObservation struct {
	Key       string
	Value     string
	Timestamp int64
}

// nodeConnection 节点连接（WebSocket/TCP 统一抽象）。
type nodeConnection struct {
	ID       string
	Addr     string
	Remote   string
	Online   bool
	LastSeen time.Time
	Epoch    int64
	mu       sync.Mutex
	closed   bool
	outbox   chan []byte
	inbox    chan nodeObservation
}

// Close 关闭节点连接并停止收发。
func (currentNodeConnection *nodeConnection) Close() error {
	if currentNodeConnection == nil {
		return errNodeClosed
	}
	currentNodeConnection.mu.Lock()
	defer currentNodeConnection.mu.Unlock()
	if currentNodeConnection.closed {
		return nil
	}
	currentNodeConnection.closed = true
	close(currentNodeConnection.outbox)
	return nil
}

// nodeRecord 节点注册记录。
type nodeRecord struct {
	ID         string
	Name       string
	Addr       string
	Online     bool
	Registered time.Time
	LastSeen   time.Time
	Epoch      int64
}

// nodeCloser 可关闭的监听句柄抽象。
type nodeCloser interface {
	Close() error
}

// wsServer WebSocket 服务端句柄。
type wsServer struct {
	addr      string
	handler   *FcxWebNetNodeServerHandlerCtl
	listener  nodeCloser
	mu        sync.Mutex
	clients   map[string]*nodeConnection
	closed    bool
	closeChan chan struct{}
}

// NewWsServer 创建节点 WebSocket 服务端。
func NewWsServer(addr string) *wsServer {
	return &wsServer{
		addr:      addr,
		handler:   &FcxWebNetNodeServerHandlerCtl{},
		clients:   make(map[string]*nodeConnection),
		closeChan: make(chan struct{}),
	}
}

// writeAPIResponse 写出 JSON 形式 API 应答。
func (fcxwebNetNodeClientCtl *FcxWebNetNodeClientCtl) writeAPIResponse(code int, message string) []byte {
	if message == "" {
		message = "ok"
	}
	return []byte(`{"code":` + itoaLen(code) + `,"message":"` + message + `"}`)
}

// Close 关闭 WebSocket 服务端。
func (currentWsServer *wsServer) Close() error {
	currentWsServer.mu.Lock()
	defer currentWsServer.mu.Unlock()
	if currentWsServer.closed {
		return nil
	}
	currentWsServer.closed = true
	close(currentWsServer.closeChan)
	if currentWsServer.listener != nil {
		return currentWsServer.listener.Close()
	}
	return nil
}

// Addr 返回监听地址。
func (currentWsServer *wsServer) Addr() string { return currentWsServer.addr }

// OnlineNodes 返回当前在线节点 ID（升序）。
func (currentWsServer *wsServer) OnlineNodes() []string {
	currentWsServer.mu.Lock()
	defer currentWsServer.mu.Unlock()
	out := make([]string, 0, len(currentWsServer.clients))
	for recordID, conn := range currentWsServer.clients {
		if conn.Online {
			out = append(out, recordID)
		}
	}
	sort.Strings(out)
	return out
}

func (fcxwebNetNodeServerCtl *FcxWebNetNodeServerCtl) handlerCtl() *FcxWebNetNodeServerHandlerCtl {
	if fcxwebNetNodeServerCtl.handler == nil {
		fcxwebNetNodeServerCtl.handler = &FcxWebNetNodeServerHandlerCtl{}
	}
	return fcxwebNetNodeServerCtl.handler
}

func (fcxwebNetNodeServerHandlerCtl *FcxWebNetNodeServerHandlerCtl) touch(recordID string, obs []nodeObservation) {
	fcxwebNetNodeServerHandlerCtl.mu.Lock()
	defer fcxwebNetNodeServerHandlerCtl.mu.Unlock()
	rec, ok := fcxwebNetNodeServerHandlerCtl.ctlRecords[recordID]
	if !ok {
		rec = &nodeRecord{ID: recordID, Registered: time.Now()}
		fcxwebNetNodeServerHandlerCtl.ctlRecords[recordID] = rec
	}
	rec.Online = true
	rec.LastSeen = time.Now()
	rec.Epoch += int64(len(obs))
}

func normalizeNodeObservations(payload string) []nodeObservation {
	payload = strings.TrimSpace(payload)
	if payload == "" {
		return nil
	}
	fields := strings.Split(payload, ",")
	out := make([]nodeObservation, 0, len(fields))
	for _, observationsValue := range fields {
		observationsValue = strings.TrimSpace(observationsValue)
		if observationsValue == "" {
			continue
		}
		observationsKey, currentObservationsValue, found := strings.Cut(observationsValue, "=")
		observationsKey = strings.TrimSpace(observationsKey)
		if !found || observationsKey == "" {
			continue
		}
		out = append(out, nodeObservation{Key: observationsKey, Value: strings.TrimSpace(currentObservationsValue), Timestamp: time.Now().Unix()})
	}
	sort.Slice(out, func(i, count int) bool { return out[i].Timestamp < out[count].Timestamp })
	return out
}

func itoaLen(count int) string {
	if count == 0 {
		return "0"
	}
	neg := count < 0
	if neg {
		count = -count
	}
	var payloadBytes [20]byte
	i := len(payloadBytes)
	for count > 0 {
		i--
		payloadBytes[i] = byte('0' + count%10)
		count /= 10
	}
	if neg {
		i--
		payloadBytes[i] = '-'
	}
	return string(payloadBytes[i:])
}
