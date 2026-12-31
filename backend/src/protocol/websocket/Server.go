// Package websocket —— ISMServer 逆向还原（Server.go）。
// 服务端连接注册表与包级入口。
package websocket

import (
	"net"
	"sync"
	"sync/atomic"
	"time"
)

// wsConnSeq 连接标识序号发生器。
var wsConnSeq uint64

// wsConnections 活跃连接表。
var wsConnections = struct {
	sync.RWMutex
	queueList map[string]*WsConnection
}{queueList: make(map[string]*WsConnection)}

// NewWsConnection 由底层连接构造 WebSocket 连接对象。
func NewWsConnection(conn net.Conn) *WsConnection {
	seq := atomic.AddUint64(&wsConnSeq, 1)
	wsConn := &WsConnection{
		conn:     conn,
		recordID: itoaWS(seq),
		queue:    newOrderedWSSendQueue(),
	}
	go wsConn.queue.run(func(payload []byte) error {
		if conn == nil {
			return errWSClosed
		}
		_ = conn.SetWriteDeadline(writeDeadline())
		_, err := conn.Write(encodeWSFrame(wsOpText, payload))
		return err
	})
	return wsConn
}

// addWebSocketConnection 登记一个活跃连接。
func addWebSocketConnection(conn *WsConnection) {
	if conn == nil {
		return
	}
	wsConnections.Lock()
	defer wsConnections.Unlock()
	if wsConnections.queueList == nil {
		wsConnections.queueList = make(map[string]*WsConnection)
	}
	wsConnections.queueList[conn.recordID] = conn
}

// removeWebSocketConnection 移除一个连接。
func removeWebSocketConnection(recordID string) {
	wsConnections.Lock()
	defer wsConnections.Unlock()
	delete(wsConnections.queueList, recordID)
}

// hasWebSocketConnections 是否存在活跃连接。
func hasWebSocketConnections() bool {
	wsConnections.RLock()
	defer wsConnections.RUnlock()
	return len(wsConnections.queueList) > 0
}

// broadcastWebSocketMessage 向所有活跃连接广播一条消息。
func broadcastWebSocketMessage(kind string, payload []byte) int {
	wsConnections.RLock()
	conns := make([]*WsConnection, 0, len(wsConnections.queueList))
	for _, conn := range wsConnections.queueList {
		conns = append(conns, conn)
	}
	wsConnections.RUnlock()

	sent := 0
	for _, conn := range conns {
		if err := conn.WriteToClient(kind, payload); err == nil {
			sent++
		}
	}
	return sent
}

// itoaWS 十进制整数字符串。
func itoaWS(count uint64) string {
	if count == 0 {
		return "0"
	}
	var payloadBuffer [20]byte
	i := len(payloadBuffer)
	for count > 0 {
		i--
		payloadBuffer[i] = byte('0' + count%10)
		count /= 10
	}
	return string(payloadBuffer[i:])
}

// writeDeadline 写超时截止时间。
func writeDeadline() time.Time {
	return time.Now().Add(wsWriteTimeout)
}
