// Package websocket —— FcxWeb 逆向还原（Entry.go）。
// 包级入口：服务端启动、消息发送与 SSE 推送。
package websocket

import (
	"bufio"
	"net"
	"net/http"
	"strings"
	"sync"
	"time"
)

// wsDefaultAddr 默认监听地址。
const wsDefaultAddr = ":8080"

// wsBatchInterval 实时数据批量下发间隔。
const wsBatchInterval = 200 * time.Millisecond

// wsServerSingleton 服务端单例。
var wsServerSingleton = struct {
	sync.Once
	server *WsServer
}{}

var (
	wsHTTPServerMu sync.Mutex
	wsHTTPServer   *http.Server
	wsHTTPDone     chan struct{}
	wsHTTPRunning  bool
)

// NewWsServer 新建 WebSocket 服务端。
func NewWsServer() *WsServer {
	return &WsServer{addr: wsDefaultAddr, conns: make(map[string]*WsConnection)}
}

// RunWebSocketServer 启动 WebSocket 服务端（HTTP 升级入口，可重入）。
func RunWebSocketServer(addr string) {
	if addr == "" {
		addr = wsDefaultAddr
	}
	wsServerSingleton.Once.Do(func() {
		wsServerSingleton.server = NewWsServer()
	})
	wsHTTPServerMu.Lock()
	if wsHTTPRunning {
		wsHTTPServerMu.Unlock()
		return
	}
	wsHTTPRunning = true
	done := make(chan struct{})
	wsHTTPDone = done
	server := &http.Server{
		Addr:    addr,
		Handler: wsServerSingleton.server,
	}
	wsHTTPServer = server
	wsHTTPServerMu.Unlock()
	defer func() {
		wsHTTPServerMu.Lock()
		if wsHTTPDone == done {
			wsHTTPDone = nil
		}
		wsHTTPRunning = false
		wsHTTPServer = nil
		wsHTTPServerMu.Unlock()
		close(done)
	}()
	_ = server.ListenAndServe()
}

// StopWebSocketServer 停止 WebSocket 监听并断开现有连接（等待监听协程退出）。
func StopWebSocketServer() {
	wsHTTPServerMu.Lock()
	server := wsHTTPServer
	done := wsHTTPDone
	wsHTTPServerMu.Unlock()
	if server != nil {
		_ = server.Close()
	}
	if wsServerSingleton.server != nil {
		wsServerSingleton.server.mu.Lock()
		conns := make([]*WsConnection, 0, len(wsServerSingleton.server.conns))
		for _, conn := range wsServerSingleton.server.conns {
			conns = append(conns, conn)
		}
		wsServerSingleton.server.conns = make(map[string]*WsConnection)
		wsServerSingleton.server.mu.Unlock()
		for _, conn := range conns {
			if conn != nil {
				_ = conn.Close()
			}
		}
	}
	if done != nil {
		<-done
	}
}

// WSSend 向所有连接按类型发送消息。
func WSSend(kind string, payload []byte) int {
	return broadcastWebSocketMessage(kind, payload)
}

// WSSendAlarmOrOther 发送告警或其它类型消息。
func WSSendAlarmOrOther(alarm bool, payload []byte) int {
	kind := "other"
	if alarm {
		kind = "alarm"
	}
	return broadcastWebSocketMessage(kind, payload)
}

// WSSendFcxWebNode 向 FcxWeb 节点转发消息。
func WSSendFcxWebNode(payload []byte) int {
	return broadcastWebSocketMessage("node", payload)
}

// SendToFcxWebNode 通过 TCP 向 FcxWeb 节点发送一行数据。
func SendToFcxWebNode(addr string, payload []byte) error {
	if addr == "" || len(payload) == 0 {
		return errWSBadHandshake
	}
	conn, err := net.DialTimeout("tcp", addr, wsWriteTimeout)
	if err != nil {
		return err
	}
	defer func() {
		_ = conn.Close()
	}()
	_ = conn.SetWriteDeadline(time.Now().Add(wsWriteTimeout))
	_, err = conn.Write(payload)
	return err
}

// pushSSEMessage 以 Server-Sent Events 形式推送一条消息。
func pushSSEMessage(currentWriter http.ResponseWriter, event string, payloadText string) {
	header := currentWriter.Header()
	header.Set("Content-Type", "text/event-stream")
	header.Set("Cache-Control", "no-cache")
	header.Set("Connection", "keep-alive")
	writer := bufio.NewWriter(currentWriter)
	if event != "" {
		_, _ = writer.WriteString("event: " + event + "\n")
	}
	for _, line := range strings.Split(payloadText, "\n") {
		_, _ = writer.WriteString("data: " + line + "\n")
	}
	_, _ = writer.WriteString("\n")
	_ = writer.Flush()
	if flusher, ok := currentWriter.(http.Flusher); ok {
		flusher.Flush()
	}
}

// devicePermissionAllowed 判断设备是否允许下发。
func devicePermissionAllowed(uuid string, allowed []string) bool {
	if uuid == "" {
		return false
	}
	if len(allowed) == 0 {
		return true
	}
	for _, allowedItem := range allowed {
		if allowedItem == uuid {
			return true
		}
	}
	return false
}
