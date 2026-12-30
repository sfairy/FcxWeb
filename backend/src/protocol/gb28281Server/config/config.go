// Package config —— ISMServer 逆向还原（config.go）。
//
// 依据 analysis/symbols.json：config 包提供 Config（EffectiveMediaIP/PasswordFor/Validate）、
// CascadeConfig（DisplayManufacturer/DisplayName）与 DefaultConfig/LoadConfig/SaveConfig。
//
// 平台在本包中承担 GB28181 服务端自身配置：从 conf/gb28181Server.json 加载，
// 派生媒体对外 IP、按 realm 派生认证密码，并提供合法性校验。
package config

import (
	"crypto/md5"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"net"
	"os"
	"path/filepath"
	"strings"
	"sync"
)

const confDir = "conf"

const gbConfigFile = "gb28181Server.json"

// CascadeConfig 国标级联配置节。
type CascadeConfig struct {
	Enable       bool   `json:"enable"`
	Name         string `json:"name"`
	Manufacturer string `json:"manufacturer"`
	ParentId     string `json:"parentId"`
	ParentIp     string `json:"parentIp"`
	ParentPort   int    `json:"parentPort"`
	ServerId     string `json:"serverId"`
	Realm        string `json:"realm"`
	Username     string `json:"username"`
	Password     string `json:"password"`
	CatalogCycle int    `json:"catalogCycle"`
}

// DisplayName 返回级联显示名称：优先取配置名称，缺省回退到上级平台 ID，再回退“级联平台”。
func (c *CascadeConfig) DisplayName() string {
	if c == nil {
		return "级联平台"
	}
	if v := strings.TrimSpace(c.Name); v != "" {
		return v
	}
	if v := strings.TrimSpace(c.ParentId); v != "" {
		return "上级平台-" + v
	}
	return "级联平台"
}

// DisplayManufacturer 返回级联厂商：优先取配置厂商，缺省回退为本机 Realm。
func (c *CascadeConfig) DisplayManufacturer() string {
	if c == nil {
		return ""
	}
	if v := strings.TrimSpace(c.Manufacturer); v != "" {
		return v
	}
	return strings.TrimSpace(c.Realm)
}

// Config GB28181 服务端配置。
type Config struct {
	Enable          bool          `json:"enable"`
	SipIp           string        `json:"sipIp"`
	SipPort         int           `json:"sipPort"`
	ServerId        string        `json:"serverId"`
	Realm           string        `json:"realm"`
	Username        string        `json:"username"`
	Password        string        `json:"password"`
	MediaIp         string        `json:"mediaIp"`
	MediaPortStart  int           `json:"mediaPortStart"`
	MediaPortEnd    int           `json:"mediaPortEnd"`
	RecordEnable    bool          `json:"recordEnable"`
	RecordPath      string        `json:"recordPath"`
	Cascade         CascadeConfig `json:"cascade"`
	SipTransport    string        `json:"sipTransport"`
	SipVersion      string        `json:"sipVersion"`
	AudioEnable     bool          `json:"audioEnable"`
	InviteMode      string        `json:"inviteMode"`
	RegisterExpire  int           `json:"registerExpire"`
	KeepaliveFactor int           `json:"keepaliveFactor"`
	HttpFlvPrefix   string        `json:"httpFlvPrefix"`
	RtmpEnable      bool          `json:"rtmpEnable"`
	RtmpListenAddr  string        `json:"rtmpListenAddr"`
	WsEnable        bool          `json:"wsEnable"`
	HlsEnable       bool          `json:"hlsEnable"`
	WebrtcEnable    bool          `json:"webrtcEnable"`
	HlsListAddr     string        `json:"hlsListAddr"`
	WsListenAddr    string        `json:"wsListenAddr"`
	PlayTokenTTL    int           `json:"playTokenTTL"`
	PersistPath     string        `json:"persistPath"`
	TraceEnable     bool          `json:"traceEnable"`
	TracePath       string        `json:"tracePath"`
	GopCache        bool          `json:"gopCache"`
	ReplayGuard     bool          `json:"replayGuard"`
	MediaTransport  string        `json:"mediaTransport"`
	MediaTcpSetup   string        `json:"mediaTcpSetup"`
}

// EffectiveMediaIP 返回流媒体对外 IP：显式配置优先，缺省按 SIP 监听地址推导
// （0.0.0.0 视为本机，用首个非回环 IPv4 兜底）。
func (c *Config) EffectiveMediaIP() string {
	if c == nil {
		return ""
	}
	if v := strings.TrimSpace(c.MediaIp); v != "" {
		return v
	}
	ip := ""
	if host, _, err := net.SplitHostPort(strings.TrimSpace(c.SipIp)); err == nil {
		ip = host
	} else {
		ip = strings.TrimSpace(c.SipIp)
	}
	if ip == "" || ip == "0.0.0.0" || ip == "::" || ip == "127.0.0.1" {
		return firstLocalIPv4()
	}
	return ip
}

// PasswordFor 按 GB28181 规范派生摘要密码：MD5(realm<->username<->password)。
// GB28181 规定 realm 与 username 按字典序参与摘要，此处两种顺序取小者拼接域。
func (c *Config) PasswordFor(username, password string) string {
	realm := ""
	if c != nil {
		realm = c.Realm
	}
	realm = strings.TrimSpace(realm)
	sum := md5.New()
	a := fmt.Sprintf("%s<%s<%s", realm, strings.TrimSpace(username), password)
	b := fmt.Sprintf("%s<%s<%s", strings.TrimSpace(username), realm, password)
	// GB28181: realm 与 domain 按序拼接后摘要
	first, second := a, b
	if second < first {
		first, second = second, first
	}
	_, _ = sum.Write([]byte(first))
	_, _ = sum.Write([]byte(second))
	return hex.EncodeToString(sum.Sum(nil))
}

// Validate 校验配置合法性：SIP 端口/媒体端口区间/录像目录必填，级联启用时校验上级参数。
func (c *Config) Validate() error {
	if c == nil {
		return fmt.Errorf("config: 配置为空")
	}
	if !c.Enable {
		return nil
	}
	if c.SipPort <= 0 || c.SipPort > 65535 {
		return fmt.Errorf("config: SIP 端口非法 %d", c.SipPort)
	}
	if c.ServerId == "" {
		return fmt.Errorf("config: 本机国标编号为空")
	}
	if c.Realm == "" {
		return fmt.Errorf("config: SIP 域为空")
	}
	if c.MediaPortStart <= 0 || c.MediaPortEnd < c.MediaPortStart {
		return fmt.Errorf("config: 媒体端口区间非法 [%d,%d]", c.MediaPortStart, c.MediaPortEnd)
	}
	if c.RecordEnable && strings.TrimSpace(c.RecordPath) == "" {
		return fmt.Errorf("config: 启用录像时录像目录不能为空")
	}
	if c.Cascade.Enable {
		if c.Cascade.ParentId == "" || c.Cascade.ParentIp == "" {
			return fmt.Errorf("config: 级联启用时上级平台 ID/IP 不能为空")
		}
		if c.Cascade.ParentPort <= 0 || c.Cascade.ParentPort > 65535 {
			return fmt.Errorf("config: 级联上级平台端口非法 %d", c.Cascade.ParentPort)
		}
	}
	return nil
}

// defaultConfigPath 返回配置文件绝对路径。
func defaultConfigPath() string { return filepath.Join(confDir, gbConfigFile) }

// DefaultConfig 返回缺省配置：未加载到文件时使用。
func DefaultConfig() *Config {
	return &Config{
		Enable:          true,
		SipIp:           "0.0.0.0",
		SipPort:         5060,
		Realm:           "4403000000",
		Username:        "34020000000000000001",
		Password:        "admin123",
		MediaIp:         "",
		MediaPortStart:  30000,
		MediaPortEnd:    30500,
		RecordEnable:    true,
		RecordPath:      "data/record",
		SipTransport:    "UDP",
		SipVersion:      "2.0",
		AudioEnable:     true,
		InviteMode:      "ondemand",
		RegisterExpire:  3600,
		KeepaliveFactor: 3,
		HttpFlvPrefix:   "/gb28181/hdl/",
		RtmpEnable:      true,
		RtmpListenAddr:  ":1935",
		WsEnable:        true,
		HlsEnable:       true,
		WebrtcEnable:    true,
		Cascade: CascadeConfig{
			CatalogCycle: 60,
		},
	}
}

var (
	loadMu  sync.Mutex
	loaded  *Config
	loadErr error
)

// LoadConfig 加载 conf/gb28181Server.json；文件缺失时返回缺省配置。
// 每次读取文件以保证 SaveConfig 后热重载生效。
func LoadConfig() (*Config, error) {
	loadMu.Lock()
	defer loadMu.Unlock()
	b, err := os.ReadFile(defaultConfigPath())
	if err != nil {
		if os.IsNotExist(err) {
			loaded = DefaultConfig()
			loadErr = nil
			return loaded, nil
		}
		loadErr = err
		return loaded, loadErr
	}
	cfg := DefaultConfig()
	if err := json.Unmarshal(b, cfg); err != nil {
		loadErr = err
		return loaded, loadErr
	}
	if strings.TrimSpace(cfg.RtmpListenAddr) == "" {
		cfg.RtmpListenAddr = ":1935"
	}
	if cfg.Cascade.CatalogCycle <= 0 {
		cfg.Cascade.CatalogCycle = 60
	}
	if cfg.RegisterExpire <= 0 {
		cfg.RegisterExpire = 3600
	}
	if cfg.KeepaliveFactor <= 0 {
		cfg.KeepaliveFactor = 3
	}
	loaded = cfg
	loadErr = nil
	return loaded, nil
}

// SaveConfig 原子写回配置文件。
func SaveConfig(c *Config) error {
	if c == nil {
		return fmt.Errorf("config: 配置为空")
	}
	b, err := json.MarshalIndent(c, "", "  ")
	if err != nil {
		return err
	}
	path := defaultConfigPath()
	if err := os.MkdirAll(filepath.Dir(path), 0o755); err != nil {
		return err
	}
	tmp := path + ".tmp"
	if err := os.WriteFile(tmp, b, 0o644); err != nil {
		return err
	}
	return os.Rename(tmp, path)
}

// firstLocalIPv4 返回首个非回环 IPv4 地址，失败时返回空串。
func firstLocalIPv4() string {
	addrs, err := net.InterfaceAddrs()
	if err != nil {
		return ""
	}
	for _, addr := range addrs {
		var ip net.IP
		switch v := addr.(type) {
		case *net.IPNet:
			ip = v.IP
		case *net.IPAddr:
			ip = v.IP
		}
		if ip4 := ip.To4(); ip4 != nil && !ip4.IsLoopback() {
			return ip4.String()
		}
	}
	return ""
}
