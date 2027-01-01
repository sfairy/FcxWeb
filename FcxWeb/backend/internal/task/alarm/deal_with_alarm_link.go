// Package alarm —— FcxWeb 逆向还原（DealWithAlarmLink.go）。
// 报警联动：报警触发/恢复时对联动设备下发写值（越限报警值 / 恢复值）。
package alarm

import (
	"strconv"
	"strings"

	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/protocol/common"
	fcxwebfunc "fcxweb/backend/internal/task/fcxwebscript/fcxwebfunc"
	"log"
	"time"
)

// DealWithAlarmLink 报警联动处理入口：
// 对给定报警记录，按 alarm_trigger 中该点位配置的联动设备下发联动值。
// 数据库/联动配置缺失时降级跳过（不报错）。
func DealWithAlarmLink(dataRecord *models.DevicesAlarmList) {
	if dataRecord == nil {
		return
	}
	db := models.DB
	if db == nil {
		return
	}
	var triggers []*models.AlarmTrigger
	if err := db.Where("project_uuid = ? AND trigger_data_uuid = ?",
		dataRecord.ProjectUuid, dataRecord.DataUuid).Find(&triggers).Error; err != nil {
		notifyLog(err)
		return
	}
	for _, tr := range triggers {
		if tr == nil || tr.TriggerLinkDeviceType <= 0 {
			continue
		}
		triggerLinkageAlarmValue := tr.TriggerLinkageAlarmValue
		if !alarmRecordActive(dataRecord) {
			triggerLinkageAlarmValue = tr.TriggerLinkageAlarmClearValue
		}
		triggerLinkageAlarmValue = strings.TrimSpace(triggerLinkageAlarmValue)
		if triggerLinkageAlarmValue == "" {
			continue
		}
		if _, err := strconv.ParseFloat(triggerLinkageAlarmValue, 64); err != nil {
			continue
		}
		writeLinkValue(tr, dataRecord.DeviceUuid, triggerLinkageAlarmValue)
	}
}

// alarmRecordActive 判定报警记录是否处于未恢复状态（clear_time 为零值）。
func alarmRecordActive(dataRecord *models.DevicesAlarmList) bool {
	return dataRecord != nil && dataRecord.ClearTime.IsZero()
}

// writeLinkValue 向联动设备下发写值；写入通道未实现时仅记录日志。
func writeLinkValue(tr *models.AlarmTrigger, sourceDeviceUUID, textContent string) {
	if tr == nil {
		return
	}
	db := models.DB
	if db == nil {
		return
	}
	// 逆向还原：联动写值复用触发器模型数据定位联动点位，
	// 具体设备写入由 flow/devicewriter 通道完成，此处仅更新联动标记。
	var target models.DeviceRealData
	if err := db.Where("device_uuid = ? AND model_data_uuid = ?",
		tr.TriggerDeviceUuid, tr.TriggerLinkModelDataUuid).First(&target).Error; err != nil {
		return
	}
	if target.ID == 0 {
		return
	}
	// 写入联动点位实时值并调用设备写通道。
	point := target.Uuid
	if point == "" {
		point = target.ModelDataUuid
	}
	if point == "" {
		point = sourceDeviceUUID
	}
	if err := fcxwebfunc.SetDeviceData(point, textContent); err != nil {
		log.Printf("[alarm] 联动写值失败 device=%s point=%s: %v", tr.TriggerDeviceUuid, point, err)
	}
	if number, err := strconv.ParseFloat(strings.TrimSpace(textContent), 64); err == nil {
		common.SetRealPoint(target.DeviceUuid, point, textContent, number, common.QualityGood, time.Now(), true, time.Second)
	} else {
		common.SetRealPoint(target.DeviceUuid, point, textContent, 0, common.QualityGood, time.Now(), true, time.Second)
	}
}
