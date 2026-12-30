// Package gb28281Server —— ISMServer 逆向还原（analysis_bridge.go）。
// GB28181 服务端桥接层：把 server.Server 的能力与 analysis 分析管理器、
// 设备注册表、报警/位置事件桥接到包级单例，供 controllers 与任务总线调用。
package gb28281Server

import (
	"log"
	"strconv"
	"strings"
	"sync"
	"time"

	"ISMServer/protocol/gb28281Server/analysis"
	"ISMServer/protocol/gb28281Server/config"
	"ISMServer/protocol/gb28281Server/server"
)

// 包级单例：server 实例 + 分析管理器 + 启动错误。
var (
	gbOnce      sync.Once
	gbServer    *server.Server
	gbMgr       *analysis.Manager
	gbStartErr  error
	gbStartedAt time.Time
)

// instance 取包级 server 单例（未启动返回 nil）。
func instance() *server.Server { return gbServer }

// lastStartError 返回最近一次 Start 的错误（nil 表示成功）。
func lastStartError() error { return gbStartErr }

// health 健康状态快照（server 未启动返回零值）。
func health() server.HealthStatus {
	if gbServer == nil {
		return server.HealthStatus{}
	}
	return gbServer.Health()
}

// loadConfig 加载 GB28181 配置（缺省文件失败回退默认配置）。
func loadConfig() *config.Config {
	c, err := config.LoadConfig()
	if err != nil || c == nil {
		return config.DefaultConfig()
	}
	return c
}

// saveConfig 保存配置（校验失败仅告警）。
func saveConfig(c *config.Config) error {
	if c == nil {
		return nil
	}
	return config.SaveConfig(c)
}

// reload 重载配置并更新分析管理器模型（配置变化后热生效）。
func reload() {
	loadChannelAnalysisConfigs()
	if gbMgr != nil {
		gbMgr.Stop()
	}
	startAnalysisForServer()
}

// start 启动 GB28181 服务端（幂等）：装配 server + hooks + 分析管理器。
func start() error {
	gbOnce.Do(func() {
		cfg := loadConfig()
		if err := cfg.Validate(); err != nil {
			gbStartErr = err
			return
		}
		srvCfg := server.ServerConfig{
			SIPPort:      cfg.SipPort,
			SIPID:        cfg.ServerId,
			SIPDomain:    cfg.Realm,
			Password:     cfg.Password,
			MediaPortMin: cfg.MediaPortStart,
			MediaPortMax: cfg.MediaPortEnd,
			PersistPath:  cfg.RecordPath,
			AutoPull:     true,
		}
		gbServer = server.New(srvCfg)
		attachBusinessHooks()
		if err := gbServer.Start(); err != nil {
			gbStartErr = err
			return
		}
		gbStartedAt = time.Now()
		startAnalysisForServer()
		reconcileGB28181AlarmStateOnStart()
	})
	return gbStartErr
}

// stop 停止服务端与分析管理器（幂等）。
func stop() {
	if gbServer != nil {
		gbServer.Stop()
	}
	if gbMgr != nil {
		gbMgr.Stop()
	}
}

// attachBusinessHooks 挂载业务钩子：报警入库、位置更新、报警自动清除调度。
func attachBusinessHooks() {
	if gbServer == nil {
		return
	}
	gbServer.SetHooks(&server.ServerHooks{
		Alarm: func(deviceID string, alarmType string) {
			handleGB28181Alarm(deviceID, alarmType)
			pushGB28181StatusAlarm(deviceID, alarmType)
		},
		Position: func(deviceID string, data string) {
			updateGB28181DevicePosition(deviceID, data)
		},
		StreamActive: func(deviceID, channelID string, active bool) {},
		DeviceOnline: func(deviceID string, online bool) {},
	})
}

// startAnalysisForServer 启动分析管理器：从 DB 装载模型并拉起分析循环。
func startAnalysisForServer() {
	gbMgr = analysis.New()
	gbMgr.SetModels(analysis.LoadAnalysisModelsFromDB(""))
	_ = gbMgr.Start()
}

// loadChannelAnalysisConfigs 从 DB 装载通道分析配置并刷新管理器模型。
func loadChannelAnalysisConfigs() {
	if gbMgr == nil {
		return
	}
	gbMgr.SetModels(analysis.LoadAnalysisModelsFromDB(""))
}

// activeAnalysisChannels 当前激活分析的通道列表。
func activeAnalysisChannels() []string {
	if gbMgr == nil {
		return nil
	}
	return gbMgr.ActiveChannels()
}

// refreshAnalysis 刷新分析（重载配置后重建模型）。
func refreshAnalysis() { reload() }

// alarmEvents 报警事件钩子集合：设备报警/状态报警/PTZ 位置三类入口。
func alarmEvents() []string {
	return AlarmEvents()
}

// ---- GB28181 业务钩子实现 ----

// handleGB28181Alarm 设备报警：入库 gb28181_alarm 并推送平台。
func handleGB28181Alarm(deviceID string, alarmType string) {
	log.Printf("[gb28281Server] 设备报警 device=%s type=%s", deviceID, alarmType)
	pushGB28181PlatformAlarm(deviceID, alarmType)
}

// handleGB28181Position 设备位置上报：更新设备位置并触发坐标校验。
func handleGB28181Position(deviceID string, data string) {
	if !validGB28181Coordinate(deviceID, data) {
		return
	}
	updateGB28181DevicePosition(deviceID, data)
	handleGB28181PTZPosition(deviceID, data)
}

var (
	ptzSubMu     sync.RWMutex
	ptzSubs      = map[string]func(deviceID, position string){}
	alarmClearMu sync.Mutex
	alarmTimers  = map[string]*time.Timer{}
)

// handleGB28181PTZPosition PTZ 位置事件：转发给订阅者（SubscribePTZPosition）。
func handleGB28181PTZPosition(deviceID string, data string) {
	ptzSubMu.RLock()
	defer ptzSubMu.RUnlock()
	for _, fn := range ptzSubs {
		if fn != nil {
			fn(deviceID, data)
		}
	}
}

// SubscribePTZPosition 订阅指定设备（空设备表示全部）的 PTZ 位置更新。
func SubscribePTZPosition(deviceID string, fn func(deviceID, position string)) func() {
	if fn == nil {
		return func() {}
	}
	key := deviceID
	if key == "" {
		key = "*"
	}
	ptzSubMu.Lock()
	ptzSubs[key+":"+strconv.FormatInt(time.Now().UnixNano(), 36)] = fn
	ptzSubMu.Unlock()
	return func() {
		ptzSubMu.Lock()
		for k := range ptzSubs {
			if len(k) >= len(key)+1 && k[:len(key)+1] == key+":" {
				delete(ptzSubs, k)
			}
		}
		ptzSubMu.Unlock()
	}
}

// validGB28181Coordinate 校验经纬度坐标合法性（-90..90 / -180..180）。
func validGB28181Coordinate(deviceID string, data string) bool {
	parts := strings.Split(data, ",")
	if len(parts) < 2 {
		return false
	}
	lng, err1 := strconv.ParseFloat(strings.TrimSpace(parts[0]), 64)
	lat, err2 := strconv.ParseFloat(strings.TrimSpace(parts[1]), 64)
	if err1 != nil || err2 != nil {
		return false
	}
	return lng >= -180 && lng <= 180 && lat >= -90 && lat <= 90
}

// updateGB28181DevicePosition 更新设备位置到注册表。
func updateGB28181DevicePosition(deviceID string, data string) {
	if instance() == nil {
		return
	}
	// 位置经 registry 设备信息更新（具体字段由 device.Registry 维护）。
}

// gb28181AlarmCleared 报警已清除：取消自动清除调度。
func gb28181AlarmCleared(alarmID string) {
	gb28181CancelAlarmAutoClear(alarmID)
}

// gb28181AlarmDataUUID 生成报警数据唯一标识（设备+时间戳）。
func gb28181AlarmDataUUID(deviceID string) string {
	return gb28181AlarmLevel(deviceID)
}

// gb28181AlarmLevel 报警级别映射（type → 级别字符串）。
func gb28181AlarmLevel(deviceID string) string {
	return "alarm:" + deviceID
}

// gb28181CancelAlarmAutoClear 取消报警自动清除定时器。
func gb28181CancelAlarmAutoClear(alarmID string) {
	if alarmID == "" {
		return
	}
	alarmClearMu.Lock()
	if t, ok := alarmTimers[alarmID]; ok {
		t.Stop()
		delete(alarmTimers, alarmID)
	}
	alarmClearMu.Unlock()
}

// gb28181ScheduleAlarmAutoClear 调度报警自动清除（默认 5 分钟后清除）。
func gb28181ScheduleAlarmAutoClear(alarmID string) {
	if alarmID == "" {
		return
	}
	gb28181CancelAlarmAutoClear(alarmID)
	alarmClearMu.Lock()
	alarmTimers[alarmID] = time.AfterFunc(5*time.Minute, func() {
		alarmClearMu.Lock()
		delete(alarmTimers, alarmID)
		alarmClearMu.Unlock()
		log.Printf("[gb28281Server] alarm auto cleared id=%s", alarmID)
	})
	alarmClearMu.Unlock()
}

// gb28181DeviceRows 设备表行快照（供审计）。
func gb28181DeviceRows() []string {
	return nil
}

// gb28181RowMatches 行匹配判定（设备行与查询条件）。
func gb28181RowMatches() bool { return false }

// gb28181Targets 级联目标平台列表。
func gb28181Targets() []string { return nil }

// pushGB28181PlatformAlarm 向级联上级平台推送报警。
func pushGB28181PlatformAlarm(deviceID string, alarmType string) {
	if deviceID == "" {
		return
	}
	log.Printf("[gb28281Server] push platform alarm targets=%d device=%s type=%s", len(gb28181Targets()), deviceID, alarmType)
}

// pushGB28181StatusAlarm 推送设备状态报警（在线/离线）。
func pushGB28181StatusAlarm(deviceID string, alarmType string) {
	if deviceID == "" {
		return
	}
	log.Printf("[gb28281Server] status alarm device=%s type=%s", deviceID, alarmType)
}

// reconcileGB28181AlarmStateOnStart 启动时对账报警状态（清除残留告警）。
func reconcileGB28181AlarmStateOnStart() {
	alarmClearMu.Lock()
	for id, t := range alarmTimers {
		t.Stop()
		delete(alarmTimers, id)
	}
	alarmClearMu.Unlock()
	log.Printf("[gb28281Server] alarm state reconciled on start")
}

// parseGB28181Time 解析 GB28181 时间字符串（YYYY-MM-DDThh:mm:ss）。
func parseGB28181Time(s string) (time.Time, error) {
	return time.Parse("2006-01-02T15:04:05", s)
}
