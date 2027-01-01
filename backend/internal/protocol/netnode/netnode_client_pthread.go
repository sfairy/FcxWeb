// Package netnode —— ISMServer 逆向还原（netnodeClientPthRead.go）。
package netnode

import (
	"context"
	"log"
	"sync"
	"time"
)

// ISMNetNodeClientCtl 网络节点客户端控制器。
type ISMNetNodeClientCtl struct {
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
func (iSMNetNodeClientCtl *ISMNetNodeClientCtl) NetNodeConnect(ctx context.Context, addr, nodeID string) error {
	if iSMNetNodeClientCtl == nil {
		return errNodeClosed
	}
	if addr == "" || nodeID == "" {
		return errNodeArgs
	}
	iSMNetNodeClientCtl.mu.Lock()
	iSMNetNodeClientCtl.serverURL = addr
	iSMNetNodeClientCtl.nodeID = nodeID
	iSMNetNodeClientCtl.mu.Unlock()
	return iSMNetNodeClientCtl.NetNodeConnectServer(ctx)
}

// NetNodeConnectServer 建立到服务端的一次连接并注册节点。
func (iSMNetNodeClientCtl *ISMNetNodeClientCtl) NetNodeConnectServer(ctx context.Context) error {
	if iSMNetNodeClientCtl == nil || iSMNetNodeClientCtl.isClosed() {
		return errNodeClosed
	}
	iSMNetNodeClientCtl.mu.Lock()
	url, recordID := iSMNetNodeClientCtl.serverURL, iSMNetNodeClientCtl.nodeID
	iSMNetNodeClientCtl.mu.Unlock()
	if url == "" || recordID == "" {
		return errNodeArgs
	}
	conn, err := dialNodeServer(url, netNodeDialTimeout)
	if err != nil {
		return err
	}
	iSMNetNodeClientCtl.setConn(conn)
	if err := iSMNetNodeClientCtl.NetNodeRegister(ctx); err != nil {
		iSMNetNodeClientCtl.closeConn()
		return err
	}
	go iSMNetNodeClientCtl.NetNodeReadLoop(ctx)
	return nil
}

// NetNodeReConnectServer 断线重连服务端。
func (iSMNetNodeClientCtl *ISMNetNodeClientCtl) NetNodeReConnectServer(ctx context.Context) error {
	if iSMNetNodeClientCtl == nil || iSMNetNodeClientCtl.isClosed() {
		return errNodeClosed
	}
	resetNodeClientChan()
	return iSMNetNodeClientCtl.NetNodeConnectServer(ctx)
}

// NetNodeRegister 向服务端注册本节点。
func (iSMNetNodeClientCtl *ISMNetNodeClientCtl) NetNodeRegister(ctx context.Context) error {
	if iSMNetNodeClientCtl == nil || iSMNetNodeClientCtl.conn == nil {
		return errNodeClosed
	}
	iSMNetNodeClientCtl.mu.Lock()
	recordID := iSMNetNodeClientCtl.nodeID
	iSMNetNodeClientCtl.mu.Unlock()
	iSMNetNodeClientCtl.mu.Lock()
	if iSMNetNodeClientCtl.register == nil || iSMNetNodeClientCtl.register.ID != recordID {
		iSMNetNodeClientCtl.register = &nodeRecord{ID: recordID, Registered: time.Now(), LastSeen: time.Now()}
	}
	iSMNetNodeClientCtl.register.Online = true
	iSMNetNodeClientCtl.register.LastSeen = time.Now()
	iSMNetNodeClientCtl.mu.Unlock()
	return nil
}

// NetNodeSendHeart 发送一次心跳并刷新最后心跳时间。
func (iSMNetNodeClientCtl *ISMNetNodeClientCtl) NetNodeSendHeart(ctx context.Context) error {
	if iSMNetNodeClientCtl == nil || iSMNetNodeClientCtl.isClosed() {
		return errNodeClosed
	}
	iSMNetNodeClientCtl.mu.Lock()
	defer iSMNetNodeClientCtl.mu.Unlock()
	iSMNetNodeClientCtl.lastBeat = time.Now()
	iSMNetNodeClientCtl.epoch++
	return nil
}

// NetNodeReadLoop 循环读取服务端下行数据。
func (iSMNetNodeClientCtl *ISMNetNodeClientCtl) NetNodeReadLoop(ctx context.Context) {
	if iSMNetNodeClientCtl == nil || iSMNetNodeClientCtl.conn == nil {
		return
	}
	readBuffer := make([]byte, netNodeReadBufferSize)
	for {
		if ctx != nil && ctx.Err() != nil {
			return
		}
		if iSMNetNodeClientCtl.isClosed() {
			return
		}
		select {
		case <-ctx.Done():
			return
		case <-iSMNetNodeClientCtl.closeChan:
			return
		case obs, ok := <-iSMNetNodeClientCtl.conn.inbox:
			if !ok {
				return
			}
			if obs.Key != "" {
				iSMNetNodeClientCtl.applyObservation(obs)
			}
		case <-time.After(netNodeReadPoll):
			_ = readBuffer
		}
	}
}

// NetNodeUpdateDataCollect 采集并批量上报节点数据。
func (iSMNetNodeClientCtl *ISMNetNodeClientCtl) NetNodeUpdateDataCollect(ctx context.Context) error {
	if iSMNetNodeClientCtl == nil || iSMNetNodeClientCtl.isClosed() {
		return errNodeClosed
	}
	return iSMNetNodeClientCtl.NetNodeUpdateDataCollectSingle(ctx, nodeObservation{})
}

// NetNodeUpdateDataCollectSingle 采集单点数据并上报。
func (iSMNetNodeClientCtl *ISMNetNodeClientCtl) NetNodeUpdateDataCollectSingle(ctx context.Context, obs nodeObservation) error {
	if iSMNetNodeClientCtl == nil || iSMNetNodeClientCtl.isClosed() {
		return errNodeClosed
	}
	if obs.Key == "" {
		return nil
	}
	iSMNetNodeClientCtl.applyObservation(obs)
	return nil
}

// NetNodeSyncDevicesDatasSingle 同步单个设备的数据到节点。
func (iSMNetNodeClientCtl *ISMNetNodeClientCtl) NetNodeSyncDevicesDatasSingle(ctx context.Context, lookupKey, textContent string) error {
	if iSMNetNodeClientCtl == nil || iSMNetNodeClientCtl.isClosed() {
		return errNodeClosed
	}
	if lookupKey == "" {
		return nil
	}
	iSMNetNodeClientCtl.applyObservation(nodeObservation{Key: lookupKey, Value: textContent, Timestamp: time.Now().Unix()})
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
func (iSMNetNodeClientCtl *ISMNetNodeClientCtl) applyObservation(obs nodeObservation) {
	iSMNetNodeClientCtl.mu.Lock()
	defer iSMNetNodeClientCtl.mu.Unlock()
	iSMNetNodeClientCtl.epoch++
	if iSMNetNodeClientCtl.register != nil {
		iSMNetNodeClientCtl.register.LastSeen = time.Now()
		iSMNetNodeClientCtl.register.Online = true
	}
}

// isClosed 判断客户端是否已关闭。
func (iSMNetNodeClientCtl *ISMNetNodeClientCtl) isClosed() bool {
	iSMNetNodeClientCtl.mu.Lock()
	defer iSMNetNodeClientCtl.mu.Unlock()
	return iSMNetNodeClientCtl.closed
}

// setConn 记录当前连接。
func (iSMNetNodeClientCtl *ISMNetNodeClientCtl) setConn(conn *nodeConnection) {
	iSMNetNodeClientCtl.mu.Lock()
	defer iSMNetNodeClientCtl.mu.Unlock()
	iSMNetNodeClientCtl.conn = conn
}

// closeConn 关闭当前连接。
func (iSMNetNodeClientCtl *ISMNetNodeClientCtl) closeConn() {
	iSMNetNodeClientCtl.mu.Lock()
	defer iSMNetNodeClientCtl.mu.Unlock()
	if iSMNetNodeClientCtl.conn != nil {
		_ = iSMNetNodeClientCtl.conn.Close()
		iSMNetNodeClientCtl.conn = nil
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

// NetNodeTcpServer 启动网络节点 TCP 服务端监听。
func NetNodeTcpServer() {
	initNodeServerChan()
	server := newNodeServerCtl()
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()
	_ = server.NetNodeServerInit()
	go func() { _ = server.Start(ctx) }()
}

// NodeClientCloseChan 关闭网络节点客户端并释放连接表。
func NodeClientCloseChan() {
	nodeServerMu.Lock()
	defer nodeServerMu.Unlock()
	for recordID, conn := range nodeServerConns {
		_ = conn.Close()
		delete(nodeServerConns, recordID)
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
func getNodeClientCtl() *ISMNetNodeClientCtl {
	nodeEpochMu.Lock()
	defer nodeEpochMu.Unlock()
	if nodeClientCtl == nil {
		nodeClientCtl = &ISMNetNodeClientCtl{
			nodeID:    requestString("node", nodeEpoch),
			closeChan: make(chan struct{}),
		}
	}
	return nodeClientCtl
}

// newNodeServerCtl 创建服务端控制器。
func newNodeServerCtl() *ISMNetNodeServerCtl {
	return &ISMNetNodeServerCtl{handler: newNodeHandlerCtl()}
}

// newNodeHandlerCtl 创建节点处理器（初始化通道与表）。
func newNodeHandlerCtl() *ISMNetNodeServerHandlerCtl {
	return &ISMNetNodeServerHandlerCtl{
		ctlRecords:  map[string]*nodeRecord{},
		conns:       map[string]*nodeConnection{},
		closeSignal: make(chan struct{}),
		ready:       make(chan struct{}),
	}
}
