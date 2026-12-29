// Package redundancy —— ISMServer 逆向还原（manager.go）。
//
// 语义：基于 redundancy_heartbeat 表的心跳主备协商。
// 两个节点各自周期性把自身 (node_id, role, last_beat) 写入心跳表；
// 管理器观察对端心跳新鲜度，超期即判定对端失联，
// 按首选角色 + 抢占防抖完成 primary/secondary 切换，并同步 runstate。
package redundancy

import (
	"context"
	"fmt"
	"sync"
	"time"

	"ISMServer/models"
	"ISMServer/runstate"
)

// peerState 对端观测状态。
type peerState struct {
	// lastBeat 最近一次观测到的对端心跳时间；零值表示从未观测到
	lastBeat time.Time
	// alive 对端当前是否存活
	alive bool
	// role 对端上报角色
	role string
	// since 进入当前 alive 状态的时间，用于抢占防抖计时
	since time.Time
}

// Status 当前冗余快照（对外可观测状态）。
type Status struct {
	// NodeID 本节点标识
	NodeID string `json:"node_id"`
	// PeerNodeID 对端标识
	PeerNodeID string `json:"peer_node_id"`
	// Role 本节点当前角色
	Role string `json:"role"`
	// Active 本节点是否为活动节点
	Active bool `json:"active"`
	// PeerAlive 对端是否存活
	PeerAlive bool `json:"peer_alive"`
	// PeerLastBeat 对端最近心跳时间
	PeerLastBeat time.Time `json:"peer_last_beat"`
	// Enabled 是否启用冗余
	Enabled bool `json:"enabled"`
}

// Manager 冗余管理器。并发安全：内部字段由 mu 保护。
type Manager struct {
	mu sync.RWMutex

	cfg Config

	// role 本节点角色，取值 primary/secondary
	role string
	// active 本节点是否活动
	active bool
	// failures 连续判定失败的观察次数（用于故障计数）
	failures int
	// successes 连续成功的观察次数
	successes int

	peer peerState

	// stop 关闭信号
	stop chan struct{}
	// stopped 是否已停止
	stopped bool
}

// NewManager 依据持久化配置创建冗余管理器（不自动启动）。
func NewManager() *Manager {
	cfg := LoadConfig()
	role := cfg.PreferredRole
	if role == "" {
		role = RoleSecondary
	}
	// 首选 primary 且允许抢占时，初始即为活动节点
	active := cfg.Enabled && role == RolePrimary
	m := &Manager{
		cfg:    cfg,
		role:   role,
		active: active,
		stop:   make(chan struct{}),
	}
	SetStatusProvider(m.isActive)
	return m
}

// isActive 供 CurrentStatusProvider 使用。
func (m *Manager) isActive() bool {
	m.mu.RLock()
	defer m.mu.RUnlock()
	if !m.cfg.Enabled {
		return true
	}
	return m.active
}

// ApplyConfig 应用新配置并即时生效（校验失败则拒绝）。
func (m *Manager) ApplyConfig(cfg Config) error {
	normalizeConfig(&cfg)
	if err := cfg.Validate(); err != nil {
		return err
	}
	m.mu.Lock()
	defer m.mu.Unlock()
	m.cfg = cfg
	// 角色与首选角色不一致时，按新配置重算（不立即切换，交由 Run 循环处理）
	if cfg.PreferredRole != "" && cfg.PreferredRole != m.role {
		m.role = cfg.PreferredRole
	}
	return nil
}

// currentConfig 返回配置副本，并保证锁外使用时不会读到半更新状态。
func (m *Manager) currentConfig() Config {
	m.mu.RLock()
	defer m.mu.RUnlock()
	return m.cfg
}

// Snapshot 返回当前冗余状态快照。
func (m *Manager) Snapshot() Status {
	m.mu.RLock()
	defer m.mu.RUnlock()
	return Status{
		NodeID:       m.cfg.NodeID,
		PeerNodeID:   m.cfg.PeerNodeID,
		Role:         m.role,
		Active:       m.active,
		PeerAlive:    m.peer.alive,
		PeerLastBeat: m.peer.lastBeat,
		Enabled:      m.cfg.Enabled,
	}
}

// Run 启动冗余循环：周期写自身心跳、观测对端心跳、必要时切换角色。
// 阻塞直到 ctx 取消或 Stop 被调用。
func (m *Manager) Run(ctx context.Context) error {
	cfg := m.currentConfig()
	if !cfg.Enabled {
		// 未启用冗余：单机运行，直接置为活动
		runstate.SetActive(runstate.StateActive)
		m.setActive(true)
		return nil
	}
	if err := cfg.Validate(); err != nil {
		return err
	}

	interval := time.Duration(cfg.HeartbeatIntervalMs) * time.Millisecond
	ticker := time.NewTicker(interval)
	defer ticker.Stop()

	// 启动即上报一次心跳，避免首个周期内对端误判
	m.beatSelf(cfg)
	m.checkPrimary(ctx)

	for {
		select {
		case <-ctx.Done():
			return ctx.Err()
		case <-m.stop:
			return nil
		case <-ticker.C:
			m.beatSelf(cfg)
			m.checkPrimary(ctx)
		}
	}
}

// Stop 停止冗余循环。
func (m *Manager) Stop() {
	m.mu.Lock()
	defer m.mu.Unlock()
	if !m.stopped {
		m.stopped = true
		close(m.stop)
	}
}

// beatSelf 将本节点心跳写入 redundancy_heartbeat（upsert by node_id）。
func (m *Manager) beatSelf(cfg Config) {
	db := models.DB
	if db == nil {
		return
	}
	now := time.Now()
	hb := models.RedundancyHeartbeat{NodeId: cfg.NodeID, Role: m.roleForBeat(), LastBeat: now}
	var existing models.RedundancyHeartbeat
	err := db.Where("node_id = ?", cfg.NodeID).First(&existing).Error
	if err == nil {
		_ = db.Model(&models.RedundancyHeartbeat{}).Where("id = ?", existing.ID).
			Updates(map[string]interface{}{"role": hb.Role, "last_beat": now}).Error
		return
	}
	_ = db.Create(&hb).Error
}

// heartbeatTarget 心跳目标节点：冗余启用时返回对端 node_id，
// 未启用/未配置对端时返回空串（无需心跳）。
func heartbeatTarget(cfg Config) string {
	if !cfg.Enabled {
		return ""
	}
	return cfg.PeerNodeID
}

// roleForBeat 返回当前应上报的角色。
func (m *Manager) roleForBeat() string {
	if m.active {
		return RolePrimary
	}
	return RoleSecondary
}

// ObservePeer 读取对端心跳并更新观测状态，返回对端是否存活。
func (m *Manager) ObservePeer() bool {
	cfg := m.currentConfig()
	if !cfg.Enabled {
		m.recordSuccess()
		return true
	}
	db := models.DB
	if db == nil {
		return true
	}
	var peer models.RedundancyHeartbeat
	if err := db.Where("node_id = ?", cfg.PeerNodeID).First(&peer).Error; err != nil {
		m.recordFailure()
		m.observe(peerState{alive: false, since: time.Now()})
		return false
	}
	deadline := time.Now().Add(-cfg.heartbeatTimeout())
	alive := peer.LastBeat.After(deadline)
	m.observe(peerState{lastBeat: peer.LastBeat, alive: alive, role: peer.Role, since: time.Now()})
	if alive {
		m.recordSuccess()
	} else {
		m.recordFailure()
	}
	return alive
}

// observe 更新对端观测；对端由活转死/由死转活时重置 since 计时。
func (m *Manager) observe(p peerState) {
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.peer.alive != p.alive {
		p.since = time.Now()
	}
	m.peer = p
}

// checkPrimary 一次协商：观测对端，按角色策略决定本节点是否切为主。
func (m *Manager) checkPrimary(ctx context.Context) {
	if ctx.Err() != nil {
		return
	}
	cfg := m.currentConfig()
	if !cfg.Enabled {
		m.setActive(true)
		return
	}
	m.ObservePeer()

	m.mu.RLock()
	peerAlive := m.peer.alive
	peerSince := m.peer.since
	m.mu.RUnlock()

	// 对端存活：首选 primary 的节点若发现对端已是 primary，则让位为备
	if peerAlive {
		m.mu.RLock()
		peerIsPrimary := m.peer.role == RolePrimary
		m.mu.RUnlock()
		if peerIsPrimary {
			m.Switch(RoleSecondary, false)
			return
		}
	}

	// 对端失联：允许抢占的节点延迟后升主
	if takeoverBlockedUnconfirmedUnsupported(&cfg) {
		return
	}
	if peerAlive {
		return
	}
	// 防抖：对端持续失联超过 takeover_delay_ms 才抢占，避免网络抖动导致双主
	elapsed := time.Since(peerSince)
	if elapsed < time.Duration(cfg.TakeoverDelayMs)*time.Millisecond {
		return
	}
	m.Switch(RolePrimary, true)
}

// Switch 切换角色。force 为 true 时忽略防抖直接切换。
func (m *Manager) Switch(role string, force bool) error {
	if role != RolePrimary && role != RoleSecondary {
		return fmt.Errorf("redundancy: 非法角色 %q", role)
	}
	m.mu.Lock()
	old := m.role
	oldActive := m.active
	m.role = role
	m.mu.Unlock()

	// 角色未变化时不重复写 runstate，避免无谓的状态广播
	if old == role && oldActive == (role == RolePrimary) {
		return nil
	}
	m.setActive(role == RolePrimary)
	return nil
}

// setActive 设置活动状态并同步全局 runstate 与状态提供者。
func (m *Manager) setActive(active bool) {
	m.mu.Lock()
	changed := m.active != active
	m.active = active
	m.mu.Unlock()
	if !changed {
		return
	}
	if active {
		runstate.Enter()
	} else {
		runstate.SetActive(runstate.StateStandby)
	}
}

// recordSuccess 记录一次成功观察，清零失败计数。
func (m *Manager) recordSuccess() {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.successes++
	m.failures = 0
}

// recordFailure 记录一次失败观察，清零成功计数。
func (m *Manager) recordFailure() {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.failures++
	m.successes = 0
}

// Stats 返回协商统计（连续成功/失败次数），用于运行日志与接口。
func (m *Manager) Stats() (successes, failures int) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	return m.successes, m.failures
}
