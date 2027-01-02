// Package plugs —— FcxWeb 逆向还原（Manager.go）。
// 插件管理器：插件注册表（JSON 持久化）、启停、上传、批量驱动与状态查询。
package plugs

import (
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"sort"
	"sync"
	"time"
)

// pluginNoticeCapacity 每个宿主的通知缓冲容量。
const pluginNoticeCapacity = 128

// pluginRegistryFile 注册表持久化文件名。
const pluginRegistryFile = "plugs-registry.json"

// errPluginNotFound 插件未注册。
var errPluginNotFound = errors.New("plugs: plugin not found")

// errPluginNotRunning 插件未运行。
var errPluginNotRunning = errors.New("plugs: plugin not running")

// pluginRegistryEntry 注册表条目。
type pluginRegistryEntry struct {
	// ID 插件标识
	ID string `json:"id"`
	// File 插件文件路径
	File string `json:"file"`
	// Describe 插件描述
	Describe string `json:"describe"`
	// Enabled 是否启用
	Enabled bool `json:"enabled"`
	// InstalledAt 安装时间
	InstalledAt int64 `json:"installedAt"`
}

// pluginRegistry 插件注册表。
type pluginRegistry struct {
	// Version 注册表版本
	Version int `json:"version"`
	// Plugins 插件条目
	Plugins []pluginRegistryEntry `json:"plugins"`
}

// pluginManagerOnce 管理器单例保护。
var pluginManagerOnce sync.Once

// pluginManagerSingleton 管理器单例。
var pluginManagerSingleton *PluginManager

// GetManager 获取插件管理器单例。
func GetManager() *PluginManager {
	pluginManagerOnce.Do(func() {
		manager := &PluginManager{}
		manager.loadRegistry()
		bridgeLogf("manager started, %d plugin(s) configured (ABI v5, notify+query)", len(manager.registry.Plugins))
		pluginManagerSingleton = manager
	})
	return pluginManagerSingleton
}

// PluginManager 插件管理器。
type PluginManager struct {
	mu sync.Mutex
	// hosts 运行中的插件宿主
	hosts map[string]*PluginHost
	// registry 注册表
	registry pluginRegistry
	// dir 插件目录
	dir string
	// lastTick 最近批量驱动时间
	lastTick time.Time
}

// loadRegistry 从插件目录加载注册表文件。
func (manager *PluginManager) loadRegistry() {
	manager.mu.Lock()
	defer manager.mu.Unlock()
	path := manager.resolveFileLocked(pluginRegistryFile)
	registryData, err := os.ReadFile(path)
	if err != nil {
		manager.registry = pluginRegistry{Version: 1}
		return
	}
	var registry pluginRegistry
	if err := json.Unmarshal(registryData, &registry); err != nil {
		manager.registry = pluginRegistry{Version: 1}
		return
	}
	manager.registry = registry
}

// saveRegistry 将注册表写回插件目录。
func (manager *PluginManager) saveRegistry() error {
	manager.mu.Lock()
	payloadBytes, err := json.MarshalIndent(manager.registry, "", "  ")
	manager.mu.Unlock()
	if err != nil {
		return err
	}
	path := manager.resolveFile(pluginRegistryFile)
	if err := os.MkdirAll(filepath.Dir(path), 0o755); err != nil {
		return err
	}
	return os.WriteFile(path, payloadBytes, 0o644)
}

// resolveFile 将相对名解析为插件目录下的绝对路径。
func (manager *PluginManager) resolveFile(itemName string) string {
	manager.mu.Lock()
	defer manager.mu.Unlock()
	return manager.resolveFileLocked(itemName)
}

// resolveFileLocked 无锁版路径解析，调用方必须已持有 manager.mu。
func (manager *PluginManager) resolveFileLocked(itemName string) string {
	dir := manager.dir
	if dir == "" {
		dir = pluginRegistryRootDir()
	}
	if filepath.IsAbs(itemName) {
		return itemName
	}
	return filepath.Join(dir, itemName)
}

// pluginRegistryRootDir 插件根目录。
func pluginRegistryRootDir() string {
	return filepath.Join(".", "plugs")
}

// Enable 启用并启动一个已注册插件。
func (manager *PluginManager) Enable(pluginID string) error {
	manager.mu.Lock()
	enableIndex := manager.registryIndex(pluginID)
	if enableIndex < 0 {
		manager.mu.Unlock()
		return errPluginNotFound
	}
	manager.registry.Plugins[enableIndex].Enabled = true
	manager.mu.Unlock()
	if err := manager.saveRegistry(); err != nil {
		return err
	}
	return manager.startHost(pluginID)
}

// Disable 停用插件（保留注册信息）。
func (manager *PluginManager) Disable(pluginID string) error {
	manager.mu.Lock()
	disableIndex := manager.registryIndex(pluginID)
	if disableIndex < 0 {
		manager.mu.Unlock()
		return errPluginNotFound
	}
	manager.registry.Plugins[disableIndex].Enabled = false
	manager.mu.Unlock()
	if err := manager.saveRegistry(); err != nil {
		return err
	}
	manager.mu.Lock()
	host := manager.hosts[pluginID]
	delete(manager.hosts, pluginID)
	manager.mu.Unlock()
	if host != nil {
		return host.close()
	}
	return nil
}

// Delete 删除插件及其注册信息。
func (manager *PluginManager) Delete(pluginID string) error {
	if err := manager.Disable(pluginID); err != nil && !errors.Is(err, errPluginNotFound) {
		return err
	}
	manager.mu.Lock()
	managerIndex := manager.registryIndex(pluginID)
	if managerIndex < 0 {
		manager.mu.Unlock()
		return errPluginNotFound
	}
	file := manager.resolveFileLocked(manager.registry.Plugins[managerIndex].File)
	manager.registry.Plugins = append(manager.registry.Plugins[:managerIndex], manager.registry.Plugins[managerIndex+1:]...)
	manager.mu.Unlock()
	if err := manager.saveRegistry(); err != nil {
		return err
	}
	if err := os.Remove(file); err != nil && !os.IsNotExist(err) {
		return err
	}
	manager.purgeProbes(pluginID)
	return nil
}

// List 按 ID 排序返回插件状态列表。
func (manager *PluginManager) List() []pluginRegistryEntry {
	manager.mu.Lock()
	defer manager.mu.Unlock()
	out := make([]pluginRegistryEntry, len(manager.registry.Plugins))
	copy(out, manager.registry.Plugins)
	sort.Slice(out, func(i, count int) bool { return out[i].ID < out[count].ID })
	return out
}

// Status 返回单个插件的运行状态描述。
func (manager *PluginManager) Status(pluginID string) (pluginHostState, error) {
	manager.mu.Lock()
	host := manager.hosts[pluginID]
	managerIndex := manager.registryIndex(pluginID)
	manager.mu.Unlock()
	if managerIndex < 0 {
		return pluginStateStopped, errPluginNotFound
	}
	if host != nil {
		host.mu.Lock()
		defer host.mu.Unlock()
		return host.hostState, nil
	}
	if manager.registry.Plugins[managerIndex].Enabled {
		return pluginStateRunning, nil
	}
	return pluginStateDisabled, nil
}

// StartAll 启动所有已启用插件。
func (manager *PluginManager) StartAll() int {
	manager.mu.Lock()
	entries := make([]pluginRegistryEntry, 0, len(manager.registry.Plugins))
	for _, entry := range manager.registry.Plugins {
		if entry.Enabled {
			entries = append(entries, entry)
		}
	}
	manager.mu.Unlock()

	started := 0
	for _, entry := range entries {
		if err := manager.startHost(entry.ID); err == nil {
			started++
		}
	}
	return started
}

// StopAll 停止并移除全部运行中的插件宿主（保留注册表）。
func (manager *PluginManager) StopAll() {
	manager.mu.Lock()
	hosts := make([]*PluginHost, 0, len(manager.hosts))
	for recordID, host := range manager.hosts {
		hosts = append(hosts, host)
		delete(manager.hosts, recordID)
	}
	manager.mu.Unlock()
	for _, host := range hosts {
		if host != nil {
			_ = host.close()
		}
	}
}

// Notify 向指定插件广播通知，pluginID 为空时广播到所有插件。
func (manager *PluginManager) Notify(pluginID string, kind string, payload string) int {
	manager.mu.Lock()
	hosts := make([]*PluginHost, 0, len(manager.hosts))
	for recordID, host := range manager.hosts {
		if pluginID != "" && recordID != pluginID {
			continue
		}
		hosts = append(hosts, host)
	}
	manager.mu.Unlock()
	for _, host := range hosts {
		host.notify(pluginNotice{PluginID: host.idOf(), Kind: kind, Payload: payload, At: time.Now()})
	}
	return len(hosts)
}

// Upload 注册一个新插件（记录文件路径并落盘注册表）。
func (manager *PluginManager) Upload(pluginID string, file string, describe string) error {
	if pluginID == "" || file == "" {
		return errors.New("plugs: plugin id and file are required")
	}
	manager.mu.Lock()
	uploadIndex := manager.registryIndex(pluginID)
	if uploadIndex < 0 {
		manager.registry.Plugins = append(manager.registry.Plugins, pluginRegistryEntry{
			ID:          pluginID,
			File:        file,
			Describe:    describe,
			InstalledAt: time.Now().Unix(),
		})
	} else {
		manager.registry.Plugins[uploadIndex].File = file
		manager.registry.Plugins[uploadIndex].Describe = describe
	}
	manager.mu.Unlock()
	return manager.saveRegistry()
}

// Tick 驱动所有运行中插件一个周期，返回成功数量。
func (manager *PluginManager) Tick() int {
	manager.mu.Lock()
	hosts := make([]*PluginHost, 0, len(manager.hosts))
	for _, host := range manager.hosts {
		hosts = append(hosts, host)
	}
	manager.lastTick = time.Now()
	manager.mu.Unlock()

	operationOK := 0
	for _, host := range hosts {
		if err := host.step().Err; err == nil {
			operationOK++
		}
	}
	return operationOK
}

// startHost 启动一个插件宿主。
func (manager *PluginManager) startHost(pluginID string) error {
	manager.mu.Lock()
	hostIndex := manager.registryIndex(pluginID)
	if hostIndex < 0 {
		manager.mu.Unlock()
		return errPluginNotFound
	}
	file := manager.resolveFile(manager.registry.Plugins[hostIndex].File)
	describe := manager.registry.Plugins[hostIndex].Describe
	manager.mu.Unlock()

	manager.mu.Lock()
	if manager.hosts == nil {
		manager.hosts = make(map[string]*PluginHost)
	}
	host := manager.hosts[pluginID]
	if host == nil {
		host = newHost(pluginID, file)
		manager.hosts[pluginID] = host
	}
	manager.mu.Unlock()

	host.mu.Lock()
	host.summary = describe
	host.hostState = pluginStateRunning
	host.startedAt = time.Now()
	host.mu.Unlock()
	host.notify(pluginNotice{PluginID: pluginID, Kind: "start", At: time.Now()})
	return nil
}

// purgeProbes 清理插件产生的探测残留（临时文件）。
func (manager *PluginManager) purgeProbes(pluginID string) {
	pattern := filepath.Join(manager.resolveFile("."), "*"+pluginID+"*.tmp")
	matches, err := filepath.Glob(pattern)
	if err != nil {
		return
	}
	for _, match := range matches {
		_ = os.Remove(match)
	}
}

// registryIndex 返回插件在注册表中的下标，未找到返回 -1（调用方需持锁）。
func (manager *PluginManager) registryIndex(pluginID string) int {
	for i := range manager.registry.Plugins {
		if manager.registry.Plugins[i].ID == pluginID {
			return i
		}
	}
	return -1
}

// String 便于日志输出的描述。
func (currentPluginHostState pluginHostState) String() string {
	switch currentPluginHostState {
	case pluginStateRunning:
		return "running"
	case pluginStateDisabled:
		return "disabled"
	case pluginStateFailed:
		return "failed"
	default:
		return "stopped"
	}
}

// pluginHostSummary 宿主摘要（供上层展示）。
func pluginHostSummary(host *PluginHost) string {
	if host == nil {
		return "nil"
	}
	host.mu.Lock()
	defer host.mu.Unlock()
	return fmt.Sprintf("%s:%s", host.idOf(), host.hostState)
}
