// Package common —— 实时数据总线单元测试。
package common

import (
	"sync"
	"testing"
	"time"

	"gorm.io/driver/sqlite"
	"gorm.io/gorm"

	"fcxweb/backend/internal/models"
)

func TestSetAndGetRealPoint(t *testing.T) {
	ProtocolCommonInit()
	defer ProtocolCommonClose()

	now := time.Now()
	SetRealPoint("dev1", "pt1", "12.5", 12.5, QualityGood, now, false, 0)
	pv, ok := GetRealPoint("dev1", "pt1")
	if !ok {
		t.Fatal("point not found")
	}
	if pv.Value != "12.5" || pv.Numeric != 12.5 || pv.Quality != QualityGood {
		t.Fatalf("unexpected point: %+v", pv)
	}
	if pv.Device != "dev1" {
		t.Fatalf("device mismatch: %s", pv.Device)
	}
}

func TestVersionMonotonic(t *testing.T) {
	ProtocolCommonInit()
	monotonicValue := CurrentRealDataVersion()
	SetRealPoint("d", "p", "1", 1, QualityGood, time.Now(), false, 0)
	currentMonotonicValue := CurrentRealDataVersion()
	if currentMonotonicValue <= monotonicValue {
		t.Fatalf("version not monotonic: %d -> %d", monotonicValue, currentMonotonicValue)
	}
}

func TestRemoteEpochReject(t *testing.T) {
	ProtocolCommonInit()
	// 先写一个高纪元远端点
	if !SetRemoteRealPoint("d", "p", "1", 1, QualityGood, 5, 1000) {
		t.Fatal("first remote write should be accepted")
	}
	// 更低纪元应被拒绝
	if SetRemoteRealPoint("d", "p", "2", 2, QualityGood, 4, 2000) {
		t.Fatal("stale epoch should be rejected")
	}
	// 同纪元更旧时间戳应被拒绝
	if SetRemoteRealPoint("d", "p", "3", 3, QualityGood, 5, 500) {
		t.Fatal("stale ts should be rejected")
	}
	// 同纪元更新时间戳应被接受
	if !SetRemoteRealPoint("d", "p", "4", 4, QualityGood, 5, 1500) {
		t.Fatal("newer ts should be accepted")
	}
}

func TestRealDataForDelivery(t *testing.T) {
	ProtocolCommonInit()
	base := CurrentRealDataVersion()
	SetRealPoint("d", "p", "1", 1, QualityGood, time.Now(), false, 0)
	changed := RealDataForDelivery(base)
	if len(changed) == 0 {
		t.Fatal("expected changed points")
	}
}

func TestSubscribeRealData(t *testing.T) {
	ProtocolCommonInit()
	cancel, ch := SubscribeRealData("test-sub", nil)
	defer cancel()
	SetRealPoint("sub-dev", "p", "1", 1, QualityGood, time.Now(), false, 0)
	select {
	case payload := <-ch:
		if len(payload) == 0 {
			t.Fatal("empty payload")
		}
	case <-time.After(time.Second):
		t.Fatal("no notification")
	}
}

func TestDeviceStatus(t *testing.T) {
	ProtocolCommonInit()
	SetDeviceStatus("dev1", false, "timeout")
	if RealDataDeviceFailureCurrent("dev1") == 0 {
		t.Fatal("failure not recorded")
	}
	SetDeviceStatus("dev1", true, "")
	if RealDataDeviceFailureCurrent("dev1") != 0 {
		t.Fatal("failure not reset on online")
	}
	if RealDataDeviceResponse("dev1") == 0 {
		t.Fatal("response ts not recorded")
	}
}

func TestSeedRealDataIfUnobserved(t *testing.T) {
	// 独立点键，避免跨测试共享全局总线状态
	const dk, pk = "seed-dev", "seed-pt"
	ProtocolCommonInit()
	if !SeedRealDataIfUnobserved(dk, pk, "0", 0, time.Now()) {
		t.Fatal("first seed should succeed")
	}
	if SeedRealDataIfUnobserved(dk, pk, "9", 9, time.Now()) {
		t.Fatal("second seed should be no-op")
	}
}

func TestEngineeringScale(t *testing.T) {
	if scaleValue := ScaleEngineeringValue(100, 0.1, 0); scaleValue != 10 {
		t.Fatalf("scale: %v", scaleValue)
	}
	currentScaleValue, ok := EvalConversionExpression("x*0.1+5", 100)
	if !ok || currentScaleValue != 15 {
		t.Fatalf("expr: %v %v", currentScaleValue, ok)
	}
	if _, ok := EvalConversionExpression("x/", 1); ok {
		t.Fatal("invalid expr should fail")
	}
}

func TestReconnectBackoff(t *testing.T) {
	base, max := time.Second, 10*time.Second
	if backoffValue := ReconnectBackoff(1, base, max); backoffValue != base {
		t.Fatalf("attempt1: %v", backoffValue)
	}
	if currentBackoffValue := ReconnectBackoff(5, base, max); currentBackoffValue != max {
		t.Fatalf("attempt5: %v", currentBackoffValue)
	}
}

func TestHistoryBufferEnqueueFlush(t *testing.T) {
	// 用内存库避免依赖 data/db 目录（单测环境无 conf/data）
	db, err := gorm.Open(sqlite.Open(":memory:"), &gorm.Config{})
	if err != nil {
		t.Fatalf("open memory db: %v", err)
	}
	if err := db.AutoMigrate(&models.DevicesHistoryDataList{}); err != nil {
		t.Fatalf("automigrate: %v", err)
	}
	models.DB = db
	ProtocolCommonInit()
	EnqueueHistoryRecord(&HistoryDataRecord{DataUUID: "p1", DeviceUUID: "d1", DataValue: "1", RecordTime: time.Now()})
	if !HistoryDataReady() {
		t.Fatal("buffer should be ready")
	}
	HistoryDataFlush()
	if HistoryDataReady() {
		t.Fatal("buffer should be empty after flush")
	}
	var count int64
	db.Model(&models.DevicesHistoryDataList{}).Where("data_uuid = ?", "p1").Count(&count)
	if count != 1 {
		t.Fatalf("expected 1 row in devices_history_data_list, got %d", count)
	}
	models.DB = nil
}

func TestTimedHistorySample(t *testing.T) {
	ProtocolCommonInit()
	if !WriteTimedHistorySample("d", "p", 1000) {
		t.Fatal("first sample should be accepted")
	}
	if WriteTimedHistorySample("d", "p", 500) {
		t.Fatal("stale sample should be rejected")
	}
	if !WriteTimedHistorySample("d", "p", 2000) {
		t.Fatal("newer sample should be accepted")
	}
	if TimedHistoryLastTS("d", "p") != 2000 {
		t.Fatalf("last ts: %d", TimedHistoryLastTS("d", "p"))
	}
}

func TestConcurrentWriteRead(t *testing.T) {
	ProtocolCommonInit()
	defer ProtocolCommonClose()
	var wg sync.WaitGroup
	for i := 0; i < 8; i++ {
		wg.Add(1)
		go func(i int) {
			defer wg.Done()
			for number := 0; number < 100; number++ {
				SetRealPoint("d", itoa(int64(i)), itoa(int64(number)), float64(number), QualityGood, time.Now(), false, 0)
				GetRealPoint("d", itoa(int64(i)))
				RealDataSnapshot()
			}
		}(i)
	}
	wg.Wait()
}
