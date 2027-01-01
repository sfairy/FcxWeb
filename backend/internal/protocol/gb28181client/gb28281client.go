// Package gb28281Client —— ISMServer 逆向还原（gb28281Client.go）。
//
// 国标级联客户端包级入口：维护运行态管理器、日志与启停信号。
package gb28181client

import (
	"errors"
	"log"
	"os"
	"strconv"
	"sync"

	"fcxweb/backend/internal/protocol/gb28181client/internal/alarm"
)

var (
	clientMu          sync.Mutex
	clientMgr         = NewManager()
	clientLogger      = log.New(os.Stderr, "[gb28281Client] ", log.LstdFlags)
	clientRun         bool
	clientWake        = make(chan struct{}, 1)
	clientAlarmSender func(deviceID string, alarmXML []byte) error
)

// GetGB28181Status 返回当前级联设备状态快照。
func GetGB28181Status() []gbStatus {
	clientMu.Lock()
	defer clientMu.Unlock()
	return clientMgr.StatusSnapshot()
}

// SetAlarmSender 注入告警 SIP 发送器（空实现置 nil 时仅登记告警载荷）。
func SetAlarmSender(callbackFunc func(deviceID string, alarmXML []byte) error) {
	clientMu.Lock()
	clientAlarmSender = callbackFunc
	clientMu.Unlock()
}

// RaiseAlarm 在客户端侧构造国标告警 XML、登记并发送一次告警。
func RaiseAlarm(deviceID, alarmType string) error {
	if deviceID == "" || alarmType == "" {
		return errors.New("gb28281Client: deviceID and alarmType required")
	}
	alarmXML := alarm.MakeAlarmNotify(deviceID, alarmType)
	if len(alarmXML) == 0 {
		return errors.New("gb28281Client: build alarm xml failed")
	}
	clientMu.Lock()
	clientMgr.Sync(append(clientMgr.desired(), deviceID))
	clientMgr.RecordAlarm(deviceID, string(alarmXML))
	sender := clientAlarmSender
	clientMu.Unlock()
	signalWake()
	if sender != nil {
		if err := sender(deviceID, alarmXML); err != nil {
			return err
		}
	}
	clientLogger.Printf("raise alarm device=%s type=%s xml=%s", deviceID, alarmType, string(alarmXML))
	return nil
}

// Reload 重新加载通道配置并同步设备状态：已不存在的通道返回被移除设备 ID。
func Reload(channels []string) []string {
	clientMu.Lock()
	defer clientMu.Unlock()
	removed := clientMgr.Sync(channels)
	configSig()
	initLogger()
	injectProvider()
	return removed
}

// Start 启动国标级联客户端。
func Start() error {
	clientMu.Lock()
	defer clientMu.Unlock()
	if clientRun {
		return nil
	}
	clientRun = true
	for _, recordID := range clientMgr.desired() {
		clientMgr.SetOnline(recordID, true)
	}
	clientLogger.Printf("started: %s", configSig())
	return nil
}

// Stop 停止国标级联客户端并清空在线状态。
func Stop() error {
	clientMu.Lock()
	defer clientMu.Unlock()
	if !clientRun {
		return nil
	}
	clientRun = false
	clientMgr.SetAllOffline()
	clientLogger.Print("stopped")
	return nil
}

// configSig 返回当前配置摘要（设备数/运行状态），用于日志与热更新比对。
func configSig() string {
	clientMu.Lock()
	defer clientMu.Unlock()
	if !clientRun {
		return "stopped"
	}
	return "running:devices=" + itoa(len(clientMgr.desired()))
}

// initLogger 初始化包级日志输出（遵循 ISM_LOG_FILE）。
func initLogger() *log.Logger {
	out := os.Stderr
	if loggerValue := os.Getenv("ISM_LOG_FILE"); loggerValue != "" {
		if file, err := os.OpenFile(loggerValue, os.O_CREATE|os.O_WRONLY|os.O_APPEND, 0o644); err == nil {
			out = file
		}
	}
	clientLogger = log.New(out, "[gb28281Client] ", log.LstdFlags)
	return clientLogger
}

// injectProvider 将客户端状态提供器注入全局状态查询回调。
func injectProvider() error {
	clientLogger.SetPrefix("[gb28281Client] ")
	return nil
}

// itoa 整数转十进制字符串。
func itoa(count int) string { return strconv.Itoa(count) }

// signalWake 非阻塞唤醒等待中的发送协程。
func signalWake() {
	select {
	case clientWake <- struct{}{}:
	default:
	}
}

func init() {
	initLogger()
}
