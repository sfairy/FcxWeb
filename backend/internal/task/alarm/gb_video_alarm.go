// Package alarm —— ISMServer 逆向还原（GbVideoAlarm.go）。
// 视频报警 → GB28181 报警事件转换与推送。
package alarm

import (
	"time"

	"fcxweb/backend/internal/models"
)

// videoAlarmPushAlarm 将视频报警事件写入 video_alarm_records 并经通知链路分发。
func videoAlarmPushAlarm(ev *models.Gb28181AlarmEvent) {
	if ev == nil {
		return
	}
	if err := pushVideoAlarmRecord(ev); err != nil {
		notifyLog(err)
		return
	}
	alarmRecord := &models.DevicesAlarmList{
		AlarmName:     ev.AlarmType,
		DeviceUuid:    ev.DeviceId,
		ProjectUuid:   ev.ProjectUuid,
		DeviceName:    ev.DeviceId,
		DataUuid:      ev.DeviceId,
		ModelDataUuid: ev.ChannelId,
		HappenTime:    firstTimeOrNow(ev.HappenTime, ev.AlarmTime),
		AlarmMessage:  ev.AlarmDescription,
		AlarmLevel:    videoAlarmLevel(ev.AlarmPriority),
	}
	SendAlarmNotice(alarmRecord, alarmNoticeParams{
		DeviceName: ev.DeviceId,
		AlarmName:  ev.AlarmType,
		Value:      ev.AlarmDescription,
		AlarmLevel: alarmRecord.AlarmLevel,
		HappenTime: alarmRecord.HappenTime.Format("2006-01-02 15:04:05"),
	})
	reportVideoAlarmToGB28181(ev)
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

// reportVideoAlarmToGB28181 将视频报警回注 GB28181 通道（resolveGBAlarmChannel 解析通道）。
func reportVideoAlarmToGB28181(ev *models.Gb28181AlarmEvent) {
	if ev == nil {
		return
	}
	db := models.DB
	if db == nil {
		return
	}
	event := models.Gb28181AlarmEvent{
		DeviceId:         ev.DeviceId,
		ChannelId:        resolveGBAlarmChannel(ev.DeviceId),
		AlarmPriority:    videoAlarmGBPriority(ev.AlarmPriority),
		AlarmMethod:      ev.AlarmMethod,
		AlarmTime:        ev.AlarmTime,
		AlarmDescription: ev.AlarmDescription,
		AlarmType:        ev.AlarmType,
		Longitude:        ev.Longitude,
		Latitude:         ev.Latitude,
		HappenTime:       firstTimeOrNow(ev.HappenTime, ev.AlarmTime),
		ProjectUuid:      ev.ProjectUuid,
	}
	if err := db.Create(&event).Error; err != nil {
		notifyLog(err)
	}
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
