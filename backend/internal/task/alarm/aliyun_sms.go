// Package alarm —— ISMServer 逆向还原（AliyunSms.go）。
// 通知模板渲染与短信/语音/邮件发送入口。
package alarm

import (
	"fmt"
	"os"
	"path/filepath"
	"regexp"
	"strings"
)

// AliyunSms 阿里云短信通道
type AliyunSms struct{}

// IhuyiVoice 亿口邑语音通道
type IhuyiVoice struct{}

// tplDir 通知模板目录（存在 *.tpl 时按 {{name}} 占位符渲染）。
var tplDir = filepath.Join("data", "tpl")

// tplPlaceholder {{name}} 风格占位符
var tplPlaceholder = regexp.MustCompile(`\{\{\s*([\w.]+)\s*\}\}`)

// renderTemplate 渲染模板文件：优先读取 tplDir 下 <name>.tpl，
// 不存在或读取失败时使用内置默认文案；params 用于 {{key}} 占位符替换。
func renderTemplate(itemName, fallback string, requestParams map[string]string) string {
	tpl := fallback
	if templateData, err := os.ReadFile(filepath.Join(tplDir, itemName+".tpl")); err == nil && len(templateData) > 0 {
		tpl = string(templateData)
	}
	return tplPlaceholder.ReplaceAllStringFunc(tpl, func(text string) string {
		templateKey := strings.TrimSpace(strings.Trim(strings.TrimSpace(text), "{}"))
		if templateItem, ok := requestParams[templateKey]; ok {
			return templateItem
		}
		return text
	})
}

// convertToGBK 将字符串转换为 GBK 编码字节流（用于 Speeker 等 GBK 协议设备）。
func convertToGBK(text string) []byte {
	gbk := transformGBK(text)
	if gbk == nil {
		return []byte(text)
	}
	return gbk
}

// EmailTempleteString 邮件通知模板渲染。params 支持 {{name}} 占位符。
func EmailTempleteString(requestParams map[string]string) string {
	return renderTemplate("email", defaultEmailTemplate, requestParams)
}

// SpeekerTempleteString 语音播报模板渲染。
func SpeekerTempleteString(requestParams map[string]string) string {
	return renderTemplate("speeker", defaultSpeekerTemplate, requestParams)
}

// defaultEmailTemplate 内置邮件默认文案
const defaultEmailTemplate = "【ISMServer 报警】{{device_name}} {{alarm_name}} 当前值 {{value}}{{data_unit}}，等级 {{alarm_level}}，时间 {{happen_time}}"

// defaultSpeekerTemplate 内置语音播报默认文案
const defaultSpeekerTemplate = "报警提示，设备{{device_name}}发生{{alarm_name}}报警，请及时处理。"

// SendMail 邮件通知：SMTP 配置缺失时降级跳过并返回错误信息（不 panic）。
func SendMail(to, subject, content string) error {
	host := configString("mail_smtp_host", "")
	if strings.TrimSpace(host) == "" || strings.TrimSpace(to) == "" {
		return fmt.Errorf("alarm: 邮件通道未配置或收件人为空，跳过发送")
	}
	smtpSendMail(host, configString("mail_smtp_port", "25"),
		configString("mail_smtp_user", ""), configString("mail_smtp_password", ""),
		configString("mail_from", ""), to, subject, content)
	return nil
}

// SendScriptNotice 脚本自定义通知：按 alarm_notice 中 type=script 的配置执行，
// 未配置时降级跳过。
func SendScriptNotice(script string, requestParams map[string]string) error {
	if strings.TrimSpace(script) == "" {
		return fmt.Errorf("alarm: 脚本通知内容为空，跳过")
	}
	if !shouldSendScriptNotice(requestParams) {
		return nil
	}
	return runNoticeScript(script, requestParams)
}

// shouldSendScriptNotice 判断脚本通知是否允许发送：
// 配置 script_notice_enabled 缺省为 true，显式配置为 false 时不发送。
func shouldSendScriptNotice(requestParams map[string]string) bool {
	if text := strings.TrimSpace(configString("script_notice_enabled", "true")); text == "false" {
		return false
	}
	if requestParams != nil {
		if noticeItem, ok := requestParams["enabled"]; ok && noticeItem == "false" {
			return false
		}
	}
	return true
}

// SendSms 发送短信：阿里云短信，凭据缺失时降级并返回错误信息。
// phones 为逗号分隔号码，content 为正文，params 为模板变量。
func SendSms(phones, content string, requestParams map[string]string) (bool, error) {
	var aliyunSms AliyunSms
	operationSucceeded, smsMessage := aliyunSms.SendAliyunSms(phones, content, requestParams)
	if !operationSucceeded {
		return false, fmt.Errorf("alarm: 短信发送失败: %s", smsMessage)
	}
	return true, nil
}

// SendVoice 发送语音通知：亿口邑语音，凭据缺失时降级并返回错误信息。
func SendVoice(phone, content string) (bool, error) {
	var ihuyiVoice IhuyiVoice
	operationSucceeded, voiceMessage := ihuyiVoice.SendIhuyiVoice(phone, content)
	if !operationSucceeded {
		return false, fmt.Errorf("alarm: 语音发送失败: %s", voiceMessage)
	}
	return true, nil
}

// SendSpeekerCX830E 向 CX830E 语音公告终端发送播报文本。
// 目标地址未配置时降级跳过并返回错误信息。
func SendSpeekerCX830E(text string) error {
	addr := configString("speeker_cx830e_addr", "")
	if strings.TrimSpace(addr) == "" {
		return fmt.Errorf("alarm: CX830E 语音终端未配置，跳过播报")
	}
	return speekerSendText(addr, convertToGBK(text))
}
