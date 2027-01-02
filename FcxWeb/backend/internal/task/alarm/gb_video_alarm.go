// Package alarm —— FcxWeb 逆向还原（GbVideoAlarm.go）。
// 视频报警 → 报警记录/通知/GB28181 SIP 告警推送。
package alarm

import (
	"log"
	"time"

	"fcxweb/backend/internal/models"
	gb28181server "fcxweb/backend/internal/protocol/gb28181server"
)

// bridgeSendAlarmNotify 调用 GB28181 服务端发送真实 SIP 告警通知。
var bridgeSendAlarmNotify = func(deviceID, alarmType string) error {
	return gb28181server.BridgeSendAlarmNotify(deviceID, alarmType)
}

// videoAlarmPushAlarm 将视频报警事件幂等写入记录表并分发通知与 SIP 告警。
func videoAlarmPushAlarm(ev *models.Gb28181AlarmEvent) {
	if ev == nil {
		return
	}
	db := models.DB
	if db != nil && ev.ID != 0 {
		if err := ensureVideoAlarmSchema(db); err == nil {
			if _, err := processVideoAlarmEvent(db, ev); err != nil {
				notifyLog(err)
			}
			return
		}
	}
	// 无持久化事件 ID 时保持最小降级链路：幂等写记录后通知。
	if err := pushVideoAlarmRecord(ev); err != nil {
		notifyLog(err)
		return
	}
	happenAt := extractEventTime(ev)
	alarmName := firstNonEmptyStr(ev.AlarmType, ev.AlarmDescription, "视频报警")
	alarmLevel := videoAlarmLevel(ev.AlarmPriority)
	alarmRecord := &models.DevicesAlarmList{
		AlarmName:     alarmName,
		DeviceUuid:    ev.DeviceId,
		ProjectUuid:   ev.ProjectUuid,
		DeviceName:    ev.DeviceId,
		DataUuid:      ev.DeviceId,
		ModelDataUuid: ev.ChannelId,
		HappenTime:    happenAt,
		AlarmMessage:  ev.AlarmDescription,
		AlarmLevel:    alarmLevel,
	}
	SendAlarmNotice(alarmRecord, alarmNoticeParams{
		DeviceName:   ev.DeviceId,
		AlarmName:    alarmName,
		Value:        ev.AlarmDescription,
		AlarmLevel:   alarmLevel,
		HappenTime:   happenAt.Format("2006-01-02 15:04:05"),
		ProjectUUID:  ev.ProjectUuid,
		DeviceUUID:   ev.DeviceId,
		DataUUID:     ev.DeviceId,
		AlarmMessage: ev.AlarmDescription,
	})
	_ = reportVideoAlarmToGB28181(ev)
}

// videoAlarmLevel 将 GB28181 报警优先级映射为内部报警等级。
func videoAlarmLevel(priority int) int {
	switch {
	case priority >= 4:
		return 1
	case priority >= 2:
		return 2
	default:
		return 3
	}
}

// firstTimeOrNow 优先使用已解析时间，缺失时按 GB 时间字符串解析，仍失败用当前时间。
func firstTimeOrNow(timestamp time.Time, gbTime string) time.Time {
	if !timestamp.IsZero() {
		return timestamp
	}
	if parsed, err := time.ParseInLocation("2006-01-02T15:04:05", gbTime, time.Local); err == nil {
		return parsed
	}
	return time.Now()
}

// reportVideoAlarmToGB28181 通过 GB28181 SIP 通道主动通知告警。
// 不再向 gb28181_alarm_event 回注新事件，避免自递归循环。
func reportVideoAlarmToGB28181(ev *models.Gb28181AlarmEvent) error {
	if ev == nil {
		return nil
	}
	alarmType := firstNonEmptyStr(ev.AlarmType, ev.AlarmDescription, "视频报警")
	if err := bridgeSendAlarmNotify(ev.DeviceId, alarmType); err != nil {
		log.Printf("[alarm] GB28181 告警通知失败 device=%s type=%s: %v", ev.DeviceId, alarmType, err)
		return err
	}
	return nil
}

// resolveGBAlarmChannel 依据设备 UUID 解析 GB28181 报警上报通道；
// 未配置时回退设备自身编号。
func resolveGBAlarmChannel(deviceUUID string) string {
	if ch := configString("gb28181_alarm_channel", ""); ch != "" {
		return ch
	}
	return deviceUUID
}

// videoAlarmGBPriority 将内部报警等级映射为 GB28181 报警优先级（1 最高）。
func videoAlarmGBPriority(level int) int {
	switch level {
	case 1:
		return 1
	case 2:
		return 3
	default:
		return 4
	}
}
