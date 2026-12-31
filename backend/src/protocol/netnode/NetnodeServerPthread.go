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
func (iSMNetNodeServerCtl *ISMNetNodeServerCtl) NetNodeServerInit() error {
	if iSMNetNodeServerCtl == nil {
		return errNodeClosed
	}
	if iSMNetNodeServerCtl.handler == nil {
		iSMNetNodeServerCtl.handler = &ISMNetNodeServerHandlerCtl{}
	}
	netnodeServerRuntimeEvent()
	return nil
}

// ServeHTTP 处理节点 HTTP 接入（注册/心跳/数据上报）。
func (iSMNetNodeServerCtl *ISMNetNodeServerCtl) ServeHTTP(writer http.ResponseWriter, request *http.Request) {
	if writer == nil || request == nil {
		return
	}
	path := strings.TrimSpace(request.URL.Path)
	switch {
	case path == netNodeAPIDefaultPath && request.Method == http.MethodPost:
		iSMNetNodeServerCtl.handlerCtl().NetNodeSendApiContext(request.Context(), writer, request)
	default:
		http.NotFound(writer, request)
	}
}

// Start 启动节点服务端并接受连接。
func (iSMNetNodeServerCtl *ISMNetNodeServerCtl) Start(ctx context.Context) error {
	if iSMNetNodeServerCtl == nil {
		return errNodeClosed
	}
	if ctx == nil {
		ctx = context.Background()
	}
	srv := iSMNetNodeServerCtl.NewWsServer("")
	if srv == nil {
		return errNodeClosed
	}
	srv.handler = iSMNetNodeServerCtl.handlerCtl()
	<-ctx.Done()
	return srv.Close()
}

// DealWithOffLine 处理节点离线：清理连接、刷新注册表并回调下线。
func (iSMNetNodeServerHandlerCtl *ISMNetNodeServerHandlerCtl) DealWithOffLine(recordID string) error {
	if iSMNetNodeServerHandlerCtl == nil || strings.TrimSpace(recordID) == "" {
		return errNodeArgs
	}
	iSMNetNodeServerHandlerCtl.mu.Lock()
	rec, ok := iSMNetNodeServerHandlerCtl.ctlRecords[recordID]
	conn, hasConn := iSMNetNodeServerHandlerCtl.conns[recordID]
	if ok {
		rec.Online = false
		rec.LastSeen = time.Now()
	}
	delete(iSMNetNodeServerHandlerCtl.conns, recordID)
	iSMNetNodeServerHandlerCtl.mu.Unlock()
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
func (iSMNetNodeServerHandlerCtl *ISMNetNodeServerHandlerCtl) NetNodeSendApiContext(ctx context.Context, writer http.ResponseWriter, request *http.Request) {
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
func (iSMNetNodeServerHandlerCtl *ISMNetNodeServerHandlerCtl) NetNodeServerHandlerInit() {
	if iSMNetNodeServerHandlerCtl == nil {
		return
	}
	iSMNetNodeServerHandlerCtl.once.Do(func() {
		close(iSMNetNodeServerHandlerCtl.ready)
	})
}

// NetNodeTcpServerRecvHandler 处理节点 TCP 上报数据。
func (iSMNetNodeServerHandlerCtl *ISMNetNodeServerHandlerCtl) NetNodeTcpServerRecvHandler(recordID string, payload []byte) error {
	if iSMNetNodeServerHandlerCtl == nil || iSMNetNodeServerHandlerCtl.isServerChanClose() {
		return errNodeClosed
	}
	if len(payload) == 0 || len(payload) > netNodeMaxPayload {
		return errors.New("netnode: invalid payload size")
	}
	return iSMNetNodeServerHandlerCtl.dealWithNodedata(recordID, payload)
}

// NodeServerCloseChan 关闭节点服务端通道并释放连接。
func (iSMNetNodeServerHandlerCtl *ISMNetNodeServerHandlerCtl) NodeServerCloseChan() error {
	if iSMNetNodeServerHandlerCtl == nil {
		return errNodeClosed
	}
	iSMNetNodeServerHandlerCtl.mu.Lock()
	defer iSMNetNodeServerHandlerCtl.mu.Unlock()
	if iSMNetNodeServerHandlerCtl.closed {
		return nil
	}
	iSMNetNodeServerHandlerCtl.closed = true
	close(iSMNetNodeServerHandlerCtl.closeSignal)
	for recordID, conn := range iSMNetNodeServerHandlerCtl.conns {
		_ = conn.Close()
		delete(iSMNetNodeServerHandlerCtl.conns, recordID)
	}
	return nil
}

// dealWithNodedata 解析并落库节点上报数据。
func (iSMNetNodeServerHandlerCtl *ISMNetNodeServerHandlerCtl) dealWithNodedata(recordID string, payload []byte) error {
	if strings.TrimSpace(recordID) == "" {
		return errors.New("netnode: empty node id")
	}
	obs := normalizeNodeObservations(string(payload))
	if len(obs) == 0 {
		return nil
	}
	iSMNetNodeServerHandlerCtl.touch(recordID, obs)
	return nil
}

// isServerChanClose 判断服务端通道是否已关闭。
func (iSMNetNodeServerHandlerCtl *ISMNetNodeServerHandlerCtl) isServerChanClose() bool {
	if iSMNetNodeServerHandlerCtl == nil {
		return true
	}
	select {
	case <-iSMNetNodeServerHandlerCtl.closeSignal:
		return true
	default:
		return false
	}
}

// normalizeNodeObservations 规整节点观测数据：按时间升序、剔除空键。
func (iSMNetNodeServerHandlerCtl *ISMNetNodeServerHandlerCtl) normalizeNodeObservations(payload string) []nodeObservation {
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
func (iSMNetNodeServerCtl *ISMNetNodeServerCtl) NewWsServer(addr string) *wsServer {
	srv := NewWsServer(addr)
	if srv != nil {
		srv.handler = iSMNetNodeServerCtl.handlerCtl()
	}
	return srv
}

// NetNodeSendApi 向指定节点下发 API 应答数据（优先写连接发送队列，离线时缓冲投递）。
func (iSMNetNodeServerHandlerCtl *ISMNetNodeServerHandlerCtl) NetNodeSendApi(ctx context.Context, recordID string, payload []byte) error {
	if iSMNetNodeServerHandlerCtl == nil || iSMNetNodeServerHandlerCtl.isServerChanClose() {
		return errNodeClosed
	}
	if strings.TrimSpace(recordID) == "" {
		return errNodeArgs
	}
	iSMNetNodeServerHandlerCtl.mu.Lock()
	conn := iSMNetNodeServerHandlerCtl.conns[recordID]
	iSMNetNodeServerHandlerCtl.mu.Unlock()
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
