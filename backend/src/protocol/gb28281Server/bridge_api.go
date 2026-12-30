package gb28281Server

import (
	"errors"
	"strings"

	"ISMServer/protocol/gb28281Server/config"
	"ISMServer/protocol/gb28281Server/server"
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
func BridgeSaveConfig(config2 *config.Config) error {
	if err := saveConfig(config2); err != nil {
		return err
	}
	reload()
	return nil
}

// BridgeReload 热重载通道分析配置。
func BridgeReload() { reload() }

// BridgeHasSession 判断流会话是否存在。
func BridgeHasSession(key string) bool {
	if value := instance(); value != nil {
		return value.HasSession(key)
	}
	return false
}

// BridgeStopStream 停止指定流会话。
func BridgeStopStream(key string) {
	if value := instance(); value != nil {
		value.StopStream(key)
	}
}

// BridgePullStream 按需拉取实时流。
func BridgePullStream(deviceID, channelID string) (*server.LiveSession, error) {
	if value := instance(); value != nil {
		return value.PullStream(deviceID, channelID)
	}
	return nil, errors.New("GB28181 服务端未启动")
}

// BridgePlayback 拉取录像回放流。
func BridgePlayback(deviceID, channelID, start, end string) (*server.LiveSession, error) {
	if value := instance(); value != nil {
		return value.Playback(deviceID, channelID, start, end)
	}
	return nil, errors.New("GB28181 服务端未启动")
}

// BridgeControlPlayback 控制录像回放。
func BridgeControlPlayback(key, cmd string) error {
	if value := instance(); value != nil {
		return value.ControlPlayback(key, cmd)
	}
	return errors.New("GB28181 服务端未启动")
}

// BridgeHLS 返回 HLS 播放地址。
func BridgeHLS(key string) (string, error) {
	if value := instance(); value != nil {
		return value.HLS(key)
	}
	return "", errors.New("GB28181 服务端未启动")
}

// BridgeRTMP 返回 RTMP 播放地址。
func BridgeRTMP(key string) (string, error) {
	if value := instance(); value != nil {
		return value.RTMP(key)
	}
	return "", errors.New("GB28181 服务端未启动")
}

// BridgeWebRTC 返回 WebRTC 播放地址。
func BridgeWebRTC(key string) (string, error) {
	if value := instance(); value != nil {
		return value.WebRTC(key)
	}
	return "", errors.New("GB28181 服务端未启动")
}

// BridgeRecordFLV 返回录像 FLV 流。
func BridgeRecordFLV(key string) (string, error) {
	if value := instance(); value != nil {
		return value.ServeRecordFLV(key)
	}
	return "", errors.New("GB28181 服务端未启动")
}

// BridgePTZControl 云台控制。
func BridgePTZControl(deviceID, channelID, action string, speed uint8) error {
	if value := instance(); value != nil {
		return value.PTZControl(deviceID, channelID, action, speed)
	}
	return errors.New("GB28181 服务端未启动")
}

// BridgePTZPreciseControl 云台精准控制。
func BridgePTZPreciseControl(deviceID, channelID, action string, count, count2 int) error {
	if value := instance(); value != nil {
		return value.PTZPreciseControl(deviceID, channelID, action, count, count2)
	}
	return errors.New("GB28181 服务端未启动")
}

// BridgeQueryPTZPosition 查询云台当前位置。
func BridgeQueryPTZPosition(deviceID string) (string, error) {
	if value := instance(); value != nil {
		return value.QueryPTZPosition(deviceID)
	}
	return "", errors.New("GB28181 服务端未启动")
}

// BridgePushTalkAudio 下发语音对讲 PCM 数据。
func BridgePushTalkAudio(deviceID string, pcm []byte) error {
	if value := instance(); value != nil {
		return value.PushTalkAudio(deviceID, pcm)
	}
	return errors.New("GB28181 服务端未启动")
}

// BridgeSubscribeEvent 订阅设备事件（返回通道）。
func BridgeSubscribeEvent(deviceID string, topics ...string) chan []byte {
	if value := instance(); value != nil {
		if len(topics) > 0 {
			return value.SubscribeDeviceEventEx(deviceID, topics)
		}
		return value.SubscribeDeviceEvent(deviceID)
	}
	ch := make(chan []byte)
	close(ch)
	return ch
}

// BridgeSubscribePTZ 订阅 PTZ 位置。
func BridgeSubscribePTZ(deviceID string) chan []byte {
	if value := instance(); value != nil {
		return value.SubscribePTZPosition(deviceID)
	}
	ch := make(chan []byte)
	close(ch)
	return ch
}

// BridgeSendAlarmNotify 主动推送告警通知。
func BridgeSendAlarmNotify(deviceID, alarmType string) error {
	if value := instance(); value != nil {
		return value.SendAlarmNotify(deviceID, alarmType)
	}
	return errors.New("GB28181 服务端未启动")
}

// BridgeUnregisterDevice 注销设备（查询注册表并删除）。
func BridgeUnregisterDevice(deviceID string) bool {
	value := instance()
	if value == nil || strings.TrimSpace(deviceID) == "" {
		return false
	}
	return value.UnregisterDevice(deviceID)
}

// BridgeDevices 返回已注册设备列表。
func BridgeDevices() []server.DeviceInfo {
	if value := instance(); value != nil {
		return value.DevicesSnapshot()
	}
	return nil
}

// BridgeSessions 返回当前媒体会话列表。
func BridgeSessions() []server.LiveSession {
	if value := instance(); value != nil {
		return value.SessionsSnapshot()
	}
	return nil
}
