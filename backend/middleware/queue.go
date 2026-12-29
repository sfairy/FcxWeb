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
	q := &Queue{
		items:    make([]interface{}, 0, cap),
		capacity: cap,
	}
	q.cond = sync.NewCond(&q.mu)
	return q
}

// QueuePush 入队；队列满时阻塞等待（deferwrap1 为原始实现的加锁/通知闭包）。
func (q *Queue) QueuePush(item interface{}) {
	q.mu.Lock()
	defer q.mu.Unlock()
	for len(q.items) >= q.capacity {
		q.cond.Wait()
	}
	q.items = append(q.items, item)
	q.cond.Signal()
}

// QueuePull 出队；队列空时阻塞等待（deferwrap1 为原始实现的加锁/通知闭包）。
func (q *Queue) QueuePull() interface{} {
	q.mu.Lock()
	defer q.mu.Unlock()
	for len(q.items) == 0 {
		q.cond.Wait()
	}
	item := q.items[0]
	q.items = q.items[1:]
	q.cond.Signal()
	return item
}
