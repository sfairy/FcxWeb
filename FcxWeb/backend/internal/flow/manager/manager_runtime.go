package manager

import (
	"context"
	"crypto/rand"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"strconv"
	"strings"
	"sync"
	"time"

	"gorm.io/gorm"

	"fcxweb/backend/internal/flow/poc"
	"fcxweb/backend/internal/models"
)

// FlowRunResult 一次流程触发的执行结果。
type FlowRunResult struct {
	RunUUID     string            `json:"run_id"`
	FlowUUID    string            `json:"flow_uuid"`
	ProjectUUID string            `json:"project_uuid,omitempty"`
	TriggerType string            `json:"trigger_type"`
	Status      string            `json:"status"`
	Success     bool              `json:"success"`
	Error       string            `json:"error,omitempty"`
	Outputs     []poc.Message     `json:"outputs"`
	StartedAt   time.Time         `json:"started_at"`
	FinishedAt  time.Time         `json:"finished_at"`
	DurationMs  int64             `json:"duration_ms"`
	Meta        map[string]string `json:"-"`
}

type nodeRuntimeState struct {
	lastValue  string
	lastChange time.Time
	aggregate  map[string]interface{}
	window     []windowSample
	lastSeen   map[string]time.Time
}

type windowSample struct {
	value float64
	at    time.Time
}

// Default 返回进程级全局流程管理器（应用启动时由 InitDefault 初始化）。
var (
	defaultManager *Manager
	managerMu      sync.Mutex
)

// Default 获取全局流程管理器。
func Default() *Manager {
	managerMu.Lock()
	defer managerMu.Unlock()
	if defaultManager == nil {
		defaultManager = NewManager(1024, 5*time.Second)
	}
	return defaultManager
}

// SetDefault 替换全局流程管理器（测试/装配用）。
func SetDefault(m *Manager) {
	managerMu.Lock()
	defaultManager = m
	managerMu.Unlock()
}

// InitDefault 使用应用级长生命周期上下文初始化全局流程管理器并加载全部已发布流程。
func InitDefault(ctx context.Context) (*Manager, error) {
	if ctx == nil {
		ctx = context.Background()
	}
	mgr := Default()
	mgr.mu.Lock()
	mgr.ctx = ctx
	mgr.stopped = false
	mgr.mu.Unlock()
	db := models.EnsureDB()
	if db == nil || !db.Migrator().HasTable("flow_definition") {
		mgr.startDispatch(ctx)
		return mgr, nil
	}
	var projectUUIDs []string
	if err := db.Model(&models.FlowDefinition{}).
		Where("status = ? OR status = ?", flowStatusPublished, "published").
		Distinct().Pluck("project_uuid", &projectUUIDs).Error; err != nil {
		return mgr, err
	}
	var firstErr error
	for _, projectUUID := range projectUUIDs {
		if _, err := mgr.StartPublished(projectUUID, ctx); err != nil && firstErr == nil {
			firstErr = err
		}
	}
	mgr.startDispatch(ctx)
	return mgr, firstErr
}

// EnsureFlowLoaded 若流程未运行但已发布，则按需加载（处理服务启动后新增/发布）。
func (manager *Manager) EnsureFlowLoaded(projectUUID, flowUUID string) error {
	manager.mu.RLock()
	engine := manager.engines[flowUUID]
	manager.mu.RUnlock()
	if engine != nil {
		return nil
	}
	db := models.EnsureDB()
	if db == nil {
		return gorm.ErrInvalidDB
	}
	var def models.FlowDefinition
	query := db.Where("flow_uuid = ?", flowUUID)
	if projectUUID != "" {
		query = query.Where("project_uuid = ?", projectUUID)
	}
	if err := query.First(&def).Error; err != nil {
		return err
	}
	if fmt.Sprint(def.Status) != strconv.Itoa(flowStatusPublished) && fmt.Sprint(def.Status) != "published" {
		return fmt.Errorf("流程未发布或已停用: %s", flowUUID)
	}
	if strings.TrimSpace(def.PublishedJson) == "" {
		return fmt.Errorf("流程未发布: %s", flowUUID)
	}
	manager.mu.Lock()
	manager.projects[flowUUID] = def.ProjectUuid
	manager.mu.Unlock()
	return manager.StartFlow(manager.lifecycleContext(), flowUUID, def.PublishedJson)
}

// TriggerFlow 手动/接口触发已发布流程（支持同步/异步与运行记录）。
func (manager *Manager) TriggerFlow(ctx context.Context, projectUUID, flowUUID string, input map[string]interface{}, triggerType string, async bool) (*FlowRunResult, error) {
	if ctx == nil {
		ctx = context.Background()
	}
	if strings.TrimSpace(triggerType) == "" {
		triggerType = "manual"
	}
	if err := manager.EnsureFlowLoaded(projectUUID, flowUUID); err != nil {
		return nil, err
	}
	manager.mu.RLock()
	engine := manager.engines[flowUUID]
	project := manager.projects[flowUUID]
	manager.mu.RUnlock()
	if engine == nil {
		return nil, gorm.ErrRecordNotFound
	}
	if project == "" {
		project = projectUUID
	}
	normalized := normalizeFlowInput(input)
	payloadJSON, _ := json.Marshal(normalized)
	msg := buildTriggerMessage(flowUUID, normalized)
	runUUID := newRunUUID()
	started := time.Now()
	manager.createFlowRun(runUUID, flowUUID, project, triggerType, string(payloadJSON), "", started)
	result := &FlowRunResult{
		RunUUID: runUUID, FlowUUID: flowUUID, ProjectUUID: project,
		TriggerType: triggerType, Status: "running", StartedAt: started,
		Outputs: []poc.Message{}, Meta: map[string]string{},
	}
	runFn := func() {
		outputs, err := manager.executeEngineMessages(ctx, engine, msg, runUUID)
		finished := time.Now()
		status := "success"
		success := true
		errText := ""
		if err != nil {
			status = "failed"
			success = false
			errText = err.Error()
		}
		outputsJSON, _ := json.Marshal(outputs)
		manager.finishFlowRun(runUUID, status, success, errText, string(outputsJSON), finished)
		result.Status = status
		result.Success = success
		result.Error = errText
		result.Outputs = outputs
		result.FinishedAt = finished
		result.DurationMs = finished.Sub(started).Milliseconds()
	}
	if async {
		go runFn()
		return result, nil
	}
	runFn()
	if !result.Success {
		return result, flowResultError(result)
	}
	return result, nil
}

func flowResultError(result *FlowRunResult) error {
	if result != nil && !result.Success {
		if result.Error != "" {
			return errors.New(result.Error)
		}
		return errors.New("流程执行失败")
	}
	return nil
}

// TriggerPublished 触发指定已发布流程（项目自动解析）。
func (manager *Manager) TriggerPublished(ctx context.Context, flowUUID string, input map[string]interface{}) (*FlowRunResult, error) {
	return manager.TriggerFlow(ctx, manager.projectOf(flowUUID), flowUUID, input, "manual", false)
}

// TriggerDefinitionWithRun 按草稿定义单次调试执行并记录运行。
func (manager *Manager) TriggerDefinitionWithRun(ctx context.Context, projectUUID, flowUUID, draftJSON string, input map[string]interface{}) (*FlowRunResult, error) {
	if ctx == nil {
		ctx = context.Background()
	}
	engine := poc.NewEngine(256, poc.WithContext(ctx))
	engine.RegisterNode("*", func() poc.Node {
		return &runtimeNode{manager: manager, flowUUID: flowUUID, projectUUID: projectUUID}
	})
	if err := engine.CompileDefinition(draftJSON); err != nil {
		return nil, err
	}
	defer engine.Stop()
	normalized := normalizeFlowInput(input)
	payloadJSON, _ := json.Marshal(normalized)
	runUUID := newRunUUID()
	started := time.Now()
	manager.createFlowRun(runUUID, flowUUID, projectUUID, "debug", string(payloadJSON), "", started)
	msg := buildTriggerMessage(flowUUID, normalized)
	outputs, err := manager.executeEngineMessages(ctx, engine, msg, runUUID)
	finished := time.Now()
	status := "success"
	success := true
	errText := ""
	if err != nil {
		status = "failed"
		success = false
		errText = err.Error()
	}
	outputsJSON, _ := json.Marshal(outputs)
	manager.finishFlowRun(runUUID, status, success, errText, string(outputsJSON), finished)
	return &FlowRunResult{
		RunUUID: runUUID, FlowUUID: flowUUID, ProjectUUID: projectUUID, TriggerType: "debug",
		Status: status, Success: success, Error: errText, Outputs: outputs,
		StartedAt: started, FinishedAt: finished, DurationMs: finished.Sub(started).Milliseconds(),
	}, flowResultError(&FlowRunResult{Success: success, Error: errText})
}

func normalizeFlowInput(input map[string]interface{}) map[string]interface{} {
	out := map[string]interface{}{}
	for key, value := range input {
		out[key] = value
		if nested, ok := value.(map[string]interface{}); ok && strings.EqualFold(key, "payload") {
			for nk, nv := range nested {
				if _, exists := out[nk]; !exists {
					out[nk] = nv
				}
			}
		}
	}
	// 统一 device/point 字段命名
	pick := func(keys ...string) interface{} {
		for _, key := range keys {
			if value, ok := out[key]; ok && value != nil && fmt.Sprint(value) != "" {
				return value
			}
		}
		return nil
	}
	if value := pick("device_uuid", "deviceUuid", "device_key", "deviceKey", "device"); value != nil {
		text := fmt.Sprint(value)
		if strings.Contains(text, "/") {
			parts := strings.SplitN(text, "/", 2)
			if _, ok := out["device_uuid"]; !ok {
				out["device_uuid"] = parts[0]
			}
			if _, ok := out["point_uuid"]; !ok {
				out["point_uuid"] = parts[1]
			}
		} else if _, ok := out["device_uuid"]; !ok {
			out["device_uuid"] = text
		}
	}
	if value := pick("point_uuid", "pointUuid", "point_key", "pointKey", "data_uuid", "dataUuid", "point", "data"); value != nil {
		if _, ok := out["point_uuid"]; !ok {
			out["point_uuid"] = fmt.Sprint(value)
		}
	}
	if value := pick("value", "val", "data_value"); value != nil {
		out["value"] = value
	}
	return out
}

func buildTriggerMessage(flowUUID string, payload map[string]interface{}) poc.Message {
	value := ""
	if raw, ok := payload["value"]; ok && raw != nil {
		value = fmt.Sprint(raw)
	} else if raw, ok := payload["val"]; ok && raw != nil {
		value = fmt.Sprint(raw)
	}
	deviceUUID, _ := payload["device_uuid"].(string)
	pointUUID, _ := payload["point_uuid"].(string)
	key := ""
	if raw, ok := payload["key"].(string); ok && raw != "" {
		key = raw
	} else if deviceUUID != "" || pointUUID != "" {
		key = deviceUUID + "::" + pointUUID
	}
	return poc.Message{
		FlowUUID:  flowUUID,
		DataType:  "trigger",
		Key:       key,
		Value:     value,
		Timestamp: time.Now(),
		Payload:   payload,
		TellNext:  true,
	}
}

func (manager *Manager) executeEngineMessages(ctx context.Context, engine *poc.Engine, baseMsg poc.Message, runUUID string) ([]poc.Message, error) {
	startNodes := engine.StartNodes()
	if len(startNodes) == 0 {
		return nil, fmt.Errorf("流程缺少起始节点")
	}
	outputs := []poc.Message{}
	var firstErr error
	for _, startID := range startNodes {
		msg := baseMsg
		cloned := map[string]interface{}{}
		for key, value := range baseMsg.Payload {
			cloned[key] = value
		}
		cloned["_run_uuid"] = runUUID
		msg.Payload = cloned
		out, err := engine.Process(ctx, startID, msg)
		outputs = append(outputs, out...)
		if err != nil {
			if firstErr == nil {
				firstErr = err
			}
			// 一个起始分支失败后继续其它分支，保留全部错误输出
		}
	}
	// 失败路由（Timeout/PartialFailure 等）若无后续分支，视为本次运行失败。
	if firstErr == nil {
		for _, out := range outputs {
			route := strings.ToLower(messageRoute(out))
			if route == "failure" || route == "timeout" || route == "error" {
				reason := ""
				if out.Payload != nil {
					if raw, ok := out.Payload["error"]; ok {
						reason = fmt.Sprint(raw)
					}
				}
				if reason == "" {
					reason = "流程节点执行失败"
				}
				firstErr = errors.New(reason)
				break
			}
		}
	}
	return outputs, firstErr
}

func newRunUUID() string {
	buf := make([]byte, 16)
	if _, err := rand.Read(buf); err != nil {
		return fmt.Sprintf("run-%d", time.Now().UnixNano())
	}
	return hex.EncodeToString(buf)
}

func (manager *Manager) flowDB() *gorm.DB {
	db := models.EnsureDB()
	if db == nil {
		return nil
	}
	_ = models.EnsureOperationalSchema(db)
	if !db.Migrator().HasTable("flow_run") {
		return nil
	}
	return db
}

func (manager *Manager) createFlowRun(runUUID, flowUUID, projectUUID, triggerType, payload, actor string, started time.Time) {
	db := manager.flowDB()
	if db == nil {
		return
	}
	record := models.FlowRun{
		RunUuid: runUUID, FlowUuid: flowUUID, ProjectUuid: projectUUID,
		TriggerType: triggerType, TriggerPayload: payload, Status: "running",
		StartedAt: started, ActorUuid: actor,
	}
	_ = db.Create(&record).Error
}

func (manager *Manager) finishFlowRun(runUUID, status string, success bool, errText, outputs string, finished time.Time) {
	db := manager.flowDB()
	if db == nil {
		return
	}
	var run models.FlowRun
	if err := db.Where("run_uuid = ?", runUUID).First(&run).Error; err != nil {
		return
	}
	duration := finished.Sub(run.StartedAt).Milliseconds()
	_ = db.Model(&models.FlowRun{}).Where("run_uuid = ?", runUUID).Updates(map[string]interface{}{
		"status": status, "success": success, "error": errText,
		"outputs": outputs, "finished_at": finished, "duration_ms": duration,
	}).Error
}

func (manager *Manager) recordNodeLog(runUUID, flowUUID, nodeID, nodeType, phase, status, route, inputJSON, outputJSON, errText string, started, finished time.Time) {
	db := manager.flowDB()
	if db == nil || !db.Migrator().HasTable("flow_run_log") {
		return
	}
	message := route
	if errText != "" {
		message = errText
	}
	record := models.FlowRunLog{
		RunUuid: runUUID, FlowUuid: flowUUID, NodeId: nodeID, NodeType: nodeType,
		Phase: phase, Status: status, Message: message, Input: inputJSON, Output: outputJSON,
		Error: errText, HasError: errText != "", StartedAt: started, FinishedAt: finished,
		DurationMs: finished.Sub(started).Milliseconds(),
	}
	_ = db.Create(&record).Error
}

// executeWithRun 供自动事件（设备数据/报警）触发使用：创建运行记录并执行回调。
func (manager *Manager) executeWithRun(ctx context.Context, flowUUID, triggerType, payloadJSON string, fn func(context.Context, string) ([]poc.Message, error)) (*FlowRunResult, error) {
	runUUID := newRunUUID()
	started := time.Now()
	manager.createFlowRun(runUUID, flowUUID, manager.projectOf(flowUUID), triggerType, payloadJSON, "", started)
	outputs, err := fn(ctx, runUUID)
	finished := time.Now()
	status := "success"
	success := true
	errText := ""
	if err != nil {
		status = "failed"
		success = false
		errText = err.Error()
	}
	outputsJSON, _ := json.Marshal(outputs)
	manager.finishFlowRun(runUUID, status, success, errText, string(outputsJSON), finished)
	return &FlowRunResult{
		RunUUID: runUUID, FlowUUID: flowUUID, Status: status, Success: success,
		Error: errText, Outputs: outputs, StartedAt: started, FinishedAt: finished,
		DurationMs: finished.Sub(started).Milliseconds(),
	}, err
}

// FlowRuns 查询流程真实运行记录。
func (manager *Manager) FlowRuns(projectUUID, flowUUID, runUUID string, limit int) ([]models.FlowRun, []models.FlowRunLog, error) {
	db := manager.flowDB()
	if db == nil {
		return nil, nil, nil
	}
	if limit <= 0 || limit > 500 {
		limit = 100
	}
	query := db.Model(&models.FlowRun{}).Order("started_at DESC, id DESC").Limit(limit)
	if projectUUID != "" {
		query = query.Where("project_uuid = ?", projectUUID)
	}
	if flowUUID != "" {
		query = query.Where("flow_uuid = ?", flowUUID)
	}
	if runUUID != "" {
		query = query.Where("run_uuid = ?", runUUID)
	}
	var runs []models.FlowRun
	if err := query.Find(&runs).Error; err != nil {
		return nil, nil, err
	}
	logs := []models.FlowRunLog{}
	if runUUID != "" && db.Migrator().HasTable("flow_run_log") {
		_ = db.Where("run_uuid = ?", runUUID).Order("id ASC").Find(&logs).Error
	}
	return runs, logs, nil
}

// flowAcceptsData 判断流程输入节点是否消费指定设备点位数据。
func (manager *Manager) flowAcceptsData(def *models.FlowDefinition, deviceUUID, pointUUID string) bool {
	if def == nil || strings.TrimSpace(def.PublishedJson) == "" {
		return true
	}
	parsed, err := poc.ParseDefinition(def.PublishedJson)
	if err != nil {
		return true
	}
	hasInput := false
	matched := false
	for _, node := range parsed.Nodes {
		nodeType := strings.ToLower(node.Type)
		if nodeType != "fcxweb/deviceinput" && nodeType != "deviceinput" && nodeType != "realtimeinput" && nodeType != "fcxweb/realtimealarm" {
			continue
		}
		hasInput = true
		cfgDevice := nodeCfgString(node.Config, "deviceUuid", "device_uuid")
		uuids := nodeCfgStringList(node.Config, "dataUuids", "data_uuids")
		if cfgDevice != "" && cfgDevice != deviceUUID {
			continue
		}
		if len(uuids) == 0 {
			matched = true
			break
		}
		for _, uuid := range uuids {
			if uuid == pointUUID {
				matched = true
				break
			}
		}
		if matched {
			break
		}
	}
	if !hasInput {
		return true
	}
	return matched
}

func (manager *Manager) nodeState(key string) *nodeRuntimeState {
	manager.stateMu.Lock()
	defer manager.stateMu.Unlock()
	if manager.nodeStates == nil {
		manager.nodeStates = map[string]*nodeRuntimeState{}
	}
	state := manager.nodeStates[key]
	if state == nil {
		state = &nodeRuntimeState{lastSeen: map[string]time.Time{}, aggregate: map[string]interface{}{}}
		manager.nodeStates[key] = state
	}
	return state
}

func (manager *Manager) filterChanged(key, value string, abs, pct float64, minInterval, maxSilence time.Duration) bool {
	manager.stateMu.Lock()
	defer manager.stateMu.Unlock()
	if manager.nodeStates == nil {
		manager.nodeStates = map[string]*nodeRuntimeState{}
	}
	state := manager.nodeStates[key]
	now := time.Now()
	if state == nil {
		manager.nodeStates[key] = &nodeRuntimeState{lastValue: value, lastChange: now, lastSeen: map[string]time.Time{}, aggregate: map[string]interface{}{}}
		return true
	}
	changed := false
	prevNum, prevErr := strconv.ParseFloat(strings.TrimSpace(state.lastValue), 64)
	newNum, newErr := strconv.ParseFloat(strings.TrimSpace(value), 64)
	if prevErr != nil || newErr != nil {
		changed = strings.TrimSpace(state.lastValue) != strings.TrimSpace(value)
	} else {
		diff := newNum - prevNum
		if diff < 0 {
			diff = -diff
		}
		threshold := abs
		if pct > 0 {
			base := prevNum
			if base < 0 {
				base = -base
			}
			pctThreshold := base * pct / 100.0
			if pctThreshold > threshold {
				threshold = pctThreshold
			}
		}
		changed = diff > threshold
	}
	if !changed && minInterval > 0 && now.Sub(state.lastChange) < minInterval {
		changed = false
	}
	if !changed && maxSilence > 0 && now.Sub(state.lastChange) >= maxSilence {
		changed = true
	}
	if changed {
		state.lastValue = value
		state.lastChange = now
	}
	return changed
}

func (manager *Manager) aggregateSnapshot(key, itemKey, value string) map[string]interface{} {
	manager.stateMu.Lock()
	defer manager.stateMu.Unlock()
	if manager.nodeStates == nil {
		manager.nodeStates = map[string]*nodeRuntimeState{}
	}
	state := manager.nodeStates[key]
	if state == nil {
		state = &nodeRuntimeState{lastSeen: map[string]time.Time{}, aggregate: map[string]interface{}{}}
		manager.nodeStates[key] = state
	}
	if state.aggregate == nil {
		state.aggregate = map[string]interface{}{}
	}
	state.aggregate[itemKey] = value
	out := make(map[string]interface{}, len(state.aggregate))
	for k, v := range state.aggregate {
		out[k] = v
	}
	return out
}

func (manager *Manager) windowStats(key, value string, window time.Duration, minSamples int) (map[string]float64, bool) {
	num, err := strconv.ParseFloat(strings.TrimSpace(value), 64)
	manager.stateMu.Lock()
	defer manager.stateMu.Unlock()
	if manager.nodeStates == nil {
		manager.nodeStates = map[string]*nodeRuntimeState{}
	}
	state := manager.nodeStates[key]
	if state == nil {
		state = &nodeRuntimeState{lastSeen: map[string]time.Time{}, aggregate: map[string]interface{}{}}
		manager.nodeStates[key] = state
	}
	now := time.Now()
	if err == nil {
		state.window = append(state.window, windowSample{value: num, at: now})
	}
	cutoff := now.Add(-window)
	kept := state.window[:0]
	for _, sample := range state.window {
		if !sample.at.Before(cutoff) {
			kept = append(kept, sample)
		}
	}
	state.window = kept
	stats := map[string]float64{"count": float64(len(kept)), "sum": 0, "min": 0, "max": 0, "avg": 0}
	if len(kept) == 0 {
		return stats, false
	}
	sum, minV, maxV := 0.0, kept[0].value, kept[0].value
	for _, sample := range kept {
		sum += sample.value
		if sample.value < minV {
			minV = sample.value
		}
		if sample.value > maxV {
			maxV = sample.value
		}
	}
	stats["sum"] = sum
	stats["min"] = minV
	stats["max"] = maxV
	stats["avg"] = sum / float64(len(kept))
	if minSamples <= 0 {
		minSamples = 1
	}
	return stats, len(kept) >= minSamples
}

func (manager *Manager) staleDetect(key string, timeout time.Duration) bool {
	manager.stateMu.Lock()
	defer manager.stateMu.Unlock()
	if manager.nodeStates == nil {
		manager.nodeStates = map[string]*nodeRuntimeState{}
	}
	state := manager.nodeStates[key]
	now := time.Now()
	if state == nil {
		manager.nodeStates[key] = &nodeRuntimeState{lastSeen: map[string]time.Time{key: now}, lastChange: now}
		return false
	}
	if state.lastSeen == nil {
		state.lastSeen = map[string]time.Time{}
	}
	last := state.lastSeen[key]
	if last.IsZero() {
		state.lastSeen[key] = now
		return false
	}
	if now.Sub(last) > timeout {
		return true
	}
	state.lastSeen[key] = now
	return false
}
