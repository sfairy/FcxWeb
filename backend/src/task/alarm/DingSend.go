// Package alarm —— ISMServer 逆向还原（Ding.go 补充：钉钉机器人消息）。
package alarm

import (
	"bytes"
	"crypto/hmac"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"io"
	"net/http"
	"net/url"
	"strconv"
	"strings"
	"time"
)

// dingRobotEndpoint 钉钉机器人 webhook 前缀
const dingRobotEndpoint = "https://oapi.dingtalk.com/robot/send"

// getURL 构造带签名的钉钉机器人请求地址。
// secret 非空时附加 timestamp 与 sign 参数（加签模式）。
func (dingTalk *DingTalk) getURL(secret string) (string, error) {
	webhook := configString("alarm_dingtalk_webhook", "")
	if strings.TrimSpace(webhook) == "" {
		return "", errDingTalkNotConfigured
	}
	urlValue, err := url.Parse(webhook)
	if err != nil {
		return "", err
	}
	currentUrlValue := urlValue.Query()
	if strings.TrimSpace(secret) != "" {
		timestamp := strconv.FormatInt(time.Now().UnixNano()/int64(time.Millisecond), 10)
		stringToSign := timestamp + "\n" + secret
		mac := hmac.New(sha256.New, []byte(secret))
		mac.Write([]byte(stringToSign))
		sign := base64.StdEncoding.EncodeToString(mac.Sum(nil))
		currentUrlValue.Set("timestamp", timestamp)
		currentUrlValue.Set("sign", sign)
	}
	urlValue.RawQuery = currentUrlValue.Encode()
	return urlValue.String(), nil
}

// hmacSha256 计算 HMAC-SHA256 摘要（返回原始字节）。
func (dingTalk *DingTalk) hmacSha256(secret, payload string) []byte {
	mac := hmac.New(sha256.New, []byte(secret))
	mac.Write([]byte(payload))
	return mac.Sum(nil)
}

// SendMessage 发送钉钉消息。atMobiles 为需 @ 的手机号列表。
// 返回是否成功与响应体。
func (dingTalk *DingTalk) SendMessage(title, content string, atMobiles []string) (bool, string) {
	secret := configString("alarm_dingtalk_secret", "")
	endpoint, err := dingTalk.getURL(secret)
	if err != nil {
		return false, err.Error()
	}
	payload := map[string]interface{}{
		"msgtype": "markdown",
		"markdown": map[string]string{
			"title": title,
			"text":  content,
		},
		"at": map[string]interface{}{
			"atMobiles": atMobiles,
			"isAtAll":   false,
		},
	}
	body, err := json.Marshal(payload)
	if err != nil {
		return false, err.Error()
	}
	client := &http.Client{Timeout: 10 * time.Second}
	resp, err := client.Post(endpoint, "application/json", bytes.NewReader(body))
	if err != nil {
		return false, err.Error()
	}
	defer resp.Body.Close()
	respBody, _ := io.ReadAll(io.LimitReader(resp.Body, 1<<20))
	var out struct {
		Errcode int    `json:"errcode"`
		Errmsg  string `json:"errmsg"`
	}
	if err := json.Unmarshal(respBody, &out); err != nil {
		return false, string(respBody)
	}
	return out.Errcode == 0, out.Errmsg
}
