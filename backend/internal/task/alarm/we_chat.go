// Package alarm —— ISMServer 逆向还原（WeChat.go）。
// 企业微信通知：markdown 消息发送（应用消息 / webhook 降级）。
package alarm

import (
	"bytes"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"strings"
	"time"
)

type WeChat struct{}

// weChatMsgEndpoint 企业微信应用消息发送接口
const weChatMsgEndpoint = "https://qyapi.weixin.qq.com/cgi-bin/message/send"

// errWeChatNotConfigured 企业微信通道未配置
var errWeChatNotConfigured = errors.New("alarm: 企业微信未配置")

// defaultWeChatTemplate 内置企业微信 markdown 默认文案
const defaultWeChatTemplate = "【ISMServer 报警】\n> 报警名称：<font color=\"warning\">{{alarm_name}}</font>\n> 设备：{{device_name}}\n> 当前值：{{value}}{{data_unit}}\n> 等级：{{alarm_level}}\n> 时间：{{happen_time}}"

// WeChatTempleteString 渲染企业微信 markdown 消息内容。
func WeChatTempleteString(requestParams map[string]string) string {
	return renderTemplate("wechat", defaultWeChatTemplate, requestParams)
}

// SendWeChatMessage 发送企业微信消息：
// 配置 wechat_agent_id 时走应用消息接口，配置 wechat_webhook 时走群机器人，
// 均未配置时降级跳过并返回错误。
func SendWeChatMessage(content string, requestParams map[string]string) error {
	chatMessage := strings.TrimSpace(content)
	if chatMessage == "" {
		chatMessage = WeChatTempleteString(requestParams)
	}
	agentID := configString("wechat_agent_id", "")
	corpSecret := configString("wechat_corp_secret", "")
	if agentID != "" && corpSecret != "" {
		return sendWeChatAppMessage(agentID, corpSecret, chatMessage)
	}
	webhook := configString("wechat_webhook", "")
	if webhook != "" {
		return sendWeChatWebhook(webhook, chatMessage)
	}
	return errWeChatNotConfigured
}

// sendWeChatAppMessage 通过企业微信应用消息接口发送 markdown。
func sendWeChatAppMessage(agentID, corpSecret, content string) error {
	var weChat WeChat
	token, errMsg := weChat.GetToken("", corpSecret)
	if token == "" {
		return fmt.Errorf("alarm: 企业微信获取 token 失败: %s", errMsg)
	}
	payload := map[string]interface{}{
		"touser":  "@all",
		"toparty": "@all",
		"msgtype": "markdown",
		"agentid": agentID,
		"markdown": map[string]string{
			"content": content,
		},
	}
	body, err := json.Marshal(payload)
	if err != nil {
		return err
	}
	url := weChatMsgEndpoint + "?access_token=" + token
	resp, err := (&http.Client{Timeout: 10 * time.Second}).Post(url, "application/json", bytes.NewReader(body))
	if err != nil {
		return err
	}
	defer resp.Body.Close()
	respBody, _ := io.ReadAll(io.LimitReader(resp.Body, 1<<20))
	var out struct {
		Errcode int    `json:"errcode"`
		Errmsg  string `json:"errmsg"`
	}
	if err := json.Unmarshal(respBody, &out); err != nil {
		return nil
	}
	if out.Errcode != 0 {
		return fmt.Errorf("alarm: 企业微信发送失败: %s", out.Errmsg)
	}
	return nil
}

// sendWeChatWebhook 通过群机器人 webhook 发送 markdown。
func sendWeChatWebhook(webhook, content string) error {
	payload := map[string]interface{}{
		"msgtype": "markdown",
		"markdown": map[string]string{
			"content": content,
		},
	}
	body, err := json.Marshal(payload)
	if err != nil {
		return err
	}
	resp, err := (&http.Client{Timeout: 10 * time.Second}).Post(webhook, "application/json", bytes.NewReader(body))
	if err != nil {
		return err
	}
	defer resp.Body.Close()
	respBody, _ := io.ReadAll(io.LimitReader(resp.Body, 1<<20))
	var out struct {
		Errcode int    `json:"errcode"`
		Errmsg  string `json:"errmsg"`
	}
	if err := json.Unmarshal(respBody, &out); err != nil {
		return nil
	}
	if out.Errcode != 0 {
		return fmt.Errorf("alarm: 企业微信 webhook 发送失败: %s", out.Errmsg)
	}
	return nil
}
