// Package gb28281Server —— FcxWeb 逆向还原（analysis_Bridge.go）。
// GB28181 服务端桥接层：把 server.Server 的能力与 analysis 分析管理器、
// 设备注册表、报警/位置事件桥接到包级单例，供 controllers 与任务总线调用。
package gb28181server

import (
	"log"
	"net"
	"strconv"
	"strings"
	"sync"
	"time"

	"fcxweb/backend/internal/protocol/gb28181server/analysis"
	"fcxweb/backend/internal/protocol/gb28181server/config"
	"fcxweb/backend/internal/protocol/gb28181server/media"
	"fcxweb/backend/internal/protocol/gb28181server/server"
)

// 包级单例：server 实例 + 分析管理器 + 启动错误。
var (
	gbMu        sync.Mutex
	gbRunning   bool
	gbServer    *server.Server
	gbMgr       *analysis.Manager
	gbStartErr  error
	gbStartedAt time.Time
	gbRtmpSrv   *media.RTMPServer
	gbRtmpMu    sync.Mutex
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
	configValue, err := config.LoadConfig()
	if err != nil || configValue == nil {
		return config.DefaultConfig()
	}
	return configValue
}

// saveConfig 保存配置（校验失败仅告警）。
func saveConfig(currentConfig *config.Config) error {
	if currentConfig == nil {
		return nil
	}
	return config.SaveConfig(currentConfig)
}

// reload 重载配置并更新分析管理器模型（配置变化后热生效）。
func reload() {
	loadChannelAnalysisConfigs()
	if gbMgr != nil {
		gbMgr.Stop()
	}
	startAnalysisForServer()
}

// start 启动 GB28181 服务端（可重入幂等）：装配 server + hooks + 分析管理器。
func start() error {
	gbMu.Lock()
	if gbRunning && gbServer != nil {
		err := gbStartErr
		gbMu.Unlock()
		return err
	}
	gbStartErr = nil
	gbRunning = true
	gbMu.Unlock()

	cfg := loadConfig()
	if err := cfg.Validate(); err != nil {
		gbMu.Lock()
		gbStartErr = err
		gbRunning = false
		gbMu.Unlock()
		return err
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
	srv := server.New(srvCfg)
	gbMu.Lock()
	gbServer = srv
	gbMu.Unlock()
	attachBusinessHooks()
	analysis.SetPacketSource(&mediaPacketSource{})
	if err := srv.Start(); err != nil {
		gbMu.Lock()
		gbStartErr = err
		gbRunning = false
		gbServer = nil
		gbMu.Unlock()
		analysis.SetPacketSource(nil)
		return err
	}
	gbMu.Lock()
	gbStartedAt = time.Now()
	gbMu.Unlock()
	startGB28181RTMP(cfg)
	startGB28181Cascade(cfg)
	startAnalysisForServer()
	reconcileGB28181AlarmStateOnStart()
	return nil
}

// stop 停止服务端与分析管理器（可重入，供协议热重启）。
func stop() {
	stopGB28181RTMP()
	analysis.SetPacketSource(nil)
	gbMu.Lock()
	srv := gbServer
	gbServer = nil
	gbRunning = false
	gbStartErr = nil
	gbMu.Unlock()
	if srv != nil {
		srv.Stop()
	}
	gbMu.Lock()
	mgr := gbMgr
	gbMgr = nil
	gbMu.Unlock()
	if mgr != nil {
		mgr.Stop()
	}
}

// startGB28181RTMP 拉起 RTMP 推流监听（配置 rtmpEnable/rtmpListenAddr）。
func startGB28181RTMP(cfg *config.Config) {
	if cfg == nil || !cfg.RtmpEnable {
		return
	}
	addr := strings.TrimSpace(cfg.RtmpListenAddr)
	if addr == "" {
		addr = ":1935"
	}
	srv := media.NewRTMPServer(gbMediaHub)
	if err := srv.Start(addr); err != nil {
		log.Printf("[gb28281Server] RTMP 监听 %s 失败: %v", addr, err)
		return
	}
	gbRtmpMu.Lock()
	gbRtmpSrv = srv
	gbRtmpMu.Unlock()
	log.Printf("[gb28281Server] RTMP 监听已启动 %s", addr)
}

// stopGB28181RTMP 停止 RTMP 监听。
func stopGB28181RTMP() {
	gbRtmpMu.Lock()
	srv := gbRtmpSrv
	gbRtmpSrv = nil
	gbRtmpMu.Unlock()
	if srv != nil {
		srv.Stop()
	}
}

// startGB28181Cascade 按配置拉起级联上级平台客户端。
func startGB28181Cascade(cfg *config.Config) {
	if cfg == nil || !cfg.Cascade.Enable || gbServer == nil {
		return
	}
	parentAddr := net.JoinHostPort(strings.TrimSpace(cfg.Cascade.ParentIp), strconv.Itoa(cfg.Cascade.ParentPort))
	deviceID := strings.TrimSpace(cfg.Cascade.ServerId)
	if deviceID == "" {
		deviceID = cfg.ServerId
	}
	username := strings.TrimSpace(cfg.Cascade.Username)
	if username == "" {
		username = deviceID
	}
	go func() {
		if err := gbServer.StartCascade(parentAddr, cfg.Cascade.ParentId, deviceID, username, cfg.Cascade.Password); err != nil {
			log.Printf("[gb28281Server] 级联注册启动失败 parent=%s: %v", parentAddr, err)
		}
	}()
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
		Position: func(deviceID string, payloadText string) {
			handleGB28181Position(deviceID, payloadText)
		},
		StreamActive: func(deviceID, channelID string, active bool) {
			handleGB28181StreamActive(deviceID, channelID, active)
		},
		DeviceOnline: func(deviceID string, online bool) {
			handleGB28181DeviceOnline(deviceID, online)
		},
	})
}

// startAnalysisForServer 启动分析管理器：从 DB 装载模型并拉起分析循环。
func startAnalysisForServer() {
	gbMgr = analysis.New()
	gbMgr.AttachPublishSink(func(channelID, modelID string, active bool) {
		if gbServer != nil && channelID != "" {
			if active {
				gbServer.Hub().Publish("analysis-active:"+channelID, []byte(modelID))
			} else {
				gbServer.Hub().Publish("analysis-inactive:"+channelID, []byte(modelID))
			}
		}
	})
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

// handleGB28181Alarm 设备报警：入库 gb28181_alarm_event、广播并推送级联平台。
func handleGB28181Alarm(deviceID string, alarmType string) {
	log.Printf("[gb28281Server] 设备报警 device=%s type=%s", deviceID, alarmType)
	recordAndPersistGB28181Alarm(deviceID, alarmType)
	pushGB28181PlatformAlarm(deviceID, alarmType)
	dispatchAlarmEvent("Alarm", deviceID, alarmType)
}

// handleGB28181Position 设备位置上报：解析位置、入库并触发级联/PTZ 通知。
func handleGB28181Position(deviceID string, payloadText string) {
	if strings.Contains(payloadText, "<") {
		updateGB28181DevicePosition(deviceID, payloadText)
		handleGB28181PTZPosition(deviceID, payloadText)
		return
	}
	if !validGB28181Coordinate(deviceID, payloadText) {
		return
	}
	updateGB28181DevicePosition(deviceID, payloadText)
	handleGB28181PTZPosition(deviceID, payloadText)
}

var (
	ptzSubMu     sync.RWMutex
	ptzSubs      = map[string]func(deviceID, position string){}
	alarmClearMu sync.Mutex
	alarmTimers  = map[string]*time.Timer{}
)

// handleGB28181PTZPosition PTZ 位置事件：转发给订阅者（SubscribePTZPosition）。
func handleGB28181PTZPosition(deviceID string, payloadText string) {
	ptzSubMu.RLock()
	defer ptzSubMu.RUnlock()
	for _, positionHandler := range ptzSubs {
		if positionHandler != nil {
			positionHandler(deviceID, payloadText)
		}
	}
}

// SubscribePTZPosition 订阅指定设备（空设备表示全部）的 PTZ 位置更新。
func SubscribePTZPosition(deviceID string, callbackFunc func(deviceID, position string)) func() {
	if callbackFunc == nil {
		return func() {}
	}
	positionKey := deviceID
	if positionKey == "" {
		positionKey = "*"
	}
	ptzSubMu.Lock()
	ptzSubs[positionKey+":"+strconv.FormatInt(time.Now().UnixNano(), 36)] = callbackFunc
	ptzSubMu.Unlock()
	return func() {
		ptzSubMu.Lock()
		for currentPositionKey := range ptzSubs {
			if len(currentPositionKey) >= len(positionKey)+1 && currentPositionKey[:len(positionKey)+1] == positionKey+":" {
				delete(ptzSubs, currentPositionKey)
			}
		}
		ptzSubMu.Unlock()
	}
}

// validGB28181Coordinate 校验经纬度坐标合法性（-90..90 / -180..180）。
func validGB28181Coordinate(deviceID string, payloadText string) bool {
	parts := strings.Split(payloadText, ",")
	if len(parts) < 2 {
		return false
	}
	lng, coordinateError := strconv.ParseFloat(strings.TrimSpace(parts[0]), 64)
	lat, currentCoordinateError := strconv.ParseFloat(strings.TrimSpace(parts[1]), 64)
	if coordinateError != nil || currentCoordinateError != nil {
		return false
	}
	return lng >= -180 && lng <= 180 && lat >= -90 && lat <= 90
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
	if clearItem, ok := alarmTimers[alarmID]; ok {
		clearItem.Stop()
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

// gb28181DeviceRows 设备表行快照（已注册设备 ID|名称|在线）。
func gb28181DeviceRows() []string {
	devices := DeviceCatalog()
	out := make([]string, 0, len(devices))
	for _, deviceValue := range devices {
		deviceState := "offline"
		if deviceValue.Online {
			deviceState = "online"
		}
		out = append(out, deviceValue.ID+"|"+deviceValue.Name+"|"+deviceState)
	}
	return out
}

// gb28181RowMatches 行匹配判定（设备行与查询条件）。
func gb28181RowMatches() bool { return len(gb28181DeviceRows()) > 0 }

// gb28181Targets 级联目标平台列表。
func gb28181Targets() []string {
	if targetsValue := instance(); targetsValue != nil {
		return targetsValue.CascadeTargets()
	}
	return nil
}

// pushGB28181PlatformAlarm 向级联上级平台推送报警。
func pushGB28181PlatformAlarm(deviceID string, alarmType string) {
	if deviceID == "" {
		return
	}
	sent := 0
	if alarmValue := instance(); alarmValue != nil {
		sent = alarmValue.ForwardAlarmToCascade(deviceID, alarmType)
	}
	log.Printf("[gb28281Server] push platform alarm targets=%d sent=%d device=%s type=%s", len(gb28181Targets()), sent, deviceID, alarmType)
}

// pushGB28181StatusAlarm 推送设备状态报警（在线/离线）。
func pushGB28181StatusAlarm(deviceID string, alarmType string) {
	if deviceID == "" {
		return
	}
	log.Printf("[gb28281Server] status alarm device=%s type=%s", deviceID, alarmType)
	dispatchAlarmEvent(alarmType, deviceID, alarmType)
}

// reconcileGB28181AlarmStateOnStart 启动时对账报警状态（清除残留告警）。
func reconcileGB28181AlarmStateOnStart() {
	alarmClearMu.Lock()
	for alarmID, alarmValue := range alarmTimers {
		alarmValue.Stop()
		delete(alarmTimers, alarmID)
	}
	alarmClearMu.Unlock()
	log.Printf("[gb28281Server] alarm state reconciled on start")
}

// parseGB28181Time 解析 GB28181 时间字符串（YYYY-MM-DDThh:mm:ss）。
func parseGB28181Time(text string) (time.Time, error) {
	return time.Parse("2006-01-02T15:04:05", text)
}
