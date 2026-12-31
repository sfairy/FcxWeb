// Package middleware —— 内存异步队列（供历史数据/静态数据削峰使用）。
// 逆向还原依据：analysis/symbols.json（Queue、NewQueue、QueuePush(.deferwrap1)、
// QueuePull(.deferwrap1)）。
package middleware

import (
	"sync"
)

// Queue 简单容量受限的先进先出队列。
type Queue struct {
	mu       sync.Mutex
	cond     *sync.Cond
	items    []interface{}
	capacity int
}

// NewQueue 创建容量为 cap 的队列。
func NewQueue(cap int) *Queue {
	if cap <= 0 {
		cap = 1024
	}
	queue := &Queue{
		items:    make([]interface{}, 0, cap),
		capacity: cap,
	}
	queue.cond = sync.NewCond(&queue.mu)
	return queue
}

// QueuePush 入队；队列满时阻塞等待（deferwrap1 为原始实现的加锁/通知闭包）。
func (queue *Queue) QueuePush(item interface{}) {
	queue.mu.Lock()
	defer queue.mu.Unlock()
	for len(queue.items) >= queue.capacity {
		queue.cond.Wait()
	}
	queue.items = append(queue.items, item)
	queue.cond.Signal()
}

// QueuePull 出队；队列空时阻塞等待（deferwrap1 为原始实现的加锁/通知闭包）。
func (queue *Queue) QueuePull() interface{} {
	queue.mu.Lock()
	defer queue.mu.Unlock()
	for len(queue.items) == 0 {
		queue.cond.Wait()
	}
	item := queue.items[0]
	queue.items = queue.items[1:]
	queue.cond.Signal()
	return item
}

// QueueLength 返回队列当前积压数量。
func (queue *Queue) QueueLength() int {
	if queue == nil {
		return 0
	}
	queue.mu.Lock()
	defer queue.mu.Unlock()
	return len(queue.items)
}
