// Package common —— 实时数据读取/快照与观测辅助。
package common

import (
	"strconv"
	"sync/atomic"
	"time"
)

// GetRealPoint 读取单个实时点（不存在时 ok=false）
func GetRealPoint(deviceUUID, pointUUID string) (PointValue, bool) {
	pointKey := realDataPointKey(deviceUUID, pointUUID)
	busMu.RLock()
	defer busMu.RUnlock()
	pv, ok := busPoints[pointKey]
	if !ok {
		return PointValue{}, false
	}
	return *pv, true
}

// GetRealPointsByDevice 读取一台设备的全部实时点
func GetRealPointsByDevice(deviceUUID string) map[string]PointValue {
	busMu.RLock()
	defer busMu.RUnlock()
	out := make(map[string]PointValue)
	for deviceKey, pv := range busPoints {
		if pv.Device == deviceUUID {
			out[deviceKey] = *pv
		}
	}
	return out
}

// RealDataSnapshot 返回全量实时点快照（订阅端全量同步用）
func RealDataSnapshot() map[string]PointValue {
	busMu.RLock()
	defer busMu.RUnlock()
	out := make(map[string]PointValue, len(busPoints))
	for snapshotKey, pv := range busPoints {
		out[snapshotKey] = *pv
	}
	return out
}

// RealDataForDelivery 返回自 sinceVersion 以来变更的点（增量下发用）
func RealDataForDelivery(sinceVersion int64) map[string]PointValue {
	busMu.RLock()
	defer busMu.RUnlock()
	out := make(map[string]PointValue)
	for deliveryKey, pv := range busPoints {
		if pv.Version > sinceVersion {
			out[deliveryKey] = *pv
		}
	}
	return out
}

// RealDataLatestWriteVersion 返回点集合中的最大写版本
func RealDataLatestWriteVersion() int64 {
	busMu.RLock()
	defer busMu.RUnlock()
	var max int64
	for _, pv := range busPoints {
		if pv.Version > max {
			max = pv.Version
		}
	}
	return max
}

// RealDataIsCurrentForAutomation 判断点在自动化逻辑中是否可用：
// 质量良好且未离线，版本不早于 minVersion。
func RealDataIsCurrentForAutomation(pointKey string, minVersion int64) bool {
	busMu.RLock()
	defer busMu.RUnlock()
	pv, ok := busPoints[pointKey]
	if !ok {
		return false
	}
	return pv.Quality == QualityGood && pv.Version >= minVersion
}

// RealDataObservation 返回点的观测记录（质量/版本/时间戳/是否远端）
func RealDataObservation(pointKey string) (PointValue, bool) {
	busMu.RLock()
	defer busMu.RUnlock()
	pv, ok := busPoints[pointKey]
	if !ok {
		return PointValue{}, false
	}
	return *pv, true
}

// commitRealDataObservation 提交观测：远端点走纪元校验，本地点直接写版本
func commitRealDataObservation(pointKey string, pv PointValue) bool {
	busMu.Lock()
	defer busMu.Unlock()
	if pv.Remote {
		numberValue := pointOrderOf(pointKey)
		if !numberValue.acceptRemoteEpoch(pv.Epoch, pv.TS) {
			return false
		}
	}
	pv.Version = nextRealDataVersion()
	busPoints[pointKey] = &pv
	return true
}

// SeedRealDataIfUnobserved 首次采集前播种初始值（已有值时不覆盖）
func SeedRealDataIfUnobserved(deviceUUID, pointUUID, textContent string, numeric float64, ts time.Time) bool {
	unobservedKey := realDataPointKey(deviceUUID, pointUUID)
	busMu.Lock()
	defer busMu.Unlock()
	if _, ok := busPoints[unobservedKey]; ok {
		return false
	}
	busPoints[unobservedKey] = &PointValue{
		Value:     textContent,
		Numeric:   numeric,
		Quality:   QualityUninitialized,
		Version:   nextRealDataVersion(),
		TS:        ts.UnixNano(),
		Device:    deviceUUID,
		PointUUID: pointUUID,
	}
	return true
}

// RecordLocalRealData 记录本地写：递增写代际并标记，供冗余同步比对
func SeedRealDataBatch(points map[string]PointValue) int {
	number := 0
	for batchKey, pv := range points {
		busMu.Lock()
		if _, ok := busPoints[batchKey]; !ok {
			busPoints[batchKey] = &pv
			number++
		}
		busMu.Unlock()
	}
	return number
}

// ReconnectBackoff 指数退避重连间隔：attempt 从 1 起，上限 maxDelay
func ProjectDataCacheKey(projectUUID, pointUUID string) string {
	if projectUUID == "" {
		return pointUUID
	}
	return projectUUID + ":" + pointUUID
}

// PrioritizeRealDataReadPoints 把优先点排在前面（稳定排序，保持相对顺序）
func PrioritizeRealDataReadPoints(points []string, priority map[string]bool) []string {
	if len(points) < 2 {
		return points
	}
	out := make([]string, 0, len(points))
	rest := make([]string, 0, len(points))
	for _, pointsValue := range points {
		if priority[pointsValue] {
			out = append(out, pointsValue)
		} else {
			rest = append(rest, pointsValue)
		}
	}
	return append(out, rest...)
}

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
func recordLegacyRealDataObservation(deviceUUID, pointUUID, textContent string, numeric float64, quality Quality, ts int64) {
	observationKey := realDataPointKey(deviceUUID, pointUUID)
	if ts <= 0 {
		ts = time.Now().UnixNano()
	}
	if textContent == "" && numeric != 0 {
		textContent = strconv.FormatFloat(numeric, 'f', -1, 64)
	}
	busMu.Lock()
	version := nextRealDataVersion()
	epoch := int64(0)
	if existing, ok := busPoints[observationKey]; ok {
		epoch = existing.Epoch
	}
	busPoints[observationKey] = &PointValue{
		Value:     textContent,
		Numeric:   numeric,
		Quality:   quality,
		Version:   version,
		Epoch:     epoch,
		TS:        ts,
		Device:    deviceUUID,
		PointUUID: pointUUID,
	}
	busMu.Unlock()
}
