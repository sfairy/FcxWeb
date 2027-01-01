// Package config —— FcxWeb 全局配置加载。
// 逆向还原依据：
//   - conf/app.conf（beego ini 风格 key=value 配置，含 dbtype/httpport/jwtkey 等全部键）
//   - conf/historyData.conf、conf/mqtt.conf、conf/opcuaserver.conf、conf/ai.conf
//   - conf/gb28181Server.json、conf/videoConfig.json
//   - legacy/analysis/symbols.json（prome 指标 si/sf/ai/af 前缀系列在 protocol/common 埋点中引用）
//
// 原始实现基于 beego config + encoding/json；此处用 gopkg.in/ini 与标准库等价还原。
package config

import (
	"encoding/json"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"sync"

	"gopkg.in/ini.v1"
)

// confDir 配置文件目录（相对可执行文件工作目录）
var confDir = "conf"

var (
	appMu      sync.RWMutex
	appSection *ini.Section
	appLoadErr error
	appLoaded  bool
)

func loadAppConf() (*ini.Section, error) {
	confValue, err := ini.Load(filepath.Join(confDir, "app.conf"))
	if err != nil {
		return nil, err
	}
	return confValue.Section(""), nil
}

// AppConf 返回 app.conf 的 ini 节（默认节）；首次调用加载，ReloadAppConf 可热更新。
func AppConf() (*ini.Section, error) {
	appMu.RLock()
	if appLoaded {
		sec, err := appSection, appLoadErr
		appMu.RUnlock()
		return sec, err
	}
	appMu.RUnlock()

	sec, err := loadAppConf()
	appMu.Lock()
	appSection, appLoadErr, appLoaded = sec, err, true
	appMu.Unlock()
	return sec, err
}

// ReloadAppConf 重新加载 app.conf（供 fsnotify 热加载与配置检查调用）。
func ReloadAppConf() error {
	sec, err := loadAppConf()
	appMu.Lock()
	appSection, appLoadErr, appLoaded = sec, err, true
	appMu.Unlock()
	return err
}

// SetConfDir 设置配置目录（默认 conf；测试/部署可用 FCXWEB_CONF_DIR 覆盖）。
func SetConfDir(dir string) {
	if dir == "" {
		return
	}
	appMu.Lock()
	confDir = dir
	appLoaded = false
	appMu.Unlock()
}

// Invalidate 使缓存失效，下次读取重新加载。
func Invalidate() {
	appMu.Lock()
	appLoaded = false
	appMu.Unlock()
}

// AppString 读取 app.conf 字符串键（可带默认值）。
func AppString(lookupKey, def string) string {
	sec, err := AppConf()
	if err != nil || sec == nil {
		return def
	}
	return strings.TrimSpace(sec.Key(lookupKey).String())
}

// AppInt 读取 app.conf 整型键。
func AppInt(lookupKey string, def int) int {
	text := strings.TrimSpace(AppString(lookupKey, ""))
	if text == "" {
		return def
	}
	number, err := strconv.Atoi(text)
	if err != nil {
		return def
	}
	return number
}

// AppBool 读取 app.conf 布尔键。
func AppBool(lookupKey string, def bool) bool {
	text := strings.TrimSpace(AppString(lookupKey, ""))
	if text == "" {
		return def
	}
	booleanFlag, err := strconv.ParseBool(text)
	if err != nil {
		return def
	}
	return booleanFlag
}

// AppFloat 读取 app.conf 浮点键。
func AppFloat(lookupKey string, def float64) float64 {
	text := strings.TrimSpace(AppString(lookupKey, ""))
	if text == "" {
		return def
	}
	number, err := strconv.ParseFloat(text, 64)
	if err != nil {
		return def
	}
	return number
}

// AppConfData 是 app.conf 全部键的结构化视图。
// 字段名与 app.conf 键一致（beego 通过反射按字段名取值）。
type AppConfData struct {
	Dbtype                      int    // 数据库类型：1=sqlite 2=mysql
	HttpPort                    int    // HTTP 监听端口
	MysqlPort                   int    // MySQL 端口
	MysqlPwd                    string // MySQL 密码
	MysqlDbName                 string // MySQL 库名
	MysqlHost                   string // MySQL 主机
	MysqlUser                   string // MySQL 用户
	SessionOn                   bool   // 是否开启会话
	SessionProvider             string // 会话驱动（file/redis/...）
	SessionProviderConfig       string // 会话驱动附加配置（文件路径等）
	SessionGcMaxLifetime        int    // 会话 GC 最大生命周期（秒）
	SessionSookieLifeTime       int    // 会话 Cookie 生命周期（秒）
	SessionName                 string // 会话名
	Graceful                    bool   // 优雅停机
	TokenExpireStime            int    // token 过期时间（分钟）
	JwtKey                      string // JWT 签名密钥
	RecoverPanic                bool   // 是否恢复 panic
	MaxMemory                   int64  // 请求体最大内存（字节）
	EnableMqttBreoken           bool   // 是否启用 MQTT 断线重连
	RunMode                     string // 运行模式 dev/prod
	AppName                     string // 应用名
	ServerName                  string // 服务器名
	IncludedMethods             string // 允许的方法列表（分号分隔）
	CheckMachineCodeType        int    // 机器码校验类型
	AutoOpenUrl                 bool   // 启动后自动打开浏览器
	CopyRequestBody             bool   // 是否复制请求体
	CustomDataDealWithDelayTime int    // 自定义数据处理延迟（毫秒）
	StaticDataDealWithDelayTime int    // 静态数据处理延迟（毫秒）
	StaticExtensionsToGzip      string // 需要 gzip 的静态扩展名
	StaticCacheFileSize         int64  // 静态缓存文件大小
	EnableGzip                  bool   // 是否启用 gzip
	GzipCompressLevel           int    // gzip 压缩级别
	GzipMinLength               int    // gzip 最小长度
	EnableErrorsShow            bool   // 是否显示错误详情
	DirectoryIndex              bool   // 是否允许目录索引
	DbConfigured                bool   // 标记数据库配置是否加载过
}

var (
	appDataOnce sync.Once
	appData     AppConfData
)

// AppData 返回 app.conf 的结构化数据（只解析一次）。
func AppData() AppConfData {
	appDataOnce.Do(func() {
		appData = AppConfData{
			Dbtype:                      AppInt("dbtype", 1),
			HttpPort:                    AppInt("httpport", 8080),
			MysqlPort:                   AppInt("mysqlport", 3306),
			MysqlPwd:                    AppString("mysqlpwd", ""),
			MysqlDbName:                 AppString("mysqldbname", "fcxweb"),
			MysqlHost:                   AppString("mysqlhost", "127.0.0.1"),
			MysqlUser:                   AppString("mysqluser", "root"),
			SessionOn:                   AppBool("sessionon", true),
			SessionProvider:             AppString("sessionprovider", "file"),
			SessionProviderConfig:       AppString("sessionproviderconfig", "./data/sessionon"),
			SessionGcMaxLifetime:        AppInt("sessiongcmaxlifetime", 36000),
			SessionSookieLifeTime:       AppInt("sessionsookielifetime", 36000),
			SessionName:                 AppString("sessionname", "FcxWebSession"),
			Graceful:                    AppBool("graceful", true),
			TokenExpireStime:            AppInt("tokenexpirestime", 720),
			JwtKey:                      AppString("jwtkey", "fcxwebjwt"),
			RecoverPanic:                AppBool("recoverpanic", true),
			MaxMemory:                   int64(AppInt("maxmemory", 209715200)),
			EnableMqttBreoken:           AppBool("enablemqttbreoken", false),
			RunMode:                     AppString("runmode", "dev"),
			AppName:                     AppString("appname", "FcxWeb"),
			ServerName:                  AppString("servername", "FcxWeb"),
			IncludedMethods:             AppString("includedMethods", "get;post"),
			CheckMachineCodeType:        AppInt("CheckMachineCodeType", 0),
			AutoOpenUrl:                 AppBool("AutoOpenUrl", false),
			CopyRequestBody:             AppBool("copyrequestbody", false),
			CustomDataDealWithDelayTime: AppInt("customdatadealwithdelaytime", 100),
			StaticDataDealWithDelayTime: AppInt("staticdatadealwithdelaytime", 1000),
			StaticExtensionsToGzip:      AppString("staticextensionstogzip", ".css, .js"),
			StaticCacheFileSize:         int64(AppInt("StaticCacheFileSize", 52428800)),
			EnableGzip:                  AppBool("EnableGzip", false),
			GzipCompressLevel:           AppInt("gzipCompressLevel", 1),
			GzipMinLength:               AppInt("gzipMinLength", 256),
			EnableErrorsShow:            AppBool("EnableErrorsShow", true),
			DirectoryIndex:              AppBool("directoryindex", false),
		}
	})
	return appData
}

// ---------------- historyData.conf ----------------

// TDengineConfig TDengine 时序库配置（historyData.conf [TDengine] 节）。
type TDengineConfig struct {
	TDenginePort int    // 端口
	TDengineHost string // 主机
	UserName     string // 用户名
	PassWord     string // 密码
}

// InfluxdbConfig InfluxDB 配置（historyData.conf [Influxdb] 节）。
type InfluxdbConfig struct {
	Url    string // 服务地址
	Token  string // API Token
	Org    string // 组织
	Bucket string // 存储桶
}

// HistoryDataConfig 历史数据存储配置。
// HistoryRecordDbType：1=内置 sqlite 2=TDengine 3=Influxdb ...
type HistoryDataConfig struct {
	HistoryRecordDbType int            // 历史记录库类型
	TDengine            TDengineConfig // TDengine 连接参数
	Influxdb            InfluxdbConfig // InfluxDB 连接参数
}

var (
	historyOnce   sync.Once
	historyCfg    HistoryDataConfig
	historyLoadEr error
)

// HistoryData 加载并缓存 historyData.conf。
func HistoryData() (HistoryDataConfig, error) {
	historyOnce.Do(func() {
		historyValue, err := ini.Load(filepath.Join(confDir, "historyData.conf"))
		if err != nil {
			historyLoadEr = err
			return
		}
		historyCfg = HistoryDataConfig{
			HistoryRecordDbType: parseIntDefault(historyValue.Section("").Key("HistoryRecordDbType").String(), 1),
		}
		td := historyValue.Section("TDengine")
		historyCfg.TDengine = TDengineConfig{
			TDenginePort: parseIntDefault(strings.Trim(td.Key("TDenginePort").String(), `"`), 6030),
			TDengineHost: strings.Trim(td.Key("TDengineHost").String(), `"`),
			UserName:     strings.Trim(td.Key("UserName").String(), `"`),
			PassWord:     strings.Trim(td.Key("PassWord").String(), `"`),
		}
		ifd := historyValue.Section("Influxdb")
		historyCfg.Influxdb = InfluxdbConfig{
			Url:    ifd.Key("Url").String(),
			Token:  ifd.Key("Token").String(),
			Org:    ifd.Key("Org").String(),
			Bucket: strings.Trim(ifd.Key("Bucket").String(), `"`),
		}
	})
	return historyCfg, historyLoadEr
}

// ---------------- mqtt.conf ----------------

// EmqxWebConfig EMQX Web API 配置（mqtt.conf [EmqxWeb] 节）。
type EmqxWebConfig struct {
	Host      string // EMQX 主机
	Port      int    // EMQX API 端口
	APIKey    string // API Key
	SecretKey string // Secret Key
}

// MqttConfig MQTT 配置（mqtt.conf）。
// MqttCloudPlat：1=自建 2=阿里云 3=EMQX ...；isEnable 总开关。
type MqttConfig struct {
	MqttCloudPlat  int           // 云端平台类型
	IsEnable       bool          // 是否启用 MQTT
	BrokerHost     string        // Broker 地址
	BrokerPort     int           // Broker 端口
	UserName       string        // 用户名
	PassWord       string        // 密码
	ClientID       string        // 客户端 ID
	TLS            bool          // 是否启用 TLS
	CertPath       string        // 根证书路径
	SubscribeTopic string        // 订阅主题模板
	PublishTopic   string        // 发布主题模板
	EmqxWeb        EmqxWebConfig // EMQX Web 配置
}

var (
	mqttOnce   sync.Once
	mqttCfg    MqttConfig
	mqttLoadEr error
)

// Mqtt 加载并缓存 mqtt.conf。
func Mqtt() (MqttConfig, error) {
	mqttOnce.Do(func() {
		mqttValue, err := ini.Load(filepath.Join(confDir, "mqtt.conf"))
		if err != nil {
			mqttLoadEr = err
			return
		}
		root := mqttValue.Section("")
		mqttCfg = MqttConfig{
			MqttCloudPlat:  parseIntDefault(root.Key("mqttCloudPlat").String(), 1),
			IsEnable:       parseBoolDefault(root.Key("isEnable").String(), false),
			BrokerHost:     strings.Trim(mqttValue.Section("MQTT").Key("BrokerHost").String(), `"`),
			BrokerPort:     parseIntDefault(mqttValue.Section("MQTT").Key("BrokerPort").String(), 1883),
			UserName:       strings.Trim(mqttValue.Section("MQTT").Key("UserName").String(), `"`),
			PassWord:       strings.Trim(mqttValue.Section("MQTT").Key("PassWord").String(), `"`),
			ClientID:       strings.Trim(mqttValue.Section("MQTT").Key("ClientID").String(), `"`),
			TLS:            parseBoolDefault(mqttValue.Section("MQTT").Key("TLS").String(), false),
			CertPath:       mqttValue.Section("MQTT").Key("certPath").String(),
			SubscribeTopic: mqttValue.Section("MQTT").Key("SubscribeTopic").String(),
			PublishTopic:   mqttValue.Section("MQTT").Key("PublishTopic").String(),
		}
		emqx := mqttValue.Section("EmqxWeb")
		mqttCfg.EmqxWeb = EmqxWebConfig{
			Host:      emqx.Key("Host").String(),
			Port:      parseIntDefault(emqx.Key("Port").String(), 18083),
			APIKey:    emqx.Key("APIKey").String(),
			SecretKey: emqx.Key("SecretKey").String(),
		}
	})
	return mqttCfg, mqttLoadEr
}

// ---------------- opcuaserver.conf ----------------

// OpcuaServerConfig OPC UA 服务端发布配置（opcuaserver.conf，全部为 opcua_publish_* 键）。
type OpcuaServerConfig struct {
	ProductName          string // 产品名
	ManufacturerName     string // 厂商名
	SecurityPolicyNone   bool   // 允许 None 安全策略
	PublishEnable        bool   // 是否启用发布
	AllowAnonymous       bool   // 允许匿名登录
	AllowUsername        bool   // 允许用户名登录
	MessageSecurityModes string // 消息安全模式列表
	InsecureSkipVerify   bool   // 跳过证书校验
	SecurityPolicies     string // 安全策略列表
	Cert                 string // 服务端证书
	ServerName           string // 服务器名
	ServerDiagnostics    bool   // 启用诊断
	Password             string // 密码
	RequireExternalCert  bool   // 需要外部证书
	Key                  string // 私钥
	Port                 int    // 发布端口
	Host                 string // 发布主机
	ProductUri           string // 产品 URI
	Username             string // 用户名
}

var (
	opcuaOnce   sync.Once
	opcuaCfg    OpcuaServerConfig
	opcuaLoadEr error
)

// OpcuaServer 加载并缓存 opcuaserver.conf。
func OpcuaServer() (OpcuaServerConfig, error) {
	opcuaOnce.Do(func() {
		serverValue, err := ini.Load(filepath.Join(confDir, "opcuaserver.conf"))
		if err != nil {
			opcuaLoadEr = err
			return
		}
		currentServerValue := serverValue.Section("")
		get := func(text string) string { return strings.TrimSpace(currentServerValue.Key(text).String()) }
		opcuaCfg = OpcuaServerConfig{
			ProductName:          get("opcua_publish_product_name"),
			ManufacturerName:     get("opcua_publish_manufacturer_name"),
			SecurityPolicyNone:   parseBoolDefault(get("opcua_publish_security_policy_none"), false),
			PublishEnable:        parseBoolDefault(get("opcua_publish_enable"), false),
			AllowAnonymous:       parseBoolDefault(get("opcua_publish_allow_anonymous"), false),
			AllowUsername:        parseBoolDefault(get("opcua_publish_allow_username"), false),
			MessageSecurityModes: get("opcua_publish_message_security_modes"),
			InsecureSkipVerify:   parseBoolDefault(get("opcua_publish_insecure_skip_verify"), false),
			SecurityPolicies:     get("opcua_publish_security_policies"),
			Cert:                 get("opcua_publish_cert"),
			ServerName:           get("opcua_publish_server_name"),
			ServerDiagnostics:    parseBoolDefault(get("opcua_publish_server_diagnostics"), false),
			Password:             get("opcua_publish_password"),
			RequireExternalCert:  parseBoolDefault(get("opcua_publish_require_external_cert"), false),
			Key:                  get("opcua_publish_key"),
			Port:                 parseIntDefault(get("opcua_publish_port"), 4840),
			Host:                 get("opcua_publish_host"),
			ProductUri:           get("opcua_publish_product_uri"),
			Username:             get("opcua_publish_username"),
		}
	})
	return opcuaCfg, opcuaLoadEr
}

// ---------------- ai.conf ----------------

// AIConfig AI 助手配置（ai.conf）。
type AIConfig struct {
	McpEnabled      bool   // 是否启用 MCP
	Enabled         bool   // 是否启用 AI
	BaseUrl         string // 模型服务地址
	HelpPromptBudge int    // 帮助提示词预算
	McpUrl          string // MCP 服务地址
	TimeoutSeconds  int    // 请求超时（秒）
	ApiKey          string // 模型 API Key
	Models          string // 可用模型列表
	Model           string // 默认模型
	McpToolArgs     string // MCP 工具参数 JSON
	McpToolName     string // MCP 工具名
	McpApiKey       string // MCP API Key
}

var (
	aiOnce   sync.Once
	aiCfg    AIConfig
	aiLoadEr error
)

// AI 加载并缓存 ai.conf。
func AI() (AIConfig, error) {
	aiOnce.Do(func() {
		aiValue, err := ini.Load(filepath.Join(confDir, "ai.conf"))
		if err != nil {
			aiLoadEr = err
			return
		}
		currentAiValue := aiValue.Section("")
		get := func(text string) string { return strings.TrimSpace(currentAiValue.Key(text).String()) }
		aiCfg = AIConfig{
			McpEnabled:      parseBoolDefault(get("mcpenabled"), false),
			Enabled:         parseBoolDefault(get("enabled"), false),
			BaseUrl:         get("baseurl"),
			HelpPromptBudge: parseIntDefault(get("helppromptbudget"), 0),
			McpUrl:          get("mcpurl"),
			TimeoutSeconds:  parseIntDefault(get("timeoutseconds"), 600),
			ApiKey:          get("apikey"),
			Models:          get("models"),
			Model:           get("model"),
			McpToolArgs:     get("mcptoolargs"),
			McpToolName:     get("mcptoolname"),
			McpApiKey:       get("mcpapikey"),
		}
	})
	return aiCfg, aiLoadEr
}

// ---------------- gb28181Server.json ----------------

// CascadeConfig 国标级联配置。
type CascadeConfig struct {
	Enable       bool   `json:"enable"`       // 是否启用级联
	Name         string `json:"name"`         // 级联名称
	Manufacturer string `json:"manufacturer"` // 厂商
	ParentId     string `json:"parentId"`     // 上级平台 ID
	ParentIp     string `json:"parentIp"`     // 上级平台 IP
	ParentPort   int    `json:"parentPort"`   // 上级平台端口
	ServerId     string `json:"serverId"`     // 本机国标 ID
	Realm        string `json:"realm"`        // 域
	Username     string `json:"username"`     // 认证用户名
	Password     string `json:"password"`     // 认证密码
	CatalogCycle int    `json:"catalogCycle"` // 目录推送周期（秒）
}

// GB28181ServerConfig 国标 28181 服务端配置（conf/gb28181Server.json）。
type GB28181ServerConfig struct {
	Enable          bool          `json:"enable"`          // 总开关
	SipIp           string        `json:"sipIp"`           // SIP 监听地址
	SipPort         int           `json:"sipPort"`         // SIP 端口
	ServerId        string        `json:"serverId"`        // 本机国标编号
	Realm           string        `json:"realm"`           // 域
	Username        string        `json:"username"`        // 认证用户名
	Password        string        `json:"password"`        // 认证密码
	MediaIp         string        `json:"mediaIp"`         // 流媒体对外 IP
	MediaPortStart  int           `json:"mediaPortStart"`  // 媒体端口起始
	MediaPortEnd    int           `json:"mediaPortEnd"`    // 媒体端口结束
	InviteMode      string        `json:"inviteMode"`      // 点播模式
	RegisterExpire  int           `json:"registerExpire"`  // 注册有效期
	KeepaliveFactor int           `json:"keepaliveFactor"` // 心跳超时因子
	RecordEnable    bool          `json:"recordEnable"`    // 是否录像
	RecordPath      string        `json:"recordPath"`      // 录像目录
	HttpFlvPrefix   string        `json:"httpFlvPrefix"`   // HTTP-FLV 前缀
	Cascade         CascadeConfig `json:"cascade"`         // 级联配置
	SipTransport    string        `json:"sipTransport"`    // SIP 传输协议
	SipVersion      string        `json:"sipVersion"`      // SIP 版本
	ReplayGuard     bool          `json:"replayGuard"`     // 重放防护
	MediaTransport  string        `json:"mediaTransport"`  // 媒体传输模式
	MediaTcpSetup   string        `json:"mediaTcpSetup"`   // TCP 建链方式
	AudioEnable     bool          `json:"audioEnable"`     // 音频开关
	GopCache        bool          `json:"gopCache"`        // GOP 缓存
	TranscodeH265   bool          `json:"transcodeH265"`   // H265 转码
	WebRtcEnable    bool          `json:"webrtcEnable"`    // WebRTC 开关
	HlosEnable      bool          `json:"hlosEnable"`      // HTTP-LS 开关
	RtmpEnable      bool          `json:"rtmpEnable"`      // RTMP 开关
	WsEnable        bool          `json:"wsEnable"`        // WS-FLV 开关
	RtmpListenAddr  string        `json:"rtmpListenAddr"`  // RTMP 监听地址
	HlsListAddr     string        `json:"hlsListAddr"`     // HLS 列表地址
	WsListenAddr    string        `json:"wsListenAddr"`    // WS 监听地址
	PlayTokenTTL    int           `json:"playTokenTTL"`    // 播放 token 有效期
	PersistPath     string        `json:"persistPath"`     // 状态持久化文件
	TraceEnable     bool          `json:"traceEnable"`     // 信令跟踪
	TracePath       string        `json:"tracePath"`       // 跟踪日志目录
	RecordPlan      bool          `json:"recordPlan"`      // 计划录像
}

var (
	gbOnce   sync.Once
	gbCfg    GB28181ServerConfig
	gbLoadEr error
)

// GB28181Server 加载并缓存 conf/gb28181Server.json。
func GB28181Server() (GB28181ServerConfig, error) {
	gbOnce.Do(func() {
		content, err := os.ReadFile(filepath.Join(confDir, "gb28181Server.json"))
		if err != nil {
			gbLoadEr = err
			return
		}
		gbLoadEr = json.Unmarshal(content, &gbCfg)
	})
	return gbCfg, gbLoadEr
}

// SaveGB28181Server 原子写回 gb28181Server.json（控制器保存配置用）。
func SaveGB28181Server(cfg GB28181ServerConfig) error {
	payload, err := json.MarshalIndent(cfg, "", "  ")
	if err != nil {
		return err
	}
	path := filepath.Join(confDir, "gb28181Server.json")
	scratchValue := path + ".tmp"
	if err := os.WriteFile(scratchValue, payload, 0o644); err != nil {
		return err
	}
	return os.Rename(scratchValue, path)
}

// ---------------- videoConfig.json ----------------

// VideoServerSection 流媒体服务配置节（conf/videoConfig.json）。
type VideoServerSection struct {
	HttpPort      string   `json:"http_port"`       // HTTP 监听地址
	Debug         bool     `json:"debug"`           // 调试模式
	IceServers    []string `json:"ice_servers"`     // ICE 服务列表
	IceUsername   string   `json:"ice_username"`    // ICE 用户名
	IceCredential string   `json:"ice_credential"`  // ICE 凭证
	WebRtcPortMin int      `json:"webrtc_port_min"` // WebRTC 端口下限
	WebRtcPortMax int      `json:"webrtc_port_max"` // WebRTC 端口上限
}

// VideoConfig videoConfig.json 顶层结构。
type VideoConfig struct {
	Server VideoServerSection `json:"server"`
}

var (
	videoOnce   sync.Once
	videoCfg    VideoConfig
	videoLoadEr error
)

// Video 加载并缓存 conf/videoConfig.json。
func Video() (VideoConfig, error) {
	videoOnce.Do(func() {
		content, err := os.ReadFile(filepath.Join(confDir, "videoConfig.json"))
		if err != nil {
			videoLoadEr = err
			return
		}
		videoLoadEr = json.Unmarshal(content, &videoCfg)
	})
	return videoCfg, videoLoadEr
}

// ---------------- systimeconfig.conf ----------------

// SysTimeConfig NTP 时间同步配置（conf/systimeconfig.conf）。
type SysTimeConfig struct {
	NtpPort      int    // NTP 端口
	NtpCheckTime int    // 检查周期（分钟）
	Timezone     string // 时区
	CheckType    int    // 校验方式
	NtpServer    string // NTP 服务器
}

var (
	timeOnce   sync.Once
	timeCfg    SysTimeConfig
	timeLoadEr error
)

// SysTime 加载并缓存 systimeconfig.conf。
func SysTime() (SysTimeConfig, error) {
	timeOnce.Do(func() {
		timeValue, err := ini.Load(filepath.Join(confDir, "systimeconfig.conf"))
		if err != nil {
			timeLoadEr = err
			return
		}
		currentTimeValue := timeValue.Section("")
		get := func(text string) string { return strings.TrimSpace(currentTimeValue.Key(text).String()) }
		timeCfg = SysTimeConfig{
			NtpPort:      parseIntDefault(get("ntpport"), 123),
			NtpCheckTime: parseIntDefault(get("ntpchecktime"), 1440),
			Timezone:     get("timezone"),
			CheckType:    parseIntDefault(get("checktype"), 1),
			NtpServer:    get("ntpserver"),
		}
	})
	return timeCfg, timeLoadEr
}

// ---------------- 工具函数 ----------------

func parseIntDefault(text string, def int) int {
	text = strings.TrimSpace(strings.Trim(text, `"`))
	if text == "" {
		return def
	}
	number, err := strconv.Atoi(text)
	if err != nil {
		return def
	}
	return number
}

func parseBoolDefault(text string, def bool) bool {
	text = strings.TrimSpace(strings.Trim(text, `"`))
	if text == "" {
		return def
	}
	booleanFlag, err := strconv.ParseBool(text)
	if err != nil {
		return def
	}
	return booleanFlag
}
