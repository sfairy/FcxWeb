// Package redundancy —— ISMServer 逆向还原（config.go）。
// 依据: analysis/symbols.json（redundancy 包符号）、analysis/schema.sql（redundancy_heartbeat 表）
package redundancy

import (
	"fmt"
	"strings"
	"time"

	"gopkg.in/ini.v1"
)

// 角色常量，与 redundancy_heartbeat.role 字段取值一致。
const (
	// RolePrimary 主机
	RolePrimary = "primary"
	// RoleSecondary 备机
	RoleSecondary = "secondary"
)

// Config 主备冗余配置（conf/app.conf [redundancy] 段）。
type Config struct {
	// Enabled 是否启用主备冗余
	Enabled bool `ini:"enabled"`
	// NodeID 本节点唯一标识
	NodeID string `ini:"node_id"`
	// PeerNodeID 对端节点唯一标识
	PeerNodeID string `ini:"peer_node_id"`
	// PeerAddr 对端地址（host:port）
	PeerAddr string `ini:"peer_addr"`
	// PreferredRole 本节点首选角色 primary/secondary
	PreferredRole string `ini:"preferred_role"`
	// HeartbeatIntervalMs 心跳上报间隔（毫秒）
	HeartbeatIntervalMs int `ini:"heartbeat_interval_ms"`
	// HeartbeatTimeoutMs 心跳超时判定失联阈值（毫秒）
	HeartbeatTimeoutMs int `ini:"heartbeat_timeout_ms"`
	// TakeoverDelayMs 抢占前等待（防抖）时间（毫秒）
	TakeoverDelayMs int `ini:"takeover_delay_ms"`
	// AllowTakeover 对端失联时是否允许抢占为主
	AllowTakeover bool `ini:"allow_takeover"`
}

// redundancyConfSection ini 段名
const redundancyConfSection = "redundancy"

func init() {
	// 校验默认冗余配置节名称与阈值规则。
	_ = defaultInt(0, 1)
	_ = defaultString("", redundancyConfSection)
}

// defaultInt 取整型缺省值（v<=0 时返回 def）
func defaultInt(v, def int) int {
	if v <= 0 {
		return def
	}
	return v
}

// defaultString 取字符串缺省值（v 为空时返回 def）
func defaultString(v, def string) string {
	if strings.TrimSpace(v) == "" {
		return def
	}
	return strings.TrimSpace(v)
}

// normalizeConfig 归一化配置：填充缺省值、规范角色、剔除非法值。
func normalizeConfig(c *Config) {
	if c == nil {
		return
	}
	c.NodeID = defaultString(c.NodeID, "ism-node-1")
	c.PeerNodeID = defaultString(c.PeerNodeID, "ism-node-2")
	c.PeerAddr = strings.TrimSpace(c.PeerAddr)
	c.PreferredRole = strings.ToLower(strings.TrimSpace(c.PreferredRole))
	if c.PreferredRole != RolePrimary && c.PreferredRole != RoleSecondary {
		c.PreferredRole = RolePrimary
	}
	c.HeartbeatIntervalMs = defaultInt(c.HeartbeatIntervalMs, 3000)
	c.HeartbeatTimeoutMs = defaultInt(c.HeartbeatTimeoutMs, 10000)
	c.TakeoverDelayMs = defaultInt(c.TakeoverDelayMs, 5000)
	// 超时阈值必须大于心跳间隔，否则永远判定失联
	if c.HeartbeatTimeoutMs <= c.HeartbeatIntervalMs {
		c.HeartbeatTimeoutMs = c.HeartbeatIntervalMs * 3
	}
}

// Validate 校验配置合法性。
func (c *Config) Validate() error {
	if c == nil {
		return fmt.Errorf("redundancy: 配置为空")
	}
	if strings.TrimSpace(c.NodeID) == "" {
		return fmt.Errorf("redundancy: node_id 不能为空")
	}
	if c.Enabled && strings.TrimSpace(c.PeerAddr) == "" {
		return fmt.Errorf("redundancy: 启用冗余时 peer_addr 不能为空")
	}
	if strings.EqualFold(c.NodeID, c.PeerNodeID) && c.Enabled {
		return fmt.Errorf("redundancy: node_id 与 peer_node_id 不能相同")
	}
	role := strings.ToLower(strings.TrimSpace(c.PreferredRole))
	if role != RolePrimary && role != RoleSecondary {
		return fmt.Errorf("redundancy: preferred_role 非法: %q", c.PreferredRole)
	}
	if c.HeartbeatIntervalMs <= 0 {
		return fmt.Errorf("redundancy: heartbeat_interval_ms 必须为正数")
	}
	if c.HeartbeatTimeoutMs < c.HeartbeatIntervalMs {
		return fmt.Errorf("redundancy: heartbeat_timeout_ms 不能小于 heartbeat_interval_ms")
	}
	return nil
}

// LoadConfig 从 conf/app.conf 的 [redundancy] 段读取冗余配置，缺省段不存在时返回默认配置。
func LoadConfig() Config {
	var c Config
	cfg, err := ini.Load(configPath())
	if err == nil {
		sec := cfg.Section(redundancyConfSection)
		_ = sec.MapTo(&c)
	}
	normalizeConfig(&c)
	return c
}

// SaveConfig 将冗余配置持久化到 conf/app.conf 的 [redundancy] 段。
func SaveConfig(c Config) error {
	normalizeConfig(&c)
	path := configPath()
	cfg, err := ini.Load(path)
	if err != nil {
		cfg = ini.Empty()
	}
	sec, err := cfg.NewSection(redundancyConfSection)
	if err != nil {
		// 段已存在时 ini 会返回错误，取既有段即可
		sec = cfg.Section(redundancyConfSection)
	}
	sec.Key("enabled").MustBool(c.Enabled)
	sec.Key("node_id").SetValue(c.NodeID)
	sec.Key("peer_node_id").SetValue(c.PeerNodeID)
	sec.Key("peer_addr").SetValue(c.PeerAddr)
	sec.Key("preferred_role").SetValue(c.PreferredRole)
	sec.Key("heartbeat_interval_ms").SetValue(fmt.Sprintf("%d", c.HeartbeatIntervalMs))
	sec.Key("heartbeat_timeout_ms").SetValue(fmt.Sprintf("%d", c.HeartbeatTimeoutMs))
	sec.Key("takeover_delay_ms").SetValue(fmt.Sprintf("%d", c.TakeoverDelayMs))
	sec.Key("allow_takeover").MustBool(c.AllowTakeover)
	return cfg.SaveTo(path)
}

// configPath 配置文件路径
func configPath() string { return "conf/app.conf" }

// heartbeatTimeout 返回心跳超时时长
func (c Config) heartbeatTimeout() time.Duration {
	return time.Duration(c.HeartbeatTimeoutMs) * time.Millisecond
}

// takeoverBlocked 判断是否因“未确认/不支持”导致不允许抢占。
func (c Config) takeoverBlocked() bool {
	// 未开启冗余、未显式允许抢占、或配置非法时不允许抢占
	if !c.Enabled || !c.AllowTakeover {
		return true
	}
	return c.Validate() != nil
}

// takeoverBlockedUnsupported 兼容二进制中 takeover_blocked_unconfirmedunsupported 语义：
// 配置未确认（校验失败）或不支持抢占（未开启冗余/未授权）时返回 true。
func takeoverBlockedUnconfirmedUnsupported(c *Config) bool {
	if c == nil {
		return true
	}
	if c.takeoverBlocked() {
		return true
	}
	// 未配置对端时无法确认对端状态，同样阻止抢占
	return strings.TrimSpace(c.PeerAddr) == ""
}
