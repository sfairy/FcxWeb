// Package SSE —— 全量推送与分组存在性检查补齐。
package sse

import "encoding/json"

// HasGroupClients 判断分组内是否存在在线连接。
func (connManager *ConnManager) HasGroupClients(group string) bool {
	if connManager == nil {
		return false
	}
	connManager.mu.RLock()
	defer connManager.mu.RUnlock()
	for _, client := range connManager.clients {
		if client != nil && client.Group == group {
			return true
		}
	}
	return false
}

// HasAnyGroupClients 判断给定分组集合中是否存在任意在线连接。
func (connManager *ConnManager) HasAnyGroupClients(groups []string) bool {
	if connManager == nil || len(groups) == 0 {
		return false
	}
	wanted := make(map[string]bool, len(groups))
	for _, group := range groups {
		if group != "" {
			wanted[group] = true
		}
	}
	if len(wanted) == 0 {
		return false
	}
	connManager.mu.RLock()
	defer connManager.mu.RUnlock()
	for _, client := range connManager.clients {
		if client != nil && wanted[client.Group] {
			return true
		}
	}
	return false
}

// PushToUser 向指定用户推送原始事件载荷。
func (connManager *ConnManager) PushToUser(userID string, payloadBuffer []byte) {
	if connManager == nil || userID == "" {
		return
	}
	connManager.mu.RLock()
	client := connManager.clients[userID]
	connManager.mu.RUnlock()
	if client != nil {
		connManager.pushToClient(client, payloadBuffer)
	}
}

// PushToAll 向全部在线连接广播 JSON 载荷（按 batchSize 分批并发下发）。
func (connManager *ConnManager) PushToAll(payload any, batchSize int) {
	connManager.PushToAllWithFilter(payload, batchSize, nil)
}

// PushToAllWithFilter 向全部在线连接广播 JSON 载荷，filter 返回 true 才下发。
func (connManager *ConnManager) PushToAllWithFilter(payload any, batchSize int, filter func(*SSEClient) bool) {
	if connManager == nil {
		return
	}
	encoded, err := json.Marshal(payload)
	if err != nil {
		return
	}
	if batchSize <= 0 {
		batchSize = 32
	}
	connManager.mu.RLock()
	targets := make([]*SSEClient, 0, len(connManager.clients))
	for _, client := range connManager.clients {
		if client == nil {
			continue
		}
		if filter != nil && !filter(client) {
			continue
		}
		targets = append(targets, client)
	}
	connManager.mu.RUnlock()
	for start := 0; start < len(targets); start += batchSize {
		end := start + batchSize
		if end > len(targets) {
			end = len(targets)
		}
		batch := targets[start:end]
		done := make(chan struct{}, len(batch))
		for _, client := range batch {
			go func(target *SSEClient) {
				defer func() {
					_ = recover()
					done <- struct{}{}
				}()
				connManager.pushToClient(target, encoded)
			}(client)
		}
		for range batch {
			<-done
		}
	}
}
