// Package alarm —— FcxWeb 逆向还原（DealWithAlarm.go）。
// 报警通知配置管理与通知分发链路：
// 报警产生 → 读取 alarm_notice 配置 → 按类型路由到 短信/钉钉/企业微信/语音/邮件 渠道。
package alarm

import (
	"encoding/json"
	"fmt"
	"strings"
	"sync"
	"time"

	"fcxweb/backend/internal/lifecycle"
	"fcxweb/backend/internal/models"
)

// alarmNoticeMu 配置缓存锁
var alarmNoticeMu sync.RWMutex

// alarmNoticeCache 通知配置缓存，键为 项目UUID::通知类型
var alarmNoticeCache map[string]*models.AlarmNotice

// alarmNoticeDB 记录缓存对应的数据库连接，切换数据库（测试/重连）时自动失效。
var alarmNoticeDB interface{}

// resetAlarmNoticeCacheIfDBChanged 在数据库连接变化时重建通知配置缓存。
func resetAlarmNoticeCacheIfDBChanged(db interface{}) {
	alarmNoticeMu.Lock()
	defer alarmNoticeMu.Unlock()
	if alarmNoticeDB != db {
		alarmNoticeDB = db
		alarmNoticeCache = make(map[string]*models.AlarmNotice)
	}
}

// AlarmNoticeScriptDefine 通知脚本注册入口：
// 预热 alarm_notice 缓存——把全部 script 类型通知配置载入内存，
// 使报警主循环（dealWithAlarmOnce）首次扫描即可命中脚本通知定义。
func AlarmNoticeScriptDefine() {
	db := models.DB
	if db == nil {
		return
	}
	resetAlarmNoticeCacheIfDBChanged(db)
	var alarmNoticeList []models.AlarmNotice
	if err := db.Where("alarm_notice_type = ?", "script").Find(&alarmNoticeList).Error; err != nil {
		return
	}
	alarmNoticeMu.Lock()
	defer alarmNoticeMu.Unlock()
	if alarmNoticeCache == nil {
		alarmNoticeCache = make(map[string]*models.AlarmNotice)
	}
	for i := range alarmNoticeList {
		defineItem := alarmNoticeList[i]
		alarmNoticeCache[defineItem.ProjectUuid+"::"+defineItem.AlarmNoticeType] = &defineItem
	}
}

// GetAlarmNoticeConfig 读取指定项目、指定类型的通知配置（alarm_notice 表），
// 结果解析为 JSON 参数 map；无记录时返回 nil。
func GetAlarmNoticeConfig(projectUUID, noticeType string) map[string]interface{} {
	db := models.DB
	if db == nil {
		return nil
	}
	resetAlarmNoticeCacheIfDBChanged(db)
	configKey := projectUUID + "::" + noticeType
	alarmNoticeMu.RLock()
	cached, ok := alarmNoticeCache[configKey]
	alarmNoticeMu.RUnlock()
	if ok {
		return noticeParamsMap(cached)
	}
	var notice models.AlarmNotice
	if err := db.Where("project_uuid = ? AND alarm_notice_type = ?", projectUUID, noticeType).
		First(&notice).Error; err != nil {
		return nil
	}
	alarmNoticeMu.Lock()
	if alarmNoticeCache == nil {
		alarmNoticeCache = make(map[string]*models.AlarmNotice)
	}
	alarmNoticeCache[configKey] = &notice
	alarmNoticeMu.Unlock()
	return noticeParamsMap(&notice)
}

// noticeParamsMap 解析通知记录的参数 JSON。
func noticeParamsMap(alarmNotice *models.AlarmNotice) map[string]interface{} {
	if alarmNotice == nil {
		return nil
	}
	mapParams := map[string]interface{}{}
	if strings.TrimSpace(alarmNotice.AlarmNoticeParams) != "" {
		if err := json.Unmarshal([]byte(alarmNotice.AlarmNoticeParams), &mapParams); err != nil {
			mapParams = map[string]interface{}{}
		}
	}
	return mapParams
}

// UpdateAlarmNoticeConfig 更新指定项目、指定类型的通知配置参数。
func UpdateAlarmNoticeConfig(projectUUID, noticeType string, requestParams map[string]interface{}) error {
	db := models.DB
	if db == nil {
		return fmt.Errorf("alarm: 数据库未初始化")
	}
	resetAlarmNoticeCacheIfDBChanged(db)
	body, err := json.Marshal(requestParams)
	if err != nil {
		return err
	}
	configResult := db.Model(&models.AlarmNotice{}).
		Where("project_uuid = ? AND alarm_notice_type = ?", projectUUID, noticeType).
		Update("alarm_notice_params", string(body))
	if configResult.Error != nil {
		return configResult.Error
	}
	if configResult.RowsAffected == 0 {
		rec := models.AlarmNotice{
			Uuid:              projectUUID,
			AlarmNoticeType:   noticeType,
			AlarmNoticeParams: string(body),
			ProjectUuid:       projectUUID,
		}
		if err := db.Create(&rec).Error; err != nil {
			return err
		}
	}
	alarmNoticeMu.Lock()
	if alarmNoticeCache != nil {
		delete(alarmNoticeCache, projectUUID+"::"+noticeType)
	}
	alarmNoticeMu.Unlock()
	return nil
}

// NoticeParams 报警渲染参数键（跨包导出，供报警创建方传递通知模板参数）
type NoticeParams struct {
	// DeviceName 设备名称
	DeviceName string
	// AlarmName 报警名称
	AlarmName string
	// Value 实时值
	Value string
	// DataUnit 数据单位
	DataUnit string
	// AlarmLevel 报警等级
	AlarmLevel int
	// HappenTime 发生时间
	HappenTime string
	// Phones 通知号码（逗号分隔）
	Phones string
	// AtMobiles 钉钉 @ 手机号列表
	AtMobiles []string
	// Cleared 是否为恢复/清除通知
	Cleared bool
	// ProjectUUID 项目 UUID（模板变量 project_uuid）
	ProjectUUID string
	// DeviceUUID 设备 UUID（模板变量 device_uuid）
	DeviceUUID string
	// DataUUID 数据点 UUID（模板变量 data_uuid）
	DataUUID string
	// AlarmUUID 报警记录 UUID/ID（模板变量 alarm_uuid）
	AlarmUUID string
	// AlarmMessage 报警/恢复正文（模板变量 alarm_message）
	AlarmMessage string
	// ClearMessage 恢复消息（模板变量 clear_message）
	ClearMessage string
}

// alarmNoticeParams 内部兼容别名
type alarmNoticeParams = NoticeParams

// toTemplateParams 转为模板占位符 map。
func (currentAlarmNoticeParams alarmNoticeParams) toTemplateParams() map[string]string {
	return map[string]string{
		"device_name":   currentAlarmNoticeParams.DeviceName,
		"alarm_name":    currentAlarmNoticeParams.AlarmName,
		"value":         currentAlarmNoticeParams.Value,
		"data_unit":     currentAlarmNoticeParams.DataUnit,
		"alarm_level":   fmt.Sprintf("%d", currentAlarmNoticeParams.AlarmLevel),
		"happen_time":   currentAlarmNoticeParams.HappenTime,
		"phones":        currentAlarmNoticeParams.Phones,
		"cleared":       fmt.Sprintf("%t", currentAlarmNoticeParams.Cleared),
		"is_clear":      fmt.Sprintf("%t", currentAlarmNoticeParams.Cleared),
		"recovered":     fmt.Sprintf("%t", currentAlarmNoticeParams.Cleared),
		"project_uuid":  currentAlarmNoticeParams.ProjectUUID,
		"device_uuid":   currentAlarmNoticeParams.DeviceUUID,
		"data_uuid":     currentAlarmNoticeParams.DataUUID,
		"alarm_uuid":    currentAlarmNoticeParams.AlarmUUID,
		"alarm_message": currentAlarmNoticeParams.AlarmMessage,
		"clear_message": currentAlarmNoticeParams.ClearMessage,
	}
}

// noticeEnabled 判定通知参数中的 enabled 开关。
func noticeEnabled(requestParams map[string]interface{}) bool {
	for _, textContent := range []string{"enabled", "enable", "is_enable"} {
		if enabledItem, ok := requestParams[textContent]; ok {
			switch typed := enabledItem.(type) {
			case bool:
				return typed
			case string:
				switch strings.ToLower(strings.TrimSpace(typed)) {
				case "false", "0", "off", "no", "disabled":
					return false
				case "true", "1", "on", "yes", "enabled":
					return true
				}
			case float64:
				return typed != 0
			case int:
				return typed != 0
			}
		}
	}
	return true
}

// SendAlarmNotice 报警通知分发：按 alarm_notice 配置将报警消息路由到
// 短信 / 钉钉 / 企业微信 / 语音 / 邮件 / 脚本渠道；未启用的渠道跳过。
func SendAlarmNotice(alarm *models.DevicesAlarmList, extra alarmNoticeParams) {
	if alarm == nil {
		return
	}
	alarmMessage := firstNonEmptyStr(extra.AlarmMessage, alarm.AlarmMessage)
	if extra.Cleared {
		alarmMessage = firstNonEmptyStr(extra.ClearMessage, alarm.AlarmClearMessage, "报警已恢复")
	}
	alarmUUID := firstNonEmptyStr(extra.AlarmUUID)
	if alarmUUID == "" && alarm.ID != 0 {
		alarmUUID = fmt.Sprintf("%d", alarm.ID)
	}
	noticeParams := alarmNoticeParams{
		DeviceName:   firstNonEmptyStr(extra.DeviceName, alarm.DeviceName),
		AlarmName:    firstNonEmptyStr(extra.AlarmName, alarm.AlarmName),
		Value:        extra.Value,
		DataUnit:     extra.DataUnit,
		AlarmLevel:   firstNonZeroInt(extra.AlarmLevel, alarm.AlarmLevel, 1),
		HappenTime:   firstNonEmptyStr(extra.HappenTime, nowString()),
		Phones:       extra.Phones,
		AtMobiles:    extra.AtMobiles,
		Cleared:      extra.Cleared,
		ProjectUUID:  firstNonEmptyStr(extra.ProjectUUID, alarm.ProjectUuid),
		DeviceUUID:   firstNonEmptyStr(extra.DeviceUUID, alarm.DeviceUuid),
		DataUUID:     firstNonEmptyStr(extra.DataUUID, alarm.DataUuid),
		AlarmUUID:    alarmUUID,
		AlarmMessage: alarmMessage,
		ClearMessage: firstNonEmptyStr(extra.ClearMessage, alarm.AlarmClearMessage),
	}
	tpl := noticeParams.toTemplateParams()
	projectUUID := alarm.ProjectUuid
	db := models.DB

	if cfg := GetAlarmNoticeConfig(projectUUID, "sms"); cfg != nil && noticeEnabled(cfg) {
		phones := firstNonEmptyStr(configValueString(cfg, "phones"), noticeParams.Phones)
		if phones != "" {
			templateText := firstNonEmptyStr(configValueString(cfg, "content"), configValueString(cfg, "template"), alarmMessage)
			content := renderTemplate("sms", templateText, tpl)
			if !strings.Contains(templateText, "{{") {
				content = templateText
			}
			enqueueAlarmOutbox(db, alarm, "sms", phones, "sms", content, content, tpl, nil, "", noticeParams.Cleared)
		}
	}
	if cfg := GetAlarmNoticeConfig(projectUUID, "ding"); cfg != nil && noticeEnabled(cfg) {
		target := firstNonEmptyStr(configValueString(cfg, "webhook"), configValueString(cfg, "url"), configValueString(cfg, "target"))
		enqueueAlarmOutbox(db, alarm, "ding", target, "ding", "", alarmMessage, tpl, noticeParams.AtMobiles, "", noticeParams.Cleared)
	}
	if cfg := GetAlarmNoticeConfig(projectUUID, "wechat"); cfg != nil && noticeEnabled(cfg) {
		target := firstNonEmptyStr(configValueString(cfg, "corpid"), configValueString(cfg, "target"))
		enqueueAlarmOutbox(db, alarm, "wechat", target, "wechat", "", alarmMessage, tpl, nil, "", noticeParams.Cleared)
	}
	if cfg := GetAlarmNoticeConfig(projectUUID, "voice"); cfg != nil && noticeEnabled(cfg) {
		phones := firstNonEmptyStr(configValueString(cfg, "phones"), noticeParams.Phones)
		content := renderTemplate("voice", defaultSpeekerTemplate, tpl)
		if custom := configValueString(cfg, "content"); custom != "" {
			content = renderTemplate("voice", custom, tpl)
		}
		for _, phone := range strings.Split(phones, ",") {
			phone = strings.TrimSpace(phone)
			if phone == "" {
				continue
			}
			enqueueAlarmOutbox(db, alarm, "voice", phone, "voice", content, alarmMessage, tpl, nil, "", noticeParams.Cleared)
		}
	}
	if cfg := GetAlarmNoticeConfig(projectUUID, "email"); cfg != nil && noticeEnabled(cfg) {
		to := firstNonEmptyStr(configValueString(cfg, "to"), configValueString(cfg, "target"))
		if to != "" {
			templateText := firstNonEmptyStr(configValueString(cfg, "content"), configValueString(cfg, "template"), defaultEmailTemplate)
			content := renderTemplate("email", templateText, tpl)
			enqueueAlarmOutbox(db, alarm, "email", to, "email", content, alarmMessage, tpl, nil, "", noticeParams.Cleared)
		}
	}
	if cfg := GetAlarmNoticeConfig(projectUUID, "script"); cfg != nil && noticeEnabled(cfg) {
		if script := firstNonEmptyStr(configValueString(cfg, "script"), configValueString(cfg, "target")); script != "" {
			enqueueAlarmOutbox(db, alarm, "script", script, "script", "", alarmMessage, tpl, nil, script, noticeParams.Cleared)
		}
	}
}

// notifyLog 通知失败记录（降级不中断链路）。
func notifyLog(err error) {
	if err != nil {
		fmt.Printf("[alarm] 通知发送失败: %v\n", err)
	}
}

// configValueString 从通知参数 map 取字符串值。
func configValueString(requestParams map[string]interface{}, lookupKey string) string {
	if configItem, ok := requestParams[lookupKey]; ok {
		if text, ok := configItem.(string); ok {
			return strings.TrimSpace(text)
		}
	}
	return ""
}

// firstNonEmptyStr 返回首个非空字符串。
func firstNonEmptyStr(values ...string) string {
	for _, emptyValue := range values {
		if strings.TrimSpace(emptyValue) != "" {
			return emptyValue
		}
	}
	return ""
}

// firstNonZeroInt 返回首个非零整数，全零返回 def。
func firstNonZeroInt(values ...int) int {
	for _, zeroValue := range values {
		if zeroValue != 0 {
			return zeroValue
		}
	}
	return 0
}

// DealWithAlarm 报警处理主循环：
// 周期扫描实时数据表的越限报警并入库，入库后经 SendAlarmNotice 分发通知。
func DealWithAlarm(projectUUID string, intervalSec int) {
	if intervalSec <= 0 {
		intervalSec = 5
	}
	ticker := time.NewTicker(time.Duration(intervalSec) * time.Second)
	defer ticker.Stop()
	for range ticker.C {
		if !lifecycle.IsActive() {
			continue
		}
		if err := dealWithAlarmOnce(projectUUID); err != nil {
			notifyLog(err)
		}
		ProcessPendingAlarmNotices()
	}
}

// nowString 当前时间字符串
func nowString() string { return time.Now().Format("2006-01-02 15:04:05") }

// nowTime 当前时间
func nowTime() time.Time { return time.Now() }

// alarmPointTriggered 判定实时点位是否处于报警状态：
// 读取该点位关联的 alarm_trigger 结构化报警配置（操作符/阈值/区间/死区/保持时间）
// 进行判定，不再从 alarm_message 文案中解析阈值。
func alarmPointTriggered(rd *models.DeviceRealData) bool {
	if rd == nil || rd.AlarmShield == 1 {
		return false
	}
	db := models.DB
	if db == nil {
		return false
	}
	triggers, err := LoadTriggersForPoint(db, rd)
	if err != nil || len(triggers) == 0 {
		return false
	}
	_, triggered := EvaluateTriggersForPoint(rd, triggers, time.Now())
	return triggered
}

// dealWithAlarmOnce 执行一轮报警状态机处理：
// 扫描开启报警且未屏蔽的实时点位，按关联触发器聚合判定；触发时创建/更新唯一活动报警，
// 恢复时写入 clear_time/alarm_clear_message 并发送恢复通知。
func dealWithAlarmOnce(projectUUID string) error {
	db := models.DB
	if db == nil {
		return nil
	}
	resetAlarmEvalIfDBChanged(db)
	onceValue := db.Model(&models.DeviceRealData{}).Where("is_alarm = ? AND (alarm_shield IS NULL OR alarm_shield != ?)", 1, 1)
	if strings.TrimSpace(projectUUID) != "" {
		onceValue = onceValue.Where("project_uuid = ?", projectUUID)
	}
	var deviceRealDataList []*models.DeviceRealData
	if err := onceValue.Find(&deviceRealDataList).Error; err != nil {
		return err
	}
	now := time.Now()
	for _, rd := range deviceRealDataList {
		if rd == nil {
			continue
		}
		triggers, err := LoadTriggersForPoint(db, rd)
		if err != nil {
			notifyLog(err)
			continue
		}
		selected, triggered := EvaluateTriggersForPoint(rd, triggers, now)
		if _, _, _, err := SyncPointAlarmState(rd, selected, triggered, rd.Value, now); err != nil {
			notifyLog(err)
			continue
		}
	}

	// 被报警屏蔽（alarm_shield=1）的点位：清除其仍处于活动状态的报警记录。
	shieldQuery := db.Model(&models.DeviceRealData{}).Where("alarm_shield = ?", 1)
	if strings.TrimSpace(projectUUID) != "" {
		shieldQuery = shieldQuery.Where("project_uuid = ?", projectUUID)
	}
	var shieldedPoints []*models.DeviceRealData
	if err := shieldQuery.Find(&shieldedPoints).Error; err == nil {
		for _, rd := range shieldedPoints {
			if rd == nil {
				continue
			}
			if _, _, _, err := SyncPointAlarmState(rd, nil, false, rd.Value, now); err != nil {
				notifyLog(err)
			}
		}
	}
	return nil
}
