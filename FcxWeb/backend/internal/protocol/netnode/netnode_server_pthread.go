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
func (fcxwebNetNodeServerCtl *FcxWebNetNodeServerCtl) NetNodeServerInit() error {
	if fcxwebNetNodeServerCtl == nil {
		return errNodeClosed
	}
	if fcxwebNetNodeServerCtl.handler == nil {
		fcxwebNetNodeServerCtl.handler = &FcxWebNetNodeServerHandlerCtl{}
	}
	netnodeServerRuntimeEvent()
	return nil
}

// ServeHTTP 处理节点 HTTP 接入（注册/心跳/数据上报）。
func (fcxwebNetNodeServerCtl *FcxWebNetNodeServerCtl) ServeHTTP(writer http.ResponseWriter, request *http.Request) {
	if writer == nil || request == nil {
		return
	}
	path := strings.TrimSpace(request.URL.Path)
	switch {
	case path == netNodeAPIDefaultPath && request.Method == http.MethodPost:
		fcxwebNetNodeServerCtl.handlerCtl().NetNodeSendApiContext(request.Context(), writer, request)
	default:
		http.NotFound(writer, request)
	}
}

// Start 启动节点服务端并接受连接。
func (fcxwebNetNodeServerCtl *FcxWebNetNodeServerCtl) Start(ctx context.Context) error {
	if fcxwebNetNodeServerCtl == nil {
		return errNodeClosed
	}
	if ctx == nil {
		ctx = context.Background()
	}
	srv := fcxwebNetNodeServerCtl.NewWsServer("")
	if srv == nil {
		return errNodeClosed
	}
	srv.handler = fcxwebNetNodeServerCtl.handlerCtl()
	<-ctx.Done()
	return srv.Close()
}

// DealWithOffLine 处理节点离线：清理连接、刷新注册表并回调下线。
func (fcxwebNetNodeServerHandlerCtl *FcxWebNetNodeServerHandlerCtl) DealWithOffLine(recordID string) error {
	if fcxwebNetNodeServerHandlerCtl == nil || strings.TrimSpace(recordID) == "" {
		return errNodeArgs
	}
	fcxwebNetNodeServerHandlerCtl.mu.Lock()
	rec, ok := fcxwebNetNodeServerHandlerCtl.ctlRecords[recordID]
	conn, hasConn := fcxwebNetNodeServerHandlerCtl.conns[recordID]
	if ok {
		rec.Online = false
		rec.LastSeen = time.Now()
	}
	delete(fcxwebNetNodeServerHandlerCtl.conns, recordID)
	fcxwebNetNodeServerHandlerCtl.mu.Unlock()
	if hasConn && conn != nil {
		_ = conn.Close()
	}
	nodeServerMu.Lock()
	delete(nodeServerConns, recordID)
	nodeServerMu.Unlock()
	netnodeServerRuntimeEvent()
	return nil
}

// NetNodeSendApiContext 通过上下文发送节点 API 应答。
func (fcxwebNetNodeServerHandlerCtl *FcxWebNetNodeServerHandlerCtl) NetNodeSendApiContext(ctx context.Context, writer http.ResponseWriter, request *http.Request) {
	if writer == nil || request == nil {
		return
	}
	defer func() {
		if ctx != nil {
			<-ctx.Done()
		}
	}()
	writer.Header().Set("Content-Type", "application/json")
	writer.WriteHeader(http.StatusOK)
	_, _ = writer.Write([]byte(`{"code":0}`))
}

// NetNodeServerHandlerInit 初始化节点处理器（挂接回调）。
func (fcxwebNetNodeServerHandlerCtl *FcxWebNetNodeServerHandlerCtl) NetNodeServerHandlerInit() {
	if fcxwebNetNodeServerHandlerCtl == nil {
		return
	}
	fcxwebNetNodeServerHandlerCtl.once.Do(func() {
		close(fcxwebNetNodeServerHandlerCtl.ready)
	})
}

// NetNodeTcpServerRecvHandler 处理节点 TCP 上报数据。
func (fcxwebNetNodeServerHandlerCtl *FcxWebNetNodeServerHandlerCtl) NetNodeTcpServerRecvHandler(recordID string, payload []byte) error {
	if fcxwebNetNodeServerHandlerCtl == nil || fcxwebNetNodeServerHandlerCtl.isServerChanClose() {
		return errNodeClosed
	}
	if len(payload) == 0 || len(payload) > netNodeMaxPayload {
		return errors.New("netnode: invalid payload size")
	}
	return fcxwebNetNodeServerHandlerCtl.dealWithNodedata(recordID, payload)
}

// NodeServerCloseChan 关闭节点服务端通道并释放连接。
func (fcxwebNetNodeServerHandlerCtl *FcxWebNetNodeServerHandlerCtl) NodeServerCloseChan() error {
	if fcxwebNetNodeServerHandlerCtl == nil {
		return errNodeClosed
	}
	fcxwebNetNodeServerHandlerCtl.mu.Lock()
	defer fcxwebNetNodeServerHandlerCtl.mu.Unlock()
	if fcxwebNetNodeServerHandlerCtl.closed {
		return nil
	}
	fcxwebNetNodeServerHandlerCtl.closed = true
	close(fcxwebNetNodeServerHandlerCtl.closeSignal)
	for recordID, conn := range fcxwebNetNodeServerHandlerCtl.conns {
		_ = conn.Close()
		delete(fcxwebNetNodeServerHandlerCtl.conns, recordID)
	}
	return nil
}

// dealWithNodedata 解析并落库节点上报数据。
func (fcxwebNetNodeServerHandlerCtl *FcxWebNetNodeServerHandlerCtl) dealWithNodedata(recordID string, payload []byte) error {
	if strings.TrimSpace(recordID) == "" {
		return errors.New("netnode: empty node id")
	}
	obs := normalizeNodeObservations(string(payload))
	if len(obs) == 0 {
		return nil
	}
	fcxwebNetNodeServerHandlerCtl.touch(recordID, obs)
	return nil
}

// isServerChanClose 判断服务端通道是否已关闭。
func (fcxwebNetNodeServerHandlerCtl *FcxWebNetNodeServerHandlerCtl) isServerChanClose() bool {
	if fcxwebNetNodeServerHandlerCtl == nil {
		return true
	}
	select {
	case <-fcxwebNetNodeServerHandlerCtl.closeSignal:
		return true
	default:
		return false
	}
}

// normalizeNodeObservations 规整节点观测数据：按时间升序、剔除空键。
func (fcxwebNetNodeServerHandlerCtl *FcxWebNetNodeServerHandlerCtl) normalizeNodeObservations(payload string) []nodeObservation {
	return normalizeNodeObservations(payload)
}

// deliverNodeResponse 投递服务端应答到客户端接收队列。
func deliverNodeResponse(recordID string, payload string) {
	nodeServerMu.Lock()
	defer nodeServerMu.Unlock()
	if nodeServerConns == nil {
		return
	}
	conn, ok := nodeServerConns[recordID]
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
func (fcxwebNetNodeServerCtl *FcxWebNetNodeServerCtl) NewWsServer(addr string) *wsServer {
	srv := NewWsServer(addr)
	if srv != nil {
		srv.handler = fcxwebNetNodeServerCtl.handlerCtl()
	}
	return srv
}

// NetNodeSendApi 向指定节点下发 API 应答数据（优先写连接发送队列，离线时缓冲投递）。
func (fcxwebNetNodeServerHandlerCtl *FcxWebNetNodeServerHandlerCtl) NetNodeSendApi(ctx context.Context, recordID string, payload []byte) error {
	if fcxwebNetNodeServerHandlerCtl == nil || fcxwebNetNodeServerHandlerCtl.isServerChanClose() {
		return errNodeClosed
	}
	if strings.TrimSpace(recordID) == "" {
		return errNodeArgs
	}
	fcxwebNetNodeServerHandlerCtl.mu.Lock()
	conn := fcxwebNetNodeServerHandlerCtl.conns[recordID]
	fcxwebNetNodeServerHandlerCtl.mu.Unlock()
	if conn == nil {
		nodeServerMu.RLock()
		conn = nodeServerConns[recordID]
		nodeServerMu.RUnlock()
	}
	if conn != nil {
		if err := writeNodeSocketContext(ctx, conn, payload); err == nil {
			return nil
		} else if err != errNodeBufferFull {
			return err
		}
	}
	deliverNodeResponse(recordID, string(payload))
	return nil
}
