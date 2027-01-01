// Package device —— ISMServer 逆向还原（Registry.go）。
package device

import (
	"context"
	"errors"
	"sort"
	"strings"
	"sync"
	"time"
)

// ErrNotFound 设备或通道不存在。
var ErrNotFound = errors.New("device not found")

// DeviceSummary 设备概览（列表页使用，不含通道明细）。
type DeviceSummary struct {
	DeviceID      string
	Name          string
	Manufacturer  string
	Model         string
	Firmware      string
	Account       string
	Addr          string
	Online        bool
	Registered    bool
	ChannelCount  int
	OnlineChannel int
	LastKeepalive time.Time
	RegisteredAt  time.Time
}

// Device 前端设备条目。
type Device struct {
	DeviceID     string
	Name         string
	Manufacturer string
	Model        string
	Firmware     string
	Account      string
	Addr         string
	Online       bool
	Registered   bool
	ExpiresAt    time.Time
	RegisteredAt time.Time
	UpdatedAt    time.Time
	CatalogAt    time.Time
	channels     map[string]*Channel
}

// Channel 视频通道。
type Channel struct {
	ChannelID string
	DeviceID  string
	Name      string
	Status    string
	Address   string
	Codec     string
	UpdatedAt time.Time
}

// ChannelFilter 通道列表过滤条件。
type ChannelFilter struct {
	DeviceID string
	Status   string
	Keyword  string
}

// DeviceFilter 设备列表过滤条件。
type DeviceFilter struct {
	Keyword string
	Online  *bool
}

// Hook 设备状态变化回调。
type Hook func(deviceID string, online bool)

const (
	// defaultOfflineRetain 默认离线保留时长。
	defaultOfflineRetain = 90 * time.Second
	// defaultChannelOnline 通道默认在线状态。
	defaultChannelOnline = "ON"
)

// Registry GB28181 设备注册表，并发安全。
type Registry struct {
	mu      sync.RWMutex
	devices map[string]*Device

	offlineRetain time.Duration
	hooks         []Hook
}

// NewRegistry 创建设备注册表。
func NewRegistry() *Registry {
	return &Registry{
		devices:       make(map[string]*Device),
		offlineRetain: defaultOfflineRetain,
	}
}

// SetOfflineRetain 设置离线保留时长，非正数按默认值处理。
func (registry *Registry) SetOfflineRetain(duration time.Duration) {
	registry.mu.Lock()
	defer registry.mu.Unlock()
	if duration > 0 {
		registry.offlineRetain = duration
	}
}

// SetHooks 注册设备上下线回调，多次调用累加。
func (registry *Registry) SetHooks(hooks ...Hook) {
	registry.mu.Lock()
	defer registry.mu.Unlock()
	for _, hooksValue := range hooks {
		if hooksValue != nil {
			registry.hooks = append(registry.hooks, hooksValue)
		}
	}
}

// Upsert 注册或更新设备，返回是否首次注册。
func (registry *Registry) Upsert(device *Device) (bool, error) {
	if device == nil || strings.TrimSpace(device.DeviceID) == "" {
		return false, errors.New("device id is empty")
	}
	upsertID := strings.TrimSpace(device.DeviceID)
	registry.mu.Lock()
	defer registry.mu.Unlock()
	now := time.Now()
	if old, ok := registry.devices[upsertID]; ok {
		old.Name = device.Name
		old.Manufacturer = device.Manufacturer
		old.Model = device.Model
		if device.Firmware != "" {
			old.Firmware = device.Firmware
		}
		if device.Account != "" {
			old.Account = device.Account
		}
		if device.Addr != "" {
			old.Addr = device.Addr
		}
		old.Online = true
		old.Registered = true
		old.ExpiresAt = now.Add(registry.offlineRetain)
		old.UpdatedAt = now
		return false, nil
	}
	dev := &Device{
		DeviceID:     upsertID,
		Name:         device.Name,
		Manufacturer: device.Manufacturer,
		Model:        device.Model,
		Firmware:     device.Firmware,
		Account:      device.Account,
		Addr:         device.Addr,
		Online:       true,
		Registered:   true,
		ExpiresAt:    now.Add(registry.offlineRetain),
		RegisteredAt: now,
		UpdatedAt:    now,
		channels:     make(map[string]*Channel),
	}
	registry.devices[upsertID] = dev
	return true, nil
}

// Get 按国标编号取设备副本，不存在返回 ErrNotFound。
func (registry *Registry) Get(deviceID string) (*Device, error) {
	registry.mu.RLock()
	defer registry.mu.RUnlock()
	dev, ok := registry.devices[strings.TrimSpace(deviceID)]
	if !ok {
		return nil, ErrNotFound
	}
	return dev.snapshot(), nil
}

// Counts 返回设备总数与在线设备数。
func (registry *Registry) Counts() (total int, online int) {
	registry.mu.RLock()
	defer registry.mu.RUnlock()
	for _, dev := range registry.devices {
		total++
		if dev.Online {
			online++
		}
	}
	return
}

// TouchKeepalive 记录心跳，续期过期时间；已离线设备恢复在线。
func (registry *Registry) TouchKeepalive(deviceID string) (recovered bool) {
	registry.mu.Lock()
	defer registry.mu.Unlock()
	dev, ok := registry.devices[strings.TrimSpace(deviceID)]
	if !ok {
		return false
	}
	now := time.Now()
	dev.ExpiresAt = now.Add(registry.offlineRetain)
	dev.UpdatedAt = now
	recovered = !dev.Online
	dev.Online = true
	if recovered {
		registry.notifyLocked(dev.DeviceID, true)
	}
	return
}

// MarkOffline 标记设备离线，并在离线保留期后清理。
func (registry *Registry) MarkOffline(deviceID string) {
	offlineID := strings.TrimSpace(deviceID)
	registry.mu.Lock()
	dev, ok := registry.devices[offlineID]
	if !ok {
		registry.mu.Unlock()
		return
	}
	if dev.Online {
		dev.Online = false
		dev.Registered = false
		dev.UpdatedAt = time.Now()
		for _, ch := range dev.channels {
			ch.Status = "OFF"
			ch.UpdatedAt = time.Now()
		}
		registry.notifyLocked(dev.DeviceID, false)
	}
	deadline := dev.ExpiresAt
	registry.mu.Unlock()
	if deadline.IsZero() {
		deadline = time.Now()
	}
	go func() {
		<-time.After(until(deadline))
		registry.removeIfStale(offlineID, deadline)
	}()
}

// Restore 将设备恢复为在线（心跳重新到达时的显式恢复）。
func (registry *Registry) Restore(deviceID string) bool {
	registry.mu.Lock()
	defer registry.mu.Unlock()
	dev, ok := registry.devices[strings.TrimSpace(deviceID)]
	if !ok {
		return false
	}
	dev.Online = true
	dev.Registered = true
	dev.ExpiresAt = time.Now().Add(registry.offlineRetain)
	dev.UpdatedAt = time.Now()
	for _, ch := range dev.channels {
		if ch.Status == "" {
			ch.Status = defaultChannelOnline
		}
	}
	return true
}

// Unregister 注销设备；last 为真表示末次注册（SIP Expires=0）。
func (registry *Registry) Unregister(deviceID string, last bool) {
	unregisterID := strings.TrimSpace(deviceID)
	registry.mu.Lock()
	dev, ok := registry.devices[unregisterID]
	if !ok {
		registry.mu.Unlock()
		return
	}
	if dev.Online {
		dev.Online = false
		registry.notifyLocked(dev.DeviceID, false)
	}
	dev.Registered = false
	dev.UpdatedAt = time.Now()
	registeredAt := dev.RegisteredAt
	if last {
		delete(registry.devices, unregisterID)
	}
	registry.mu.Unlock()
	_ = registeredAt
}

// removeIfStale 在设备超过给定时限未更新时移除。
func (registry *Registry) removeIfStale(recordID string, since time.Time) {
	registry.mu.Lock()
	defer registry.mu.Unlock()
	if dev, ok := registry.devices[recordID]; ok && !dev.UpdatedAt.After(since) {
		delete(registry.devices, recordID)
	}
}

// UpdateCatalog 用目录条目替换设备的通道集合，返回通道数量。
func (registry *Registry) UpdateCatalog(deviceID string, channelList []*Channel) int {
	catalogID := strings.TrimSpace(deviceID)
	registry.mu.Lock()
	defer registry.mu.Unlock()
	dev, ok := registry.devices[catalogID]
	if !ok {
		return 0
	}
	now := time.Now()
	seen := make(map[string]struct{}, len(channelList))
	for _, catalogItem := range channelList {
		if catalogItem == nil || strings.TrimSpace(catalogItem.ChannelID) == "" {
			continue
		}
		cid := strings.TrimSpace(catalogItem.ChannelID)
		seen[cid] = struct{}{}
		if old, ok := dev.channels[cid]; ok {
			if catalogItem.Name != "" {
				old.Name = catalogItem.Name
			}
			if catalogItem.Status != "" {
				old.Status = catalogItem.Status
			}
			if catalogItem.Address != "" {
				old.Address = catalogItem.Address
			}
			if catalogItem.Codec != "" {
				old.Codec = catalogItem.Codec
			}
			old.UpdatedAt = now
			continue
		}
		st := catalogItem.Status
		if st == "" {
			st = defaultChannelOnline
		}
		dev.channels[cid] = &Channel{
			ChannelID: cid,
			DeviceID:  catalogID,
			Name:      catalogItem.Name,
			Status:    st,
			Address:   catalogItem.Address,
			Codec:     catalogItem.Codec,
			UpdatedAt: now,
		}
	}
	for cid := range dev.channels {
		if _, ok := seen[cid]; !ok {
			delete(dev.channels, cid)
		}
	}
	dev.CatalogAt = now
	dev.UpdatedAt = now
	return len(dev.channels)
}

// SetDeviceVersion 更新设备厂商/型号/固件版本。
func (registry *Registry) SetDeviceVersion(deviceID, manufacturer, model, firmware string) error {
	registry.mu.Lock()
	defer registry.mu.Unlock()
	dev, ok := registry.devices[strings.TrimSpace(deviceID)]
	if !ok {
		return ErrNotFound
	}
	if manufacturer != "" {
		dev.Manufacturer = manufacturer
	}
	if model != "" {
		dev.Model = model
	}
	if firmware != "" {
		dev.Firmware = firmware
	}
	dev.UpdatedAt = time.Now()
	return nil
}

// Expire 扫描并下线所有已过期设备，返回下线数量。
func (registry *Registry) Expire() int {
	registry.mu.Lock()
	defer registry.mu.Unlock()
	now := time.Now()
	var expired []string
	for recordID, dev := range registry.devices {
		if dev.Online && !dev.ExpiresAt.IsZero() && now.After(dev.ExpiresAt) {
			expired = append(expired, recordID)
		}
	}
	sort.Strings(expired)
	for _, currentRecordID := range expired {
		registry.markOfflineLocked(currentRecordID)
	}
	return len(expired)
}

// ListDevices 按过滤条件列出设备概览。
func (registry *Registry) ListDevices(deviceFilter DeviceFilter) []DeviceSummary {
	registry.mu.RLock()
	defer registry.mu.RUnlock()
	out := make([]DeviceSummary, 0, len(registry.devices))
	for _, dev := range registry.devices {
		if deviceFilter.Keyword != "" && !strings.Contains(dev.DeviceID, deviceFilter.Keyword) && !strings.Contains(dev.Name, deviceFilter.Keyword) {
			continue
		}
		if deviceFilter.Online != nil && dev.Online != *deviceFilter.Online {
			continue
		}
		out = append(out, dev.summary())
	}
	sort.Slice(out, func(i, count int) bool { return out[i].DeviceID < out[count].DeviceID })
	return out
}

// ListDeviceSummaries 列出全部设备概览（无过滤）。
func (registry *Registry) ListDeviceSummaries() []DeviceSummary {
	return registry.ListDevices(DeviceFilter{})
}

// ListChannels 列出通道；deviceID 为空表示全部设备。
func (registry *Registry) ListChannels(deviceID string) []*Channel {
	return registry.ListChannelsQuery(ChannelFilter{DeviceID: deviceID})
}

// ListChannelsQuery 按条件列出通道副本。
func (registry *Registry) ListChannelsQuery(channelFilter ChannelFilter) []*Channel {
	registry.mu.RLock()
	defer registry.mu.RUnlock()
	out := make([]*Channel, 0)
	ids := make([]string, 0, len(registry.devices))
	for recordID := range registry.devices {
		ids = append(ids, recordID)
	}
	sort.Strings(ids)
	for _, currentRecordID := range ids {
		if channelFilter.DeviceID != "" && currentRecordID != strings.TrimSpace(channelFilter.DeviceID) {
			continue
		}
		dev := registry.devices[currentRecordID]
		cids := make([]string, 0, len(dev.channels))
		for cid := range dev.channels {
			cids = append(cids, cid)
		}
		sort.Strings(cids)
		for _, cid := range cids {
			ch := dev.channels[cid]
			if channelFilter.Status != "" && !strings.EqualFold(ch.Status, channelFilter.Status) {
				continue
			}
			if channelFilter.Keyword != "" && !strings.Contains(ch.ChannelID, channelFilter.Keyword) && !strings.Contains(ch.Name, channelFilter.Keyword) {
				continue
			}
			cp := *ch
			out = append(out, &cp)
		}
	}
	return out
}

// Channel 取单个通道。
func (registry *Registry) Channel(deviceID, channelID string) (*Channel, error) {
	registry.mu.RLock()
	defer registry.mu.RUnlock()
	dev, ok := registry.devices[strings.TrimSpace(deviceID)]
	if !ok {
		return nil, ErrNotFound
	}
	ch, ok := dev.channels[strings.TrimSpace(channelID)]
	if !ok {
		return nil, ErrNotFound
	}
	cp := *ch
	return &cp, nil
}

// runWithContext 在上下文未取消时执行清理动作。
func (registry *Registry) runWithContext(ctx context.Context, callbackFunc func()) {
	if ctx == nil {
		callbackFunc()
		return
	}
	select {
	case <-ctx.Done():
		return
	default:
		callbackFunc()
	}
}

func (registry *Registry) markOfflineLocked(recordID string) {
	dev, ok := registry.devices[recordID]
	if !ok || !dev.Online {
		return
	}
	dev.Online = false
	dev.Registered = false
	dev.UpdatedAt = time.Now()
	for _, ch := range dev.channels {
		ch.Status = "OFF"
		ch.UpdatedAt = dev.UpdatedAt
	}
	registry.notifyLocked(recordID, false)
}

func (registry *Registry) notifyLocked(deviceID string, online bool) {
	if len(registry.hooks) == 0 {
		return
	}
	hooks := make([]Hook, len(registry.hooks))
	copy(hooks, registry.hooks)
	for _, lockedValue := range hooks {
		lockedValue(deviceID, online)
	}
}

// IsVideoChannelID 判断国标编号是否为视频通道（1xx/2xx 段以 132/133 开头约定）。
func IsVideoChannelID(recordID string) bool {
	if len(recordID) < 10 {
		return false
	}
	switch recordID[2:5] {
	case "131", "132":
		return true
	}
	return false
}

func (device *Device) summary() DeviceSummary {
	online := 0
	for _, ch := range device.channels {
		if strings.EqualFold(ch.Status, "ON") || strings.EqualFold(ch.Status, "OK") {
			online++
		}
	}
	return DeviceSummary{
		DeviceID:      device.DeviceID,
		Name:          device.Name,
		Manufacturer:  device.Manufacturer,
		Model:         device.Model,
		Firmware:      device.Firmware,
		Account:       device.Account,
		Addr:          device.Addr,
		Online:        device.Online,
		Registered:    device.Registered,
		ChannelCount:  len(device.channels),
		OnlineChannel: online,
		LastKeepalive: device.UpdatedAt,
		RegisteredAt:  device.RegisteredAt,
	}
}

func (device *Device) snapshot() *Device {
	cp := *device
	chs := make(map[string]*Channel, len(device.channels))
	for snapshotKey, snapshotValue := range device.channels {
		currentSnapshotValue := *snapshotValue
		chs[snapshotKey] = &currentSnapshotValue
	}
	cp.channels = chs
	return &cp
}

func until(timestamp time.Time) time.Duration {
	if untilValue := time.Until(timestamp); untilValue > 0 {
		return untilValue
	}
	return 0
}
