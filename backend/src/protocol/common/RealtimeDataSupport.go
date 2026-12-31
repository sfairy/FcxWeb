package common

import (
	"strconv"
	"sync/atomic"
	"time"
)

// InfluxHistoryRecord 表示写入 InfluxDB 的一条历史记录（行值视图）。
type InfluxHistoryRecord struct {
	RecordTime time.Time
	DeviceUUID string
	DataUUID   string
	Value      string
	Numeric    float64
}

// Values 返回记录的字段值序列（供批量写入/CSV 导出使用）。
func (influxHistoryRecord InfluxHistoryRecord) Values() []interface{} {
	return []interface{}{
		influxHistoryRecord.RecordTime.UnixNano(),
		influxHistoryRecord.DeviceUUID,
		influxHistoryRecord.DataUUID,
		influxHistoryRecord.Value,
		influxHistoryRecord.Numeric,
	}
}

// EnsureRealDataVersions 确保每个实时点的版本号不低于全局当前版本（修复旧快照）。
func EnsureRealDataVersions() {
	busMu.Lock()
	current := atomic.LoadInt64(&busVersion)
	for _, point := range busPoints {
		if point.Version < current {
			point.Version = current
		}
	}
	busMu.Unlock()
}

// ResetRealDataPoint 重置指定实时点的质量与版本，使其重新进入初始化状态。
func ResetRealDataPoint(deviceUUID, pointUUID string) {
	pointKey := realDataPointKey(deviceUUID, pointUUID)
	busMu.Lock()
	version := nextRealDataVersion()
	if point, ok := busPoints[pointKey]; ok {
		point.Value = ""
		point.Numeric = 0
		point.Quality = QualityUninitialized
		point.Version = version
		point.TS = time.Now().UnixNano()
	}
	busMu.Unlock()
}

// recordLegacyRealDataObservation 记录兼容旧采集链路的实时点观测（不触发历史与订阅）。
func recordLegacyRealDataObservation(deviceUUID, pointUUID, textValue string, numeric float64, quality Quality, ts int64) {
	observationKey := realDataPointKey(deviceUUID, pointUUID)
	if ts <= 0 {
		ts = time.Now().UnixNano()
	}
	if textValue == "" && numeric != 0 {
		textValue = strconv.FormatFloat(numeric, 'f', -1, 64)
	}
	busMu.Lock()
	version := nextRealDataVersion()
	epoch := int64(0)
	if existing, ok := busPoints[observationKey]; ok {
		epoch = existing.Epoch
	}
	busPoints[observationKey] = &PointValue{
		Value:   textValue,
		Numeric: numeric,
		Quality: quality,
		Version: version,
		Epoch:   epoch,
		TS:      ts,
		Device:  deviceUUID,
	}
	busMu.Unlock()
}
