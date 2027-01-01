// Package alarm —— ISMServer 逆向还原（Ding.go）。
// 钉钉机器人通知：markdown 模板渲染与发送。
package alarm

import "strings"

type DingTalk struct{}

// defaultDingTalkTemplate 内置钉钉 markdown 默认文案
const defaultDingTalkTemplate = "### {{alarm_name}}\n- 设备：{{device_name}}\n- 当前值：{{value}}{{data_unit}}\n- 报警等级：{{alarm_level}}\n- 发生时间：{{happen_time}}"

// DingTalkTempleteString 渲染钉钉 markdown 消息内容（{{name}} 占位符替换）。
func DingTalkTempleteString(requestParams map[string]string) string {
	return renderTemplate("ding", defaultDingTalkTemplate, requestParams)
}

// SendDingDingMessage 发送钉钉机器人消息：
// 按模板渲染 markdown 内容，通过 webhook 发送；未配置 webhook 时降级跳过。
func SendDingDingMessage(title string, requestParams map[string]string, atMobiles []string) (bool, error) {
	content := DingTalkTempleteString(requestParams)
	if strings.TrimSpace(title) == "" {
		title = "ISMServer 报警通知"
	}
	var dingTalk DingTalk
	operationSucceeded, _ := dingTalk.SendMessage(title, content, atMobiles)
	if !operationSucceeded {
		return false, errDingTalkNotConfigured
	}
	return true, nil
}
