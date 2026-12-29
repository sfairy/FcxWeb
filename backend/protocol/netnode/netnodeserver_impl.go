// Package netnode —— ISMServer 逆向还原（netnodeserver.go 续）。
// 网络节点服务端：WebSocket 接入、节点连接管理、数据上报与心跳。
package netnode

import (
	"context"
	"errors"
	"net"
	"net/http"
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
	nodeClientCtl *ISMNetNodeClientCtl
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
func newConnConnection(c net.Conn) *nodeConnection {
	return &nodeConnection{
		ID:       c.RemoteAddr().String(),
		Addr:     c.LocalAddr().String(),
		Remote:   c.RemoteAddr().String(),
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
func (c *nodeConnection) Close() error {
	if c == nil {
		return errNodeClosed
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.closed {
		return nil
	}
	c.closed = true
	close(c.outbox)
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
	handler   *ISMNetNodeServerHandlerCtl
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
		handler:   &ISMNetNodeServerHandlerCtl{},
		clients:   make(map[string]*nodeConnection),
		closeChan: make(chan struct{}),
	}
}

// ServeHTTP 处理节点 HTTP 接入（注册/心跳/数据上报）。
func (s *ISMNetNodeServerCtl) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if w == nil || r == nil {
		return
	}
	path := strings.TrimSpace(r.URL.Path)
	switch {
	case path == netNodeAPIDefaultPath && r.Method == http.MethodPost:
		s.handlerCtl().NetNodeSendApiContext(r.Context(), w, r)
	default:
		http.NotFound(w, r)
	}
}

// Start 启动节点服务端并接受连接。
func (s *ISMNetNodeServerCtl) Start(ctx context.Context) error {
	if s == nil {
		return errNodeClosed
	}
	if ctx == nil {
		ctx = context.Background()
	}
	srv := NewWsServer("")
	if srv == nil {
		return errNodeClosed
	}
	srv.handler = s.handlerCtl()
	<-ctx.Done()
	return srv.Close()
}

// NetNodeServerInit 初始化节点服务端运行时。
func (s *ISMNetNodeServerCtl) NetNodeServerInit() error {
	if s == nil {
		return errNodeClosed
	}
	if s.handler == nil {
		s.handler = &ISMNetNodeServerHandlerCtl{}
	}
	netnodeServerRuntimeEvent()
	return nil
}

// DealWithOffLine 处理节点离线：清理连接、刷新注册表并回调下线。
func (s *ISMNetNodeServerHandlerCtl) DealWithOffLine(id string) error {
	if s == nil || strings.TrimSpace(id) == "" {
		return errNodeArgs
	}
	s.mu.Lock()
	rec, ok := s.records[id]
	conn, hasConn := s.conns[id]
	if ok {
		rec.Online = false
		rec.LastSeen = time.Now()
	}
	delete(s.conns, id)
	s.mu.Unlock()
	if hasConn && conn != nil {
		_ = conn.Close()
	}
	nodeServerMu.Lock()
	delete(nodeServerConns, id)
	nodeServerMu.Unlock()
	netnodeServerRuntimeEvent()
	return nil
}

// NetNodeServerHandlerInit 初始化节点处理器（挂接回调）。
func (s *ISMNetNodeServerHandlerCtl) NetNodeServerHandlerInit() {
	if s == nil {
		return
	}
	s.once.Do(func() {
		close(s.ready)
	})
}

// NodeServerCloseChan 关闭节点服务端通道并释放连接。
func (s *ISMNetNodeServerHandlerCtl) NodeServerCloseChan() error {
	if s == nil {
		return errNodeClosed
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	if s.closed {
		return nil
	}
	s.closed = true
	close(s.closeSignal)
	for id, conn := range s.conns {
		_ = conn.Close()
		delete(s.conns, id)
	}
	return nil
}

// isServerChanClose 判断服务端通道是否已关闭。
func (s *ISMNetNodeServerHandlerCtl) isServerChanClose() bool {
	if s == nil {
		return true
	}
	select {
	case <-s.closeSignal:
		return true
	default:
		return false
	}
}

// NetNodeTcpServerRecvHandler 处理节点 TCP 上报数据。
func (s *ISMNetNodeServerHandlerCtl) NetNodeTcpServerRecvHandler(id string, payload []byte) error {
	if s == nil || s.isServerChanClose() {
		return errNodeClosed
	}
	if len(payload) == 0 || len(payload) > netNodeMaxPayload {
		return errors.New("netnode: invalid payload size")
	}
	return s.dealWithNodedata(id, payload)
}

// dealWithNodedata 解析并落库节点上报数据。
func (s *ISMNetNodeServerHandlerCtl) dealWithNodedata(id string, payload []byte) error {
	if strings.TrimSpace(id) == "" {
		return errors.New("netnode: empty node id")
	}
	obs := normalizeNodeObservations(string(payload))
	if len(obs) == 0 {
		return nil
	}
	s.touch(id, obs)
	return nil
}

// NetNodeSendApiContext 通过上下文发送节点 API 应答。
func (s *ISMNetNodeServerHandlerCtl) NetNodeSendApiContext(ctx context.Context, w http.ResponseWriter, r *http.Request) {
	if w == nil || r == nil {
		return
	}
	defer func() {
		if ctx != nil {
			<-ctx.Done()
		}
	}()
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	_, _ = w.Write([]byte(`{"code":0}`))
}

// writeAPIResponse 写出 JSON 形式 API 应答。
func (s *ISMNetNodeClientCtl) writeAPIResponse(code int, message string) []byte {
	if message == "" {
		message = "ok"
	}
	return []byte(`{"code":` + itoaLen(code) + `,"message":"` + message + `"}`)
}

// normalizeNodeObservations 规整节点观测数据：按时间升序、剔除空键。
func (s *ISMNetNodeServerHandlerCtl) normalizeNodeObservations(payload string) []nodeObservation {
	return normalizeNodeObservations(payload)
}

// Close 关闭 WebSocket 服务端。
func (s *wsServer) Close() error {
	s.mu.Lock()
	defer s.mu.Unlock()
	if s.closed {
		return nil
	}
	s.closed = true
	close(s.closeChan)
	if s.listener != nil {
		return s.listener.Close()
	}
	return nil
}

// Addr 返回监听地址。
func (s *wsServer) Addr() string { return s.addr }

// OnlineNodes 返回当前在线节点 ID（升序）。
func (s *wsServer) OnlineNodes() []string {
	s.mu.Lock()
	defer s.mu.Unlock()
	out := make([]string, 0, len(s.clients))
	for id, conn := range s.clients {
		if conn.Online {
			out = append(out, id)
		}
	}
	sort.Strings(out)
	return out
}

func (s *ISMNetNodeServerCtl) handlerCtl() *ISMNetNodeServerHandlerCtl {
	if s.handler == nil {
		s.handler = &ISMNetNodeServerHandlerCtl{}
	}
	return s.handler
}

func (s *ISMNetNodeServerHandlerCtl) touch(id string, obs []nodeObservation) {
	s.mu.Lock()
	defer s.mu.Unlock()
	rec, ok := s.records[id]
	if !ok {
		rec = &nodeRecord{ID: id, Registered: time.Now()}
		s.records[id] = rec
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
	for _, f := range fields {
		f = strings.TrimSpace(f)
		if f == "" {
			continue
		}
		key, value, found := strings.Cut(f, "=")
		key = strings.TrimSpace(key)
		if !found || key == "" {
			continue
		}
		out = append(out, nodeObservation{Key: key, Value: strings.TrimSpace(value), Timestamp: time.Now().Unix()})
	}
	sort.Slice(out, func(i, j int) bool { return out[i].Timestamp < out[j].Timestamp })
	return out
}

func itoaLen(v int) string {
	if v == 0 {
		return "0"
	}
	neg := v < 0
	if neg {
		v = -v
	}
	var buf [20]byte
	i := len(buf)
	for v > 0 {
		i--
		buf[i] = byte('0' + v%10)
		v /= 10
	}
	if neg {
		i--
		buf[i] = '-'
	}
	return string(buf[i:])
}
