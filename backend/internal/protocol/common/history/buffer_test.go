package history

import (
	"fmt"
	"sync"
	"testing"
	"time"
)

func TestRingQueueWrapAndDropOldest(t *testing.T) {
	queue := newRingQueue(4)
	for i := 0; i < 4; i++ {
		if queue.push(&HistoryDataRecord{DataValue: fmt.Sprint(i)}) {
			t.Fatalf("capacity not reached yet at %d", i)
		}
	}
	if !queue.push(&HistoryDataRecord{DataValue: "4"}) {
		t.Fatal("expected overflow drop")
	}
	if !queue.push(&HistoryDataRecord{DataValue: "5"}) {
		t.Fatal("expected overflow drop")
	}
	if queue.count != 4 {
		t.Fatalf("count=%d, want 4", queue.count)
	}
	batch := queue.popBatch(2)
	if len(batch) != 2 || batch[0].DataValue != "2" || batch[1].DataValue != "3" {
		t.Fatalf("unexpected first batch: %+v", batch)
	}
	// 已消费槽位必须清空引用，避免已消费对象滞留
	for _, slot := range queue.slots {
		if slot != nil {
			if slot.DataValue == "2" || slot.DataValue == "3" {
				t.Fatalf("consumed record retained in slot: %+v", slot)
			}
		}
	}
	if queue.push(&HistoryDataRecord{DataValue: "6"}) {
		t.Fatal("queue should not be full after pop")
	}
	rest := queue.popBatch(10)
	if len(rest) != 3 || rest[0].DataValue != "4" || rest[1].DataValue != "5" || rest[2].DataValue != "6" {
		t.Fatalf("unexpected wrapped batch: %+v", rest)
	}
	if queue.count != 0 {
		t.Fatalf("count=%d, want 0", queue.count)
	}
}

func TestBufferTakeBatchMax(t *testing.T) {
	buffer := NewBuffer(8)
	buffer.Write("d", "p", "v", time.Now().UnixNano())
	batch := buffer.TakeBatch(BatchSize)
	if len(batch) != 1 || batch[0].DataUUID != "p" {
		t.Fatalf("unexpected batch: %+v", batch)
	}
	if buffer.Ready() || buffer.Len() != 0 {
		t.Fatal("buffer should be empty")
	}
}

func TestBufferConcurrentWriteAndDrain(t *testing.T) {
	buffer := NewBuffer(64)
	var wg sync.WaitGroup
	for i := 0; i < 4; i++ {
		wg.Add(1)
		go func(worker int) {
			defer wg.Done()
			for n := 0; n < 200; n++ {
				buffer.Enqueue(&HistoryDataRecord{DataUUID: fmt.Sprintf("%d-%d", worker, n)})
				if n%5 == 0 {
					_ = buffer.TakeBatch(8)
				}
			}
		}(i)
	}
	wg.Wait()
	for {
		batch := buffer.TakeBatch(16)
		if len(batch) == 0 {
			break
		}
	}
	if buffer.Len() != 0 {
		t.Fatalf("leftover=%d", buffer.Len())
	}
}
