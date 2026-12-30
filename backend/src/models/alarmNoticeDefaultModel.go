// Package models —— ISMServer 逆向还原（报警通知默认值）。
// 依据: analysis/symbols.json（pclntab 确证 models.EnsureDefaultMailNoticeDisabled、
// disableDefaultMailNoticeParams、isEmptyDefaultMailNotice），
// analysis/schema.sql（alarm_notice 有 alarm_notice_type / alarm_notice_params / project_uuid）。
package models

import (
	"encoding/json"
	"strings"
)

// defaultMailNoticeType 邮件通知类型标识（alarm_notice.alarm_notice_type）
const defaultMailNoticeType = "email"

// disableDefaultMailNoticeParams 生成「邮件通知已禁用」的参数 JSON：
// 保留 enabled/enable 开关字段为 false，其余用户配置原样保留（若有）。
func disableDefaultMailNoticeParams(params string) string {
	mapping := map[string]interface{}{}
	if strings.TrimSpace(params) != "" {
		if err := json.Unmarshal([]byte(params), &mapping); err != nil {
			mapping = map[string]interface{}{}
		}
	}
	mapping["enabled"] = false
	mapping["enable"] = false
	payload, err := json.Marshal(mapping)
	if err != nil {
		return `{"enabled":false,"enable":false}`
	}
	return string(payload)
}

// isEmptyDefaultMailNotice 判断通知参数是否为「空/禁用」：
// 空串、空对象、或显式 enabled=false 都视为未启用邮件通知。
func isEmptyDefaultMailNotice(params string) bool {
	text := strings.TrimSpace(params)
	if text == "" || text == "{}" || text == "[]" || text == "null" {
		return true
	}
	mapping := map[string]interface{}{}
	if err := json.Unmarshal([]byte(text), &mapping); err != nil {
		return true
	}
	if len(mapping) == 0 {
		return true
	}
	for _, value := range []string{"enabled", "enable", "is_enable"} {
		if item, ok := mapping[value]; ok {
			if ok2, ok := item.(bool); ok && !ok2 {
				return true
			}
		}
	}
	return false
}

// EnsureDefaultMailNoticeDisabled 保证邮件通知默认处于关闭状态（首次启动调用）：
// 遍历 alarm_notice 中 type=email 的配置，对已启用但参数为空/未配收件人的记录，
// 将 enabled 置为 false，避免默认配置误发邮件。
func EnsureDefaultMailNoticeDisabled() error {
	db := ensureDB()
	var list []*AlarmNotice
	if err := db.Where("alarm_notice_type = ?", defaultMailNoticeType).Find(&list).Error; err != nil {
		return err
	}
	for _, value := range list {
		if value == nil {
			continue
		}
		if isEmptyDefaultMailNotice(value.AlarmNoticeParams) {
			params := disableDefaultMailNoticeParams(value.AlarmNoticeParams)
			if params == value.AlarmNoticeParams {
				continue
			}
			if err := db.Model(&AlarmNotice{}).Where("id = ?", value.ID).
				Update("alarm_notice_params", params).Error; err != nil {
				return err
			}
		}
	}
	return nil
}
