// Package alarm —— ISMServer 逆向还原（DealWithVideoAlarm.go）。
// 视频报警处理：视频分析产生的报警事件入库并分发通知。
package alarm

import (
	"fmt"

	"fcxweb/backend/internal/models"
)

// DealWithVideoAlarm 视频报警处理：
// 拉取待处理的视频报警事件（gb28181_alarm_event 中未处理记录），
// 写入 video_alarm_records 并发送通知；失败仅记录日志。
func DealWithVideoAlarm() {
	db := models.DB
	if db == nil {
		return
	}
	var events []*models.Gb28181AlarmEvent
	if err := db.Where("alarm_type = ?", "").Not("alarm_description = ?", "").
		Find(&events).Error; err != nil {
		notifyLog(err)
		return
	}
	for _, ev := range events {
		if ev == nil {
			continue
		}
		videoAlarmPushAlarm(ev)
	}
}

// pushVideoAlarmRecord 将视频报警事件写入 video_alarm_records。
func pushVideoAlarmRecord(ev *models.Gb28181AlarmEvent) error {
	db := models.DB
	if db == nil || ev == nil {
		return fmt.Errorf("alarm: 视频报警入库参数缺失")
	}
	alarmRecord := models.VideoAlarmRecords{
		AlarmName:     ev.AlarmType,
		DeviceUuid:    ev.DeviceId,
		ProjectUuid:   ev.ProjectUuid,
		DeviceName:    ev.DeviceId,
		DataUuid:      ev.DeviceId,
		ModelDataUuid: ev.ChannelId,
		HappenTime:    firstTimeOrNow(ev.HappenTime, ev.AlarmTime),
		AlarmLevel:    videoAlarmLevel(ev.AlarmPriority),
		AlarmMessage:  ev.AlarmDescription,
	}
	return db.Create(&alarmRecord).Error
}
