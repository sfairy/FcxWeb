// Package common —— 历史缓冲/落库对外兼容层。
//
// 核心实现位于 common/history（环形队列 + 落库 sink + 编码 + Influx 客户端），
// 本文件保留既有包级 API，避免调用方与外部契约变化。
package common

import (
	"fcxweb/backend/internal/protocol/common/history"
)

// HistoryDataRecord 历史数据记录（对应 devices_history_data_list 行）
type HistoryDataRecord = history.HistoryDataRecord

// initHistoryDataBuffer 初始化历史缓冲与后台刷盘协程（幂等）
func initHistoryDataBuffer() { history.InitDefault() }

// HistoryDataWrite 写入一条历史记录：仅入队，非阻塞。
func HistoryDataWrite(deviceUUID, pointUUID, textContent string, ts int64) {
	history.DefaultWrite(deviceUUID, pointUUID, textContent, ts)
}

// EnqueueHistoryRecord 入队一条完整历史记录。
func EnqueueHistoryRecord(rec *HistoryDataRecord) { history.DefaultEnqueue(rec) }

// HistoryDataReady 是否有待落库记录（非阻塞探测）
func HistoryDataReady() bool { return history.DefaultReady() }

// HistoryDataFlush 立即刷盘：按批取出积压记录交给 sink
func HistoryDataFlush() { history.DefaultFlush() }

// takeHistoryDataBatch 取出当前积压记录（最多 maxBatch 条）
func takeHistoryDataBatch(maxBatch int) []*HistoryDataRecord {
	return history.DefaultTakeBatch(maxBatch)
}

// finishHistoryDataBatch 把一批记录落库
func finishHistoryDataBatch(batch []*HistoryDataRecord) error {
	return history.FinishBatch(batch)
}

// stopHistoryBuffer 停止后台刷盘协程（幂等）
func stopHistoryBuffer() { history.StopDefault() }

// HistoryBufferDropped 返回因队列满被丢弃的记录数（监控用）
func HistoryBufferDropped() uint64 { return history.DefaultDropped() }

// HistoryBufferLen 返回当前积压条数（监控用）
func HistoryBufferLen() int { return history.DefaultLen() }

// encodeHistoryRecordJSON 把记录编码为 JSON
func encodeHistoryRecordJSON(rec *HistoryDataRecord) ([]byte, error) {
	return history.EncodeRecordJSON(rec)
}

// releaseHistoryJSONEncoder 预留：JSON 编码器复用钩子（当前无池化需求）
func releaseHistoryJSONEncoder() error { return history.ReleaseJSONEncoder() }

// flushHistoryDataBuffer 立即刷新历史数据写缓冲
func flushHistoryDataBuffer() { HistoryDataFlush() }
