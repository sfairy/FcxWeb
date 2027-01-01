package historydata

import (
	"path/filepath"
	"testing"
	"time"

	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/protocol/common"

	"gorm.io/driver/sqlite"
	"gorm.io/gorm"
)

// setupTestDB 打开临时 sqlite 库并建历史表
func setupTestDB(t *testing.T) *gorm.DB {
	t.Helper()
	path := filepath.Join(t.TempDir(), "history.db")
	db, err := gorm.Open(sqlite.Open(path), &gorm.Config{})
	if err != nil {
		t.Fatalf("打开测试库失败: %v", err)
	}
	if err := db.AutoMigrate(&models.DevicesHistoryDataList{}); err != nil {
		t.Fatalf("建表失败: %v", err)
	}
	models.DB = db
	t.Cleanup(func() { models.DB = nil })
	return db
}

// TestInsertHistoryDataThenQuery 落库 → 查询闭环
func TestInsertHistoryDataThenQuery(t *testing.T) {
	db := setupTestDB(t)
	now := time.Now()
	thenRecords := []*common.HistoryDataRecord{
		{
			DataName: "温度", DeviceUUID: "dev-1", ProjectUUID: "proj-1",
			DeviceName: "1#冷机", DataUUID: "point-1", DataValue: "25.6",
			RecordTime: now, DataUnit: "℃", DeliveryID: historyDeliveryIDFromLevelDBKey("dev-1/point-1/1"),
		},
		{
			DataName: "压力", DeviceUUID: "dev-1", ProjectUUID: "proj-1",
			DeviceName: "1#冷机", DataUUID: "point-2", DataValue: "0.42",
			RecordTime: now.Add(time.Second), DataUnit: "MPa", DeliveryID: historyDeliveryIDFromLevelDBKey("dev-1/point-2/1"),
		},
	}
	if err := writeInsideHistoryData(newHistoryWriteBatch(thenRecords)); err != nil {
		t.Fatalf("落库失败: %v", err)
	}
	var count int64
	if err := db.Model(&models.DevicesHistoryDataList{}).
		Where("device_uuid = ? AND record_time >= ? AND record_time < ?", "dev-1", now.Add(-time.Second), now.Add(2*time.Second)).
		Count(&count).Error; err != nil {
		t.Fatalf("查询失败: %v", err)
	}
	if count != 2 {
		t.Fatalf("期望 2 条，实际 %d", count)
	}
}

// TestScanRangeAndConfirm 扫描分片与游标确认
func TestScanRangeAndConfirm(t *testing.T) {
	setupTestDB(t)
	cursor := &historyScanCursor{last: time.Now().Add(-2 * time.Hour)}
	ranges := cursor.scanRange(time.Now().Add(-2*time.Hour), time.Now(), 1000)
	if len(ranges) == 0 {
		t.Fatal("期望至少一个扫描分片")
	}
	if !cursor.confirm(ranges[0][0], ranges[0][1], 0) {
		t.Fatal("空区间确认应推进游标")
	}
}

// TestDeliveryIDDeterministic 投递 ID 稳定且为 32 位十六进制
func TestDeliveryIDDeterministic(t *testing.T) {
	deterministicKey := "dev-1/point-1/1700000000000000000"
	deterministicValue := historyDeliveryIDFromLevelDBKey(cloneHistoryLevelDbKey(deterministicKey))
	currentDeterministicValue := historyDeliveryIDFromLevelDBKey(deterministicKey)
	if deterministicValue != currentDeterministicValue || len(deterministicValue) != 32 {
		t.Fatalf("投递 ID 不稳定或长度非法: %q %q", deterministicValue, currentDeterministicValue)
	}
}

// TestWriteRouteTDengineDegrades TDengine 无驱动时降级本地落库
func TestWriteRouteTDengineDegrades(t *testing.T) {
	setupTestDB(t)
	rec := &common.HistoryDataRecord{
		DataUUID: "point-9", DeviceUUID: "dev-9", DataValue: "1",
		RecordTime: time.Now(), DeliveryID: historyDeliveryIDFromLevelDBKey("dev-9/point-9/9"),
	}
	if err := writeTDengineHistoryData(newHistoryWriteBatch([]*common.HistoryDataRecord{rec})); err != nil {
		t.Fatalf("降级落库失败: %v", err)
	}
	var count int64
	models.EnsureDB().Model(&models.DevicesHistoryDataList{}).Where("device_uuid = ?", "dev-9").Count(&count)
	if count != 1 {
		t.Fatalf("期望降级落库 1 条，实际 %d", count)
	}
}
