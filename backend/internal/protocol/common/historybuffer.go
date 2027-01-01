// Package common —— 历史数据写入缓冲。
//
// 逆向还原依据：
//   - legacy/analysis/symbols.json：HistoryDataWrite / HistoryDataFlush / HistoryDataReady /
//     takeHistoryDataBatch / finishHistoryDataBatch / flushHistoryDataBuffer /
//     initHistoryDataBuffer / runQueuedHistoryDataFlush / signalHistoryDataReady /
//     encodeHistoryRecordJSON / releaseHistoryJSONEncoder 等符号；
//   - legacy/analysis/schema.sql devices_history_data_list 表列（落库目标）；
//   - conf/historyData.conf（HistoryRecordDbType 路由）。
//
// 语义：写入侧只入队（非阻塞、有界），后台协程批量消费落库；
// 队列满时丢弃最旧记录并计数，保证采集链路永不被历史库阻塞。
package common

import (
	"encoding/json"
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
	historyQueueCap      = 8192        // 队列容量（有界，满则丢最旧）
	historyBatchSize     = 512         // 单批落库条数
	historyFlushInterval = time.Second // 定时刷盘周期
)

var (
	histBufMu       sync.Mutex
	histBufQueue    = make([]*HistoryDataRecord, 0, historyQueueCap)
	histBufDropped  uint64
	histBufReady    chan struct{}
	histBufStop     chan struct{}
	histBufStopOnce sync.Once
	histBufStarted  bool
)

// initHistoryDataBuffer 初始化历史缓冲与后台刷盘协程（幂等）
func initHistoryDataBuffer() {
	histBufMu.Lock()
	defer histBufMu.Unlock()
	if histBufStarted {
		return
	}
	histBufStarted = true
	histBufReady = make(chan struct{}, 1)
	histBufStop = make(chan struct{})
	go runQueuedHistoryDataFlush()
}

// HistoryDataWrite 写入一条历史记录：仅入队，非阻塞。
// 队列满时丢弃最旧记录（采集优先于历史完整性）。
func HistoryDataWrite(deviceUUID, pointUUID, textValue string, ts int64) {
	rec := &HistoryDataRecord{
		DataUUID:   pointUUID,
		DeviceUUID: deviceUUID,
		DataValue:  textValue,
		RecordTime: time.Unix(0, ts),
	}
	histBufMu.Lock()
	defer histBufMu.Unlock()
	if len(histBufQueue) >= historyQueueCap {
		histBufQueue = histBufQueue[1:]
		histBufDropped++
	}
	histBufQueue = append(histBufQueue, rec)
	signalHistoryDataReady()
}

// EnqueueHistoryRecord 入队一条完整历史记录（带设备名/单位等元信息）
func EnqueueHistoryRecord(rec *HistoryDataRecord) {
	if rec == nil {
		return
	}
	histBufMu.Lock()
	defer histBufMu.Unlock()
	if len(histBufQueue) >= historyQueueCap {
		histBufQueue = histBufQueue[1:]
		histBufDropped++
	}
	histBufQueue = append(histBufQueue, rec)
	signalHistoryDataReady()
}

// HistoryDataReady 是否有待落库记录（非阻塞探测）
func HistoryDataReady() bool {
	histBufMu.Lock()
	defer histBufMu.Unlock()
	return len(histBufQueue) > 0
}

// HistoryDataFlush 立即刷盘：取出全部积压记录交给 sink
func HistoryDataFlush() {
	batch := takeHistoryDataBatch()
	if len(batch) == 0 {
		return
	}
	if err := finishHistoryDataBatch(batch); err != nil {
		log.Printf("[common] 历史落库失败 %d 条: %v", len(batch), err)
	}
}

// signalHistoryDataReady 通知后台刷盘协程（非阻塞）
func signalHistoryDataReady() {
	if histBufReady == nil {
		return
	}
	select {
	case histBufReady <- struct{}{}:
	default:
	}
}

// takeHistoryDataBatch 取出当前全部积压记录（清空队列）
func takeHistoryDataBatch() []*HistoryDataRecord {
	histBufMu.Lock()
	defer histBufMu.Unlock()
	if len(histBufQueue) == 0 {
		return nil
	}
	batch := histBufQueue
	histBufQueue = make([]*HistoryDataRecord, 0, historyQueueCap)
	return batch
}

// runQueuedHistoryDataFlush 后台刷盘循环：ready 信号或定时周期触发批量落库
func runQueuedHistoryDataFlush() {
	ticker := time.NewTicker(historyFlushInterval)
	defer ticker.Stop()
	for {
		select {
		case <-histBufStop:
			return
		case <-histBufReady:
			drainHistoryQueue()
		case <-ticker.C:
			drainHistoryQueue()
		}
	}
}

// drainHistoryQueue 分批消费队列直到排空
func drainHistoryQueue() {
	for {
		batch := takeHistoryDataBatch()
		if len(batch) == 0 {
			return
		}
		if err := finishHistoryDataBatch(batch); err != nil {
			log.Printf("[common] 历史落库失败 %d 条: %v", len(batch), err)
		}
		if len(batch) < historyBatchSize {
			return
		}
	}
}

// stopHistoryBuffer 停止后台刷盘协程（幂等）
func stopHistoryBuffer() {
	histBufStopOnce.Do(func() {
		if histBufStop != nil {
			close(histBufStop)
		}
	})
}

// HistoryBufferDropped 返回因队列满被丢弃的记录数（监控用）
func HistoryBufferDropped() uint64 {
	histBufMu.Lock()
	defer histBufMu.Unlock()
	return histBufDropped
}

// encodeHistoryRecordJSON 把记录编码为 JSON（落库前的中间格式，便于远端时序库写入）
func encodeHistoryRecordJSON(rec *HistoryDataRecord) ([]byte, error) {
	if rec == nil {
		return nil, nil
	}
	return json.Marshal(rec)
}

// releaseHistoryJSONEncoder 预留：JSON 编码器复用钩子（当前无池化需求）。
// 返回 nil 表示无归还动作。
func releaseHistoryJSONEncoder() error { return nil }

// HistoryBufferLen 返回当前积压条数（监控用）
func HistoryBufferLen() int {
	histBufMu.Lock()
	defer histBufMu.Unlock()
	return len(histBufQueue)
}
