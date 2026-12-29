// Package alarm —— ISMServer 逆向还原（weChat.go / ihuyiVioc.go 补充）。
// 企业微信 access_token 获取；亿口邑（ihuyi）语音通知发送。
package alarm

import (
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"net/url"
	"strings"
	"sync"
	"time"

	"ISMServer/config"
)

// errDingTalkNotConfigured 钉钉通道未配置
var errDingTalkNotConfigured = errors.New("alarm: 钉钉 webhook 未配置")

// configString 从 [alarm] 段读取字符串配置项。
func configString(key, def string) string {
	sec, err := config.AppConf()
	if err != nil || sec == nil {
		return def
	}
	if v := strings.TrimSpace(sec.Key(key).String()); v != "" {
		return v
	}
	return def
}

// weChatTokenEndpoint 企业微信 access_token 接口
const weChatTokenEndpoint = "https://qyapi.weixin.qq.com/cgi-bin/gettoken"

// weChatTokenCache 企业微信 token 缓存（含过期时间）。
type weChatTokenCache struct {
	// token 缓存的 token
	token string
	// expiresAt 过期时间
	expiresAt time.Time
}

var (
	// weChatTokenMu token 缓存锁
	weChatTokenMu sync.Mutex
	// weChatToken 缓存
	weChatToken weChatTokenCache
)

// GetToken 获取企业微信 access_token（带本地缓存，提前 5 分钟刷新）。
// 返回 token 与错误信息。
func (w *WeChat) GetToken(corpid, corpSecret string) (string, string) {
	if strings.TrimSpace(corpid) == "" || strings.TrimSpace(corpSecret) == "" {
		corpid = configString("wechat_corp_id", "")
		corpSecret = configString("wechat_corp_secret", "")
	}
	if corpid == "" || corpSecret == "" {
		return "", "企业微信未配置 corpid/corpsecret"
	}

	weChatTokenMu.Lock()
	if weChatToken.token != "" && time.Now().Before(weChatToken.expiresAt.Add(-5*time.Minute)) {
		cached := weChatToken.token
		weChatTokenMu.Unlock()
		return cached, ""
	}
	weChatTokenMu.Unlock()

	query := url.Values{}
	query.Set("corpid", corpid)
	query.Set("corpsecret", corpSecret)
	client := &http.Client{Timeout: 10 * time.Second}
	resp, err := client.Get(weChatTokenEndpoint + "?" + query.Encode())
	if err != nil {
		return "", err.Error()
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(io.LimitReader(resp.Body, 1<<20))

	var out struct {
		Errcode     int    `json:"errcode"`
		Errmsg      string `json:"errmsg"`
		AccessToken string `json:"access_token"`
		ExpiresIn   int    `json:"expires_in"`
	}
	if err := json.Unmarshal(body, &out); err != nil {
		return "", string(body)
	}
	if out.Errcode != 0 || out.AccessToken == "" {
		return "", out.Errmsg
	}
	ttl := out.ExpiresIn
	if ttl <= 0 {
		ttl = 7200
	}
	weChatTokenMu.Lock()
	weChatToken.token = out.AccessToken
	weChatToken.expiresAt = time.Now().Add(time.Duration(ttl) * time.Second)
	weChatTokenMu.Unlock()
	return out.AccessToken, ""
}

// ---------------- 亿口邑语音 ----------------

// ihuyiVoiceEndpoint 亿口邑语音通知接口
const ihuyiVoiceEndpoint = "https://api.ihuyi.com/voice/Submit.mp"

// SendIhuyiVoice 发送亿口邑语音通知。
// account/apikey 为空时从配置读取；content 为播报文本。
// 返回是否成功与提示。
func (v *IhuyiVoice) SendIhuyiVoice(phone, content string) (bool, string) {
	account := configString("voice_ihuyi_account", "")
	apikey := configString("voice_ihuyi_apikey", "")
	if account == "" || apikey == "" {
		return false, "亿口邑语音未配置 account/apikey"
	}
	if strings.TrimSpace(phone) == "" {
		return false, "语音号码为空"
	}
	if strings.TrimSpace(content) == "" {
		content = "ISMServer 报警通知"
	}
	form := url.Values{}
	form.Set("account", account)
	form.Set("password", apikey)
	form.Set("mobile", phone)
	form.Set("content", content)

	client := &http.Client{Timeout: 10 * time.Second}
	resp, err := client.PostForm(ihuyiVoiceEndpoint, form)
	if err != nil {
		return false, err.Error()
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(io.LimitReader(resp.Body, 1<<20))
	return ihuyiResponseOK(string(body)), strings.TrimSpace(string(body))
}

// SendIhuyiTest 发送测试语音（固定播报文本）。
func (v *IhuyiVoice) SendIhuyiTest(phone string) (bool, string) {
	return v.SendIhuyiVoice(phone, "ISMServer 语音通道连通性测试")
}

// ihuyiResponseOK 判定亿口邑响应是否成功（code=1 或 code=2 表示受理成功）。
func ihuyiResponseOK(body string) bool {
	var out struct {
		Code int `json:"code"`
	}
	if err := json.Unmarshal([]byte(body), &out); err != nil {
		return strings.Contains(body, `"code":1`)
	}
	return out.Code == 1 || out.Code == 2
}
