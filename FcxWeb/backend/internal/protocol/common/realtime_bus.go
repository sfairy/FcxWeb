// Package common —— 实时数据总线核心（总线状态、写锁与写入）。
//
// 语义：内存实时点表 + 版本化提交（Begin/Commit），写锁保护跨点批量一致性；
// 历史写入只入队，由 history.Buffer 消费落库；订阅/发布见 realtime_publish.go，
// 读取/快照见 realtime_snapshot.go，版本/屏障见 realtime_version.go。
package common

import (
	"sync"
	"sync/atomic"
	"time"
)

// Quality 点位质量码（行业惯例：0=良好 1=坏值 2=未初始化 3=离线）
type Quality int32

const (
	// QualityGood 采集正常
	QualityGood Quality = 0
	// QualityBad 值非法/超量程
	QualityBad Quality = 1
	// QualityUninitialized 尚未采集到
	QualityUninitialized Quality = 2
	// QualityOffline 设备离线（值保持最后已知）
	QualityOffline Quality = 3
)

// PointValue 单个实时点的值
type PointValue struct {
	Value     string        // 原始字符串值（与 device_real_data.value 一致）
	Numeric   float64       // 数值化结果（不可解析时为 0）
	Quality   Quality       // 质量码
	Version   int64         // 写入版本（单调递增）
	Epoch     int64         // 纪元（冗余主备切换时递增，用于丢弃旧主数据）
	TS        int64         // 采集时间戳（UnixNano）
	Remote    bool          // 是否来自远端节点（冗余同步）
	Device    string        // 设备 uuid
	PointUUID string        // 点 uuid（与实时总线点键尾部一致）
	Record    bool          // 是否需要历史落库
	Interval  time.Duration // 历史落库最小间隔（Record=true 时生效）
}

// DeviceStatus 设备通信心跳状态
type DeviceStatus struct {
	Online    bool      // 是否在线
	Failure   int32     // 连续失败次数
	LastTS    int64     // 最近通信时间戳
	UpdatedAt time.Time // 状态更新时间
	Message   string    // 最近一次错误信息
}

var (
	busMu       sync.RWMutex
	busPoints   = make(map[string]*PointValue)
	busOrder    = make(map[string]*pointOrder)
	busDevices  = make(map[string]*DeviceStatus)
	busVersion  int64
	writeGate   sync.Mutex
	busInitOnce sync.Once
	busClosed   int32
)

// nextRealDataVersion 生成下一个全局写版本（原子自增）
func ProtocolCommonInit() {
	busInitOnce.Do(func() {
		atomic.StoreInt32(&busClosed, 0)
		loadPointOrder()
		loadTimedHistoryState()
		startTimedHistoryStateFlush()
		configureHistoryLevelDBCapacity()
		startHistoryLevelDBCapacityMonitor()
		initHistoryDataBuffer()
	})
}

// ProtocolCommonClose 关闭实时总线：刷盘历史缓冲并停止后台协程
func ProtocolCommonClose() {
	if !atomic.CompareAndSwapInt32(&busClosed, 0, 1) {
		return
	}
	HistoryDataFlush()
	flushTimedHistoryStates()
	closeSaveHistoryDataLevelDB()
}

// realDataPointKey 组装点键（设备 uuid + 点 uuid），无设备时退化为点 uuid
func realDataPointKey(deviceUUID, pointUUID string) string {
	if deviceUUID == "" {
		return pointUUID
	}
	return deviceUUID + "/" + pointUUID
}

// loadPointOrder 为已有点补齐排序器（缺失时创建）
func loadPointOrder() {
	busMu.Lock()
	defer busMu.Unlock()
	for orderKey := range busPoints {
		if _, ok := busOrder[orderKey]; !ok {
			busOrder[orderKey] = &pointOrder{}
		}
	}
}

// pointOrderOf 取点的排序器（调用方需持有写锁）
func pointOrderOf(lookupKey string) *pointOrder {
	pointItem, ok := busOrder[lookupKey]
	if !ok {
		pointItem = &pointOrder{}
		busOrder[lookupKey] = pointItem
	}
	return pointItem
}

// BeginRealDataEvent 开启一轮批量写入（获取写锁），返回结束时要调用的提交函数。
// 用法：defer common.BeginRealDataEvent()()
func BeginRealDataEvent() func() {
	return BeginRealDataEventAt(time.Now())
}

// BeginRealDataEventAt 以指定时间戳开启一轮批量写入
func BeginRealDataEventAt(ts time.Time) func() {
	writeGate.Lock()
	return func() {
		CommitVersionedRealData()
		writeGate.Unlock()
		_ = ts
	}
}

// BeginRealDataRead 标记进入读取阶段（读锁语义由 Snapshot 承担，此处仅递增版本屏障）
func BeginRealDataRead() {
	busMu.RLock()
}

// BeginRealDataOffline 标记一批设备离线：值保持，质量码降为离线
func BeginRealDataOffline(deviceUUIDs []string, ts time.Time) {
	busMu.Lock()
	defer busMu.Unlock()
	now := ts.UnixNano()
	for _, uuid := range deviceUUIDs {
		st, ok := busDevices[uuid]
		if !ok {
			st = &DeviceStatus{}
			busDevices[uuid] = st
		}
		st.Online = false
		st.Failure++
		st.LastTS = now
		st.UpdatedAt = time.Now()
	}
	markDevicesOfflineLocked(uuidSet(deviceUUIDs), now)
}

// uuidSet 把 uuid 列表转成集合
func uuidSet(resultList []string) map[string]bool {
	mapping := make(map[string]bool, len(resultList))
	for _, uuidValue := range resultList {
		mapping[uuidValue] = true
	}
	return mapping
}

// markDevicesOfflineLocked 把属于给定设备的点标记为离线质量
func markDevicesOfflineLocked(devices map[string]bool, now int64) {
	if len(devices) == 0 {
		return
	}
	for _, pv := range busPoints {
		if devices[pv.Device] {
			pv.Quality = QualityOffline
			pv.TS = now
		}
	}
}

// LockRealDataWrite 获取实时数据写锁（跨点批量写的一致性屏障）
func LockRealDataWrite() {
	writeGate.Lock()
}

// UnlockRealDataWrite 释放写锁
func UnlockRealDataWrite() {
	writeGate.Unlock()
}

// LockRealDataWriteContext 在写锁保护下执行 fn
func LockRealDataWriteContext(callbackFunc func()) {
	if callbackFunc == nil {
		return
	}
	LockRealDataWrite()
	defer UnlockRealDataWrite()
	callbackFunc()
}

// SetRealPoint 写入单个实时点：版本单调、纪元回退的数据被丢弃。
// saveHistory 为真时同时入历史队列。写入完成后把变更点投递给订阅者。
func SetRealPoint(deviceUUID, pointUUID, textContent string, numeric float64, quality Quality, ts time.Time, saveHistory bool, interval time.Duration) {
	pointKey := realDataPointKey(deviceUUID, pointUUID)
	var changed map[string]PointValue
	busMu.Lock()
	version := nextRealDataVersion()
	pv := &PointValue{
		Value:     textContent,
		Numeric:   numeric,
		Quality:   quality,
		Version:   version,
		TS:        ts.UnixNano(),
		Device:    deviceUUID,
		PointUUID: pointUUID,
		Record:    saveHistory,
		Interval:  interval,
	}
	prev, ok := busPoints[pointKey]
	if ok {
		pv.Epoch = prev.Epoch
	}
	busPoints[pointKey] = pv
	MarkRealDataWrite(pointKey, pv.TS)
	changed = map[string]PointValue{pointKey: *pv}
	busMu.Unlock()
	if saveHistory {
		HistoryDataWrite(deviceUUID, pointUUID, textContent, pv.TS)
	}
	notifyRealDataSubscribers(changed)
}

// SetRemoteRealPoint 写入来自远端节点的点：纪元/时间戳回退的数据直接丢弃
func SetRemoteRealPoint(deviceUUID, pointUUID, textContent string, numeric float64, quality Quality, epoch, ts int64) bool {
	pointKey := realDataPointKey(deviceUUID, pointUUID)
	busMu.Lock()
	defer busMu.Unlock()
	numberValue := pointOrderOf(pointKey)
	if !numberValue.acceptRemoteEpoch(epoch, ts) {
		return false
	}
	busPoints[pointKey] = &PointValue{
		Value:     textContent,
		Numeric:   numeric,
		Quality:   quality,
		Version:   nextRealDataVersion(),
		Epoch:     epoch,
		TS:        ts,
		Device:    deviceUUID,
		PointUUID: pointUUID,
		Remote:    true,
	}
	return true
}

// AcceptRemoteRealData 接受远端数据（SetRemoteRealPoint 的布尔返回语义封装）
func AcceptRemoteRealData(deviceUUID, pointUUID, textContent string, numeric float64, quality Quality, epoch, ts int64) bool {
	return SetRemoteRealPoint(deviceUUID, pointUUID, textContent, numeric, quality, epoch, ts)
}

func RecordLocalRealData(deviceUUID, pointUUID string, ts int64) uint64 {
	realKey := realDataPointKey(deviceUUID, pointUUID)
	busMu.Lock()
	gen := pointOrderOf(realKey).writeGeneration()
	if pv, ok := busPoints[realKey]; ok {
		pv.TS = ts
	}
	busMu.Unlock()
	return gen
}

// MarkRealDataWrite 标记一次本地写（记录时间与写代际）。
// 调用方需已持有 busMu 写锁（内部不再加锁，避免与 SetRealPoint 重入死锁）。
func MarkRealDataWrite(pointKey string, ts int64) {
	pointOrderOf(pointKey).writeGeneration()
	if pv, ok := busPoints[pointKey]; ok {
		pv.TS = ts
	}
}

// MarkRemoteRealDataWrite 标记一次远端写（仅推进纪元，不改质量）
func MarkRemoteRealDataWrite(deviceUUID, pointUUID string, epoch, ts int64) bool {
	realKey := realDataPointKey(deviceUUID, pointUUID)
	busMu.Lock()
	defer busMu.Unlock()
	return pointOrderOf(realKey).acceptRemoteEpoch(epoch, ts)
}

// PublishRealData 把自 sinceVersion 以来的变更点交给订阅者（无订阅者时空转）
// ---------------- 设备状态 ----------------

// SetDeviceStatus 更新设备通信心跳
func SetDeviceStatus(deviceUUID string, online bool, message string) {
	busMu.Lock()
	defer busMu.Unlock()
	st, ok := busDevices[deviceUUID]
	if !ok {
		st = &DeviceStatus{}
		busDevices[deviceUUID] = st
	}
	now := time.Now()
	st.Online = online
	st.LastTS = now.UnixNano()
	st.UpdatedAt = now
	st.Message = message
	if online {
		st.Failure = 0
	} else {
		st.Failure++
		markDevicesOfflineLocked(map[string]bool{deviceUUID: true}, now.UnixNano())
	}
}

// RealDataDeviceResponse 返回设备最近一次响应时间戳
func RealDataDeviceResponse(deviceUUID string) int64 {
	busMu.RLock()
	defer busMu.RUnlock()
	if st, ok := busDevices[deviceUUID]; ok {
		return st.LastTS
	}
	return 0
}

// RealDataDeviceFailureCurrent 返回设备当前连续失败次数
func RealDataDeviceFailureCurrent(deviceUUID string) int32 {
	busMu.RLock()
	defer busMu.RUnlock()
	if st, ok := busDevices[deviceUUID]; ok {
		return st.Failure
	}
	return 0
}

// RealDataOfflineFrom 返回离线超过阈值的设备列表（now-ts > threshold）
func RealDataOfflineFrom(threshold time.Duration, now time.Time) []string {
	deadline := now.Add(-threshold).UnixNano()
	busMu.RLock()
	defer busMu.RUnlock()
	var out []string
	for uuid, st := range busDevices {
		if st.Online && st.LastTS < deadline {
			out = append(out, uuid)
		}
	}
	return out
}

// isDeviceStatusSnapshot 判断某设备是否已有状态快照
func isDeviceStatusSnapshot(deviceUUID string) bool {
	busMu.RLock()
	defer busMu.RUnlock()
	_, ok := busDevices[deviceUUID]
	return ok
}

func ReconnectBackoff(attempt int, base, maxDelay time.Duration) time.Duration {
	if attempt < 1 {
		attempt = 1
	}
	backoffValue := base
	for i := 1; i < attempt && backoffValue < maxDelay; i++ {
		backoffValue *= 2
	}
	if backoffValue > maxDelay {
		backoffValue = maxDelay
	}
	return backoffValue
}

// ProjectDataCacheKey 组装项目级数据缓存键（项目 uuid + 点 uuid）
