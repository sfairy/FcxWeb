// Package analysis —— FcxWeb 逆向还原（Manager.go 续）。
// GB28181 视频分析管理：按启用的模型启动/停止分析会话，聚合活跃通道，
// 对外发布报警事件。
package analysis

import (
	"context"
	"fmt"
	"os"
	"os/exec"
	"sort"
	"strings"
	"sync"
	"time"
)

// ModelSpec 一条启用的分析模型配置。
type ModelSpec struct {
	// ID 模型唯一标识（一般为 project_video_list.analysis_models 中的一项）
	ID string
	// Name 模型名称
	Name string
	// Engine 推理引擎（onnx/rknn）
	Engine string
	// ChannelIDs 生效的通道国标编号
	ChannelIDs []string
	// Interval 抽帧间隔毫秒
	Interval int
	// FFmpegPath 可选 ffmpeg 路径
	FFmpegPath string
	// ModelPath 模型文件路径
	ModelPath string
	// Classes 类别名（逗号分隔或 JSON 数组）
	Classes string
	// Threshold 置信度阈值
	Threshold float64
	// Rules 规则配置 JSON
	Rules string
	// DeviceID 设备编号
	DeviceID string
	// DeviceName 设备名称
	DeviceName string
	// ProjectUUID 项目编号
	ProjectUUID string
}

// Runner 分析执行器接口。
type Runner interface {
	Run(ctx context.Context, spec ModelSpec) error
}

// Manager 分析管理器。
type Manager struct {
	mu sync.Mutex

	models   []ModelSpec
	loaders  []func() []Runner
	sessions map[string]*session

	started bool

	activeMu    sync.RWMutex
	active      map[string]int64
	warnMu      sync.Mutex
	lastWarnAt  map[string]time.Time
	warnEvery   time.Duration
	publishSink func(channelID, modelID string, active bool)
}

// errNoEnabledModel 无可用模型。
// errNoEnabledModel 无启用模型错误类型，实现 error 接口。
type errNoEnabledModel struct{}

// Error 返回错误描述。
func (currentErrNoEnabledModel *errNoEnabledModel) Error() string {
	return "analysis: no enabled model"
}

const (
	// defaultWarnInterval 同类告警最小打印间隔。
	defaultWarnInterval = 30 * time.Second
	// defaultSessionDepth 会话等待上限。
	defaultSessionDepth = 3 * time.Second
	// defaultFFmpegEnv 环境变量名。
	defaultFFmpegEnv = "FCXWEB_FFMPEG_PATH"
)

// New 创建分析管理器。
func New() *Manager {
	return &Manager{
		loaders:    []func() []Runner{defaultLoadRunners},
		sessions:   make(map[string]*session),
		active:     make(map[string]int64),
		lastWarnAt: make(map[string]time.Time),
		warnEvery:  defaultWarnInterval,
	}
}

// Notify 发布一次分析结果（当前实现仅更新活跃统计并回调上层）。
func (manager *Manager) Notify(channelID, modelID string, active bool) {
	manager.activeMu.Lock()
	if active {
		manager.active[channelID] = time.Now().Unix()
	} else {
		delete(manager.active, channelID)
	}
	manager.activeMu.Unlock()
	manager.activeMu.RLock()
	sink := manager.publishSink
	manager.activeMu.RUnlock()
	if sink != nil {
		sink(channelID, modelID, active)
	}
}

// ActiveChannels 返回当前活跃通道编号（升序）。
func (manager *Manager) ActiveChannels() []string {
	manager.activeMu.RLock()
	defer manager.activeMu.RUnlock()
	out := make([]string, 0, len(manager.active))
	for recordID := range manager.active {
		out = append(out, recordID)
	}
	sort.Strings(out)
	return out
}

// Start 启动分析管理器，为每个 (模型, 通道) 建立会话。
func (manager *Manager) Start() error {
	manager.mu.Lock()
	defer manager.mu.Unlock()
	if manager.started {
		return nil
	}
	if len(manager.models) == 0 {
		return &errNoEnabledModel{}
	}
	manager.started = true
	manager.reconcile()
	manager.publishActive()
	go manager.loop()
	return nil
}

// Stop 停止全部分析会话。
func (manager *Manager) Stop() {
	manager.mu.Lock()
	defer manager.mu.Unlock()
	if !manager.started {
		return
	}
	manager.started = false
	manager.closeRunners()
}

func (manager *Manager) loop() {
	ticker := time.NewTicker(time.Second)
	defer ticker.Stop()
	defer manager.shutdown()
	for range ticker.C {
		manager.mu.Lock()
		if !manager.started {
			manager.mu.Unlock()
			return
		}
		manager.reconcile()
		manager.mu.Unlock()
	}
}

func (manager *Manager) reconcile() {
	defer func() {
		if reconcileValue := recover(); reconcileValue != nil {
			manager.warnRateLimited("reconcile", fmt.Sprintf("analysis reconcile panic: %v", reconcileValue))
		}
	}()
	want := make(map[string]ModelSpec, len(manager.models))
	for _, model := range manager.models {
		if strings.TrimSpace(model.ID) == "" {
			continue
		}
		for _, ch := range model.ChannelIDs {
			if strings.TrimSpace(ch) == "" {
				continue
			}
			want[sessionKey(model.ID, ch)] = model
		}
	}
	for reconcileKey := range manager.sessions {
		if _, ok := want[reconcileKey]; !ok {
			manager.sessions[reconcileKey].stop()
			delete(manager.sessions, reconcileKey)
		}
	}
	runners := manager.runners()
	for currentReconcileKey, model := range want {
		if _, ok := manager.sessions[currentReconcileKey]; ok {
			continue
		}
		parts := strings.SplitN(currentReconcileKey, "|", 2)
		channel := ""
		if len(parts) == 2 {
			channel = parts[1]
		}
		modelID := model.ID
		currentReconcileValue := newSession(currentReconcileKey, model, channel, runners, func(active bool) {
			manager.Notify(channel, modelID, active)
		})
		manager.sessions[currentReconcileKey] = currentReconcileValue
		currentReconcileValue.start()
	}
}

func (manager *Manager) closeRunners() {
	for _, runnersValue := range manager.sessions {
		runnersValue.stop()
	}
	manager.sessions = make(map[string]*session)
	manager.activeMu.Lock()
	manager.active = make(map[string]int64)
	manager.activeMu.Unlock()
}

// publishActive 将当前活跃通道快照广播给上层回调。
func (manager *Manager) publishActive() {
	manager.activeMu.RLock()
	sink := manager.publishSink
	ids := make([]string, 0, len(manager.active))
	for recordID := range manager.active {
		ids = append(ids, recordID)
	}
	manager.activeMu.RUnlock()
	if sink == nil {
		return
	}
	sort.Strings(ids)
	for _, currentRecordID := range ids {
		sink(currentRecordID, "", true)
	}
}

func (manager *Manager) shutdown() {
	manager.Stop()
}

func (manager *Manager) runners() []Runner {
	var out []Runner
	for _, runnersValue := range manager.loaders {
		out = append(out, runnersValue()...)
	}
	return out
}

func (manager *Manager) warnRateLimited(lookupKey, messageText string) {
	now := time.Now()
	manager.warnMu.Lock()
	defer manager.warnMu.Unlock()
	if last, ok := manager.lastWarnAt[lookupKey]; ok && now.Sub(last) < manager.warnEvery {
		return
	}
	manager.lastWarnAt[lookupKey] = now
	fmt.Fprintln(os.Stderr, messageText)
}

// sessionKey 会话键。
func sessionKey(modelID, channelID string) string { return modelID + "|" + channelID }

// defaultFFmpegPath ffmpeg 可执行文件路径。
func defaultFFmpegPath() string {
	if text := strings.TrimSpace(os.Getenv(defaultFFmpegEnv)); text != "" {
		if _, err := exec.LookPath(text); err == nil {
			return text
		}
	}
	for _, pathPath := range []string{"/usr/bin/ffmpeg", "/usr/local/bin/ffmpeg"} {
		if _, err := os.Stat(pathPath); err == nil {
			return pathPath
		}
	}
	return "ffmpeg"
}
