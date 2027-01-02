// Package websocket —— FcxWeb 逆向还原（pthRead.go）。
// 各推送通道的发送线程：数据、告警、系统数据、节点数据与 GB28181 位置。
package websocket

import (
	"sync"
	"time"
)

// wsPthreadQueue 一个推送通道的待发队列。
type wsPthreadQueue struct {
	// items 待发消息
	queueList [][]byte
	// mu 队列锁
	mu sync.Mutex
}

// push 入队一条消息，超过容量丢弃最旧。
func (queue *wsPthreadQueue) push(payload []byte) {
	queue.mu.Lock()
	defer queue.mu.Unlock()
	if len(queue.queueList) >= maxWSSendQueue {
		queue.queueList = queue.queueList[1:]
	}
	queue.queueList = append(queue.queueList, payload)
}

// drain 取出全部待发消息。
func (queue *wsPthreadQueue) drain() [][]byte {
	queue.mu.Lock()
	defer queue.mu.Unlock()
	if len(queue.queueList) == 0 {
		return nil
	}
	out := queue.queueList
	queue.queueList = nil
	return out
}

// wsPthreadGuard 保护各推送通道。
var wsPthreadGuard = struct {
	sync.Mutex
	channels map[string]*wsPthreadQueue
}{channels: make(map[string]*wsPthreadQueue)}

// init 初始化各推送通道。
func init() {
	for _, kind := range []string{"data", "alarm", "system", "node", "gb28181", "gb28181ptz"} {
		wsPthreadGuard.channels[kind] = &wsPthreadQueue{}
	}
}

// wsPthreadChannel 取一个推送通道。
func wsPthreadChannel(kind string) *wsPthreadQueue {
	wsPthreadGuard.Lock()
	defer wsPthreadGuard.Unlock()
	queue := wsPthreadGuard.channels[kind]
	if queue == nil {
		queue = &wsPthreadQueue{}
		wsPthreadGuard.channels[kind] = queue
	}
	return queue
}

// wsPthreadSend 通道发送：批量出队并广播。
func wsPthreadSend(kind string) int {
	messages := wsPthreadChannel(kind).drain()
	sent := 0
	for _, message := range messages {
		sent += broadcastWebSocketMessage(kind, message)
	}
	return sent
}

// wsQueueLifecycle 管理推送线程的可重入启停。
var wsQueueLifecycle = struct {
	sync.Mutex
	running map[string]bool
	stopCh  chan struct{}
	stopped bool
	wg      sync.WaitGroup
}{running: map[string]bool{}}

func startWsPthread(kind string) {
	wsQueueLifecycle.Lock()
	if wsQueueLifecycle.running == nil {
		wsQueueLifecycle.running = map[string]bool{}
	}
	if wsQueueLifecycle.running[kind] {
		wsQueueLifecycle.Unlock()
		return
	}
	if wsQueueLifecycle.stopCh == nil || wsQueueLifecycle.stopped {
		wsQueueLifecycle.stopCh = make(chan struct{})
		wsQueueLifecycle.stopped = false
	}
	stop := wsQueueLifecycle.stopCh
	wsQueueLifecycle.running[kind] = true
	wsQueueLifecycle.wg.Add(1)
	wsQueueLifecycle.Unlock()
	go func() {
		defer func() {
			wsQueueLifecycle.wg.Done()
			wsQueueLifecycle.Lock()
			delete(wsQueueLifecycle.running, kind)
			wsQueueLifecycle.Unlock()
		}()
		runWsPthread(kind, stop)
	}()
}

// StopWebSocketQueues 停止全部 WebSocket 推送队列线程并等待退出。
func StopWebSocketQueues() {
	wsQueueLifecycle.Lock()
	if wsQueueLifecycle.stopCh != nil && !wsQueueLifecycle.stopped {
		close(wsQueueLifecycle.stopCh)
		wsQueueLifecycle.stopped = true
	}
	wsQueueLifecycle.Unlock()
	wsQueueLifecycle.wg.Wait()
}

// PthreadSendDataQueue 启动实时数据推送线程。
func PthreadSendDataQueue() {
	startWsPthread("data")
}

// PthreadSendAlarmQueue 启动告警推送线程。
func PthreadSendAlarmQueue() {
	startWsPthread("alarm")
}

// PthreadSendSystemDataQueue 启动系统数据推送线程。
func PthreadSendSystemDataQueue() {
	startWsPthread("system")
}

// PthreadSendNodeDataQueue 启动节点数据推送线程。
func PthreadSendNodeDataQueue() {
	startWsPthread("node")
}

// PthreadSendGB28181PositionQueue 启动 GB28181 位置推送线程。
func PthreadSendGB28181PositionQueue() {
	startWsPthread("gb28181")
}

// PthreadSendGB28181PTZPositionQueue 启动 GB28181 云台位置推送线程。
func PthreadSendGB28181PTZPositionQueue() {
	startWsPthread("gb28181ptz")
}

// runWsPthread 通道推送循环。
func runWsPthread(kind string, stop <-chan struct{}) {
	ticker := time.NewTicker(wsBatchInterval)
	defer ticker.Stop()
	for {
		select {
		case <-stop:
			return
		case <-ticker.C:
			if !hasWebSocketConnections() {
				continue
			}
			wsPthreadSend(kind)
		}
	}
}

// newWebSocketUpgrader 新建握手升级器。
func newWebSocketUpgrader(subprotocols []string, readBufferSize int) wsUpgrader {
	if readBufferSize <= 0 {
		readBufferSize = 4096
	}
	return wsUpgrader{subprotocols: subprotocols, readBufferSize: readBufferSize, handshakeTimeout: wsWriteTimeout}
}
