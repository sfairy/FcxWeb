// Package history —— 历史落库 sink。
//
// 默认写本地 sqlite（models.DB）；HistoryRecordDbType=3 时经 InfluxHistoryClient
// 以 line protocol 双写；TDengine 未引入驱动，降级为本地 sqlite 并记日志。
package history

import (
	"errors"
	"log"
	"sync"

	"fcxweb/backend/internal/config"
	"fcxweb/backend/internal/models"
)

// sinkOnce 保证 sink 初始化一次
var sinkOnce sync.Once

// influxClient 远端 InfluxDB 客户端（HistoryRecordDbType=3 时启用；nil 表示未启用）
var influxClient *InfluxHistoryClient

// initSink 初始化历史落库后端（幂等）
func initSink() {
	sinkOnce.Do(func() {
		cfg, err := config.HistoryData()
		if err != nil {
			log.Printf("[common] historyData.conf 加载失败，使用内置 sqlite: %v", err)
			return
		}
		if cfg.HistoryRecordDbType == 3 {
			influxClient = NewInfluxHistoryClient(cfg.Influxdb)
		}
		if cfg.HistoryRecordDbType == 2 {
			log.Printf("[common] TDengine 驱动未引入，历史落库降级为内置 sqlite")
		}
	})
}

// FinishBatch 把一批记录落库；单条失败不阻断整批。
// 默认写本地 sqlite；Influxdb 类型时双写（远端失败仅记日志）。
func FinishBatch(batch []*HistoryDataRecord) error {
	if len(batch) == 0 {
		return nil
	}
	initSink()
	db := models.EnsureDB()
	if db == nil {
		return errors.New("common: 数据库未初始化")
	}
	var firstErr error
	for _, rec := range batch {
		if rec == nil {
			continue
		}
		historyRow := models.DevicesHistoryDataList{
			DataName:         rec.DataName,
			DeviceUuid:       rec.DeviceUUID,
			ProjectUuid:      rec.ProjectUUID,
			DeviceName:       rec.DeviceName,
			DataUuid:         rec.DataUUID,
			ModelDataUuid:    rec.ModelDataUUID,
			RecordTime:       rec.RecordTime,
			DataUnit:         rec.DataUnit,
			DataValue:        rec.DataValue,
			RecordInterval:   rec.RecordInterval,
			RecordType:       rec.RecordType,
			RecordDataCharge: rec.RecordDataCharge,
			DeliveryId:       rec.DeliveryID,
			RecordDataTimely: rec.RecordDataTimely,
		}
		if err := db.Create(&historyRow).Error; err != nil && firstErr == nil {
			firstErr = err
		}
		if influxClient != nil {
			if err := influxClient.WritePoint("history",
				map[string]string{"device_uuid": rec.DeviceUUID, "data_uuid": rec.DataUUID, "project_uuid": rec.ProjectUUID},
				map[string]string{
					"value":       rec.DataValue,
					"device_name": rec.DeviceName,
					"data_name":   rec.DataName,
					"data_unit":   rec.DataUnit,
				}, rec.RecordTime); err != nil {
				log.Printf("[common] influx 双写失败: %v", err)
			}
		}
	}
	return firstErr
}
