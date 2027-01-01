package websocket

// hasRealtimeDataConsumers 判断是否存在实时数据消费连接。
func hasRealtimeDataConsumers() bool {
	if !hasWebSocketConnections() {
		return false
	}
	queue := wsPthreadChannel("data")
	queue.mu.Lock()
	pending := len(queue.queueList)
	queue.mu.Unlock()
	return pending > 0 || hasWebSocketConnections()
}

// HasAnyRealtimeConsumers 判断是否存在任意实时消费端（WebSocket 或推送队列）。
func HasAnyRealtimeConsumers() bool {
	if hasRealtimeDataConsumers() {
		return true
	}
	for _, kind := range []string{"alarm", "system", "node", "gb28181", "gb28181ptz"} {
		queue := wsPthreadChannel(kind)
		queue.mu.Lock()
		pending := len(queue.queueList)
		queue.mu.Unlock()
		if pending > 0 {
			return true
		}
	}
	return false
}

// prepareWebSocketMessageForConnection 为指定连接准备待发送消息副本。
func prepareWebSocketMessageForConnection(conn *WsConnection, payload []byte) []byte {
	if conn == nil || len(payload) == 0 {
		return nil
	}
	out := make([]byte, len(payload))
	copy(out, payload)
	return out
}
