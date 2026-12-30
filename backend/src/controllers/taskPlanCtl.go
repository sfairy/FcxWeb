// Package controllers —— ISMServer 逆向还原（taskPlanCtl.go）。
// 任务计划 AI 辅助：cron 归一化与任务内容校验。
package controllers

import (
	"errors"
	"strings"
)

// aiHelpTaskContentValid 校验 AI 建议的任务内容：任务类型与 cron 合法性
func aiHelpTaskContentValid(content map[string]interface{}) error {
	if content == nil {
		return errors.New("任务内容为空")
	}
	name, _ := content["task_name"].(string)
	if strings.TrimSpace(name) == "" {
		return errors.New("任务名称为空")
	}
	cron, _ := content["cron_expression"].(string)
	if !aiCronFieldsValid(cron) {
		return errors.New("cron 表达式非法: " + cron)
	}
	return nil
}

// aiCronFieldsValid 校验 5 段 cron 表达式（分 时 日 月 周）
func aiCronFieldsValid(cron string) bool {
	fields := strings.Fields(cron)
	if len(fields) != 5 {
		return false
	}
	for _, value := range fields {
		if value == "" {
			return false
		}
		for _, value2 := range value {
			if !(value2 >= '0' && value2 <= '9' || value2 == '*' || value2 == '/' || value2 == '-' || value2 == ',' || value2 == '?') {
				return false
			}
		}
	}
	return true
}

// aiHelpTaskContentText 将任务内容 map 渲染为人类可读文本（AI 帮助回显用）
func aiHelpTaskContentText(content map[string]interface{}) string {
	if content == nil {
		return ""
	}
	name, _ := content["task_name"].(string)
	cron, _ := content["cron_expression"].(string)
	desc, _ := content["description"].(string)
	text := "任务: " + name
	if cron != "" {
		text += "，周期: " + cron
	}
	if desc != "" {
		text += "，说明: " + desc
	}
	return text
}

// aiHelpAddTaskPlan 校验并组装 AI 帮助新增任务计划的内容（非法内容返回错误）
func aiHelpAddTaskPlan(content map[string]interface{}) (map[string]interface{}, error) {
	if err := aiHelpTaskContentValid(content); err != nil {
		return nil, err
	}
	if _, ok := content["task_content"]; !ok {
		content["task_content"] = 1
	}
	if _, ok := content["status"]; !ok {
		content["status"] = 0
	}
	return content, nil
}
