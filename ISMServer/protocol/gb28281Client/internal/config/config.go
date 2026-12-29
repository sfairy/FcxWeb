// Package config —— ISMServer 逆向还原（config.go）。
package config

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

func FindGBChannelByCode() {
	// 逆向还原
}

func LoadGBChannels() {
	// 逆向还原
}

func ParseJsonConfig() {
	// 逆向还原
}

func SetGBProvider() {
	// 逆向还原
}

// Clone 深拷贝配置：切片/映射逐项复制，返回的副本与源不共享任何可变底层存储，
// 供配置热更新时安全交换（读侧持有旧副本不受写侧修改影响）。
func (c *Config) Clone() *Config {
	if c == nil {
		return nil
	}
	out := &Config{
		SIPPort:   c.SIPPort,
		ID:        c.ID,
		Domain:    c.Domain,
		Password:  c.Password,
		DeviceID:  c.DeviceID,
		ServerID:  c.ServerID,
		Transport: c.Transport,
	}
	if c.Channels != nil {
		out.Channels = make([]GBChannel, len(c.Channels))
		copy(out.Channels, c.Channels)
	}
	return out
}
