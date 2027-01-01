package common

import (
	"sync"
	"testing"
	"time"
)

func TestSubscribeCancelConcurrentWithPublish(t *testing.T) {
	ProtocolCommonInit()
	var wg sync.WaitGroup
	for worker := 0; worker < 8; worker++ {
		wg.Add(2)
		go func(worker int) {
			defer wg.Done()
			cancel, ch := SubscribeRealData("race-sub", nil)
			for i := 0; i < 50; i++ {
				select {
				case <-ch:
				default:
				}
				SetRealPoint("race-dev", itoa(int64(worker)), "1", 1, QualityGood, time.Now(), false, 0)
			}
			cancel()
		}(worker)
		go func(worker int) {
			defer wg.Done()
			for i := 0; i < 50; i++ {
				SetRealPoint("race-dev", itoa(int64(worker)), "2", 2, QualityGood, time.Now(), false, 0)
			}
		}(worker)
	}
	wg.Wait()
}

func TestTakeRealDataReadPoints(t *testing.T) {
	PushRealDataReadPoint("p1")
	PushRealDataReadPoint("p2")
	PushRealDataReadPoint("p1")
	points := TakeRealDataReadPoints()
	if len(points) != 2 || points[0] != "p1" || points[1] != "p2" {
		t.Fatalf("unexpected points: %v", points)
	}
	if leftover := TakeRealDataReadPoints(); len(leftover) != 0 {
		t.Fatalf("queue not drained: %v", leftover)
	}
}
