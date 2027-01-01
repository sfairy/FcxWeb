// Package history —— 历史数据写入缓冲（有界环形队列）。
//
// 写入侧只入队（非阻塞），后台单协程分批消费落库；队列满时丢弃最旧记录并计数，
// 保证采集链路永不被历史库阻塞。环形队列复用固定槽位，消费后立即清空槽位引用，
// 避免高频写入下已丢弃/已消费记录滞留在底层数组中。
package history

import (
	"log"
	"sync"
	"time"
)

// HistoryDataRecord 历史数据记录（对应 devices_history_data_list 行）
type HistoryDataRecord struct {
	DataName         string    `json:"data_name"`
	DeviceUUID       string    `json:"device_uuid"`
	ProjectUUID      string    `json:"project_uuid"`
	DeviceName       string    `json:"device_name"`
	DataUUID         string    `json:"data_uuid"`
	ModelDataUUID    string    `json:"model_data_uuid"`
	RecordTime       time.Time `json:"record_time"`
	DataUnit         string    `json:"data_unit"`
	DataValue        string    `json:"data_value"`
	RecordInterval   int       `json:"record_interval"`
	RecordType       int       `json:"record_type"`
	RecordDataCharge string    `json:"record_data_charge"`
	DeliveryID       string    `json:"delivery_id"`
	RecordDataTimely string    `json:"record_data_timely"`
}

// TableName 返回表名
func (HistoryDataRecord) TableName() string { return "devices_history_data_list" }

const (
	// QueueCapacity 队列容量（有界，满则丢最旧）
	QueueCapacity = 8192
	// BatchSize 单批落库条数
	BatchSize = 512
	// FlushInterval 定时刷盘周期
	FlushInterval = time.Second
	// maxDrainRounds 单次唤醒最多连续消费批次数，避免持续高频写入饿死其他协程
	maxDrainRounds = 32
)

// ringQueue 固定容量环形队列；head 指向最旧记录，tail 指向下一个写入槽位。
type ringQueue struct {
	slots []*HistoryDataRecord
	head  int
	tail  int
	count int
}

func newRingQueue(capacity int) *ringQueue {
	if capacity <= 0 {
		capacity = QueueCapacity
	}
	return &ringQueue{slots: make([]*HistoryDataRecord, capacity)}
}

// push 写入一条记录；队列满时覆盖最旧记录并返回 true（表示丢弃了一条）。
func (queue *ringQueue) push(record *HistoryDataRecord) bool {
	dropped := false
	if queue.count == len(queue.slots) {
		// 覆盖最旧槽位并清空引用语义由调用方新值取代
		queue.slots[queue.head] = nil
		queue.head = (queue.head + 1) % len(queue.slots)
		queue.count--
		dropped = true
	}
	queue.slots[queue.tail] = record
	queue.tail = (queue.tail + 1) % len(queue.slots)
	queue.count++
	return dropped
}

// popBatch 按 FIFO 取最多 maxBatch 条记录；取出后清空槽位引用。
func (queue *ringQueue) popBatch(maxBatch int) []*HistoryDataRecord {
	if maxBatch <= 0 {
		maxBatch = BatchSize
	}
	if maxBatch > queue.count {
		maxBatch = queue.count
	}
	if maxBatch == 0 {
		return nil
	}
	batch := make([]*HistoryDataRecord, 0, maxBatch)
	for i := 0; i < maxBatch; i++ {
		record := queue.slots[queue.head]
		queue.slots[queue.head] = nil
		queue.head = (queue.head + 1) % len(queue.slots)
		queue.count--
		if record != nil {
			batch = append(batch, record)
		}
	}
	return batch
}

// Buffer 历史写入缓冲：环形队列 + 单后台刷盘协程。
type Buffer struct {
	mu       sync.Mutex
	ring     *ringQueue
	dropped  uint64
	ready    chan struct{}
	stop     chan struct{}
	stopOnce sync.Once
	started  bool
}

// NewBuffer 创建指定容量的历史缓冲。
func NewBuffer(capacity int) *Buffer {
	return &Buffer{ring: newRingQueue(capacity)}
}

// Start 启动后台刷盘协程（幂等）。
func (buffer *Buffer) Start(interval time.Duration) {
	buffer.mu.Lock()
	if buffer.started {
		buffer.mu.Unlock()
		return
	}
	buffer.started = true
	if interval <= 0 {
		interval = FlushInterval
	}
	buffer.ready = make(chan struct{}, 1)
	buffer.stop = make(chan struct{})
	stopCh := buffer.stop
	buffer.mu.Unlock()
	go buffer.run(interval, stopCh)
}

func (buffer *Buffer) run(interval time.Duration, stopCh <-chan struct{}) {
	ticker := time.NewTicker(interval)
	defer ticker.Stop()
	for {
		select {
		case <-stopCh:
			return
		case <-buffer.readySignal():
			buffer.drain()
		case <-ticker.C:
			buffer.drain()
		}
	}
}

func (buffer *Buffer) readySignal() <-chan struct{} {
	buffer.mu.Lock()
	ready := buffer.ready
	buffer.mu.Unlock()
	if ready == nil {
		// 未启动时返回永不触发的通道，避免忙等
		return nil
	}
	return ready
}

// Enqueue 入队一条完整历史记录（nil 忽略）。
func (buffer *Buffer) Enqueue(record *HistoryDataRecord) {
	if record == nil {
		return
	}
	buffer.mu.Lock()
	if buffer.ring.push(record) {
		buffer.dropped++
	}
	ready := buffer.ready
	buffer.mu.Unlock()
	signalReady(ready)
}

// Write 写入一条只带设备/点/值的精简历史记录。
func (buffer *Buffer) Write(deviceUUID, pointUUID, textContent string, ts int64) {
	buffer.Enqueue(&HistoryDataRecord{
		DataUUID:   pointUUID,
		DeviceUUID: deviceUUID,
		DataValue:  textContent,
		RecordTime: time.Unix(0, ts),
	})
}

// Ready 是否有待落库记录。
func (buffer *Buffer) Ready() bool {
	buffer.mu.Lock()
	defer buffer.mu.Unlock()
	return buffer.ring.count > 0
}

// Len 返回当前积压条数。
func (buffer *Buffer) Len() int {
	buffer.mu.Lock()
	defer buffer.mu.Unlock()
	return buffer.ring.count
}

// Dropped 返回因队列满被丢弃的记录数。
func (buffer *Buffer) Dropped() uint64 {
	buffer.mu.Lock()
	defer buffer.mu.Unlock()
	return buffer.dropped
}

// TakeBatch 取出最多 maxBatch 条积压记录（FIFO）。
func (buffer *Buffer) TakeBatch(maxBatch int) []*HistoryDataRecord {
	buffer.mu.Lock()
	defer buffer.mu.Unlock()
	return buffer.ring.popBatch(maxBatch)
}

// Flush 立即刷盘：按批取出全部积压记录交给 sink。
func (buffer *Buffer) Flush() {
	for {
		batch := buffer.TakeBatch(BatchSize)
		if len(batch) == 0 {
			return
		}
		if err := FinishBatch(batch); err != nil {
			log.Printf("[common] 历史落库失败 %d 条: %v", len(batch), err)
		}
		if len(batch) < BatchSize {
			return
		}
	}
}

// drain 后台分批消费队列（单次唤醒最多消费 maxDrainRounds 批）。
func (buffer *Buffer) drain() {
	for round := 0; round < maxDrainRounds; round++ {
		batch := buffer.TakeBatch(BatchSize)
		if len(batch) == 0 {
			return
		}
		if err := FinishBatch(batch); err != nil {
			log.Printf("[common] 历史落库失败 %d 条: %v", len(batch), err)
		}
		if len(batch) < BatchSize {
			return
		}
	}
	// 仍可能积压，主动唤醒下一轮继续消费
	buffer.mu.Lock()
	ready := buffer.ready
	buffer.mu.Unlock()
	signalReady(ready)
}

// Stop 停止后台刷盘协程（幂等）。
func (buffer *Buffer) Stop() {
	buffer.stopOnce.Do(func() {
		buffer.mu.Lock()
		stopCh := buffer.stop
		buffer.mu.Unlock()
		if stopCh != nil {
			close(stopCh)
		}
	})
}

func signalReady(ready chan struct{}) {
	if ready == nil {
		return
	}
	select {
	case ready <- struct{}{}:
	default:
	}
}

// 默认全局缓冲（保持既有包级 API 语义）。
var defaultBuffer = NewBuffer(QueueCapacity)

// InitDefault 初始化默认缓冲（幂等）。
func InitDefault() { defaultBuffer.Start(FlushInterval) }

// StopDefault 停止默认缓冲。
func StopDefault() { defaultBuffer.Stop() }

// DefaultWrite 向默认缓冲写入精简记录。
func DefaultWrite(deviceUUID, pointUUID, textContent string, ts int64) {
	defaultBuffer.Write(deviceUUID, pointUUID, textContent, ts)
}

// DefaultEnqueue 向默认缓冲写入完整记录。
func DefaultEnqueue(record *HistoryDataRecord) { defaultBuffer.Enqueue(record) }

// DefaultReady 默认缓冲是否有待落库记录。
func DefaultReady() bool { return defaultBuffer.Ready() }

// DefaultFlush 立即刷盘默认缓冲。
func DefaultFlush() { defaultBuffer.Flush() }

// DefaultTakeBatch 从默认缓冲取出一批记录。
func DefaultTakeBatch(maxBatch int) []*HistoryDataRecord {
	return defaultBuffer.TakeBatch(maxBatch)
}

// DefaultDropped 默认缓冲丢弃计数。
func DefaultDropped() uint64 { return defaultBuffer.Dropped() }

// DefaultLen 默认缓冲积压条数。
func DefaultLen() int { return defaultBuffer.Len() }
