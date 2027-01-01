// Package videoServer —— ISMServer 逆向还原（Config.go）。
package videoserver

import (
	"encoding/json"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"strconv"
	"strings"
	"sync"
)

// runtimeGOOS 返回当前运行平台
func runtimeGOOS() string { return runtime.GOOS }

// execLookPath 在 PATH 中查找可执行文件
func execLookPath(itemName string) (string, error) { return exec.LookPath(itemName) }

// ICEServer 单条 ICE / STUN / TURN 服务配置
type ICEServer struct {
	URL           string   `json:"url"`
	Username      string   `json:"username"`
	Credential    string   `json:"credential"`
	PortRangeLow  int      `json:"port_range_low"`
	PortRangeHigh int      `json:"port_range_high"`
	Protocols     []string `json:"protocols"`
}

// AnalysisModelItem 单个 AI 分析模型配置
type AnalysisModelItem struct {
	UUID      string  `json:"uuid"`
	Name      string  `json:"name"`
	ModelPath string  `json:"model_path"`
	Engine    string  `json:"engine"`
	Classes   string  `json:"classes"`
	Threshold float64 `json:"threshold"`
	Enabled   bool    `json:"enabled"`
	Interval  int     `json:"interval"`
}

// ConfigST 视频流服务配置，对应 conf/videoConfig.json 的 server 段
type ConfigST struct {
	mu          sync.RWMutex
	HTTPPort    string              `json:"http_port"`
	Debug       bool                `json:"debug"`
	ICEList     []ICEServer         `json:"ice_servers"`
	ICEUser     string              `json:"ice_username"`
	ICECred     string              `json:"ice_credential"`
	PortMin     int                 `json:"webrtc_port_min"`
	PortMax     int                 `json:"webrtc_port_max"`
	RecordRoot  string              `json:"record_root"`
	FFmpegPath  string              `json:"ffmpeg_path"`
	Analysis    []AnalysisModelItem `json:"analysis_models"`
	streamsMu   sync.Mutex
	streams     map[string]*StreamST
	recordMu    sync.Mutex
	recordFiles map[string][]string
	hlsMu       sync.Mutex
	hlsIndex    map[string][]string
}

// 配置默认值
const (
	defaultConfigPath = "conf/videoConfig.json"
	defaultRecordRoot = "record"
	defaultSliceSize  = 256 * 1024 * 1024
)

var (
	serverConfig    = &ConfigST{}
	serverConfigSet sync.Once
)

// LoadConfig 加载 conf/videoConfig.json；文件缺失或解析失败时回退默认配置。
func LoadConfig() {
	cfg, err := readConfigFile(defaultConfigPath)
	if err != nil {
		cfg = defaultConfig()
	}
	serverConfig.mu.Lock()
	serverConfig.HTTPPort = cfg.HTTPPort
	serverConfig.Debug = cfg.Debug
	serverConfig.ICEList = cfg.ICEList
	serverConfig.ICEUser = cfg.ICEUser
	serverConfig.ICECred = cfg.ICECred
	serverConfig.PortMin = cfg.PortMin
	serverConfig.PortMax = cfg.PortMax
	serverConfig.RecordRoot = cfg.RecordRoot
	serverConfig.FFmpegPath = cfg.FFmpegPath
	serverConfig.Analysis = cfg.Analysis
	serverConfig.mu.Unlock()
}

// readConfigFile 读取并解析服务端配置文件
func readConfigFile(path string) (*ConfigST, error) {
	content, err := os.ReadFile(path)
	if err != nil {
		return nil, err
	}
	var raw struct {
		Server struct {
			HTTPPort      string              `json:"http_port"`
			Debug         bool                `json:"debug"`
			ICEServers    []ICEServer         `json:"ice_servers"`
			ICEUsername   string              `json:"ice_username"`
			ICECredential string              `json:"ice_credential"`
			PortMin       int                 `json:"webrtc_port_min"`
			PortMax       int                 `json:"webrtc_port_max"`
			RecordRoot    string              `json:"record_root"`
			FFmpegPath    string              `json:"ffmpeg_path"`
			Analysis      []AnalysisModelItem `json:"analysis_models"`
		} `json:"server"`
	}
	if err = json.Unmarshal(content, &raw); err != nil {
		return nil, err
	}
	cfg := defaultConfig()
	cfg.HTTPPort = raw.Server.HTTPPort
	cfg.Debug = raw.Server.Debug
	cfg.ICEList = raw.Server.ICEServers
	cfg.ICEUser = raw.Server.ICEUsername
	cfg.ICECred = raw.Server.ICECredential
	if raw.Server.PortMin > 0 {
		cfg.PortMin = raw.Server.PortMin
	}
	if raw.Server.PortMax > 0 {
		cfg.PortMax = raw.Server.PortMax
	}
	if raw.Server.RecordRoot != "" {
		cfg.RecordRoot = raw.Server.RecordRoot
	}
	if raw.Server.FFmpegPath != "" {
		cfg.FFmpegPath = raw.Server.FFmpegPath
	}
	if len(raw.Server.Analysis) > 0 {
		cfg.Analysis = raw.Server.Analysis
	}
	return cfg, nil
}

// defaultConfig 构造带默认值的配置
func defaultConfig() *ConfigST {
	return &ConfigST{
		HTTPPort:    ":8083",
		PortMin:     50010,
		PortMax:     50100,
		RecordRoot:  defaultRecordRoot,
		FFmpegPath:  defaultFFmpegPath(),
		Analysis:    defaultAnalysisConfig(),
		streams:     map[string]*StreamST{},
		recordFiles: map[string][]string{},
		hlsIndex:    map[string][]string{},
	}
}

// Config 返回全局配置对象（不存在时按默认值构造）
func Config() *ConfigST {
	serverConfigSet.Do(func() {
		if serverConfig.streams == nil {
			serverConfig.streams = map[string]*StreamST{}
			serverConfig.recordFiles = map[string][]string{}
			serverConfig.hlsIndex = map[string][]string{}
		}
	})
	return serverConfig
}

// GetICEServers 返回 ICE 服务器列表副本
func (configST *ConfigST) GetICEServers() []ICEServer {
	configST.mu.RLock()
	defer configST.mu.RUnlock()
	out := make([]ICEServer, len(configST.ICEList))
	copy(out, configST.ICEList)
	return out
}

// GetICEUsername 返回 ICE 用户名
func (configST *ConfigST) GetICEUsername() string {
	configST.mu.RLock()
	defer configST.mu.RUnlock()
	return configST.ICEUser
}

// GetICECredential 返回 ICE 凭据
func (configST *ConfigST) GetICECredential() string {
	configST.mu.RLock()
	defer configST.mu.RUnlock()
	return configST.ICECred
}

// GetWebRTCPortMin 返回 WebRTC UDP 端口下界
func (configST *ConfigST) GetWebRTCPortMin() int {
	configST.mu.RLock()
	defer configST.mu.RUnlock()
	return configST.PortMin
}

// GetWebRTCPortMax 返回 WebRTC UDP 端口上界
func (configST *ConfigST) GetWebRTCPortMax() int {
	configST.mu.RLock()
	defer configST.mu.RUnlock()
	return configST.PortMax
}

// configPath 返回配置文件绝对路径
func configPath() string {
	if pathValue := os.Getenv("ISM_VIDEO_CONFIG"); pathValue != "" {
		return pathValue
	}
	return filepath.Join(".", defaultConfigPath)
}

// init 进程启动时加载视频服务配置
func init() {
	LoadConfig()
}

// loadInitialConfig 服务启动时载入初始配置并恢复临时录像
func loadInitialConfig() {
	LoadConfig()
	RecoverTempRecords()
}

var (
	_ = strings.CutPrefix
	_ = strconv.Itoa
)
