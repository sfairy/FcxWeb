package controllers

import (
	"fcxweb/backend/internal/task/alarm"

	"github.com/beego/beego/v2/server/web"
)

type AlarmNoticeController struct {
	web.Controller
}

func (AlarmNoticeController *AlarmNoticeController) GetAlarmNoticeParams() {
	dispatchControllerAction(&AlarmNoticeController.Controller, "AlarmNotice", "GetAlarmNoticeParams")
}

func (AlarmNoticeController *AlarmNoticeController) TestSend() {
	dispatchControllerAction(&AlarmNoticeController.Controller, "AlarmNotice", "TestSend")
}

func (AlarmNoticeController *AlarmNoticeController) UpdateAlarmNoticeParams() {
	dispatchControllerAction(&AlarmNoticeController.Controller, "AlarmNotice", "UpdateAlarmNoticeParams")
}

// SendDingDingMessageTest 钉钉测试消息（委托 task/alarm）。
func SendDingDingMessageTest() {
	operationOK, _ := alarm.SendDingDingMessage("FcxWeb 测试", map[string]string{"content": "这是一条来自 FcxWeb 平台的钉钉测试消息。"}, nil)
	if !operationOK {
		logf("钉钉测试发送失败")
	}
}

// SendMailTest 邮件测试发送。
func SendMailTest() {
	if err := alarm.SendMail("", "FcxWeb 测试邮件", "这是一条来自 FcxWeb 平台的测试邮件。"); err != nil {
		logf("邮件测试失败: %v", err)
	}
}

// SendSmsTest 短信测试（委托 task/alarm）。
func SendSmsTest() {
	if _, err := alarm.SendSms("", "FcxWeb 测试短信", nil); err != nil {
		logf("短信测试失败: %v", err)
	}
}

// SendVoiceTest 语音测试（委托 task/alarm）。
func SendVoiceTest() {
	if _, err := alarm.SendVoice("", "FcxWeb 测试语音"); err != nil {
		logf("语音测试失败: %v", err)
	}
}

// SendWeChatMessage 企业微信消息发送（委托 task/alarm）。
func SendWeChatMessage(content string, requestParams map[string]string) error {
	return alarm.SendWeChatMessage(content, requestParams)
}
