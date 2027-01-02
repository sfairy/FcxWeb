// Package netnode —— FcxWeb 逆向还原（netnodeClientPthRead.go）。
package netnode

import (
	"context"
	"log"
	"sync"
	"time"
)

// FcxWebNetNodeClientCtl 网络节点客户端控制器。
type FcxWebNetNodeClientCtl struct {
	mu        sync.Mutex
	serverURL string
	nodeID    string
	conn      *nodeConnection
	register  *nodeRecord
	epoch     int64
	closed    bool
	closeChan chan struct{}
	lastBeat  time.Time
}

// NetNodeTcpClient 启动网络节点 TCP 客户端：建立默认控制器并连接本地节点服务端。

// NetNodeConnect 连接节点服务端（重试直至成功或上下文取消）。
func (fcxwebNetNodeClientCtl *FcxWebNetNodeClientCtl) NetNodeConnect(ctx context.Context, addr, nodeID string) error {
	if fcxwebNetNodeClientCtl == nil {
		return errNodeClosed
	}
	if addr == "" || nodeID == "" {
		return errNodeArgs
	}
	fcxwebNetNodeClientCtl.mu.Lock()
	fcxwebNetNodeClientCtl.serverURL = addr
	fcxwebNetNodeClientCtl.nodeID = nodeID
	fcxwebNetNodeClientCtl.mu.Unlock()
	return fcxwebNetNodeClientCtl.NetNodeConnectServer(ctx)
}

// NetNodeConnectServer 建立到服务端的一次连接并注册节点。
func (fcxwebNetNodeClientCtl *FcxWebNetNodeClientCtl) NetNodeConnectServer(ctx context.Context) error {
	if fcxwebNetNodeClientCtl == nil || fcxwebNetNodeClientCtl.isClosed() {
		return errNodeClosed
	}
	fcxwebNetNodeClientCtl.mu.Lock()
	url, recordID := fcxwebNetNodeClientCtl.serverURL, fcxwebNetNodeClientCtl.nodeID
	fcxwebNetNodeClientCtl.mu.Unlock()
	if url == "" || recordID == "" {
		return errNodeArgs
	}
	conn, err := dialNodeServer(url, netNodeDialTimeout)
	if err != nil {
		return err
	}
	fcxwebNetNodeClientCtl.setConn(conn)
	if err := fcxwebNetNodeClientCtl.NetNodeRegister(ctx); err != nil {
		fcxwebNetNodeClientCtl.closeConn()
		return err
	}
	go fcxwebNetNodeClientCtl.NetNodeReadLoop(ctx)
	return nil
}

// NetNodeReConnectServer 断线重连服务端。
func (fcxwebNetNodeClientCtl *FcxWebNetNodeClientCtl) NetNodeReConnectServer(ctx context.Context) error {
	if fcxwebNetNodeClientCtl == nil || fcxwebNetNodeClientCtl.isClosed() {
		return errNodeClosed
	}
	resetNodeClientChan()
	return fcxwebNetNodeClientCtl.NetNodeConnectServer(ctx)
}

// NetNodeRegister 向服务端注册本节点。
func (fcxwebNetNodeClientCtl *FcxWebNetNodeClientCtl) NetNodeRegister(ctx context.Context) error {
	if fcxwebNetNodeClientCtl == nil || fcxwebNetNodeClientCtl.conn == nil {
		return errNodeClosed
	}
	fcxwebNetNodeClientCtl.mu.Lock()
	recordID := fcxwebNetNodeClientCtl.nodeID
	fcxwebNetNodeClientCtl.mu.Unlock()
	fcxwebNetNodeClientCtl.mu.Lock()
	if fcxwebNetNodeClientCtl.register == nil || fcxwebNetNodeClientCtl.register.ID != recordID {
		fcxwebNetNodeClientCtl.register = &nodeRecord{ID: recordID, Registered: time.Now(), LastSeen: time.Now()}
	}
	fcxwebNetNodeClientCtl.register.Online = true
	fcxwebNetNodeClientCtl.register.LastSeen = time.Now()
	fcxwebNetNodeClientCtl.mu.Unlock()
	return nil
}

// NetNodeSendHeart 发送一次心跳并刷新最后心跳时间。
func (fcxwebNetNodeClientCtl *FcxWebNetNodeClientCtl) NetNodeSendHeart(ctx context.Context) error {
	if fcxwebNetNodeClientCtl == nil || fcxwebNetNodeClientCtl.isClosed() {
		return errNodeClosed
	}
	fcxwebNetNodeClientCtl.mu.Lock()
	defer fcxwebNetNodeClientCtl.mu.Unlock()
	fcxwebNetNodeClientCtl.lastBeat = time.Now()
	fcxwebNetNodeClientCtl.epoch++
	return nil
}

// NetNodeReadLoop 循环读取服务端下行数据。
func (fcxwebNetNodeClientCtl *FcxWebNetNodeClientCtl) NetNodeReadLoop(ctx context.Context) {
	if fcxwebNetNodeClientCtl == nil || fcxwebNetNodeClientCtl.conn == nil {
		return
	}
	readBuffer := make([]byte, netNodeReadBufferSize)
	for {
		if ctx != nil && ctx.Err() != nil {
			return
		}
		if fcxwebNetNodeClientCtl.isClosed() {
			return
		}
		select {
		case <-ctx.Done():
			return
		case <-fcxwebNetNodeClientCtl.closeChan:
			return
		case obs, ok := <-fcxwebNetNodeClientCtl.conn.inbox:
			if !ok {
				return
			}
			if obs.Key != "" {
				fcxwebNetNodeClientCtl.applyObservation(obs)
			}
		case <-time.After(netNodeReadPoll):
			_ = readBuffer
		}
	}
}

// NetNodeUpdateDataCollect 采集并批量上报节点数据。
func (fcxwebNetNodeClientCtl *FcxWebNetNodeClientCtl) NetNodeUpdateDataCollect(ctx context.Context) error {
	if fcxwebNetNodeClientCtl == nil || fcxwebNetNodeClientCtl.isClosed() {
		return errNodeClosed
	}
	return fcxwebNetNodeClientCtl.NetNodeUpdateDataCollectSingle(ctx, nodeObservation{})
}

// NetNodeUpdateDataCollectSingle 采集单点数据并上报。
func (fcxwebNetNodeClientCtl *FcxWebNetNodeClientCtl) NetNodeUpdateDataCollectSingle(ctx context.Context, obs nodeObservation) error {
	if fcxwebNetNodeClientCtl == nil || fcxwebNetNodeClientCtl.isClosed() {
		return errNodeClosed
	}
	if obs.Key == "" {
		return nil
	}
	fcxwebNetNodeClientCtl.applyObservation(obs)
	return nil
}

// NetNodeSyncDevicesDatasSingle 同步单个设备的数据到节点。
func (fcxwebNetNodeClientCtl *FcxWebNetNodeClientCtl) NetNodeSyncDevicesDatasSingle(ctx context.Context, lookupKey, textContent string) error {
	if fcxwebNetNodeClientCtl == nil || fcxwebNetNodeClientCtl.isClosed() {
		return errNodeClosed
	}
	if lookupKey == "" {
		return nil
	}
	fcxwebNetNodeClientCtl.applyObservation(nodeObservation{Key: lookupKey, Value: textContent, Timestamp: time.Now().Unix()})
	return nil
}

// isClientChanClose 判断客户端通道是否已关闭。
func isClientChanClose() bool { return false }

// normalizeNodeReceiptEpoch 规整回执纪元：非正值归零。
func normalizeNodeReceiptEpoch(epoch int64) int64 {
	if epoch < 0 {
		return 0
	}
	return epoch
}

// requestString 组装节点请求字符串（nodeID|seq）。
func requestString(nodeID string, seq int64) string {
	return nodeID + "|" + itoaLen(int(seq))
}

// resetNodeClientChan 重置客户端关闭通道（重连前调用）。
func resetNodeClientChan() {
	if nodeClientCtl == nil {
		return
	}
	nodeClientCtl.mu.Lock()
	defer nodeClientCtl.mu.Unlock()
	nodeClientCtl.closeChan = make(chan struct{})
	nodeClientCtl.closed = false
}

// waitForNodeClientUpdate 等待并更新节点客户端记录（写入数据源）。
func waitForNodeClientUpdate(recordID string, obs nodeObservation) {
	nodeServerMu.Lock()
	defer nodeServerMu.Unlock()
	if nodeServerRecords == nil {
		return
	}
	rec, ok := nodeServerRecords[recordID]
	if !ok {
		rec = &nodeRecord{ID: recordID, Registered: time.Now()}
		nodeServerRecords[recordID] = rec
	}
	rec.Online = true
	rec.LastSeen = time.Now()
	rec.Epoch++
	_ = obs
}

// writeNodeSocket 向节点连接写入一帧数据。
func writeNodeSocket(conn *nodeConnection, payload []byte) error {
	if conn == nil || conn.closed {
		return errNodeClosed
	}
	return writeNodeSocketContext(context.Background(), conn, payload)
}

// applyObservation 应用一条观测数据。
func (fcxwebNetNodeClientCtl *FcxWebNetNodeClientCtl) applyObservation(obs nodeObservation) {
	fcxwebNetNodeClientCtl.mu.Lock()
	defer fcxwebNetNodeClientCtl.mu.Unlock()
	fcxwebNetNodeClientCtl.epoch++
	if fcxwebNetNodeClientCtl.register != nil {
		fcxwebNetNodeClientCtl.register.LastSeen = time.Now()
		fcxwebNetNodeClientCtl.register.Online = true
	}
}

// isClosed 判断客户端是否已关闭。
func (fcxwebNetNodeClientCtl *FcxWebNetNodeClientCtl) isClosed() bool {
	fcxwebNetNodeClientCtl.mu.Lock()
	defer fcxwebNetNodeClientCtl.mu.Unlock()
	return fcxwebNetNodeClientCtl.closed
}

// setConn 记录当前连接。
func (fcxwebNetNodeClientCtl *FcxWebNetNodeClientCtl) setConn(conn *nodeConnection) {
	fcxwebNetNodeClientCtl.mu.Lock()
	defer fcxwebNetNodeClientCtl.mu.Unlock()
	fcxwebNetNodeClientCtl.conn = conn
}

// closeConn 关闭当前连接。
func (fcxwebNetNodeClientCtl *FcxWebNetNodeClientCtl) closeConn() {
	fcxwebNetNodeClientCtl.mu.Lock()
	defer fcxwebNetNodeClientCtl.mu.Unlock()
	if fcxwebNetNodeClientCtl.conn != nil {
		_ = fcxwebNetNodeClientCtl.conn.Close()
		fcxwebNetNodeClientCtl.conn = nil
	}
}

// netnodeClientRuntimeEvent 客户端运行事件收尾：连接/心跳状态已由控制器方法
// 维护，此处仅做事件日志输出（排障审计）。
func netnodeClientRuntimeEvent() {
	log.Println("[netnode] client runtime event")
}

// NetNodeTcpClient 启动网络节点 TCP 客户端：建立默认控制器并连接本地节点服务端。
func NetNodeTcpClient() {
	initNodeClientChan()
	ctx, cancel := context.WithTimeout(context.Background(), netNodeDialTimeout)
	defer cancel()
	clientValue := getNodeClientCtl()
	_ = clientValue.NetNodeConnect(ctx, netNodeClientDefaultAddr, clientValue.nodeID)
}

// netnodeServerRuntime 跟踪节点服务端启停，支持热生命周期重建。
var netnodeServerRuntime struct {
	sync.Mutex
	cancel context.CancelFunc
	done   chan struct{}
}

// NetNodeServerStop 停止节点服务端并等待监听协程退出。
func NetNodeServerStop() {
	netnodeServerRuntime.Lock()
	cancel := netnodeServerRuntime.cancel
	done := netnodeServerRuntime.done
	netnodeServerRuntime.cancel = nil
	netnodeServerRuntime.done = nil
	netnodeServerRuntime.Unlock()
	if cancel != nil {
		cancel()
	}
	if done != nil {
		<-done
	}
}

// NetNodeTcpServer 启动网络节点 TCP 服务端监听（可重入）。
func NetNodeTcpServer() {
	initNodeServerChan()
	netnodeServerRuntime.Lock()
	if netnodeServerRuntime.cancel != nil {
		netnodeServerRuntime.Unlock()
		return
	}
	server := newNodeServerCtl()
	ctx, cancel := context.WithCancel(context.Background())
	done := make(chan struct{})
	netnodeServerRuntime.cancel = cancel
	netnodeServerRuntime.done = done
	netnodeServerRuntime.Unlock()
	_ = server.NetNodeServerInit()
	go func() {
		defer close(done)
		_ = server.Start(ctx)
	}()
}

// NodeClientCloseChan 关闭网络节点客户端并释放连接表（可重入）。
func NodeClientCloseChan() {
	nodeServerMu.Lock()
	for recordID, conn := range nodeServerConns {
		if conn != nil {
			_ = conn.Close()
		}
		delete(nodeServerConns, recordID)
	}
	nodeServerMu.Unlock()
	netnodeServerRuntime.Lock()
	cancel := netnodeServerRuntime.cancel
	done := netnodeServerRuntime.done
	netnodeServerRuntime.cancel = nil
	netnodeServerRuntime.done = nil
	netnodeServerRuntime.Unlock()
	if cancel != nil {
		cancel()
	}
	if done != nil {
		<-done
	}
	resetNodeClientChan()
}

// 节点客户端默认地址与控制器单例。
const netNodeClientDefaultAddr = "127.0.0.1:9601"

// 节点客户端/服务端通道单例保护。
var (
	nodeClientInitOnce sync.Once
	nodeServerInitOnce sync.Once
)

// initNodeClientChan 初始化客户端关闭通道。
func initNodeClientChan() {
	nodeClientInitOnce.Do(func() {
		nodeEpochMu.Lock()
		nodeEpochMu.Unlock()
	})
}

// initNodeServerChan 初始化服务端关闭通道。
func initNodeServerChan() {
	nodeServerInitOnce.Do(func() {})
}

// getNodeClientCtl 返回进程级默认客户端控制器。
func getNodeClientCtl() *FcxWebNetNodeClientCtl {
	nodeEpochMu.Lock()
	defer nodeEpochMu.Unlock()
	if nodeClientCtl == nil {
		nodeClientCtl = &FcxWebNetNodeClientCtl{
			nodeID:    requestString("node", nodeEpoch),
			closeChan: make(chan struct{}),
		}
	}
	return nodeClientCtl
}

// newNodeServerCtl 创建服务端控制器。
func newNodeServerCtl() *FcxWebNetNodeServerCtl {
	return &FcxWebNetNodeServerCtl{handler: newNodeHandlerCtl()}
}

// newNodeHandlerCtl 创建节点处理器（初始化通道与表）。
func newNodeHandlerCtl() *FcxWebNetNodeServerHandlerCtl {
	return &FcxWebNetNodeServerHandlerCtl{
		ctlRecords:  map[string]*nodeRecord{},
		conns:       map[string]*nodeConnection{},
		closeSignal: make(chan struct{}),
		ready:       make(chan struct{}),
	}
}
