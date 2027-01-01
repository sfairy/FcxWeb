package gb28181server

import (
	"errors"
	"strings"

	"fcxweb/backend/internal/protocol/gb28181server/config"
	"fcxweb/backend/internal/protocol/gb28181server/server"
)

// BridgeStart 启动 GB28181 服务端（幂等）。
func BridgeStart() error { return start() }

// BridgeStop 停止 GB28181 服务端。
func BridgeStop() { stop() }

// BridgeHealth 返回服务端健康状态快照。
func BridgeHealth() server.HealthStatus { return health() }

// BridgeConfig 返回当前加载的 GB28181 服务端配置。
func BridgeConfig() *config.Config { return loadConfig() }

// BridgeSaveConfig 保存并热重载配置。
func BridgeSaveConfig(currentConfig *config.Config) error {
	if err := saveConfig(currentConfig); err != nil {
		return err
	}
	reload()
	return nil
}

// BridgeReload 热重载通道分析配置。
func BridgeReload() { reload() }

// BridgeHasSession 判断流会话是否存在。
func BridgeHasSession(lookupKey string) bool {
	if sessionValue := instance(); sessionValue != nil {
		return sessionValue.HasSession(lookupKey)
	}
	return false
}

// BridgeStopStream 停止指定流会话。
func BridgeStopStream(lookupKey string) {
	if streamValue := instance(); streamValue != nil {
		streamValue.StopStream(lookupKey)
	}
}

// BridgePullStream 按需拉取实时流。
func BridgePullStream(deviceID, channelID string) (*server.LiveSession, error) {
	if streamValue := instance(); streamValue != nil {
		return streamValue.PullStream(deviceID, channelID)
	}
	return nil, errors.New("GB28181 服务端未启动")
}

// BridgePlayback 拉取录像回放流。
func BridgePlayback(deviceID, channelID, start, end string) (*server.LiveSession, error) {
	if playbackValue := instance(); playbackValue != nil {
		return playbackValue.Playback(deviceID, channelID, start, end)
	}
	return nil, errors.New("GB28181 服务端未启动")
}

// BridgeControlPlayback 控制录像回放。
func BridgeControlPlayback(lookupKey, cmd string) error {
	if playbackValue := instance(); playbackValue != nil {
		return playbackValue.ControlPlayback(lookupKey, cmd)
	}
	return errors.New("GB28181 服务端未启动")
}

// BridgeHLS 返回 HLS 播放地址。
func BridgeHLS(lookupKey string) (string, error) {
	if hlsValue := instance(); hlsValue != nil {
		return hlsValue.HLS(lookupKey)
	}
	return "", errors.New("GB28181 服务端未启动")
}

// BridgeRTMP 返回 RTMP 播放地址。
func BridgeRTMP(lookupKey string) (string, error) {
	if rtmpValue := instance(); rtmpValue != nil {
		return rtmpValue.RTMP(lookupKey)
	}
	return "", errors.New("GB28181 服务端未启动")
}

// BridgeWebRTC 返回 WebRTC 播放地址。
func BridgeWebRTC(lookupKey string) (string, error) {
	if rtcValue := instance(); rtcValue != nil {
		return rtcValue.WebRTC(lookupKey)
	}
	return "", errors.New("GB28181 服务端未启动")
}

// BridgeRecordFLV 返回录像 FLV 流。
func BridgeRecordFLV(lookupKey string) (string, error) {
	if flvValue := instance(); flvValue != nil {
		return flvValue.ServeRecordFLV(lookupKey)
	}
	return "", errors.New("GB28181 服务端未启动")
}

// BridgePTZControl 云台控制。
func BridgePTZControl(deviceID, channelID, action string, speed uint8) error {
	if controlValue := instance(); controlValue != nil {
		return controlValue.PTZControl(deviceID, channelID, action, speed)
	}
	return errors.New("GB28181 服务端未启动")
}

// BridgePTZPreciseControl 云台精准控制。
func BridgePTZPreciseControl(deviceID, channelID, action string, count, currentCount int) error {
	if controlValue := instance(); controlValue != nil {
		return controlValue.PTZPreciseControl(deviceID, channelID, action, count, currentCount)
	}
	return errors.New("GB28181 服务端未启动")
}

// BridgeQueryPTZPosition 查询云台当前位置。
func BridgeQueryPTZPosition(deviceID string) (string, error) {
	if positionValue := instance(); positionValue != nil {
		return positionValue.QueryPTZPosition(deviceID)
	}
	return "", errors.New("GB28181 服务端未启动")
}

// BridgePushTalkAudio 下发语音对讲 PCM 数据。
func BridgePushTalkAudio(deviceID string, pcm []byte) error {
	if audioValue := instance(); audioValue != nil {
		return audioValue.PushTalkAudio(deviceID, pcm)
	}
	return errors.New("GB28181 服务端未启动")
}

// BridgeSubscribeEvent 订阅设备事件（返回通道）。
func BridgeSubscribeEvent(deviceID string, topics ...string) chan []byte {
	if eventValue := instance(); eventValue != nil {
		if len(topics) > 0 {
			return eventValue.SubscribeDeviceEventEx(deviceID, topics)
		}
		return eventValue.SubscribeDeviceEvent(deviceID)
	}
	ch := make(chan []byte)
	close(ch)
	return ch
}

// BridgeSubscribePTZ 订阅 PTZ 位置。
func BridgeSubscribePTZ(deviceID string) chan []byte {
	if ptzValue := instance(); ptzValue != nil {
		return ptzValue.SubscribePTZPosition(deviceID)
	}
	ch := make(chan []byte)
	close(ch)
	return ch
}

// BridgeSendAlarmNotify 主动推送告警通知。
func BridgeSendAlarmNotify(deviceID, alarmType string) error {
	if notifyValue := instance(); notifyValue != nil {
		return notifyValue.SendAlarmNotify(deviceID, alarmType)
	}
	return errors.New("GB28181 服务端未启动")
}

// BridgeUnregisterDevice 注销设备（查询注册表并删除）。
func BridgeUnregisterDevice(deviceID string) bool {
	deviceValue := instance()
	if deviceValue == nil || strings.TrimSpace(deviceID) == "" {
		return false
	}
	return deviceValue.UnregisterDevice(deviceID)
}

// BridgeDevices 返回已注册设备列表。
func BridgeDevices() []server.DeviceInfo {
	if devicesValue := instance(); devicesValue != nil {
		return devicesValue.DevicesSnapshot()
	}
	return nil
}

// BridgeSessions 返回当前媒体会话列表。
func BridgeSessions() []server.LiveSession {
	if sessionsValue := instance(); sessionsValue != nil {
		return sessionsValue.SessionsSnapshot()
	}
	return nil
}
