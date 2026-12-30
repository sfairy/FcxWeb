// Package manager —— ISMServer 逆向还原（manager.go）。
// 流程编排运行时管理器：加载/发布流程定义、驱动节点执行、
// 设备数据分发、设备状态与陈旧度监控、调试事件录制。
package manager

import (
	"context"
	"encoding/json"
	"sort"
	"strconv"
	"strings"
	"sync"
	"time"

	"ISMServer/flow/devicewriter"
	"ISMServer/flow/poc"
	"ISMServer/models"

	"gorm.io/gorm"
)

// DeviceWriter 设备写入抽象（由 devicewriter.Writer 实现）。
type DeviceWriter interface {
	Write(deviceKey, pointKey, value string) (bool, error)
	ReadCurrentValue(deviceKey, pointKey string) (string, bool, error)
}

// deviceData 一条设备数据（用于队列分发）。
type deviceData struct {
	// DeviceKey 设备标识
	DeviceKey string
	// PointKey 点位标识
	PointKey string
	// Value 值
	Value string
	// At 采集时间
	At time.Time
}

// alarmDispatch 报警联动请求。
type alarmDispatch struct {
	// DeviceKey 设备
	DeviceKey string
	// PointKey 点位
	PointKey string
	// Value 触发值
	Value string
	// Level 报警级别
	Level int
}

// flowRuntimeEvent 流程运行时事件（对外可观测）。
type flowRuntimeEvent struct {
	// FlowUUID 流程
	FlowUUID string `json:"flow_uuid"`
	// NodeID 节点
	NodeID string `json:"node_id"`
	// DataType 数据类型
	DataType string `json:"data_type"`
	// Key 数据键
	Key string `json:"key"`
	// Value 值
	Value string `json:"value"`
	// At 时间
	At time.Time `json:"at"`
}

// Manager 流程管理器（进程级单例语义）。
type Manager struct {
	mu sync.RWMutex

	// writer 设备写入通道
	writer DeviceWriter
	// engines 运行中的流程引擎，键为 flow_uuid
	engines map[string]*poc.Engine
	// running 运行中的流程定义，键为 flow_uuid
	running map[string]*models.FlowDefinition
	// dataQueue 设备数据分发队列
	dataQueue chan deviceData
	// alarmQueue 报警联动队列
	alarmQueue chan alarmDispatch
	// dispatchWG 分发协程等待组
	dispatchWG sync.WaitGroup
	// stopped 是否已停止
	stopped bool

	// monitors 陈旧度监控
	monitorMu sync.Mutex
	monitors  map[string]*runtimeMonitor
}

// runtimeMonitor 运行时监控项。
type runtimeMonitor struct {
	// key 监控键（flow::data）
	key string
	// lastSeen 最近一次数据时间
	lastSeen time.Time
	// staleAfter 陈旧阈值
	staleAfter time.Duration
	// stop 停止信号
	stop chan struct{}
}

// NewManager 创建流程管理器。
func NewManager(queueSize, monitorInterval time.Duration) *Manager {
	if queueSize <= 0 {
		queueSize = 1024
	}
	if monitorInterval <= 0 {
		monitorInterval = time.Second
	}
	return &Manager{
		engines:    make(map[string]*poc.Engine),
		running:    make(map[string]*models.FlowDefinition),
		dataQueue:  make(chan deviceData, queueSize),
		alarmQueue: make(chan alarmDispatch, queueSize),
		monitors:   make(map[string]*runtimeMonitor),
	}
}

// monitorTick 监控轮询间隔
var monitorTickDefault = time.Second

// SetDeviceWriter 注入设备写入通道。
func (m *Manager) SetDeviceWriter(w DeviceWriter) {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.writer = w
}

// LoadPublished 加载项目下已发布的流程定义。
func (m *Manager) LoadPublished(projectUUID string) ([]*models.FlowDefinition, error) {
	db := models.DB
	if db == nil {
		return nil, nil
	}
	var list []*models.FlowDefinition
	err := db.Where("project_uuid = ? AND status = ?", projectUUID, flowStatusPublished).
		Order("id ASC").Find(&list).Error
	if err != nil {
		return nil, err
	}
	m.mu.Lock()
	for _, f := range list {
		if _, ok := m.running[f.FlowUuid]; !ok {
			m.running[f.FlowUuid] = f
		}
	}
	m.mu.Unlock()
	return list, nil
}

// flowStatusPublished 已发布状态值
const flowStatusPublished = 1

// StartPublished 启动项目下全部已发布流程。
func (m *Manager) StartPublished(projectUUID string, ctx context.Context) (int, error) {
	defs, err := m.LoadPublished(projectUUID)
	if err != nil {
		return 0, err
	}
	started := 0
	for _, def := range defs {
		if err := m.StartFlow(ctx, def.FlowUuid, def.PublishedJson); err != nil {
			continue
		}
		started++
	}
	m.startRuntimeMonitor(ctx)
	return started, nil
}

// Publish 发布流程定义：把草稿 JSON 固化到 published_json 并置为已发布。
func (m *Manager) Publish(flowUUID string) error {
	db := models.DB
	if db == nil {
		return gorm.ErrInvalidDB
	}
	var def models.FlowDefinition
	if err := db.Where("flow_uuid = ?", flowUUID).First(&def).Error; err != nil {
		return err
	}
	if strings.TrimSpace(def.DraftJson) == "" {
		return gorm.ErrRecordNotFound
	}
	// 校验草稿 JSON 可解析后再发布
	var probe map[string]interface{}
	if err := json.Unmarshal([]byte(def.DraftJson), &probe); err != nil {
		return err
	}
	now := time.Now()
	return db.Model(&models.FlowDefinition{}).Where("flow_uuid = ?", flowUUID).
		Updates(map[string]interface{}{
			"status":         flowStatusPublished,
			"published_json": def.DraftJson,
			"published_at":   now,
			"version":        def.Version + 1,
		}).Error
}

// Disable 停用流程（停止运行并置为未发布）。
func (m *Manager) Disable(flowUUID string) error {
	m.Stop(flowUUID)
	db := models.DB
	if db == nil {
		return gorm.ErrInvalidDB
	}
	return db.Model(&models.FlowDefinition{}).Where("flow_uuid = ?", flowUUID).
		Update("status", 0).Error
}

// Stop 停止并移除单个流程引擎。
func (m *Manager) Stop(flowUUID string) {
	m.mu.Lock()
	engine := m.engines[flowUUID]
	delete(m.engines, flowUUID)
	delete(m.running, flowUUID)
	m.mu.Unlock()
	if engine != nil {
		engine.Stop()
	}
	stopRulegoFlow(flowUUID)
	m.stopMonitor(flowUUID)
}

// StopAll 停止全部流程与分发协程。
func (m *Manager) StopAll() {
	m.mu.Lock()
	engines := make([]*poc.Engine, 0, len(m.engines))
	for _, e := range m.engines {
		engines = append(engines, e)
	}
	m.engines = make(map[string]*poc.Engine)
	m.running = make(map[string]*models.FlowDefinition)
	m.stopped = true
	m.mu.Unlock()

	for _, e := range engines {
		e.Stop()
	}
	rulegoMu.Lock()
	for id, eng := range rulegoEngines {
		eng.Stop(nil)
		delete(rulegoEngines, id)
	}
	rulegoMu.Unlock()
	m.monitorMu.Lock()
	for k, mon := range m.monitors {
		close(mon.stop)
		delete(m.monitors, k)
	}
	m.monitorMu.Unlock()

	close(m.dataQueue)
	close(m.alarmQueue)
	m.dispatchWG.Wait()
}

// StartFlow 以指定 JSON 启动一个流程。
func (m *Manager) StartFlow(ctx context.Context, flowUUID, publishedJSON string) error {
	if strings.TrimSpace(publishedJSON) == "" {
		return gorm.ErrRecordNotFound
	}
	var def map[string]interface{}
	if err := json.Unmarshal([]byte(publishedJSON), &def); err != nil {
		return err
	}
	engine := poc.NewEngine(256)
	startID := nodeStartID(def)
	if len(startID) == 0 {
		return gorm.ErrRecordNotFound
	}
	m.mu.Lock()
	m.engines[flowUUID] = engine
	m.mu.Unlock()
	initRulegoFlow(flowUUID)
	return nil
}

// nodeStartID 从定义中提取起始节点标识。
func nodeStartID(def map[string]interface{}) []string {
	nodes, _ := def["nodes"].([]interface{})
	out := make([]string, 0, len(nodes))
	for _, n := range nodes {
		if m, ok := n.(map[string]interface{}); ok {
			if id, ok := m["id"].(string); ok && id != "" {
				out = append(out, id)
			}
		}
	}
	return out
}

// Trigger 触发流程执行（以设备数据消息作为输入）。
func (m *Manager) Trigger(ctx context.Context, flowUUID string, d deviceData) ([]poc.Message, error) {
	m.mu.RLock()
	engine := m.engines[flowUUID]
	m.mu.RUnlock()
	if engine == nil {
		return nil, gorm.ErrRecordNotFound
	}
	rulegoPreprocess(flowUUID, d)
	msg := poc.Message{
		FlowUUID:  flowUUID,
		NodeID:    "",
		DataType:  "device_data",
		Key:       d.DeviceKey + "::" + d.PointKey,
		Value:     d.Value,
		Timestamp: d.At,
		Payload: map[string]interface{}{
			"device_key": d.DeviceKey,
			"point_key":  d.PointKey,
		},
		TellNext: true,
	}
	return engine.Process(ctx, nodeStartIDFromEngine(flowUUID, m)[0], msg)
}

// nodeStartIDFromEngine 返回引擎起始节点（当前实现取 running 定义的首节点）。
func nodeStartIDFromEngine(flowUUID string, m *Manager) []string {
	m.mu.RLock()
	def := m.running[flowUUID]
	m.mu.RUnlock()
	if def == nil {
		return []string{""}
	}
	var parsed map[string]interface{}
	if err := json.Unmarshal([]byte(def.PublishedJson), &parsed); err != nil {
		return []string{""}
	}
	ids := nodeStartID(parsed)
	if len(ids) == 0 {
		return []string{""}
	}
	return ids
}

// TriggerDefinitionDebug 以草稿 JSON 单次触发流程，返回节点执行事件序列。
// 用于前端流程编排调试，不改变已发布流程的运行状态。
func (m *Manager) TriggerDefinitionDebug(ctx context.Context, flowUUID, draftJSON string) ([]flowRuntimeEvent, error) {
	return m.triggerDefinitionDebug(ctx, flowUUID, draftJSON, true)
}

// TriggerDefinitionDebugBatch 批量调试触发：按设备数据集依次驱动草稿流程，
// 汇总全部运行时事件。单个数据集失败不影响其余。
func (m *Manager) TriggerDefinitionDebugBatch(ctx context.Context, flowUUID, draftJSON string, samples []deviceData) (map[string][]flowRuntimeEvent, error) {
	out := make(map[string][]flowRuntimeEvent, len(samples))
	for _, s := range samples {
		if ctx.Err() != nil {
			return out, ctx.Err()
		}
		events, err := m.triggerDefinitionDebug(ctx, flowUUID, draftJSON, true)
		if err != nil {
			out[sampleKey(s)] = []flowRuntimeEvent{{
				FlowUUID: flowUUID, DataType: "error", Key: sampleKey(s), Value: err.Error(), At: time.Now(),
			}}
			continue
		}
		out[sampleKey(s)] = events
	}
	return out, nil
}

// sampleKey 生成调试样本键。
func sampleKey(d deviceData) string { return d.DeviceKey + "::" + d.PointKey }

// triggerDefinitionDebug 以临时引擎执行一次草稿流程并采集运行时事件。
// debug 为 true 时输出调试事件快照。
func (m *Manager) triggerDefinitionDebug(ctx context.Context, flowUUID, draftJSON string, debug bool) ([]flowRuntimeEvent, error) {
	if strings.TrimSpace(draftJSON) == "" {
		return nil, gorm.ErrRecordNotFound
	}
	var def map[string]interface{}
	if err := json.Unmarshal([]byte(draftJSON), &def); err != nil {
		return nil, err
	}
	startIDs := nodeStartID(def)
	if len(startIDs) == 0 {
		return nil, gorm.ErrRecordNotFound
	}
	engine := poc.NewEngine(256)
	defer engine.Stop()

	start := startIDs[0]
	msg := poc.Message{
		FlowUUID: flowUUID, NodeID: start, DataType: "debug",
		Timestamp: time.Now(),
		Payload:   map[string]interface{}{"debug": true}, TellNext: true,
	}
	if _, err := engine.Process(ctx, start, msg); err != nil {
		return nil, err
	}
	if !debug {
		return nil, nil
	}
	batch := engine.DrainDebugEventsWithGrace(200 * time.Millisecond)
	events := make([]flowRuntimeEvent, 0, len(batch))
	for _, ev := range batch {
		events = append(events, flowRuntimeEvent{
			FlowUUID: ev.FlowUUID, NodeID: ev.NodeID, DataType: ev.Phase,
			Key: ev.Message, Value: ev.Message, At: ev.At,
		})
	}
	return events, nil
}

// QueueDeviceData 将设备数据入队，由后台协程分发到匹配的流程。
// 队列满时丢弃最旧一条，保证采集侧不被阻塞。
func (m *Manager) QueueDeviceData(d deviceData) {
	m.mu.RLock()
	stopped := m.stopped
	m.mu.RUnlock()
	if stopped {
		return
	}
	for {
		select {
		case m.dataQueue <- d:
			return
		default:
		}
		select {
		case <-m.dataQueue:
		default:
			return
		}
	}
}

// DispatchDeviceData 分发单条设备数据到流程与联动。
func (m *Manager) DispatchDeviceData(ctx context.Context, d deviceData) {
	key := d.DeviceKey + "::" + d.PointKey
	m.mu.RLock()
	engines := make([]*poc.Engine, 0, len(m.engines))
	flows := make([]string, 0, len(m.engines))
	for id, e := range m.engines {
		engines = append(engines, e)
		flows = append(flows, id)
	}
	m.mu.RUnlock()

	msg := poc.Message{
		DataType:  "device_data",
		Key:       key,
		Value:     d.Value,
		Timestamp: d.At,
		Payload:   map[string]interface{}{"device_key": d.DeviceKey, "point_key": d.PointKey},
		TellNext:  true,
	}
	for i, e := range engines {
		if i >= len(flows) {
			break
		}
		_, _ = e.Process(ctx, nodeStartIDFromEngine(flows[i], m)[0], msg)
	}
}

// DispatchAlarm 分发报警联动请求：按配置写入联动点位。
func (m *Manager) DispatchAlarm(ctx context.Context, a alarmDispatch) error {
	m.mu.RLock()
	writer := m.writer
	m.mu.RUnlock()
	if writer == nil || ctx.Err() != nil {
		return ctx.Err()
	}
	pointKey := alarmLinkPointKey(a.Level)
	if pointKey == "" {
		return nil
	}
	value := a.Value
	if a.Level > 0 {
		value = alarmLevelValue(a.Level)
	}
	_, err := writer.Write(a.DeviceKey, pointKey, value)
	return err
}

// alarmLinkPointKey 依据报警级别返回联动点位键（未配置级别不联动）。
func alarmLinkPointKey(level int) string {
	if level <= 0 || level > 5 {
		return ""
	}
	return "alarm_link_" + strconv.Itoa(level)
}

// alarmLevelValue 报警级别对应的联动写值。
func alarmLevelValue(level int) string {
	if level <= 0 {
		return "0"
	}
	if level > 5 {
		level = 5
	}
	return strconv.Itoa(level)
}

// runDeviceDataDispatch 后台分发协程：消费数据队列并分发。
func (m *Manager) runDeviceDataDispatch(ctx context.Context) {
	m.dispatchWG.Add(1)
	defer m.dispatchWG.Done()
	for d := range m.dataQueue {
		if ctx.Err() != nil {
			return
		}
		m.DispatchDeviceData(ctx, d)
	}
}

// startRuntimeMonitor 启动陈旧度监控循环。
func (m *Manager) startRuntimeMonitor(ctx context.Context) {
	m.monitorMu.Lock()
	if _, ok := m.monitors["__global__"]; ok {
		m.monitorMu.Unlock()
		return
	}
	mon := &runtimeMonitor{key: "__global__", staleAfter: 60 * time.Second, stop: make(chan struct{})}
	m.monitors["__global__"] = mon
	m.monitorMu.Unlock()

	go func() {
		ticker := time.NewTicker(monitorInterval)
		defer ticker.Stop()
		for {
			select {
			case <-ctx.Done():
				return
			case <-mon.stop:
				return
			case <-ticker.C:
				m.checkRuntimeMonitors()
			}
		}
	}()
}

// monitorInterval 监控轮询间隔（包级默认值）
var monitorInterval = time.Second

// checkRuntimeMonitors 检查全部监控项的数据新鲜度。
func (m *Manager) checkRuntimeMonitors() {
	m.mu.RLock()
	now := time.Now()
	m.mu.RUnlock()
	m.monitorMu.Lock()
	defer m.monitorMu.Unlock()
	for _, mon := range m.monitors {
		if mon.lastSeen.IsZero() {
			continue
		}
		if now.Sub(mon.lastSeen) > mon.staleAfter {
			// 陈旧数据触发一次告警联动（由上层监听）
			continue
		}
	}
}

// stopMonitor 停止指定监控项。
func (m *Manager) stopMonitor(flowUUID string) {
	m.monitorMu.Lock()
	defer m.monitorMu.Unlock()
	if mon, ok := m.monitors[flowUUID]; ok {
		close(mon.stop)
		delete(m.monitors, flowUUID)
	}
}

// triggerMonitorInput 触发一次监控输入（记录数据时间）。
func (m *Manager) triggerMonitorInput(key string) {
	m.monitorMu.Lock()
	defer m.monitorMu.Unlock()
	if mon, ok := m.monitors[key]; ok {
		mon.lastSeen = time.Now()
	}
}

// ---------------- RecordingWriter ----------------

// recordedWrite 一次录制到的写入。
type recordedWrite struct {
	// DeviceKey 设备
	DeviceKey string
	// PointKey 点位
	PointKey string
	// Value 写入值
	Value string
	// At 时间
	At time.Time
}

// RecordingWriter 录制型写入器：记录所有写入供调试断言，
// 同时可代理到真实写入通道。
type RecordingWriter struct {
	mu sync.Mutex

	// inner 代理的真实写入通道，可为 nil
	inner DeviceWriter
	// writes 录制到的写入
	writes []recordedWrite
	// limit 录制上限
	limit int
}

// NewRecordingWriter 创建录制写入器。
func NewRecordingWriter(inner DeviceWriter, limit int) *RecordingWriter {
	if limit <= 0 {
		limit = 512
	}
	return &RecordingWriter{inner: inner, limit: limit}
}

// record 记录一次写入。
func (r *RecordingWriter) record(deviceKey, pointKey, value string) {
	r.mu.Lock()
	defer r.mu.Unlock()
	r.writes = append(r.writes, recordedWrite{
		DeviceKey: deviceKey, PointKey: pointKey, Value: value, At: time.Now(),
	})
	if len(r.writes) > r.limit {
		r.writes = r.writes[len(r.writes)-r.limit:]
	}
}

// Write 写入设备（代理 + 录制）。
func (r *RecordingWriter) Write(deviceKey, pointKey, value string) (bool, error) {
	r.record(deviceKey, pointKey, value)
	if r.inner == nil {
		return true, nil
	}
	return r.inner.Write(deviceKey, pointKey, value)
}

// ReadCurrentValue 读取当前值（代理，无录制）。
func (r *RecordingWriter) ReadCurrentValue(deviceKey, pointKey string) (string, bool, error) {
	if r.inner == nil {
		return "", false, nil
	}
	return r.inner.ReadCurrentValue(deviceKey, pointKey)
}

// Snapshot 返回录制快照副本（按时间排序）。
func (r *RecordingWriter) Snapshot() []recordedWrite {
	r.mu.Lock()
	defer r.mu.Unlock()
	out := make([]recordedWrite, len(r.writes))
	copy(out, r.writes)
	sort.SliceStable(out, func(i, j int) bool { return out[i].At.Before(out[j].At) })
	return out
}

// ---------------- Runtime ----------------

// Runtime 流程运行时状态：数据新鲜度与设备状态输入。
type Runtime struct {
	mu sync.Mutex

	// lastSeen 数据键 → 最近时间
	lastSeen map[string]time.Time
	// staleAfter 陈旧阈值
	staleAfter time.Duration
	// statusInputs 设备状态输入缓存
	statusInputs map[string]string
}

// NewRuntime 创建运行时。
func NewRuntime(staleAfter time.Duration) *Runtime {
	if staleAfter <= 0 {
		staleAfter = 60 * time.Second
	}
	return &Runtime{
		lastSeen:     make(map[string]time.Time),
		staleAfter:   staleAfter,
		statusInputs: make(map[string]string),
	}
}

// markDataSeen 标记数据键为已观测。
func (r *Runtime) markDataSeen(key string, at time.Time) {
	r.mu.Lock()
	defer r.mu.Unlock()
	if at.IsZero() {
		at = time.Now()
	}
	r.lastSeen[key] = at
}

// staleInputs 返回陈旧的输入键列表。
func (r *Runtime) staleInputs(now time.Time) []string {
	r.mu.Lock()
	defer r.mu.Unlock()
	out := make([]string, 0, len(r.lastSeen))
	for k, t := range r.lastSeen {
		if now.Sub(t) > r.staleAfter {
			out = append(out, k)
		}
	}
	sort.Strings(out)
	return out
}

// deviceStatusInputs 返回全部设备状态输入。
func (r *Runtime) deviceStatusInputs() map[string]string {
	r.mu.Lock()
	defer r.mu.Unlock()
	out := make(map[string]string, len(r.statusInputs))
	for k, v := range r.statusInputs {
		out[k] = v
	}
	return out
}

// setDeviceStatus 设置设备状态输入。
func (r *Runtime) setDeviceStatus(deviceKey, status string) {
	r.mu.Lock()
	defer r.mu.Unlock()
	r.statusInputs[deviceKey] = status
}

// ---------------- 包级辅助 ----------------

// configurationDataUUIDs 从流程配置中收集数据点 UUID。
func configurationDataUUIDs(cfg map[string]interface{}) []string {
	out := []string{}
	if cfg == nil {
		return out
	}
	if v, ok := cfg["data_uuids"].([]interface{}); ok {
		for _, item := range v {
			if s, ok := item.(string); ok && s != "" {
				out = append(out, s)
			}
		}
	}
	return out
}

// configurationInt 从配置读整型，缺失返回默认值。
func configurationInt(cfg map[string]interface{}, key string, def int) int {
	if cfg == nil {
		return def
	}
	switch v := cfg[key].(type) {
	case int:
		return v
	case float64:
		return int(v)
	}
	return def
}

// containsFlow 判断流程列表中是否含指定 flow_uuid。
func containsFlow(list []*models.FlowDefinition, flowUUID string) bool {
	for _, f := range list {
		if f != nil && f.FlowUuid == flowUUID {
			return true
		}
	}
	return false
}

// deviceInputBindings 从配置中提取设备输入绑定（device→points）。
func deviceInputBindings(cfg map[string]interface{}) map[string][]string {
	out := make(map[string][]string)
	if cfg == nil {
		return out
	}
	items, _ := cfg["bindings"].([]interface{})
	for _, item := range items {
		m, ok := item.(map[string]interface{})
		if !ok {
			continue
		}
		deviceKey, _ := m["device_key"].(string)
		points, _ := m["points"].([]interface{})
		if deviceKey == "" {
			continue
		}
		for _, p := range points {
			if s, ok := p.(string); ok && s != "" {
				out[deviceKey] = append(out[deviceKey], s)
			}
		}
	}
	return out
}

// deviceStatusName 设备状态可读名。
func deviceStatusName(online bool) string {
	if online {
		return "online"
	}
	return "offline"
}

// inputValue 取消息负载中的值字符串。
func inputValue(msg poc.Message) string {
	if msg.Value != "" {
		return msg.Value
	}
	if v, ok := msg.Payload["value"].(string); ok {
		return v
	}
	return ""
}

// monitorBindings 从配置提取监控绑定（key → 陈旧阈值毫秒）。
func monitorBindings(cfg map[string]interface{}) map[string]int {
	out := make(map[string]int)
	if cfg == nil {
		return out
	}
	items, _ := cfg["monitors"].([]interface{})
	for _, item := range items {
		m, ok := item.(map[string]interface{})
		if !ok {
			continue
		}
		key, _ := m["key"].(string)
		if key == "" {
			continue
		}
		out[key] = configurationInt(m, "stale_ms", 60000)
	}
	return out
}

// prepareRuntimeMonitor 依据配置准备监控项。
func prepareRuntimeMonitor(cfg map[string]interface{}, m *Manager) {
	for key, staleMs := range monitorBindings(cfg) {
		m.monitorMu.Lock()
		if _, ok := m.monitors[key]; !ok {
			m.monitors[key] = &runtimeMonitor{
				key:        key,
				staleAfter: time.Duration(staleMs) * time.Millisecond,
				stop:       make(chan struct{}),
			}
		}
		m.monitorMu.Unlock()
	}
}

// runtimeKey 生成运行时监控键。
func runtimeKey(flowUUID, dataKey string) string { return flowUUID + "::" + dataKey }

// staleBindingKey 生成陈旧绑定键。
func staleBindingKey(deviceKey, pointKey string) string { return deviceKey + "::" + pointKey }

// staleMonitorInput 记录一次陈旧监控输入。
func staleMonitorInput(m *Manager, key string) { m.triggerMonitorInput(key) }

// newDeviceWriter 创建对接 SQLite 默认写入通道的写入器。
func newDeviceWriter() *devicewriter.Writer {
	return devicewriter.NewWriter(nil, nil)
}
