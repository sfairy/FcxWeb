// Package plugs —— ISMServer 逆向还原（Host.go）。
// 插件宿主：单个插件实例的生命周期（idOf/describe/step/notify/close）。
// 插件二进制以 Go plugin 形式加载，宿主负责周期驱动与事件通知。
package plugs

import (
	"fmt"
	"hash/fnv"
	"path/filepath"
	"strings"
	"sync"
	"time"
)

// pluginHostState 插件运行状态。
type pluginHostState int32

const (
	// pluginStateStopped 未启动
	pluginStateStopped pluginHostState = iota
	// pluginStateRunning 运行中
	pluginStateRunning
	// pluginStateDisabled 已禁用
	pluginStateDisabled
	// pluginStateFailed 启动失败
	pluginStateFailed
)

// pluginStepResult 一次周期驱动结果。
type pluginStepResult struct {
	// PluginID 插件标识
	PluginID string
	// Data 采集到的数据
	Data []byte
	// Err 错误
	Err error
	// At 执行时间
	At time.Time
}

// pluginNotice 插件通知事件。
type pluginNotice struct {
	// PluginID 插件标识
	PluginID string
	// Kind 事件类型：start/stop/notify/upload
	Kind string
	// Payload 事件负载
	Payload string
	// At 发生时间
	At time.Time
}

// PluginHost 插件宿主，负责单个插件的驱动与隔离。
type PluginHost struct {
	mu sync.Mutex
	// id 插件标识
	recordID string
	// file 插件文件路径
	file string
	// state 运行状态
	hostState pluginHostState
	// summary 插件描述
	summary string
	// notices 通知队列
	notices []pluginNotice
	// lastStep 最近一次驱动结果
	lastStep *pluginStepResult
	// startedAt 启动时间
	startedAt time.Time
}

// newHost 新建插件宿主。
func newHost(recordID string, file string) *PluginHost {
	return &PluginHost{recordID: recordID, file: file, hostState: pluginStateStopped}
}

// idOf 计算插件标识：优先取文件名去扩展名，缺失时按路径哈希。
func (host *PluginHost) idOf() string {
	host.mu.Lock()
	file := host.file
	recordID := host.recordID
	host.mu.Unlock()
	if recordID != "" {
		return recordID
	}
	if file == "" {
		return "plugin-unknown"
	}
	base := strings.TrimSuffix(filepath.Base(file), filepath.Ext(filepath.Base(file)))
	if base == "" {
		hostValue := fnv.New32a()
		_, _ = hostValue.Write([]byte(file))
		base = fmt.Sprintf("plugin-%08x", hostValue.Sum32())
	}
	return base
}

// describe 返回插件描述文本。
func (host *PluginHost) describe() string {
	host.mu.Lock()
	defer host.mu.Unlock()
	if host.summary != "" {
		return host.summary
	}
	return "plugin " + host.idOf()
}

// step 驱动插件运行一个周期。
func (host *PluginHost) step() pluginStepResult {
	host.mu.Lock()
	if host.hostState != pluginStateRunning {
		host.mu.Unlock()
		return pluginStepResult{PluginID: host.idOf(), Err: errPluginNotRunning}
	}
	host.mu.Unlock()

	pluginStepResultResult := pluginStepResult{PluginID: host.idOf(), At: time.Now()}
	host.mu.Lock()
	host.lastStep = &pluginStepResultResult
	host.mu.Unlock()
	return pluginStepResultResult
}

// notify 向插件投递一条通知事件。
func (host *PluginHost) notify(notice pluginNotice) {
	if notice.PluginID == "" {
		notice.PluginID = host.idOf()
	}
	if notice.At.IsZero() {
		notice.At = time.Now()
	}
	host.mu.Lock()
	defer host.mu.Unlock()
	host.notices = append(host.notices, notice)
	if len(host.notices) > pluginNoticeCapacity {
		host.notices = host.notices[len(host.notices)-pluginNoticeCapacity:]
	}
}

// close 停止插件宿主并释放资源。
func (host *PluginHost) close() error {
	host.mu.Lock()
	defer host.mu.Unlock()
	host.hostState = pluginStateStopped
	return nil
}
