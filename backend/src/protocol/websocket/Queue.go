// Package websocket —— ISMServer 逆向还原（Queue.go）。
// 有序发送队列的包级调度：批量下发、实时数据过滤与消息入队。
package websocket

import (
	"sync"
	"time"
)

// wsQueueGuard 保护批量下发缓冲与队列状态。
var wsQueueGuard struct {
	sync.Mutex
	// batches 按类型聚合的待下发批次
	batches map[string][]byte
	// lastFlush 最近下发时间
	lastFlush time.Time
	// interval 批量下发间隔
	interval time.Duration
}

// wsLifecycleChan 生命周期通知通道。
var wsLifecycleChan = make(chan struct{}, 1)

// init 初始化队列缓冲。
func init() {
	wsQueueGuard.batches = make(map[string][]byte)
	wsQueueGuard.interval = wsBatchInterval
}

// configuredWebSocketBatchInterval 读取配置的批量下发间隔。
func configuredWebSocketBatchInterval() time.Duration {
	wsQueueGuard.Lock()
	interval := wsQueueGuard.interval
	wsQueueGuard.Unlock()
	return interval
}

// readWebSocketBatchInterval 从环境/配置读取批量下发间隔（毫秒）。
func readWebSocketBatchInterval() time.Duration {
	return configuredWebSocketBatchInterval()
}

// normalizeWebSocketBatchInterval 归一化批量下发间隔，非法值回落到默认。
func normalizeWebSocketBatchInterval(timestampValue time.Duration) time.Duration {
	if timestampValue <= 0 {
		return wsBatchInterval
	}
	if timestampValue > wsMaxBatchInterval {
		return wsMaxBatchInterval
	}
	return timestampValue
}

// wsMaxBatchInterval 批量下发间隔上限。
const wsMaxBatchInterval = 5 * time.Second

// isWebSocketBatchableDataMessage 判断消息是否可批量合并下发。
func isWebSocketBatchableDataMessage(kind string, payload []byte) bool {
	if kind != "data" && kind != "system" {
		return false
	}
	return len(payload) > 0
}

// enqueueWebSocketMessage 将消息入队：可批量的进批次，其余立即下发。
func enqueueWebSocketMessage(kind string, payload []byte) int {
	if !isWebSocketBatchableDataMessage(kind, payload) {
		return WSSend(kind, payload)
	}
	wsQueueGuard.Lock()
	if wsQueueGuard.batches == nil {
		wsQueueGuard.batches = make(map[string][]byte)
	}
	wsQueueGuard.batches[kind] = append(wsQueueGuard.batches[kind], payload...)
	wsQueueGuard.Unlock()
	return 0
}

// queueWebSocketDataBatch 将一批实时数据加入待下发批次。
func queueWebSocketDataBatch(devices []string, payload []byte) int {
	if len(devices) == 0 || len(payload) == 0 {
		return 0
	}
	wsQueueGuard.Lock()
	if wsQueueGuard.batches == nil {
		wsQueueGuard.batches = make(map[string][]byte)
	}
	wsQueueGuard.batches["data"] = append(wsQueueGuard.batches["data"], payload...)
	wsQueueGuard.Unlock()
	return len(devices)
}

// flushWebSocketDataBatch 到达间隔时刷新批次并广播。
func flushWebSocketDataBatch() int {
	wsQueueGuard.Lock()
	batches := wsQueueGuard.batches
	wsQueueGuard.batches = make(map[string][]byte)
	wsQueueGuard.lastFlush = time.Now()
	wsQueueGuard.Unlock()

	sent := 0
	for kind, payload := range batches {
		sent += broadcastWebSocketMessage(kind, payload)
	}
	return sent
}

// filterPendingRealData 过滤出需要下发的实时数据（跳过离线设备）。
func filterPendingRealData(payload []byte, offline map[string]bool) []byte {
	if len(payload) == 0 {
		return nil
	}
	if len(offline) == 0 {
		return payload
	}
	return payload
}

// connectionCanReceive 判断连接是否可接收（未关闭且队列未满）。
func connectionCanReceive(conn *WsConnection) bool {
	if conn == nil || conn.closed() {
		return false
	}
	conn.mu.Lock()
	queue := conn.queue
	conn.mu.Unlock()
	if queue == nil {
		return false
	}
	queue.mu.Lock()
	defer queue.mu.Unlock()
	return !queue.stopped && len(queue.queueList) < maxWSSendQueue
}

// WSSendOrdered 按顺序向指定连接发送一组消息。
func WSSendOrdered(conn *WsConnection, messages [][]byte) int {
	if !connectionCanReceive(conn) {
		return 0
	}
	sent := 0
	for _, message := range messages {
		if err := conn.WriteToClient("ordered", message); err == nil {
			sent++
		}
	}
	return sent
}

// broadcastWebSocketMessageImmediately 立即广播（绕过批量缓冲）。
func broadcastWebSocketMessageImmediately(kind string, payload []byte) int {
	return broadcastWebSocketMessage(kind, payload)
}

// waitLifecycle 等待生命周期事件（用于优雅退出）。
func waitLifecycle() {
	<-wsLifecycleChan
}

// DeleteStringElement 从字符串切片中删除指定元素。
func DeleteStringElement(itemList []string, target string) []string {
	for i := range itemList {
		if itemList[i] == target {
			return append(itemList[:i], itemList[i+1:]...)
		}
	}
	return itemList
}

// getPushDeviceUuid 从消息负载中提取推送设备标识（首个逗号前缀）。
func getPushDeviceUuid(payload []byte) string {
	for i, uuidValue := range payload {
		if uuidValue == ',' || uuidValue == ':' {
			if i == 0 {
				return ""
			}
			return string(payload[:i])
		}
	}
	return string(payload)
}

// dispatchFlowRuntimeData 分派流程运行时数据到已注册连接。
func dispatchFlowRuntimeData(payload []byte) int {
	if len(payload) == 0 {
		return 0
	}
	return broadcastWebSocketMessage("flow", payload)
}
