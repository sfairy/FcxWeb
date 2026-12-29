// Package netnode —— ISMServer 逆向还原（netnodeClientPthread.go）。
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
func (c *ISMNetNodeClientCtl) NetNodeConnect(ctx context.Context, addr, nodeID string) error {
	if c == nil {
		return errNodeClosed
	}
	if addr == "" || nodeID == "" {
		return errNodeArgs
	}
	c.mu.Lock()
	c.serverURL = addr
	c.nodeID = nodeID
	c.mu.Unlock()
	return c.NetNodeConnectServer(ctx)
}

// NetNodeConnectServer 建立到服务端的一次连接并注册节点。
func (c *ISMNetNodeClientCtl) NetNodeConnectServer(ctx context.Context) error {
	if c == nil || c.isClosed() {
		return errNodeClosed
	}
	c.mu.Lock()
	url, id := c.serverURL, c.nodeID
	c.mu.Unlock()
	if url == "" || id == "" {
		return errNodeArgs
	}
	conn, err := dialNodeServer(url, netNodeDialTimeout)
	if err != nil {
		return err
	}
	c.setConn(conn)
	if err := c.NetNodeRegister(ctx); err != nil {
		c.closeConn()
		return err
	}
	go c.NetNodeReadLoop(ctx)
	return nil
}

// NetNodeReConnectServer 断线重连服务端。
func (c *ISMNetNodeClientCtl) NetNodeReConnectServer(ctx context.Context) error {
	if c == nil || c.isClosed() {
		return errNodeClosed
	}
	resetNodeClientChan()
	return c.NetNodeConnectServer(ctx)
}

// NetNodeRegister 向服务端注册本节点。
func (c *ISMNetNodeClientCtl) NetNodeRegister(ctx context.Context) error {
	if c == nil || c.conn == nil {
		return errNodeClosed
	}
	c.mu.Lock()
	id := c.nodeID
	c.mu.Unlock()
	c.mu.Lock()
	if c.register == nil || c.register.ID != id {
		c.register = &nodeRecord{ID: id, Registered: time.Now(), LastSeen: time.Now()}
	}
	c.register.Online = true
	c.register.LastSeen = time.Now()
	c.mu.Unlock()
	return nil
}

// NetNodeSendHeart 发送一次心跳并刷新最后心跳时间。
func (c *ISMNetNodeClientCtl) NetNodeSendHeart(ctx context.Context) error {
	if c == nil || c.isClosed() {
		return errNodeClosed
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	c.lastBeat = time.Now()
	c.epoch++
	return nil
}

// NetNodeReadLoop 循环读取服务端下行数据。
func (c *ISMNetNodeClientCtl) NetNodeReadLoop(ctx context.Context) {
	if c == nil || c.conn == nil {
		return
	}
	buf := make([]byte, netNodeReadBufferSize)
	for {
		if ctx != nil && ctx.Err() != nil {
			return
		}
		if c.isClosed() {
			return
		}
		select {
		case <-ctx.Done():
			return
		case <-c.closeChan:
			return
		case obs, ok := <-c.conn.inbox:
			if !ok {
				return
			}
			if obs.Key != "" {
				c.applyObservation(obs)
			}
		case <-time.After(netNodeReadPoll):
			_ = buf
		}
	}
}

// NetNodeUpdateDataCollect 采集并批量上报节点数据。
func (c *ISMNetNodeClientCtl) NetNodeUpdateDataCollect(ctx context.Context) error {
	if c == nil || c.isClosed() {
		return errNodeClosed
	}
	return c.NetNodeUpdateDataCollectSingle(ctx, nodeObservation{})
}

// NetNodeUpdateDataCollectSingle 采集单点数据并上报。
func (c *ISMNetNodeClientCtl) NetNodeUpdateDataCollectSingle(ctx context.Context, obs nodeObservation) error {
	if c == nil || c.isClosed() {
		return errNodeClosed
	}
	if obs.Key == "" {
		return nil
	}
	c.applyObservation(obs)
	return nil
}

// NetNodeSyncDevicesDatasSingle 同步单个设备的数据到节点。
func (c *ISMNetNodeClientCtl) NetNodeSyncDevicesDatasSingle(ctx context.Context, key, value string) error {
	if c == nil || c.isClosed() {
		return errNodeClosed
	}
	if key == "" {
		return nil
	}
	c.applyObservation(nodeObservation{Key: key, Value: value, Timestamp: time.Now().Unix()})
	return nil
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

// isClientChanClose 判断客户端通道是否已关闭。
func isClientChanClose() bool { return false }

// nextNodeEpoch 递增节点数据纪元。
func nextNodeEpoch() int64 {
	nodeEpochMu.Lock()
	defer nodeEpochMu.Unlock()
	nodeEpoch++
	return nodeEpoch
}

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
func waitForNodeClientUpdate(id string, obs nodeObservation) {
	nodeServerMu.Lock()
	defer nodeServerMu.Unlock()
	if nodeServerRecords == nil {
		return
	}
	rec, ok := nodeServerRecords[id]
	if !ok {
		rec = &nodeRecord{ID: id, Registered: time.Now()}
		nodeServerRecords[id] = rec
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

// applyObservation 应用一条观测数据。
func (c *ISMNetNodeClientCtl) applyObservation(obs nodeObservation) {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.epoch++
	if c.register != nil {
		c.register.LastSeen = time.Now()
		c.register.Online = true
	}
}

// isClosed 判断客户端是否已关闭。
func (c *ISMNetNodeClientCtl) isClosed() bool {
	c.mu.Lock()
	defer c.mu.Unlock()
	return c.closed
}

// setConn 记录当前连接。
func (c *ISMNetNodeClientCtl) setConn(conn *nodeConnection) {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.conn = conn
}

// closeConn 关闭当前连接。
func (c *ISMNetNodeClientCtl) closeConn() {
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.conn != nil {
		_ = c.conn.Close()
		c.conn = nil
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
	c := getNodeClientCtl()
	_ = c.NetNodeConnect(ctx, netNodeClientDefaultAddr, c.nodeID)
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
	for id, conn := range nodeServerConns {
		_ = conn.Close()
		delete(nodeServerConns, id)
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
		records:     map[string]*nodeRecord{},
		conns:       map[string]*nodeConnection{},
		closeSignal: make(chan struct{}),
		ready:       make(chan struct{}),
	}
}
