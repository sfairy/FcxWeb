// Package device —— ISMServer 逆向还原（registry.go）。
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
func (r *Registry) SetOfflineRetain(d time.Duration) {
	r.mu.Lock()
	defer r.mu.Unlock()
	if d > 0 {
		r.offlineRetain = d
	}
}

// SetHooks 注册设备上下线回调，多次调用累加。
func (r *Registry) SetHooks(hooks ...Hook) {
	r.mu.Lock()
	defer r.mu.Unlock()
	for _, h := range hooks {
		if h != nil {
			r.hooks = append(r.hooks, h)
		}
	}
}

// Upsert 注册或更新设备，返回是否首次注册。
func (r *Registry) Upsert(d *Device) (bool, error) {
	if d == nil || strings.TrimSpace(d.DeviceID) == "" {
		return false, errors.New("device id is empty")
	}
	id := strings.TrimSpace(d.DeviceID)
	r.mu.Lock()
	defer r.mu.Unlock()
	now := time.Now()
	if old, ok := r.devices[id]; ok {
		old.Name = d.Name
		old.Manufacturer = d.Manufacturer
		old.Model = d.Model
		if d.Firmware != "" {
			old.Firmware = d.Firmware
		}
		if d.Account != "" {
			old.Account = d.Account
		}
		if d.Addr != "" {
			old.Addr = d.Addr
		}
		old.Online = true
		old.Registered = true
		old.ExpiresAt = now.Add(r.offlineRetain)
		old.UpdatedAt = now
		return false, nil
	}
	dev := &Device{
		DeviceID:     id,
		Name:         d.Name,
		Manufacturer: d.Manufacturer,
		Model:        d.Model,
		Firmware:     d.Firmware,
		Account:      d.Account,
		Addr:         d.Addr,
		Online:       true,
		Registered:   true,
		ExpiresAt:    now.Add(r.offlineRetain),
		RegisteredAt: now,
		UpdatedAt:    now,
		channels:     make(map[string]*Channel),
	}
	r.devices[id] = dev
	return true, nil
}

// Get 按国标编号取设备副本，不存在返回 ErrNotFound。
func (r *Registry) Get(deviceID string) (*Device, error) {
	r.mu.RLock()
	defer r.mu.RUnlock()
	dev, ok := r.devices[strings.TrimSpace(deviceID)]
	if !ok {
		return nil, ErrNotFound
	}
	return dev.snapshot(), nil
}

// Counts 返回设备总数与在线设备数。
func (r *Registry) Counts() (total int, online int) {
	r.mu.RLock()
	defer r.mu.RUnlock()
	for _, dev := range r.devices {
		total++
		if dev.Online {
			online++
		}
	}
	return
}

// TouchKeepalive 记录心跳，续期过期时间；已离线设备恢复在线。
func (r *Registry) TouchKeepalive(deviceID string) (recovered bool) {
	r.mu.Lock()
	defer r.mu.Unlock()
	dev, ok := r.devices[strings.TrimSpace(deviceID)]
	if !ok {
		return false
	}
	now := time.Now()
	dev.ExpiresAt = now.Add(r.offlineRetain)
	dev.UpdatedAt = now
	recovered = !dev.Online
	dev.Online = true
	if recovered {
		r.notifyLocked(dev.DeviceID, true)
	}
	return
}

// MarkOffline 标记设备离线，并在离线保留期后清理。
func (r *Registry) MarkOffline(deviceID string) {
	id := strings.TrimSpace(deviceID)
	r.mu.Lock()
	dev, ok := r.devices[id]
	if !ok {
		r.mu.Unlock()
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
		r.notifyLocked(dev.DeviceID, false)
	}
	deadline := dev.ExpiresAt
	r.mu.Unlock()
	if deadline.IsZero() {
		deadline = time.Now()
	}
	go func() {
		<-time.After(until(deadline))
		r.removeIfStale(id, deadline)
	}()
}

// Restore 将设备恢复为在线（心跳重新到达时的显式恢复）。
func (r *Registry) Restore(deviceID string) bool {
	r.mu.Lock()
	defer r.mu.Unlock()
	dev, ok := r.devices[strings.TrimSpace(deviceID)]
	if !ok {
		return false
	}
	dev.Online = true
	dev.Registered = true
	dev.ExpiresAt = time.Now().Add(r.offlineRetain)
	dev.UpdatedAt = time.Now()
	for _, ch := range dev.channels {
		if ch.Status == "" {
			ch.Status = defaultChannelOnline
		}
	}
	return true
}

// Unregister 注销设备；last 为真表示末次注册（SIP Expires=0）。
func (r *Registry) Unregister(deviceID string, last bool) {
	id := strings.TrimSpace(deviceID)
	r.mu.Lock()
	dev, ok := r.devices[id]
	if !ok {
		r.mu.Unlock()
		return
	}
	if dev.Online {
		dev.Online = false
		r.notifyLocked(dev.DeviceID, false)
	}
	dev.Registered = false
	dev.UpdatedAt = time.Now()
	registeredAt := dev.RegisteredAt
	if last {
		delete(r.devices, id)
	}
	r.mu.Unlock()
	_ = registeredAt
}

// removeIfStale 在设备超过给定时限未更新时移除。
func (r *Registry) removeIfStale(id string, since time.Time) {
	r.mu.Lock()
	defer r.mu.Unlock()
	if dev, ok := r.devices[id]; ok && !dev.UpdatedAt.After(since) {
		delete(r.devices, id)
	}
}

// UpdateCatalog 用目录条目替换设备的通道集合，返回通道数量。
func (r *Registry) UpdateCatalog(deviceID string, items []*Channel) int {
	id := strings.TrimSpace(deviceID)
	r.mu.Lock()
	defer r.mu.Unlock()
	dev, ok := r.devices[id]
	if !ok {
		return 0
	}
	now := time.Now()
	seen := make(map[string]struct{}, len(items))
	for _, item := range items {
		if item == nil || strings.TrimSpace(item.ChannelID) == "" {
			continue
		}
		cid := strings.TrimSpace(item.ChannelID)
		seen[cid] = struct{}{}
		if old, ok := dev.channels[cid]; ok {
			if item.Name != "" {
				old.Name = item.Name
			}
			if item.Status != "" {
				old.Status = item.Status
			}
			if item.Address != "" {
				old.Address = item.Address
			}
			if item.Codec != "" {
				old.Codec = item.Codec
			}
			old.UpdatedAt = now
			continue
		}
		st := item.Status
		if st == "" {
			st = defaultChannelOnline
		}
		dev.channels[cid] = &Channel{
			ChannelID: cid,
			DeviceID:  id,
			Name:      item.Name,
			Status:    st,
			Address:   item.Address,
			Codec:     item.Codec,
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
func (r *Registry) SetDeviceVersion(deviceID, manufacturer, model, firmware string) error {
	r.mu.Lock()
	defer r.mu.Unlock()
	dev, ok := r.devices[strings.TrimSpace(deviceID)]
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
func (r *Registry) Expire() int {
	r.mu.Lock()
	defer r.mu.Unlock()
	now := time.Now()
	var expired []string
	for id, dev := range r.devices {
		if dev.Online && !dev.ExpiresAt.IsZero() && now.After(dev.ExpiresAt) {
			expired = append(expired, id)
		}
	}
	sort.Strings(expired)
	for _, id := range expired {
		r.markOfflineLocked(id)
	}
	return len(expired)
}

// ListDevices 按过滤条件列出设备概览。
func (r *Registry) ListDevices(f DeviceFilter) []DeviceSummary {
	r.mu.RLock()
	defer r.mu.RUnlock()
	out := make([]DeviceSummary, 0, len(r.devices))
	for _, dev := range r.devices {
		if f.Keyword != "" && !strings.Contains(dev.DeviceID, f.Keyword) && !strings.Contains(dev.Name, f.Keyword) {
			continue
		}
		if f.Online != nil && dev.Online != *f.Online {
			continue
		}
		out = append(out, dev.summary())
	}
	sort.Slice(out, func(i, j int) bool { return out[i].DeviceID < out[j].DeviceID })
	return out
}

// ListDeviceSummaries 列出全部设备概览（无过滤）。
func (r *Registry) ListDeviceSummaries() []DeviceSummary {
	return r.ListDevices(DeviceFilter{})
}

// ListChannels 列出通道；deviceID 为空表示全部设备。
func (r *Registry) ListChannels(deviceID string) []*Channel {
	return r.ListChannelsQuery(ChannelFilter{DeviceID: deviceID})
}

// ListChannelsQuery 按条件列出通道副本。
func (r *Registry) ListChannelsQuery(f ChannelFilter) []*Channel {
	r.mu.RLock()
	defer r.mu.RUnlock()
	out := make([]*Channel, 0)
	ids := make([]string, 0, len(r.devices))
	for id := range r.devices {
		ids = append(ids, id)
	}
	sort.Strings(ids)
	for _, id := range ids {
		if f.DeviceID != "" && id != strings.TrimSpace(f.DeviceID) {
			continue
		}
		dev := r.devices[id]
		cids := make([]string, 0, len(dev.channels))
		for cid := range dev.channels {
			cids = append(cids, cid)
		}
		sort.Strings(cids)
		for _, cid := range cids {
			ch := dev.channels[cid]
			if f.Status != "" && !strings.EqualFold(ch.Status, f.Status) {
				continue
			}
			if f.Keyword != "" && !strings.Contains(ch.ChannelID, f.Keyword) && !strings.Contains(ch.Name, f.Keyword) {
				continue
			}
			cp := *ch
			out = append(out, &cp)
		}
	}
	return out
}

// Channel 取单个通道。
func (r *Registry) Channel(deviceID, channelID string) (*Channel, error) {
	r.mu.RLock()
	defer r.mu.RUnlock()
	dev, ok := r.devices[strings.TrimSpace(deviceID)]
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
func (r *Registry) runWithContext(ctx context.Context, fn func()) {
	if ctx == nil {
		fn()
		return
	}
	select {
	case <-ctx.Done():
		return
	default:
		fn()
	}
}

func (r *Registry) markOfflineLocked(id string) {
	dev, ok := r.devices[id]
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
	r.notifyLocked(id, false)
}

func (r *Registry) notifyLocked(deviceID string, online bool) {
	if len(r.hooks) == 0 {
		return
	}
	hooks := make([]Hook, len(r.hooks))
	copy(hooks, r.hooks)
	for _, h := range hooks {
		h(deviceID, online)
	}
}

// IsVideoChannelID 判断国标编号是否为视频通道（1xx/2xx 段以 132/133 开头约定）。
func IsVideoChannelID(id string) bool {
	if len(id) < 10 {
		return false
	}
	switch id[2:5] {
	case "131", "132":
		return true
	}
	return false
}

func (d *Device) summary() DeviceSummary {
	online := 0
	for _, ch := range d.channels {
		if strings.EqualFold(ch.Status, "ON") || strings.EqualFold(ch.Status, "OK") {
			online++
		}
	}
	return DeviceSummary{
		DeviceID:      d.DeviceID,
		Name:          d.Name,
		Manufacturer:  d.Manufacturer,
		Model:         d.Model,
		Firmware:      d.Firmware,
		Account:       d.Account,
		Addr:          d.Addr,
		Online:        d.Online,
		Registered:    d.Registered,
		ChannelCount:  len(d.channels),
		OnlineChannel: online,
		LastKeepalive: d.UpdatedAt,
		RegisteredAt:  d.RegisteredAt,
	}
}

func (d *Device) snapshot() *Device {
	cp := *d
	chs := make(map[string]*Channel, len(d.channels))
	for k, v := range d.channels {
		c := *v
		chs[k] = &c
	}
	cp.channels = chs
	return &cp
}

func until(t time.Time) time.Duration {
	if d := time.Until(t); d > 0 {
		return d
	}
	return 0
}
