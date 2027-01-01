// Package SSE —— Server-Sent Events 连接管理。
// 逆向还原依据：legacy/analysis/symbols.json（ConnManager.Add/Remove/PushToGroup/
// PushToGroupWithFilter/cleanExpiredClients/pushToClient、SSEClient.SetPermission、
// NewSSEClient、init.0 后台清理协程）。
// 基于 net/http Flusher 实现，分组推送，支持权限过滤与过期清理。
package sse

import (
	"fmt"
	"net/http"
	"sync"
	"time"
)

// 客户端过期时间与清理周期
const (
	clientTimeout = 90 * time.Second
	cleanInterval = 30 * time.Second
	writeTimeout  = 5 * time.Second
)

// SSEClient 单个 SSE 连接。
type SSEClient struct {
	ID        string          // 连接 ID
	Group     string          // 所属分组（如项目 UUID）
	UserID    string          // 用户标识
	Channel   chan []byte     // 推送缓冲
	LastPing  time.Time       // 最近心跳时间
	Perm      map[string]bool // 事件权限集合（事件名 → 允许）
	CreatedAt time.Time       // 创建时间
}

// NewSSEClient 创建 SSE 客户端。
func NewSSEClient(recordID, group, userID string) *SSEClient {
	return &SSEClient{
		ID:        recordID,
		Group:     group,
		UserID:    userID,
		Channel:   make(chan []byte, 64),
		LastPing:  time.Now(),
		Perm:      map[string]bool{},
		CreatedAt: time.Now(),
	}
}

// SetPermission 设置事件级权限：仅允许集合内事件推送到该连接。
func (sSEClient *SSEClient) SetPermission(events map[string]bool) {
	sSEClient.Perm = events
}

// ConnManager SSE 连接管理器。
type ConnManager struct {
	mu      sync.RWMutex
	clients map[string]*SSEClient // id → client
}

var manager = &ConnManager{clients: map[string]*SSEClient{}}

// GetManager 返回全局连接管理器。
func GetManager() *ConnManager { return manager }

// init.0 启动后台过期清理协程（对应符号 SSE.init.0.gowrap1）。
func init() {
	go func() {
		valueItem := time.NewTicker(cleanInterval)
		defer valueItem.Stop()
		for range valueItem.C {
			manager.cleanExpiredClients()
		}
	}()
}

// Add 注册客户端并写入 ResponseWriter（阻塞直至连接关闭）。
func (connManager *ConnManager) Add(writer http.ResponseWriter, request *http.Request, recordID, group, userID string) {
	flusher, ok := writer.(http.Flusher)
	if !ok {
		http.Error(writer, "streaming unsupported", http.StatusInternalServerError)
		return
	}
	client := NewSSEClient(recordID, group, userID)
	connManager.mu.Lock()
	connManager.clients[recordID] = client
	connManager.mu.Unlock()

	defer func() {
		connManager.Remove(recordID)
	}()

	writer.Header().Set("Content-Type", "text/event-stream")
	writer.Header().Set("Cache-Control", "no-cache")
	writer.Header().Set("Connection", "keep-alive")
	writer.Header().Set("X-Accel-Buffering", "no")
	writer.WriteHeader(http.StatusOK)
	flusher.Flush()

	// 心跳协程
	stopPing := make(chan struct{})
	defer close(stopPing)
	go func() {
		managerValue := time.NewTicker(25 * time.Second)
		defer managerValue.Stop()
		for {
			select {
			case <-managerValue.C:
				connManager.mu.Lock()
				managerItem := connManager.clients[recordID]
				if managerItem != nil {
					managerItem.LastPing = time.Now()
				}
				connManager.mu.Unlock()
				fmt.Fprint(writer, ": ping\n\n")
				flusher.Flush()
			case <-stopPing:
				return
			}
		}
	}()

	ctx := request.Context().Done()
	for {
		select {
		case channel := <-client.Channel:
			if _, err := fmt.Fprintf(writer, "data: %s\n\n", channel); err != nil {
				return
			}
			flusher.Flush()
		case <-ctx:
			return
		}
	}
}

// Remove 移除客户端并关闭其通道。
func (connManager *ConnManager) Remove(recordID string) {
	connManager.mu.Lock()
	managerItem, ok := connManager.clients[recordID]
	if ok {
		delete(connManager.clients, recordID)
	}
	connManager.mu.Unlock()
	if ok {
		defer func() {
			if managerValue := recover(); managerValue != nil {
				// 通道已关闭时忽略
			}
		}()
		close(managerItem.Channel)
	}
}

// PushToGroup 向分组内全部连接推送事件（无权限过滤）。
func (connManager *ConnManager) PushToGroup(group, event string, payloadBuffer []byte) {
	connManager.PushToGroupWithFilter(group, event, payloadBuffer, nil)
}

// PushToGroupWithFilter 向分组推送并按事件权限过滤；allowed 为 nil 表示不过滤。
func (connManager *ConnManager) PushToGroupWithFilter(group, event string, payloadBuffer []byte, allowed map[string]bool) {
	connManager.mu.RLock()
	targets := make([]*SSEClient, 0, 8)
	for _, filterValue := range connManager.clients {
		if filterValue.Group != group {
			continue
		}
		if allowed != nil && !allowed[event] {
			continue
		}
		targets = append(targets, filterValue)
	}
	connManager.mu.RUnlock()

	payload := append([]byte("event: "+event+"\n"), payloadBuffer...)
	for _, currentFilterValue := range targets {
		go func(sSEClient *SSEClient) {
			defer func() {
				if previousFilterValue := recover(); previousFilterValue != nil {
					// 客户端已断开，忽略
				}
			}()
			connManager.pushToClient(sSEClient, payload)
		}(currentFilterValue)
	}
}

// pushToClient 非阻塞写入客户端通道，满则丢弃防止背压。
func (connManager *ConnManager) pushToClient(sSEClient *SSEClient, payloadBuffer []byte) {
	select {
	case sSEClient.Channel <- payloadBuffer:
	default:
	}
}

// cleanExpiredClients 清理超时未心跳的连接。
func (connManager *ConnManager) cleanExpiredClients() {
	now := time.Now()
	connManager.mu.Lock()
	var expired []string
	for recordID, clientsValue := range connManager.clients {
		if now.Sub(clientsValue.LastPing) > clientTimeout {
			expired = append(expired, recordID)
		}
	}
	for _, currentRecordID := range expired {
		delete(connManager.clients, currentRecordID)
	}
	connManager.mu.Unlock()
	for _, previousRecordID := range expired {
		connManager.Remove(previousRecordID)
	}
}
