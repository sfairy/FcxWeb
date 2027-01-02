// Package historydata —— 历史数据远端后端与重试/隔离实现。
package historydata

import (
	"log"
	"time"

	"fcxweb/backend/internal/protocol/common"
)

// markHistoryWriteBatchFailed 记录失败批次：退避后重排，重试用尽进隔离区
func markHistoryWriteBatchFailed(batch *historyBatch, err error) {
	log.Printf("[historydata] 历史批次落库失败(%d 条): %v", len(batch.batchRecords), err)
	batch.attempt++
	if batch.attempt > 3 {
		quarantineHistoryQueueEntry(batch.batchRecords)
		return
	}
	delay := historyWriteRetryDelay(batch.attempt)
	batch.next = time.Now().Add(delay)
	failedKey := historyRetryKey(batch)
	historyRetryMu.Lock()
	historyRetry[failedKey] = batch
	historyRetryMu.Unlock()
	// 退避后自动重排该批次（避免异步失败批次长期滞留重试表）。
	time.AfterFunc(delay+10*time.Millisecond, dispatchPostgresRetryBatches)
}

// quarantineHistoryQueueEntry 把重试用尽的记录放入隔离区（超出上限丢最旧）
func quarantineHistoryQueueEntry(dataRecords []*common.HistoryDataRecord) {
	historyQuarantineMu.Lock()
	defer historyQuarantineMu.Unlock()
	historyQuarantine = append(historyQuarantine, dataRecords...)
	for len(historyQuarantine) > historyQuarantineCap {
		historyQuarantine = historyQuarantine[1:]
	}
}

// historyWriteRetryDelay 第 attempt 次重试的退避时长
func historyWriteRetryDelay(attempt int) time.Duration {
	delayValue := time.Duration(attempt) * 5 * time.Second
	if delayValue > time.Minute {
		delayValue = time.Minute
	}
	return delayValue
}

// historyRetryKey 失败批次的重试键（首条记录的投递 ID）
func historyRetryKey(batch *historyBatch) string {
	if batch == nil || len(batch.batchRecords) == 0 || batch.batchRecords[0] == nil {
		return ""
	}
	return batch.batchRecords[0].DeliveryID
}

// historyDeadLetterKey 死信键（重试用尽的记录标识）
func historyDeadLetterKey(batch *historyBatch) string {
	if batch == nil {
		return ""
	}
	return "dead:" + historyRetryKey(batch)
}

// historyRetryStateFromKey 从重试键还原批次（找不到返回 nil）
func historyRetryStateFromKey(lookupKey string) *historyBatch {
	historyRetryMu.Lock()
	defer historyRetryMu.Unlock()
	return historyRetry[lookupKey]
}

// deleteHistoryBatchKeys 清理已完成的批次键（重试/死信）
func deleteHistoryBatchKeys(batch *historyBatch) {
	if batch == nil {
		return
	}
	historyRetryMu.Lock()
	delete(historyRetry, historyRetryKey(batch))
	historyRetryMu.Unlock()
}
