package protocol

import (
	"context"
	"errors"
	"fmt"
	"log"
	"strings"
	"sync"
	"time"
)

// LifecycleState 协议实例运行状态。
type LifecycleState string

const (
	StateStopped  LifecycleState = "stopped"
	StateStarting LifecycleState = "starting"
	StateRunning  LifecycleState = "running"
	StateStopping LifecycleState = "stopping"
	StateError    LifecycleState = "error"
)

// ProtocolSpec 协议生命周期注册项。
type ProtocolSpec struct {
	// Name 协议名称（唯一键）
	Name string
	// Group 协议分组/别名（如 modbus/opcua 等，用于按配置/设备/通道重载）
	Group string
	// ProjectUUID / DeviceUUID / Channel 运行实例归属（全局实例为空）
	ProjectUUID string
	DeviceUUID  string
	Channel     string
	// Start 启动协议实例（必须非阻塞，内部管理自身后台协程）
	Start func() error
	// Stop 停止协议实例并释放端口/连接/通道
	Stop func() error
	// Reload 可选只重载配置；为空时执行 Stop + Start
	Reload func() error
}

// ProtocolStatus 协议运行状态快照（可由 API 查询）。
type ProtocolStatus struct {
	Name        string         `json:"name"`
	Group       string         `json:"group,omitempty"`
	State       LifecycleState `json:"state"`
	Error       string         `json:"error,omitempty"`
	ProjectUUID string         `json:"project_uuid,omitempty"`
	DeviceUUID  string         `json:"device_uuid,omitempty"`
	Channel     string         `json:"channel,omitempty"`
	StartedAt   time.Time      `json:"started_at,omitempty"`
	StoppedAt   time.Time      `json:"stopped_at,omitempty"`
}

// LifecycleManager 协议生命周期管理器：维护协议注册表 start/stop/reload 与运行状态。
type LifecycleManager struct {
	opMu sync.Mutex

	mu     sync.RWMutex
	specs  map[string]*ProtocolSpec
	order  []string
	status map[string]*ProtocolStatus
}

// NewLifecycleManager 创建协议生命周期管理器。
func NewLifecycleManager() *LifecycleManager {
	return &LifecycleManager{
		specs:  map[string]*ProtocolSpec{},
		status: map[string]*ProtocolStatus{},
	}
}

// Register 注册（或覆盖）协议实例规格。
func (manager *LifecycleManager) Register(spec ProtocolSpec) error {
	spec.Name = strings.TrimSpace(spec.Name)
	if spec.Name == "" {
		return errors.New("协议名称不能为空")
	}
	if spec.Start == nil {
		return errors.New("协议缺少 Start 回调")
	}
	manager.mu.Lock()
	defer manager.mu.Unlock()
	if _, exists := manager.specs[spec.Name]; !exists {
		manager.order = append(manager.order, spec.Name)
	}
	copied := spec
	if copied.Group == "" {
		copied.Group = nameGroup(spec.Name)
	}
	manager.specs[spec.Name] = &copied
	if _, ok := manager.status[spec.Name]; !ok {
		manager.status[spec.Name] = &ProtocolStatus{
			Name: copied.Name, Group: copied.Group, State: StateStopped,
			ProjectUUID: copied.ProjectUUID, DeviceUUID: copied.DeviceUUID, Channel: copied.Channel,
		}
	} else {
		manager.status[spec.Name].Group = copied.Group
		manager.status[spec.Name].ProjectUUID = copied.ProjectUUID
		manager.status[spec.Name].DeviceUUID = copied.DeviceUUID
		manager.status[spec.Name].Channel = copied.Channel
	}
	return nil
}

// Unregister 移除协议实例（若运行中先停止）。
func (manager *LifecycleManager) Unregister(name string) {
	manager.opMu.Lock()
	defer manager.opMu.Unlock()
	manager.mu.Lock()
	spec := manager.specs[name]
	delete(manager.specs, name)
	delete(manager.status, name)
	manager.mu.Unlock()
	if spec != nil && spec.Stop != nil {
		_ = safeCallStop(spec.Stop)
	}
}

// Start 并发安全、可重入地启动全部已注册协议；已在 running 的实例保持不动。
func (manager *LifecycleManager) Start() error {
	manager.opMu.Lock()
	defer manager.opMu.Unlock()
	manager.mu.RLock()
	names := append([]string(nil), manager.order...)
	manager.mu.RUnlock()
	var firstErr error
	for _, name := range names {
		if err := manager.startOne(name); err != nil && firstErr == nil {
			firstErr = err
		}
	}
	return firstErr
}

func (manager *LifecycleManager) startOne(name string) error {
	manager.mu.Lock()
	spec := manager.specs[name]
	status := manager.status[name]
	if spec == nil || status == nil {
		manager.mu.Unlock()
		return fmt.Errorf("协议实例不存在: %s", name)
	}
	if status.State == StateRunning || status.State == StateStarting {
		manager.mu.Unlock()
		return nil
	}
	status.State = StateStarting
	status.Error = ""
	manager.mu.Unlock()

	err := safeCallStart(spec.Start)

	manager.mu.Lock()
	status = manager.status[name]
	if status != nil {
		if err != nil {
			status.State = StateError
			status.Error = err.Error()
			status.StoppedAt = time.Now()
		} else {
			status.State = StateRunning
			status.Error = ""
			status.StartedAt = time.Now()
		}
	}
	manager.mu.Unlock()
	if err != nil {
		log.Printf("[protocol] %s 启动失败: %v", name, err)
	}
	return err
}

func safeCallStart(fn func() error) (err error) {
	defer func() {
		if recovered := recover(); recovered != nil {
			err = fmt.Errorf("启动 panic: %v", recovered)
		}
	}()
	return fn()
}

func safeCallStop(fn func() error) (err error) {
	if fn == nil {
		return nil
	}
	defer func() {
		if recovered := recover(); recovered != nil {
			err = fmt.Errorf("停止 panic: %v", recovered)
		}
	}()
	return fn()
}

// Stop 停止全部协议实例：关闭所有协议通道/服务端/连接并等待资源释放。
func (manager *LifecycleManager) Stop() error {
	manager.opMu.Lock()
	defer manager.opMu.Unlock()
	manager.mu.RLock()
	names := append([]string(nil), manager.order...)
	manager.mu.RUnlock()
	var firstErr error
	for _, name := range names {
		if err := manager.stopOne(name); err != nil && firstErr == nil {
			firstErr = err
		}
	}
	return firstErr
}

func (manager *LifecycleManager) stopOne(name string) error {
	manager.mu.Lock()
	spec := manager.specs[name]
	status := manager.status[name]
	if spec == nil || status == nil {
		manager.mu.Unlock()
		return nil
	}
	if status.State == StateStopped || status.State == StateStopping {
		manager.mu.Unlock()
		return nil
	}
	status.State = StateStopping
	manager.mu.Unlock()

	err := safeCallStop(spec.Stop)

	manager.mu.Lock()
	status = manager.status[name]
	if status != nil {
		if err != nil {
			status.State = StateError
			status.Error = err.Error()
		} else {
			status.State = StateStopped
			status.Error = ""
		}
		status.StoppedAt = time.Now()
	}
	manager.mu.Unlock()
	if err != nil {
		log.Printf("[protocol] %s 停止失败: %v", name, err)
	}
	return err
}

// Reload 按协议名称/分组重建受影响实例；空名称重载全部。
func (manager *LifecycleManager) Reload(name string) error {
	manager.opMu.Lock()
	defer manager.opMu.Unlock()
	name = strings.TrimSpace(strings.ToLower(name))
	manager.mu.RLock()
	names := append([]string(nil), manager.order...)
	manager.mu.RUnlock()
	var targets []string
	if name == "" {
		targets = names
	} else {
		for _, candidate := range names {
			manager.mu.RLock()
			spec := manager.specs[candidate]
			status := manager.status[candidate]
			manager.mu.RUnlock()
			if spec == nil {
				continue
			}
			if strings.EqualFold(candidate, name) || strings.EqualFold(spec.Group, name) ||
				strings.EqualFold(nameGroup(candidate), name) {
				targets = append(targets, candidate)
				continue
			}
			if status != nil && strings.EqualFold(status.ProjectUUID, name) {
				targets = append(targets, candidate)
			}
		}
	}
	if len(targets) == 0 {
		return nil
	}
	var firstErr error
	for _, target := range targets {
		manager.mu.RLock()
		spec := manager.specs[target]
		status := manager.status[target]
		manager.mu.RUnlock()
		if spec == nil || status == nil {
			continue
		}
		if spec.Reload != nil {
			if err := spec.Reload(); err != nil && firstErr == nil {
				firstErr = err
			}
			continue
		}
		if status.State != StateRunning && status.State != StateError {
			// 未运行的实例重载后不自动拉起。
			continue
		}
		if err := manager.stopOne(target); err != nil && firstErr == nil {
			firstErr = err
		}
		if err := manager.startOne(target); err != nil && firstErr == nil {
			firstErr = err
		}
	}
	return firstErr
}

// ReloadProject 重载指定项目相关协议实例。
func (manager *LifecycleManager) ReloadProject(projectUUID string) error {
	return manager.Reload(projectUUID)
}

// ReloadDevice 重载指定设备/通道相关协议实例。
func (manager *LifecycleManager) ReloadDevice(deviceUUID string) error {
	deviceUUID = strings.TrimSpace(deviceUUID)
	if deviceUUID == "" {
		return nil
	}
	manager.opMu.Lock()
	defer manager.opMu.Unlock()
	manager.mu.RLock()
	names := append([]string(nil), manager.order...)
	manager.mu.RUnlock()
	var firstErr error
	for _, name := range names {
		manager.mu.RLock()
		status := manager.status[name]
		manager.mu.RUnlock()
		if status == nil || (status.DeviceUUID != deviceUUID && status.Channel != deviceUUID) {
			continue
		}
		if status.State == StateRunning {
			if err := manager.stopOne(name); err != nil && firstErr == nil {
				firstErr = err
			}
			if err := manager.startOne(name); err != nil && firstErr == nil {
				firstErr = err
			}
		}
	}
	return firstErr
}

// State 返回指定协议实例状态。
func (manager *LifecycleManager) State(name string) (LifecycleState, bool) {
	manager.mu.RLock()
	defer manager.mu.RUnlock()
	status, ok := manager.status[name]
	if !ok {
		return StateStopped, false
	}
	return status.State, true
}

// Statuses 返回全部协议实例运行状态快照。
func (manager *LifecycleManager) Statuses() []ProtocolStatus {
	manager.mu.RLock()
	defer manager.mu.RUnlock()
	out := make([]ProtocolStatus, 0, len(manager.order))
	for _, name := range manager.order {
		if status := manager.status[name]; status != nil {
			out = append(out, *status)
		}
	}
	return out
}

func nameGroup(name string) string {
	lower := strings.ToLower(strings.TrimSpace(name))
	if idx := strings.IndexAny(lower, ":/"); idx > 0 {
		return lower[:idx]
	}
	return lower
}

// DefaultLifecycle 全局协议生命周期管理器。
var defaultLifecycle = buildDefaultLifecycle()

// Lifecycle 返回全局协议生命周期管理器。
func Lifecycle() *LifecycleManager { return defaultLifecycle }

// StartProtocols 启动全部协议（并发安全可重入）。
func StartProtocols() error { return defaultLifecycle.Start() }

// StopProtocols 停止全部协议（含 websocket/GB28181/SL651/FINS/COMLI/EthernetIP/Plugs/MQTTBroken/OPCUAPub/DataInterface）。
func StopProtocols() error { return defaultLifecycle.Stop() }

// ReloadProtocol 按协议名称/分组/项目重载受影响实例。
func ReloadProtocol(name string) error { return defaultLifecycle.Reload(name) }

// ReloadProtocolForDevice 按设备重载相关协议实例。
func ReloadProtocolForDevice(deviceUUID string) error {
	return defaultLifecycle.ReloadDevice(deviceUUID)
}

// ProtocolStatuses 查询协议运行状态。
func ProtocolStatuses() []ProtocolStatus { return defaultLifecycle.Statuses() }

// ProtocolState 查询单个协议运行状态。
func ProtocolState(name string) (LifecycleState, bool) { return defaultLifecycle.State(name) }

// StartOne 启动指定协议实例（并发安全、可重入）。
func (manager *LifecycleManager) StartOne(name string) error {
	manager.opMu.Lock()
	defer manager.opMu.Unlock()
	return manager.startOne(strings.TrimSpace(name))
}

// StopOne 停止指定协议实例并等待资源释放。
func (manager *LifecycleManager) StopOne(name string) error {
	manager.opMu.Lock()
	defer manager.opMu.Unlock()
	return manager.stopOne(strings.TrimSpace(name))
}

// Wait 等待上下文结束或超时（供调用方优雅关闭）。
func Wait(ctx context.Context, timeout time.Duration) error {
	if ctx == nil {
		ctx = context.Background()
	}
	if timeout <= 0 {
		return nil
	}
	timer := time.NewTimer(timeout)
	defer timer.Stop()
	select {
	case <-ctx.Done():
		return ctx.Err()
	case <-timer.C:
		return nil
	}
}

