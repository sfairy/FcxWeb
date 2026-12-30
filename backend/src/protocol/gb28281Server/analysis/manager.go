// Package analysis —— ISMServer 逆向还原（manager.go 续）。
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
func (e *errNoEnabledModel) Error() string { return "analysis: no enabled model" }

const (
	// defaultWarnInterval 同类告警最小打印间隔。
	defaultWarnInterval = 30 * time.Second
	// defaultSessionDepth 会话等待上限。
	defaultSessionDepth = 3 * time.Second
	// defaultFFmpegEnv 环境变量名。
	defaultFFmpegEnv = "ISM_FFMPEG_PATH"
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
func (m *Manager) Notify(channelID, modelID string, active bool) {
	m.activeMu.Lock()
	if active {
		m.active[channelID] = time.Now().Unix()
	} else {
		delete(m.active, channelID)
	}
	m.activeMu.Unlock()
	m.activeMu.RLock()
	sink := m.publishSink
	m.activeMu.RUnlock()
	if sink != nil {
		sink(channelID, modelID, active)
	}
}

// ActiveChannels 返回当前活跃通道编号（升序）。
func (m *Manager) ActiveChannels() []string {
	m.activeMu.RLock()
	defer m.activeMu.RUnlock()
	out := make([]string, 0, len(m.active))
	for id := range m.active {
		out = append(out, id)
	}
	sort.Strings(out)
	return out
}

// Start 启动分析管理器，为每个 (模型, 通道) 建立会话。
func (m *Manager) Start() error {
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.started {
		return nil
	}
	if len(m.models) == 0 {
		return &errNoEnabledModel{}
	}
	m.started = true
	m.reconcile()
	m.publishActive()
	go m.loop()
	return nil
}

// Stop 停止全部分析会话。
func (m *Manager) Stop() {
	m.mu.Lock()
	defer m.mu.Unlock()
	if !m.started {
		return
	}
	m.started = false
	m.closeRunners()
}

func (m *Manager) loop() {
	ticker := time.NewTicker(time.Second)
	defer ticker.Stop()
	defer m.shutdown()
	for range ticker.C {
		m.mu.Lock()
		if !m.started {
			m.mu.Unlock()
			return
		}
		m.reconcile()
		m.mu.Unlock()
	}
}

func (m *Manager) reconcile() {
	defer func() {
		if r := recover(); r != nil {
			m.warnRateLimited("reconcile", fmt.Sprintf("analysis reconcile panic: %v", r))
		}
	}()
	want := make(map[string]ModelSpec, len(m.models))
	for _, model := range m.models {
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
	for key := range m.sessions {
		if _, ok := want[key]; !ok {
			m.sessions[key].stop()
			delete(m.sessions, key)
		}
	}
	runners := m.runners()
	for key, model := range want {
		if _, ok := m.sessions[key]; ok {
			continue
		}
		parts := strings.SplitN(key, "|", 2)
		channel := ""
		if len(parts) == 2 {
			channel = parts[1]
		}
		modelID := model.ID
		s := newSession(key, model, channel, runners, func(active bool) {
			m.Notify(channel, modelID, active)
		})
		m.sessions[key] = s
		s.start()
	}
}

func (m *Manager) closeRunners() {
	for _, s := range m.sessions {
		s.stop()
	}
	m.sessions = make(map[string]*session)
	m.activeMu.Lock()
	m.active = make(map[string]int64)
	m.activeMu.Unlock()
}

// publishActive 将当前活跃通道快照广播给上层回调。
func (m *Manager) publishActive() {
	m.activeMu.RLock()
	sink := m.publishSink
	ids := make([]string, 0, len(m.active))
	for id := range m.active {
		ids = append(ids, id)
	}
	m.activeMu.RUnlock()
	if sink == nil {
		return
	}
	sort.Strings(ids)
	for _, id := range ids {
		sink(id, "", true)
	}
}

func (m *Manager) shutdown() {
	m.Stop()
}

func (m *Manager) runners() []Runner {
	var out []Runner
	for _, l := range m.loaders {
		out = append(out, l()...)
	}
	return out
}

func (m *Manager) warnRateLimited(key, msg string) {
	now := time.Now()
	m.warnMu.Lock()
	defer m.warnMu.Unlock()
	if last, ok := m.lastWarnAt[key]; ok && now.Sub(last) < m.warnEvery {
		return
	}
	m.lastWarnAt[key] = now
	fmt.Fprintln(os.Stderr, msg)
}

// sessionKey 会话键。
func sessionKey(modelID, channelID string) string { return modelID + "|" + channelID }

// defaultFFmpegPath ffmpeg 可执行文件路径。
func defaultFFmpegPath() string {
	if p := strings.TrimSpace(os.Getenv(defaultFFmpegEnv)); p != "" {
		if _, err := exec.LookPath(p); err == nil {
			return p
		}
	}
	for _, p := range []string{"/usr/bin/ffmpeg", "/usr/local/bin/ffmpeg"} {
		if _, err := os.Stat(p); err == nil {
			return p
		}
	}
	return "ffmpeg"
}
