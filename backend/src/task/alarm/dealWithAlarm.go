// Package alarm —— ISMServer 逆向还原（dealWithAlarm.go）。
// 报警通知配置管理与通知分发链路：
// 报警产生 → 读取 alarm_notice 配置 → 按类型路由到 短信/钉钉/企业微信/语音/邮件 渠道。
package alarm

import (
	"encoding/json"
	"fmt"
	"regexp"
	"strconv"
	"strings"
	"sync"
	"time"

	"ISMServer/models"
)

// alarmNoticeMu 配置缓存锁
var alarmNoticeMu sync.RWMutex

// alarmNoticeCache 通知配置缓存，键为 项目UUID::通知类型
var alarmNoticeCache map[string]*models.AlarmNotice

// AlarmNoticeScriptDefine 通知脚本注册入口：
// 预热 alarm_notice 缓存——把全部 script 类型通知配置载入内存，
// 使报警主循环（dealWithAlarmOnce）首次扫描即可命中脚本通知定义。
func AlarmNoticeScriptDefine() {
	db := models.DB
	if db == nil {
		return
	}
	var list []models.AlarmNotice
	if err := db.Where("alarm_notice_type = ?", "script").Find(&list).Error; err != nil {
		return
	}
	alarmNoticeMu.Lock()
	defer alarmNoticeMu.Unlock()
	if alarmNoticeCache == nil {
		alarmNoticeCache = make(map[string]*models.AlarmNotice)
	}
	for i := range list {
		item := list[i]
		alarmNoticeCache[item.ProjectUuid+"::"+item.AlarmNoticeType] = &item
	}
}

// GetAlarmNoticeConfig 读取指定项目、指定类型的通知配置（alarm_notice 表），
// 结果解析为 JSON 参数 map；无记录时返回 nil。
func GetAlarmNoticeConfig(projectUUID, noticeType string) map[string]interface{} {
	db := models.DB
	if db == nil {
		return nil
	}
	key := projectUUID + "::" + noticeType
	alarmNoticeMu.RLock()
	cached, ok := alarmNoticeCache[key]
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
	alarmNoticeCache[key] = &notice
	alarmNoticeMu.Unlock()
	return noticeParamsMap(&notice)
}

// noticeParamsMap 解析通知记录的参数 JSON。
func noticeParamsMap(alarmNotice *models.AlarmNotice) map[string]interface{} {
	if alarmNotice == nil {
		return nil
	}
	params := map[string]interface{}{}
	if strings.TrimSpace(alarmNotice.AlarmNoticeParams) != "" {
		if err := json.Unmarshal([]byte(alarmNotice.AlarmNoticeParams), &params); err != nil {
			params = map[string]interface{}{}
		}
	}
	return params
}

// UpdateAlarmNoticeConfig 更新指定项目、指定类型的通知配置参数。
func UpdateAlarmNoticeConfig(projectUUID, noticeType string, params map[string]interface{}) error {
	db := models.DB
	if db == nil {
		return fmt.Errorf("alarm: 数据库未初始化")
	}
	body, err := json.Marshal(params)
	if err != nil {
		return err
	}
	res := db.Model(&models.AlarmNotice{}).
		Where("project_uuid = ? AND alarm_notice_type = ?", projectUUID, noticeType).
		Update("alarm_notice_params", string(body))
	if res.Error != nil {
		return res.Error
	}
	if res.RowsAffected == 0 {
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

// alarmNoticeParams 报警渲染参数键
type alarmNoticeParams struct {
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
}

// toTemplateParams 转为模板占位符 map。
func (alarmNoticeParams2 alarmNoticeParams) toTemplateParams() map[string]string {
	return map[string]string{
		"device_name": alarmNoticeParams2.DeviceName,
		"alarm_name":  alarmNoticeParams2.AlarmName,
		"value":       alarmNoticeParams2.Value,
		"data_unit":   alarmNoticeParams2.DataUnit,
		"alarm_level": fmt.Sprintf("%d", alarmNoticeParams2.AlarmLevel),
		"happen_time": alarmNoticeParams2.HappenTime,
		"phones":      alarmNoticeParams2.Phones,
	}
}

// noticeEnabled 判定通知参数中的 enabled 开关。
func noticeEnabled(params map[string]interface{}) bool {
	for _, value := range []string{"enabled", "enable", "is_enable"} {
		if item, ok := params[value]; ok {
			if ok2, ok := item.(bool); ok {
				return ok2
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
	params := alarmNoticeParams{
		DeviceName: firstNonEmptyStr(extra.DeviceName, alarm.DeviceName),
		AlarmName:  firstNonEmptyStr(extra.AlarmName, alarm.AlarmName),
		Value:      extra.Value,
		DataUnit:   extra.DataUnit,
		AlarmLevel: firstNonZeroInt(extra.AlarmLevel, alarm.AlarmLevel, 1),
		HappenTime: extra.HappenTime,
		Phones:     extra.Phones,
		AtMobiles:  extra.AtMobiles,
	}
	tpl := params.toTemplateParams()
	projectUUID := alarm.ProjectUuid

	if cfg := GetAlarmNoticeConfig(projectUUID, "sms"); cfg != nil && noticeEnabled(cfg) {
		phones := firstNonEmptyStr(configValueString(cfg, "phones"), params.Phones)
		if phones != "" {
			if _, err := SendSms(phones, alarm.AlarmMessage, tpl); err != nil {
				notifyLog(err)
			}
		}
	}
	if cfg := GetAlarmNoticeConfig(projectUUID, "ding"); cfg != nil && noticeEnabled(cfg) {
		at := params.AtMobiles
		if _, err := SendDingDingMessage("ISMServer 报警通知", tpl, at); err != nil {
			notifyLog(err)
		}
	}
	if cfg := GetAlarmNoticeConfig(projectUUID, "wechat"); cfg != nil && noticeEnabled(cfg) {
		if err := SendWeChatMessage("", tpl); err != nil {
			notifyLog(err)
		}
	}
	if cfg := GetAlarmNoticeConfig(projectUUID, "voice"); cfg != nil && noticeEnabled(cfg) {
		phones := firstNonEmptyStr(configValueString(cfg, "phones"), params.Phones)
		for _, phone := range strings.Split(phones, ",") {
			phone = strings.TrimSpace(phone)
			if phone == "" {
				continue
			}
			if _, err := SendVoice(phone, renderTemplate("voice", defaultSpeekerTemplate, tpl)); err != nil {
				notifyLog(err)
			}
		}
	}
	if cfg := GetAlarmNoticeConfig(projectUUID, "email"); cfg != nil && noticeEnabled(cfg) {
		to := configValueString(cfg, "to")
		if to != "" {
			if err := SendMail(to, "ISMServer 报警通知", renderTemplate("email", defaultEmailTemplate, tpl)); err != nil {
				notifyLog(err)
			}
		}
	}
	if cfg := GetAlarmNoticeConfig(projectUUID, "script"); cfg != nil && noticeEnabled(cfg) {
		if script := configValueString(cfg, "script"); script != "" {
			if err := SendScriptNotice(script, tpl); err != nil {
				notifyLog(err)
			}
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
func configValueString(params map[string]interface{}, key string) string {
	if item, ok := params[key]; ok {
		if text, ok := item.(string); ok {
			return strings.TrimSpace(text)
		}
	}
	return ""
}

// firstNonEmptyStr 返回首个非空字符串。
func firstNonEmptyStr(values ...string) string {
	for _, value := range values {
		if strings.TrimSpace(value) != "" {
			return value
		}
	}
	return ""
}

// firstNonZeroInt 返回首个非零整数，全零返回 def。
func firstNonZeroInt(values ...int) int {
	for _, value := range values {
		if value != 0 {
			return value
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
		if err := dealWithAlarmOnce(projectUUID); err != nil {
			notifyLog(err)
		}
	}
}

// nowString 当前时间字符串
func nowString() string { return time.Now().Format("2006-01-02 15:04:05") }

// nowTime 当前时间
func nowTime() time.Time { return time.Now() }

// alarmPointTriggered 判定实时点位是否处于报警状态：
// 依据 alarm_message 渲染模板中的 [下限,上限] 区间描述判定越限；
// 无有效区间描述时按“值偏离默认值”保守处理为不报警（交由触发器层判定）。
func alarmPointTriggered(rd *models.DeviceRealData) bool {
	rangeRe := regexp.MustCompile(`\[(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)\]`)
	value2 := rangeRe.FindStringSubmatch(rd.AlarmMessage)
	if value2 == nil {
		return false
	}
	low, err1 := strconv.ParseFloat(value2[1], 64)
	high, err2 := strconv.ParseFloat(value2[2], 64)
	value, err3 := strconv.ParseFloat(strings.TrimSpace(rd.Value), 64)
	if err1 != nil || err2 != nil || err3 != nil {
		return false
	}
	return value < low || value > high
}

// dealWithAlarmOnce 执行一轮报警处理：扫描开启报警的实时点位，
// 越限则写入 devices_alarm_list 并发送通知。
func dealWithAlarmOnce(projectUUID string) error {
	db := models.DB
	if db == nil {
		return nil
	}
	value := db.Model(&models.DeviceRealData{}).Where("is_alarm = ? AND alarm_shield != ?", 1, 1)
	if strings.TrimSpace(projectUUID) != "" {
		value = value.Where("project_uuid = ?", projectUUID)
	}
	var list []*models.DeviceRealData
	if err := value.Find(&list).Error; err != nil {
		return err
	}
	now := nowString()
	for _, rd := range list {
		if rd == nil || rd.IsAlarm != 1 || !alarmPointTriggered(rd) {
			continue
		}
		record := models.DevicesAlarmList{
			AlarmName:     rd.Name,
			DeviceUuid:    rd.DeviceUuid,
			ProjectUuid:   rd.ProjectUuid,
			DeviceName:    rd.DeviceName,
			DataUuid:      rd.Uuid,
			ModelDataUuid: rd.ModelDataUuid,
			HappenTime:    nowTime(),
			AlarmMessage:  rd.AlarmMessage,
			AlarmLevel:    rd.AlarmLevel,
		}
		if err := db.Create(&record).Error; err != nil {
			notifyLog(err)
			continue
		}
		SendAlarmNotice(&record, alarmNoticeParams{
			DeviceName: rd.DeviceName,
			AlarmName:  rd.Name,
			Value:      rd.Value,
			DataUnit:   rd.DataUnit,
			AlarmLevel: rd.AlarmLevel,
			HappenTime: now,
		})
	}
	return nil
}
