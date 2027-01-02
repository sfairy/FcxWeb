// Package alarm —— FcxWeb 逆向还原（DealWithVideoAlarm.go）。
// 视频报警处理：常驻消费 gb28181_alarm_event 待处理事件，事务内幂等写入
// video_alarm_records / devices_alarm_list 并分发通知与 GB28181 SIP 告警。
package alarm

import (
	"context"
	"errors"
	"fmt"
	"log"
	"strings"
	"time"

	"gorm.io/gorm"

	"fcxweb/backend/internal/config"
	"fcxweb/backend/internal/lifecycle"
	"fcxweb/backend/internal/models"
)

// ensureVideoAlarmSchema 为旧库补充事件处理标记列（processed / processed_at / notify_status）。
func ensureVideoAlarmSchema(db *gorm.DB) error {
	if db == nil {
		return errors.New("alarm: 数据库未初始化")
	}
	if !db.Migrator().HasTable(&models.Gb28181AlarmEvent{}) {
		return db.AutoMigrate(&models.Gb28181AlarmEvent{})
	}
	columns := []struct {
		name  string
		field string
	}{
		{"processed", "Processed"},
		{"processed_at", "ProcessedAt"},
		{"notify_status", "NotifyStatus"},
	}
	for _, column := range columns {
		if db.Migrator().HasColumn(&models.Gb28181AlarmEvent{}, column.name) {
			continue
		}
		if err := db.Migrator().AddColumn(&models.Gb28181AlarmEvent{}, column.field); err != nil {
			return err
		}
	}
	return nil
}

// DealWithVideoAlarm 视频报警常驻消费主循环：
// 启动后立即消费一轮，随后按 alarmdealwithdelaytime 周期持续拉取待处理事件。
func DealWithVideoAlarm() {
	DealWithVideoAlarmContext(context.Background())
}

// DealWithVideoAlarmContext 可取消的视频报警消费循环。
func DealWithVideoAlarmContext(ctx context.Context) {
	intervalSec := config.AppInt("alarmdealwithdelaytime", 5)
	if intervalSec <= 0 {
		intervalSec = 5
	}
	runOnce := func() {
		if !lifecycle.IsActive() {
			return
		}
		if err := DealWithVideoAlarmOnce(); err != nil {
			notifyLog(err)
		}
	}
	runOnce()
	ticker := time.NewTicker(time.Duration(intervalSec) * time.Second)
	defer ticker.Stop()
	for {
		select {
		case <-ctx.Done():
			return
		case <-ticker.C:
			runOnce()
		}
	}
}

// DealWithVideoAlarmOnce 消费一轮待处理的视频报警事件（幂等，可重复调用）。
func DealWithVideoAlarmOnce() error {
	db := models.DB
	if db == nil {
		return nil
	}
	if err := ensureVideoAlarmSchema(db); err != nil {
		return err
	}
	var events []*models.Gb28181AlarmEvent
	pendingQuery := db.Where("(processed IS NULL OR processed = 0)").
		Where("alarm_description IS NOT NULL AND alarm_description <> ''").
		Order("id ASC").Limit(200)
	if err := pendingQuery.Find(&events).Error; err != nil {
		return err
	}
	for _, ev := range events {
		if ev == nil {
			continue
		}
		if _, err := processVideoAlarmEvent(db, ev); err != nil {
			notifyLog(err)
			continue
		}
	}
	return nil
}

// extractEventTime 解析事件发生时间。
func extractEventTime(ev *models.Gb28181AlarmEvent) time.Time {
	if ev == nil {
		return time.Now()
	}
	return firstTimeOrNow(ev.HappenTime, ev.AlarmTime)
}

// processVideoAlarmEvent 事务处理单条视频报警事件：
//   - 条件更新 processed 0→1 抢占处理权，避免并发/重复消费；
//   - 按业务键幂等写入 video_alarm_records 与 devices_alarm_list；
//   - 事务提交后分发报警通知并执行真实 GB28181 SIP 通知；
//   - 禁止向 gb28181_alarm_event 再回注新事件。
func processVideoAlarmEvent(db *gorm.DB, ev *models.Gb28181AlarmEvent) (bool, error) {
	if db == nil || ev == nil || ev.ID == 0 {
		return false, fmt.Errorf("alarm: 视频报警事件参数缺失")
	}
	now := time.Now()
	happenAt := extractEventTime(ev)
	alarmName := firstNonEmptyStr(ev.AlarmType, ev.AlarmDescription, "视频报警")
	alarmLevel := videoAlarmLevel(ev.AlarmPriority)

	created := false
	duplicated := false
	err := db.Transaction(func(tx *gorm.DB) error {
		claim := tx.Model(&models.Gb28181AlarmEvent{}).
			Where("id = ? AND (processed IS NULL OR processed = 0)", ev.ID).
			Updates(map[string]interface{}{
				"processed":     1,
				"processed_at":  now,
				"updated_at":    now,
				"notify_status": notifyStatusPending,
			})
		if claim.Error != nil {
			return claim.Error
		}
		if claim.RowsAffected == 0 {
			duplicated = true
			return nil
		}

		var existingVideo models.VideoAlarmRecords
		videoQuery := tx.Where(
			"project_uuid = ? AND device_uuid = ? AND data_uuid = ? AND model_data_uuid = ? AND alarm_message = ?",
			ev.ProjectUuid, ev.DeviceId, ev.DeviceId, ev.ChannelId, ev.AlarmDescription,
		).Where("happen_time = ?", happenAt).First(&existingVideo)
		videoExists := videoQuery.Error == nil && existingVideo.ID != 0

		var existingAlarm models.DevicesAlarmList
		alarmQuery := tx.Where(
			"project_uuid = ? AND device_uuid = ? AND data_uuid = ? AND model_data_uuid = ? AND alarm_name = ? AND alarm_message = ?",
			ev.ProjectUuid, ev.DeviceId, ev.DeviceId, ev.ChannelId, alarmName, ev.AlarmDescription,
		).Where("happen_time = ?", happenAt).First(&existingAlarm)
		alarmExists := alarmQuery.Error == nil && existingAlarm.ID != 0

		if !videoExists {
			videoRecord := models.VideoAlarmRecords{
				AlarmName:     alarmName,
				DeviceUuid:    ev.DeviceId,
				ProjectUuid:   ev.ProjectUuid,
				DeviceName:    ev.DeviceId,
				DataUuid:      ev.DeviceId,
				ModelDataUuid: ev.ChannelId,
				HappenTime:    happenAt,
				AlarmLevel:    alarmLevel,
				AlarmMessage:  ev.AlarmDescription,
			}
			if err := tx.Create(&videoRecord).Error; err != nil {
				return err
			}
			created = true
		}
		if !alarmExists {
			alarmRecord := models.DevicesAlarmList{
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
			if err := tx.Create(&alarmRecord).Error; err != nil {
				return err
			}
			created = true
		} else if existingAlarm.ClearTime.IsZero() {
			// 已存在活动报警时仅刷新最近时间/等级，不重复插入。
			if err := tx.Model(&models.DevicesAlarmList{}).Where("id = ?", existingAlarm.ID).
				Updates(map[string]interface{}{
					"updated_at":  now,
					"alarm_level": alarmLevel,
				}).Error; err != nil {
				return err
			}
		}
		if !videoExists && !alarmExists {
			created = true
		}
		return nil
	})
	if err != nil {
		return false, err
	}
	if duplicated {
		return false, nil
	}

	status := notifyStatusSent
	if created {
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
			DeviceName:  ev.DeviceId,
			AlarmName:   alarmName,
			Value:       ev.AlarmDescription,
			AlarmLevel:  alarmLevel,
			HappenTime:  happenAt.Format("2006-01-02 15:04:05"),
			ProjectUUID: ev.ProjectUuid,
			DeviceUUID:  ev.DeviceId,
			DataUUID:    ev.DeviceId,
			AlarmMessage: ev.AlarmDescription,
		})
		if err := sendVideoAlarmSIP(ev); err != nil {
			status = notifyStatusFailed
			log.Printf("[alarm] 视频报警 GB28181 通知失败 device=%s: %v", ev.DeviceId, err)
		}
	} else {
		status = "duplicate"
	}
	if err := db.Model(&models.Gb28181AlarmEvent{}).Where("id = ?", ev.ID).
		Updates(map[string]interface{}{
			"notify_status": status,
			"updated_at":    time.Now(),
		}).Error; err != nil {
		notifyLog(err)
	}
	ev.Processed = 1
	ev.NotifyStatus = status
	return created, nil
}

// sendVideoAlarmSIP 通过已启动的 GB28181 服务主动发送 SIP 告警通知。
// 未启动/未注册时返回错误由调用方记录，不向事件表回注记录。
func sendVideoAlarmSIP(ev *models.Gb28181AlarmEvent) error {
	if ev == nil || strings.TrimSpace(ev.DeviceId) == "" {
		return nil
	}
	alarmType := firstNonEmptyStr(ev.AlarmType, ev.AlarmDescription, "视频报警")
	return bridgeSendAlarmNotify(ev.DeviceId, alarmType)
}

// pushVideoAlarmRecord 幂等写入单条视频报警记录到 video_alarm_records。
func pushVideoAlarmRecord(ev *models.Gb28181AlarmEvent) error {
	db := models.DB
	if db == nil || ev == nil {
		return fmt.Errorf("alarm: 视频报警入库参数缺失")
	}
	happenAt := extractEventTime(ev)
	var existing models.VideoAlarmRecords
	query := db.Where(
		"project_uuid = ? AND device_uuid = ? AND data_uuid = ? AND model_data_uuid = ? AND alarm_message = ?",
		ev.ProjectUuid, ev.DeviceId, ev.DeviceId, ev.ChannelId, ev.AlarmDescription,
	).Where("happen_time = ?", happenAt).First(&existing)
	if query.Error == nil && existing.ID != 0 {
		return nil
	}
	alarmRecord := models.VideoAlarmRecords{
		AlarmName:     firstNonEmptyStr(ev.AlarmType, ev.AlarmDescription, "视频报警"),
		DeviceUuid:    ev.DeviceId,
		ProjectUuid:   ev.ProjectUuid,
		DeviceName:    ev.DeviceId,
		DataUuid:      ev.DeviceId,
		ModelDataUuid: ev.ChannelId,
		HappenTime:    happenAt,
		AlarmLevel:    videoAlarmLevel(ev.AlarmPriority),
		AlarmMessage:  ev.AlarmDescription,
	}
	return db.Create(&alarmRecord).Error
}
