// Package manager —— FcxWeb 逆向还原（Manager.go）。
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

	"fcxweb/backend/internal/flow/devicewriter"
	"fcxweb/backend/internal/flow/poc"
	"fcxweb/backend/internal/models"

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
type runtimeFlowEvent struct {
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
	// projects 流程 UUID → 项目 UUID
	projects map[string]string
	// ctx 管理器生命周期上下文
	ctx context.Context
	// dispatchStarted 数据/报警分发协程是否已启动
	dispatchStarted bool
	// stateMu 节点运行时状态保护
	stateMu sync.Mutex
	// nodeStates 节点缓存（变更过滤/聚合/陈旧检测等）
	nodeStates map[string]*nodeRuntimeState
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
	monitorKey string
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
		projects:   make(map[string]string),
		nodeStates: make(map[string]*nodeRuntimeState),
		dataQueue:  make(chan deviceData, queueSize),
		alarmQueue: make(chan alarmDispatch, queueSize),
		monitors:   make(map[string]*runtimeMonitor),
	}
}

// monitorTick 监控轮询间隔
var monitorTickDefault = time.Second

// SetDeviceWriter 注入设备写入通道。
func (manager *Manager) SetDeviceWriter(deviceWriter DeviceWriter) {
	manager.mu.Lock()
	defer manager.mu.Unlock()
	manager.writer = deviceWriter
}

// LoadPublished 加载项目下已发布的流程定义。
func (manager *Manager) LoadPublished(projectUUID string) ([]*models.FlowDefinition, error) {
	db := models.EnsureDB()
	if db == nil {
		return nil, nil
	}
	var flowDefinitionList []*models.FlowDefinition
	err := db.Where("project_uuid = ? AND (status = ? OR status = ?)", projectUUID, flowStatusPublished, "published").
		Order("id ASC").Find(&flowDefinitionList).Error
	if err != nil {
		return nil, err
	}
	manager.mu.Lock()
	for _, publishedValue := range flowDefinitionList {
		manager.projects[publishedValue.FlowUuid] = publishedValue.ProjectUuid
		if _, ok := manager.running[publishedValue.FlowUuid]; !ok {
			manager.running[publishedValue.FlowUuid] = publishedValue
		}
	}
	manager.mu.Unlock()
	return flowDefinitionList, nil
}

// flowStatusPublished 已发布状态值
const flowStatusPublished = 1

// StartPublished 启动项目下全部已发布流程。
func (manager *Manager) StartPublished(projectUUID string, ctx context.Context) (int, error) {
	if ctx == nil {
		ctx = context.Background()
	}
	manager.mu.Lock()
	manager.ctx = ctx
	manager.mu.Unlock()
	defs, err := manager.LoadPublished(projectUUID)
	if err != nil {
		return 0, err
	}
	started := 0
	for _, def := range defs {
		if err := manager.StartFlow(ctx, def.FlowUuid, def.PublishedJson); err != nil {
			continue
		}
		if def.ProjectUuid != "" {
			manager.mu.Lock()
			manager.projects[def.FlowUuid] = def.ProjectUuid
			manager.mu.Unlock()
		}
		started++
	}
	manager.startDispatch(ctx)
	manager.startRuntimeMonitor(ctx)
	return started, nil
}

// startDispatch 幂等启动数据/报警后台分发协程。
func (manager *Manager) startDispatch(ctx context.Context) {
	if ctx == nil {
		ctx = context.Background()
	}
	manager.mu.Lock()
	if manager.dispatchStarted || manager.stopped {
		manager.mu.Unlock()
		return
	}
	manager.dispatchStarted = true
	manager.ctx = ctx
	manager.mu.Unlock()
	manager.dispatchWG.Add(2)
	go func() {
		defer manager.dispatchWG.Done()
		for currentData := range manager.dataQueue {
			if ctx.Err() != nil {
				return
			}
			manager.DispatchDeviceData(ctx, currentData)
		}
	}()
	go func() {
		defer manager.dispatchWG.Done()
		for alarmItem := range manager.alarmQueue {
			if ctx.Err() != nil {
				return
			}
			_ = manager.DispatchAlarm(ctx, alarmItem)
		}
	}()
}

// Publish 发布流程定义：校验草稿 → 固化 published_json → 重建运行引擎；失败回滚。
func (manager *Manager) Publish(flowUUID string) error {
	db := models.EnsureDB()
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
	if err := manager.ValidateFlowDefinition(def.ProjectUuid, def.DraftJson); err != nil {
		return err
	}
	oldPublished := def.PublishedJson
	oldStatus := def.Status
	oldVersion := def.Version
	now := time.Now()
	if err := db.Model(&models.FlowDefinition{}).Where("flow_uuid = ?", flowUUID).
		Updates(map[string]interface{}{
			"status":         flowStatusPublished,
			"published_json": def.DraftJson,
			"published_at":   now,
			"version":        oldVersion + 1,
		}).Error; err != nil {
		return err
	}
	ctx := manager.lifecycleContext()
	manager.mu.Lock()
	manager.projects[flowUUID] = def.ProjectUuid
	manager.mu.Unlock()
	if err := manager.StartFlow(ctx, flowUUID, def.DraftJson); err != nil {
		// 回滚数据库与旧运行引擎
		_ = db.Model(&models.FlowDefinition{}).Where("flow_uuid = ?", flowUUID).
			Updates(map[string]interface{}{
				"status": oldStatus, "published_json": oldPublished,
				"version": oldVersion,
			}).Error
		if strings.TrimSpace(oldPublished) != "" {
			_ = manager.StartFlow(ctx, flowUUID, oldPublished)
		} else {
			manager.Stop(flowUUID)
		}
		return err
	}
	return nil
}

// Enable 重新启用已发布流程。
func (manager *Manager) Enable(flowUUID string) error {
	db := models.EnsureDB()
	if db == nil {
		return gorm.ErrInvalidDB
	}
	var def models.FlowDefinition
	if err := db.Where("flow_uuid = ?", flowUUID).First(&def).Error; err != nil {
		return err
	}
	if strings.TrimSpace(def.PublishedJson) == "" {
		return gorm.ErrRecordNotFound
	}
	if err := db.Model(&models.FlowDefinition{}).Where("flow_uuid = ?", flowUUID).
		Update("status", flowStatusPublished).Error; err != nil {
		return err
	}
	manager.mu.Lock()
	manager.projects[flowUUID] = def.ProjectUuid
	manager.mu.Unlock()
	return manager.StartFlow(manager.lifecycleContext(), flowUUID, def.PublishedJson)
}

// Disable 停用流程（停止运行并置为未发布）。
func (manager *Manager) Disable(flowUUID string) error {
	manager.Stop(flowUUID)
	db := models.EnsureDB()
	if db == nil {
		return gorm.ErrInvalidDB
	}
	return db.Model(&models.FlowDefinition{}).Where("flow_uuid = ?", flowUUID).
		Update("status", 0).Error
}

func (manager *Manager) lifecycleContext() context.Context {
	manager.mu.RLock()
	ctx := manager.ctx
	manager.mu.RUnlock()
	if ctx == nil {
		return context.Background()
	}
	return ctx
}

// Stop 停止并移除单个流程引擎。
func (manager *Manager) Stop(flowUUID string) {
	manager.mu.Lock()
	engine := manager.engines[flowUUID]
	delete(manager.engines, flowUUID)
	delete(manager.running, flowUUID)
	delete(manager.projects, flowUUID)
	manager.mu.Unlock()
	if engine != nil {
		engine.Stop()
	}
	stopRulegoFlow(flowUUID)
	manager.stopMonitor(flowUUID)
}

// StopAll 停止全部流程与分发协程。
func (manager *Manager) StopAll() {
	manager.mu.Lock()
	if manager.stopped {
		manager.mu.Unlock()
		return
	}
	engines := make([]*poc.Engine, 0, len(manager.engines))
	for _, allValue := range manager.engines {
		engines = append(engines, allValue)
	}
	manager.engines = make(map[string]*poc.Engine)
	manager.running = make(map[string]*models.FlowDefinition)
	manager.projects = make(map[string]string)
	manager.stopped = true
	started := manager.dispatchStarted
	manager.dispatchStarted = false
	manager.mu.Unlock()

	for _, currentAllValue := range engines {
		currentAllValue.Stop()
	}
	rulegoMu.Lock()
	for recordID, eng := range rulegoEngines {
		eng.Stop(nil)
		delete(rulegoEngines, recordID)
	}
	rulegoMu.Unlock()
	manager.monitorMu.Lock()
	for allKey, mon := range manager.monitors {
		close(mon.stop)
		delete(manager.monitors, allKey)
	}
	manager.monitorMu.Unlock()

	if started {
		close(manager.dataQueue)
		close(manager.alarmQueue)
		manager.dispatchWG.Wait()
	}
}

// StartFlow 以指定 JSON 启动（或重建）一个流程。
func (manager *Manager) StartFlow(ctx context.Context, flowUUID, publishedJSON string) error {
	if strings.TrimSpace(publishedJSON) == "" {
		return gorm.ErrRecordNotFound
	}
	if ctx == nil {
		ctx = context.Background()
	}
	def, err := poc.ParseDefinition(publishedJSON)
	if err != nil {
		return err
	}
	projectUUID := manager.projectOf(flowUUID)
	engine := poc.NewEngine(256, poc.WithContext(ctx))
	engine.RegisterNode("*", func() poc.Node {
		return &runtimeNode{manager: manager, flowUUID: flowUUID, projectUUID: projectUUID}
	})
	if err := engine.CompileDefinition(publishedJSON); err != nil {
		return err
	}
	manager.mu.Lock()
	oldEngine := manager.engines[flowUUID]
	manager.engines[flowUUID] = engine
	if currentDef, loadErr := manager.loadFlowDefinition(flowUUID); loadErr == nil {
		manager.running[flowUUID] = currentDef
		manager.projects[flowUUID] = currentDef.ProjectUuid
	} else {
		manager.running[flowUUID] = &models.FlowDefinition{
			FlowUuid: flowUUID, ProjectUuid: projectUUID, Status: flowStatusPublished, PublishedJson: publishedJSON,
		}
	}
	manager.mu.Unlock()
	if oldEngine != nil && oldEngine != engine {
		oldEngine.Stop()
	}
	initRulegoFlow(flowUUID)
	_ = def
	manager.mu.Lock()
	manager.stopped = false
	manager.mu.Unlock()
	return nil
}

func (manager *Manager) loadFlowDefinition(flowUUID string) (*models.FlowDefinition, error) {
	db := models.EnsureDB()
	if db == nil {
		return nil, gorm.ErrInvalidDB
	}
	var def models.FlowDefinition
	if err := db.Where("flow_uuid = ?", flowUUID).First(&def).Error; err != nil {
		return nil, err
	}
	return &def, nil
}

func (manager *Manager) projectOf(flowUUID string) string {
	manager.mu.RLock()
	project := manager.projects[flowUUID]
	manager.mu.RUnlock()
	if project != "" {
		return project
	}
	if def, err := manager.loadFlowDefinition(flowUUID); err == nil && def != nil {
		project = def.ProjectUuid
		manager.mu.Lock()
		manager.projects[flowUUID] = project
		manager.mu.Unlock()
	}
	return project
}

// nodeStartID 从定义中提取起始节点标识。
func nodeStartID(def map[string]interface{}) []string {
	nodes, _ := def["nodes"].([]interface{})
	out := make([]string, 0, len(nodes))
	for _, nodeValue := range nodes {
		if mapping, ok := nodeValue.(map[string]interface{}); ok {
			if nodeID, ok := mapping["id"].(string); ok && nodeID != "" {
				out = append(out, nodeID)
			}
		}
	}
	return out
}

// Trigger 触发流程执行（以设备数据消息作为输入）。
func (manager *Manager) Trigger(ctx context.Context, flowUUID string, currentDeviceData deviceData) ([]poc.Message, error) {
	manager.mu.RLock()
	engine := manager.engines[flowUUID]
	manager.mu.RUnlock()
	if engine == nil {
		return nil, gorm.ErrRecordNotFound
	}
	rulegoPreprocess(flowUUID, currentDeviceData)
	deviceUUID, pointUUID := currentDeviceData.DeviceKey, currentDeviceData.PointKey
	if strings.Contains(deviceUUID, "/") && pointUUID == "" {
		parts := strings.SplitN(deviceUUID, "/", 2)
		deviceUUID, pointUUID = parts[0], parts[1]
	}
	triggerMessage := poc.Message{
		FlowUUID:  flowUUID,
		NodeID:    "",
		DataType:  "device_data",
		Key:       deviceUUID + "::" + pointUUID,
		Value:     currentDeviceData.Value,
		Timestamp: currentDeviceData.At,
		Payload: map[string]interface{}{
			"device_key": deviceUUID,
			"point_key":  pointUUID,
			"device_uuid": deviceUUID,
			"point_uuid":  pointUUID,
			"value":       currentDeviceData.Value,
		},
		TellNext: true,
	}
	startNodes := engine.StartNodes()
	if len(startNodes) == 0 {
		startNodes = nodeStartIDFromEngine(flowUUID, manager)
	}
	if len(startNodes) == 0 {
		return nil, gorm.ErrRecordNotFound
	}
	var allOut []poc.Message
	var firstErr error
	for _, startID := range startNodes {
		out, err := engine.Process(ctx, startID, triggerMessage)
		allOut = append(allOut, out...)
		if err != nil && firstErr == nil {
			firstErr = err
		}
	}
	return allOut, firstErr
}

// nodeStartIDFromEngine 返回引擎起始节点（当前实现取 running 定义的首节点）。
func nodeStartIDFromEngine(flowUUID string, manager *Manager) []string {
	manager.mu.RLock()
	def := manager.running[flowUUID]
	manager.mu.RUnlock()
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
func (manager *Manager) TriggerDefinitionDebug(ctx context.Context, flowUUID, draftJSON string) ([]runtimeFlowEvent, error) {
	return manager.triggerDefinitionDebug(ctx, flowUUID, draftJSON, true)
}

// TriggerDefinitionDebugBatch 批量调试触发：按设备数据集依次驱动草稿流程，
// 汇总全部运行时事件。单个数据集失败不影响其余。
func (manager *Manager) TriggerDefinitionDebugBatch(ctx context.Context, flowUUID, draftJSON string, samples []deviceData) (map[string][]runtimeFlowEvent, error) {
	out := make(map[string][]runtimeFlowEvent, len(samples))
	for _, batchValue := range samples {
		if ctx.Err() != nil {
			return out, ctx.Err()
		}
		events, err := manager.triggerDefinitionDebug(ctx, flowUUID, draftJSON, true)
		if err != nil {
			out[sampleKey(batchValue)] = []runtimeFlowEvent{{
				FlowUUID: flowUUID, DataType: "error", Key: sampleKey(batchValue), Value: err.Error(), At: time.Now(),
			}}
			continue
		}
		out[sampleKey(batchValue)] = events
	}
	return out, nil
}

// sampleKey 生成调试样本键。
func sampleKey(currentDeviceData deviceData) string {
	return currentDeviceData.DeviceKey + "::" + currentDeviceData.PointKey
}

// triggerDefinitionDebug 以临时引擎执行一次草稿流程并采集运行时事件。
// debug 为 true 时输出调试事件快照。
func (manager *Manager) triggerDefinitionDebug(ctx context.Context, flowUUID, draftJSON string, debug bool) ([]runtimeFlowEvent, error) {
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
	debugMessage := poc.Message{
		FlowUUID: flowUUID, NodeID: start, DataType: "debug",
		Timestamp: time.Now(),
		Payload:   map[string]interface{}{"debug": true}, TellNext: true,
	}
	if _, err := engine.Process(ctx, start, debugMessage); err != nil {
		return nil, err
	}
	if !debug {
		return nil, nil
	}
	batch := engine.DrainDebugEventsWithGrace(200 * time.Millisecond)
	events := make([]runtimeFlowEvent, 0, len(batch))
	for _, ev := range batch {
		events = append(events, flowRuntimeEvent(ev))
	}
	return events, nil
}

// QueueDeviceData 将设备数据入队，由后台协程分发到匹配的流程。
// 队列满时丢弃最旧一条，保证采集侧不被阻塞。
func (manager *Manager) QueueDeviceData(currentDeviceData deviceData) {
	manager.mu.RLock()
	stopped := manager.stopped
	manager.mu.RUnlock()
	if stopped {
		return
	}
	for {
		select {
		case manager.dataQueue <- currentDeviceData:
			return
		default:
		}
		select {
		case <-manager.dataQueue:
		default:
			return
		}
	}
}

// DispatchDeviceData 分发单条设备数据到流程与联动。
func (manager *Manager) DispatchDeviceData(ctx context.Context, currentDeviceData deviceData) {
	if ctx == nil {
		ctx = context.Background()
	}
	deviceUUID, pointUUID := currentDeviceData.DeviceKey, currentDeviceData.PointKey
	if strings.Contains(deviceUUID, "/") && pointUUID == "" {
		parts := strings.SplitN(deviceUUID, "/", 2)
		deviceUUID, pointUUID = parts[0], parts[1]
	}
	deviceKey := deviceUUID + "::" + pointUUID
	manager.mu.RLock()
	type flowEntry struct {
		uuid   string
		engine *poc.Engine
		def    *models.FlowDefinition
	}
	entries := make([]flowEntry, 0, len(manager.engines))
	for deviceID, engineValue := range manager.engines {
		entries = append(entries, flowEntry{uuid: deviceID, engine: engineValue, def: manager.running[deviceID]})
	}
	manager.mu.RUnlock()
	for _, entry := range entries {
		if ctx.Err() != nil {
			return
		}
		if !manager.flowAcceptsData(entry.def, deviceUUID, pointUUID) {
			continue
		}
		startNodes := entry.engine.StartNodes()
		if len(startNodes) == 0 {
			continue
		}
		basePayload := map[string]interface{}{
			"device_key": deviceUUID, "point_key": pointUUID,
			"device_uuid": deviceUUID, "point_uuid": pointUUID,
			"value": currentDeviceData.Value,
		}
		payloadJSON, _ := json.Marshal(basePayload)
		_, _ = manager.executeWithRun(ctx, entry.uuid, "device_data", string(payloadJSON), func(runCtx context.Context, runUUID string) ([]poc.Message, error) {
			payload := map[string]interface{}{}
			for k, v := range basePayload {
				payload[k] = v
			}
			payload["_run_uuid"] = runUUID
			deviceMessage := poc.Message{
				FlowUUID:  entry.uuid,
				DataType:  "device_data",
				Key:       deviceKey,
				Value:     currentDeviceData.Value,
				Timestamp: currentDeviceData.At,
				Payload:   payload,
				TellNext:  true,
			}
			var out []poc.Message
			var firstErr error
			for _, startID := range startNodes {
				msgs, err := entry.engine.Process(runCtx, startID, deviceMessage)
				out = append(out, msgs...)
				if err != nil && firstErr == nil {
					firstErr = err
				}
			}
			return out, firstErr
		})
	}
}

// DispatchAlarm 分发报警联动请求：按配置写入联动点位。
func (manager *Manager) DispatchAlarm(ctx context.Context, currentAlarmDispatch alarmDispatch) error {
	manager.mu.RLock()
	writer := manager.writer
	manager.mu.RUnlock()
	if writer == nil || ctx.Err() != nil {
		return ctx.Err()
	}
	pointKey := alarmLinkPointKey(currentAlarmDispatch.Level)
	if pointKey == "" {
		return nil
	}
	rawFieldValue := currentAlarmDispatch.Value
	if currentAlarmDispatch.Level > 0 {
		rawFieldValue = alarmLevelValue(currentAlarmDispatch.Level)
	}
	_, err := writer.Write(currentAlarmDispatch.DeviceKey, pointKey, rawFieldValue)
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
func (manager *Manager) runDeviceDataDispatch(ctx context.Context) {
	manager.dispatchWG.Add(1)
	defer manager.dispatchWG.Done()
	for dispatchKey := range manager.dataQueue {
		if ctx.Err() != nil {
			return
		}
		manager.DispatchDeviceData(ctx, dispatchKey)
	}
}

// startRuntimeMonitor 启动陈旧度监控循环。
func (manager *Manager) startRuntimeMonitor(ctx context.Context) {
	manager.monitorMu.Lock()
	if _, ok := manager.monitors["__global__"]; ok {
		manager.monitorMu.Unlock()
		return
	}
	mon := &runtimeMonitor{monitorKey: "__global__", staleAfter: 60 * time.Second, stop: make(chan struct{})}
	manager.monitors["__global__"] = mon
	manager.monitorMu.Unlock()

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
				manager.checkRuntimeMonitors()
			}
		}
	}()
}

// monitorInterval 监控轮询间隔（包级默认值）
var monitorInterval = time.Second

// checkRuntimeMonitors 检查全部监控项的数据新鲜度。
func (manager *Manager) checkRuntimeMonitors() {
	manager.mu.RLock()
	now := time.Now()
	manager.mu.RUnlock()
	manager.monitorMu.Lock()
	defer manager.monitorMu.Unlock()
	for _, mon := range manager.monitors {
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
func (manager *Manager) stopMonitor(flowUUID string) {
	manager.monitorMu.Lock()
	defer manager.monitorMu.Unlock()
	if mon, ok := manager.monitors[flowUUID]; ok {
		close(mon.stop)
		delete(manager.monitors, flowUUID)
	}
}

// triggerMonitorInput 触发一次监控输入（记录数据时间）。
func (manager *Manager) triggerMonitorInput(lookupKey string) {
	manager.monitorMu.Lock()
	defer manager.monitorMu.Unlock()
	if mon, ok := manager.monitors[lookupKey]; ok {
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
func (recordingWriter *RecordingWriter) record(deviceKey, pointKey, textContent string) {
	recordingWriter.mu.Lock()
	defer recordingWriter.mu.Unlock()
	recordingWriter.writes = append(recordingWriter.writes, recordedWrite{
		DeviceKey: deviceKey, PointKey: pointKey, Value: textContent, At: time.Now(),
	})
	if len(recordingWriter.writes) > recordingWriter.limit {
		recordingWriter.writes = recordingWriter.writes[len(recordingWriter.writes)-recordingWriter.limit:]
	}
}

// Write 写入设备（代理 + 录制）。
func (recordingWriter *RecordingWriter) Write(deviceKey, pointKey, textContent string) (bool, error) {
	recordingWriter.record(deviceKey, pointKey, textContent)
	if recordingWriter.inner == nil {
		return true, nil
	}
	return recordingWriter.inner.Write(deviceKey, pointKey, textContent)
}

// ReadCurrentValue 读取当前值（代理，无录制）。
func (recordingWriter *RecordingWriter) ReadCurrentValue(deviceKey, pointKey string) (string, bool, error) {
	if recordingWriter.inner == nil {
		return "", false, nil
	}
	return recordingWriter.inner.ReadCurrentValue(deviceKey, pointKey)
}

// Snapshot 返回录制快照副本（按时间排序）。
func (recordingWriter *RecordingWriter) Snapshot() []recordedWrite {
	recordingWriter.mu.Lock()
	defer recordingWriter.mu.Unlock()
	out := make([]recordedWrite, len(recordingWriter.writes))
	copy(out, recordingWriter.writes)
	sort.SliceStable(out, func(i, count int) bool { return out[i].At.Before(out[count].At) })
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
func (runtime *Runtime) markDataSeen(lookupKey string, at time.Time) {
	runtime.mu.Lock()
	defer runtime.mu.Unlock()
	if at.IsZero() {
		at = time.Now()
	}
	runtime.lastSeen[lookupKey] = at
}

// staleInputs 返回陈旧的输入键列表。
func (runtime *Runtime) staleInputs(now time.Time) []string {
	runtime.mu.Lock()
	defer runtime.mu.Unlock()
	out := make([]string, 0, len(runtime.lastSeen))
	for inputsKey, inputsValue := range runtime.lastSeen {
		if now.Sub(inputsValue) > runtime.staleAfter {
			out = append(out, inputsKey)
		}
	}
	sort.Strings(out)
	return out
}

// deviceStatusInputs 返回全部设备状态输入。
func (runtime *Runtime) deviceStatusInputs() map[string]string {
	runtime.mu.Lock()
	defer runtime.mu.Unlock()
	out := make(map[string]string, len(runtime.statusInputs))
	for inputsKey, inputsValue := range runtime.statusInputs {
		out[inputsKey] = inputsValue
	}
	return out
}

// setDeviceStatus 设置设备状态输入。
func (runtime *Runtime) setDeviceStatus(deviceKey, status string) {
	runtime.mu.Lock()
	defer runtime.mu.Unlock()
	runtime.statusInputs[deviceKey] = status
}

// ---------------- 包级辅助 ----------------

// configurationDataUUIDs 从流程配置中收集数据点 UUID。
func configurationDataUUIDs(cfg map[string]interface{}) []string {
	out := []string{}
	if cfg == nil {
		return out
	}
	if dsList, ok := cfg["data_uuids"].([]interface{}); ok {
		for _, dsItem := range dsList {
			if text, ok := dsItem.(string); ok && text != "" {
				out = append(out, text)
			}
		}
	}
	return out
}

// configurationInt 从配置读整型，缺失返回默认值。
func configurationInt(cfg map[string]interface{}, lookupKey string, def int) int {
	if cfg == nil {
		return def
	}
	switch configurationValue := cfg[lookupKey].(type) {
	case int:
		return configurationValue
	case float64:
		return int(configurationValue)
	}
	return def
}

// containsFlow 判断流程列表中是否含指定 flow_uuid。
func containsFlow(flowDefinitionList []*models.FlowDefinition, flowUUID string) bool {
	for _, flowValue := range flowDefinitionList {
		if flowValue != nil && flowValue.FlowUuid == flowUUID {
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
	bindingsList, _ := cfg["bindings"].([]interface{})
	for _, bindingsItem := range bindingsList {
		mapping, ok := bindingsItem.(map[string]interface{})
		if !ok {
			continue
		}
		deviceKey, _ := mapping["device_key"].(string)
		points, _ := mapping["points"].([]interface{})
		if deviceKey == "" {
			continue
		}
		for _, bindingsValue := range points {
			if text, ok := bindingsValue.(string); ok && text != "" {
				out[deviceKey] = append(out[deviceKey], text)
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
func inputValue(alarmMessage poc.Message) string {
	if alarmMessage.Value != "" {
		return alarmMessage.Value
	}
	if text, ok := alarmMessage.Payload["value"].(string); ok {
		return text
	}
	return ""
}

// monitorBindings 从配置提取监控绑定（key → 陈旧阈值毫秒）。
func monitorBindings(cfg map[string]interface{}) map[string]int {
	out := make(map[string]int)
	if cfg == nil {
		return out
	}
	bindingsList, _ := cfg["monitors"].([]interface{})
	for _, bindingsItem := range bindingsList {
		mapping, ok := bindingsItem.(map[string]interface{})
		if !ok {
			continue
		}
		bindingsKey, _ := mapping["key"].(string)
		if bindingsKey == "" {
			continue
		}
		out[bindingsKey] = configurationInt(mapping, "stale_ms", 60000)
	}
	return out
}

// prepareRuntimeMonitor 依据配置准备监控项。
func prepareRuntimeMonitor(cfg map[string]interface{}, manager *Manager) {
	for monitorKey, staleMs := range monitorBindings(cfg) {
		manager.monitorMu.Lock()
		if _, ok := manager.monitors[monitorKey]; !ok {
			manager.monitors[monitorKey] = &runtimeMonitor{
				monitorKey: monitorKey,
				staleAfter: time.Duration(staleMs) * time.Millisecond,
				stop:       make(chan struct{}),
			}
		}
		manager.monitorMu.Unlock()
	}
}

// runtimeKey 生成运行时监控键。
func runtimeKey(flowUUID, dataKey string) string { return flowUUID + "::" + dataKey }

// staleBindingKey 生成陈旧绑定键。
func staleBindingKey(deviceKey, pointKey string) string { return deviceKey + "::" + pointKey }

// staleMonitorInput 记录一次陈旧监控输入。
func staleMonitorInput(manager *Manager, lookupKey string) { manager.triggerMonitorInput(lookupKey) }

// newDeviceWriter 创建对接 SQLite 默认写入通道的写入器。
func newDeviceWriter() *devicewriter.Writer {
	return devicewriter.NewWriter(nil, nil)
}
