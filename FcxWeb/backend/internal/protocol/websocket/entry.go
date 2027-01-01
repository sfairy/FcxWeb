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

// NewWsServer 新建 WebSocket 服务端。
func NewWsServer() *WsServer {
	return &WsServer{addr: wsDefaultAddr, conns: make(map[string]*WsConnection)}
}

// RunWebSocketServer 启动 WebSocket 服务端（HTTP 升级入口）。
func RunWebSocketServer(addr string) {
	if addr == "" {
		addr = wsDefaultAddr
	}
	wsServerSingleton.Once.Do(func() {
		wsServerSingleton.server = NewWsServer()
	})
	server := &http.Server{
		Addr:    addr,
		Handler: wsServerSingleton.server,
	}
	_ = server.ListenAndServe()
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
