// Package config —— ISMServer 逆向还原（Config.go）。
package config

import (
	"encoding/json"
	"errors"
	"os"
	"strings"
	"sync"
)

// GBChannel 为一个国标级联通道配置项。
type GBChannel struct {
	// GBCode 国标编号（20 位）
	GBCode string
	// Domain 行业ID（前 10 位中心码）
	Domain string
	// ServerIP SIP 服务器地址
	ServerIP string
	// ServerPort SIP 服务器端口
	ServerPort int
	// LocalIP 本地监听地址
	LocalIP string
	// LocalPort 本地监听端口
	LocalPort int
	// Username SIP 认证用户名
	Username string
	// Password SIP 认证密码
	Password string
	// Enabled 是否启用
	Enabled bool
}

type Config struct {
	// SIPPort SIP 信令监听端口
	SIPPort int
	// ID 本端 SIP 编号
	ID string
	// Domain 行业域
	Domain string
	// Password 本端 SIP 密码
	Password string
	// Channels 国标通道列表
	Channels []GBChannel
	// DeviceID 关联设备编号
	DeviceID string
	// ServerID 上级平台编号
	ServerID string
	// Transport 传输方式（UDP/TCP）
	Transport string
}

var (
	providerMu sync.RWMutex
	gbProvider func(code string) *GBChannel
)

// FindGBChannelByCode 在配置中按国标编号查找通道（未找到返回 nil）。
func FindGBChannelByCode(config *Config, code string) *GBChannel {
	if config == nil || code == "" {
		return nil
	}
	code = strings.TrimSpace(code)
	for i := range config.Channels {
		if strings.TrimSpace(config.Channels[i].GBCode) == code {
			return &config.Channels[i]
		}
	}
	providerMu.RLock()
	codeHandler := gbProvider
	providerMu.RUnlock()
	if codeHandler != nil {
		return codeHandler(code)
	}
	return nil
}

// LoadGBChannels 从 JSON 文件读取国标通道列表。
func LoadGBChannels(path string) ([]GBChannel, error) {
	if path == "" {
		return nil, errors.New("config: path required")
	}
	raw, err := os.ReadFile(path)
	if err != nil {
		return nil, err
	}
	cfg, err := ParseJsonConfig(raw)
	if err != nil {
		return nil, err
	}
	return cfg.Channels, nil
}

// ParseJsonConfig 解析 GB28181 客户端 JSON 配置。
func ParseJsonConfig(payloadBuffer []byte) (*Config, error) {
	if len(strings.TrimSpace(string(payloadBuffer))) == 0 {
		return nil, errors.New("config: empty json")
	}
	var cfg Config
	if err := json.Unmarshal(payloadBuffer, &cfg); err != nil {
		return nil, err
	}
	if strings.TrimSpace(cfg.Transport) == "" {
		cfg.Transport = "UDP"
	}
	return &cfg, nil
}

// SetGBProvider 注册兜底通道查询提供器。
func SetGBProvider(callbackFunc func(code string) *GBChannel) {
	providerMu.Lock()
	gbProvider = callbackFunc
	providerMu.Unlock()
}

// Clone 深拷贝配置：切片/映射逐项复制，返回的副本与源不共享任何可变底层存储，
// 供配置热更新时安全交换（读侧持有旧副本不受写侧修改影响）。
func (config *Config) Clone() *Config {
	if config == nil {
		return nil
	}
	out := &Config{
		SIPPort:   config.SIPPort,
		ID:        config.ID,
		Domain:    config.Domain,
		Password:  config.Password,
		DeviceID:  config.DeviceID,
		ServerID:  config.ServerID,
		Transport: config.Transport,
	}
	if config.Channels != nil {
		out.Channels = make([]GBChannel, len(config.Channels))
		copy(out.Channels, config.Channels)
	}
	return out
}
