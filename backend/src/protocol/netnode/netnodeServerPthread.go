package netnode

import (
	"context"
	"errors"
	"log"
	"net/http"
	"strings"
	"time"
)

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
	srv := s.NewWsServer("")
	if srv == nil {
		return errNodeClosed
	}
	srv.handler = s.handlerCtl()
	<-ctx.Done()
	return srv.Close()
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

// NetNodeServerHandlerInit 初始化节点处理器（挂接回调）。
func (s *ISMNetNodeServerHandlerCtl) NetNodeServerHandlerInit() {
	if s == nil {
		return
	}
	s.once.Do(func() {
		close(s.ready)
	})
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

// normalizeNodeObservations 规整节点观测数据：按时间升序、剔除空键。
func (s *ISMNetNodeServerHandlerCtl) normalizeNodeObservations(payload string) []nodeObservation {
	return normalizeNodeObservations(payload)
}

// deliverNodeResponse 投递服务端应答到客户端接收队列。
func deliverNodeResponse(id string, payload string) {
	nodeServerMu.Lock()
	defer nodeServerMu.Unlock()
	if nodeServerConns == nil {
		return
	}
	conn, ok := nodeServerConns[id]
	if !ok || conn.closed {
		return
	}
	select {
	case conn.inbox <- nodeObservation{Key: payload, Timestamp: time.Now().Unix()}:
	default:
	}
}

// netnodeServerRuntimeEvent 服务端运行事件收尾：节点表刷新由
// DealWithOffLine/touch 维护，此处仅做事件日志输出（排障审计）。
func netnodeServerRuntimeEvent() {
	log.Println("[netnode] server runtime event")
}

// nextNodeEpoch 递增节点数据纪元。
func nextNodeEpoch() int64 {
	nodeEpochMu.Lock()
	defer nodeEpochMu.Unlock()
	nodeEpoch++
	return nodeEpoch
}

// writeNodeSocketContext 带上下文写入节点连接。
func writeNodeSocketContext(ctx context.Context, conn *nodeConnection, payload []byte) error {
	if conn == nil || conn.closed {
		return errNodeClosed
	}
	if ctx != nil && ctx.Err() != nil {
		return ctx.Err()
	}
	select {
	case conn.outbox <- payload:
		return nil
	default:
		return errNodeBufferFull
	}
}

// NewWsServer 创建绑定当前服务端处理器的 WebSocket 服务。
func (s *ISMNetNodeServerCtl) NewWsServer(addr string) *wsServer {
	srv := NewWsServer(addr)
	if srv != nil {
		srv.handler = s.handlerCtl()
	}
	return srv
}

// NetNodeSendApi 向指定节点下发 API 应答数据（优先写连接发送队列，离线时缓冲投递）。
func (s *ISMNetNodeServerHandlerCtl) NetNodeSendApi(ctx context.Context, id string, payload []byte) error {
	if s == nil || s.isServerChanClose() {
		return errNodeClosed
	}
	if strings.TrimSpace(id) == "" {
		return errNodeArgs
	}
	s.mu.Lock()
	conn := s.conns[id]
	s.mu.Unlock()
	if conn == nil {
		nodeServerMu.RLock()
		conn = nodeServerConns[id]
		nodeServerMu.RUnlock()
	}
	if conn != nil {
		if err := writeNodeSocketContext(ctx, conn, payload); err == nil {
			return nil
		} else if err != errNodeBufferFull {
			return err
		}
	}
	deliverNodeResponse(id, string(payload))
	return nil
}
