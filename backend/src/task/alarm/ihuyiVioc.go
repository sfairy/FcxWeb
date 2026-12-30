package alarm

import (
	"io"
	"net/http"
	"net/url"
	"strings"
	"time"
)

// SendIhuyiTest 发送测试语音（固定播报文本）。
func (ihuyiVoice *IhuyiVoice) SendIhuyiTest(phone string) (bool, string) {
	return ihuyiVoice.SendIhuyiVoice(phone, "ISMServer 语音通道连通性测试")
}

// SendIhuyiVoice 发送亿口邑语音通知。
// account/apikey 为空时从配置读取；content 为播报文本。
// 返回是否成功与提示。
func (ihuyiVoice *IhuyiVoice) SendIhuyiVoice(phone, content string) (bool, string) {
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

	client := ihuyiVoice.createClient(10 * time.Second)
	resp, err := client.PostForm(ihuyiVoiceEndpoint, form)
	if err != nil {
		return false, err.Error()
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(io.LimitReader(resp.Body, 1<<20))
	return ihuyiResponseOK(string(body)), strings.TrimSpace(string(body))
}

// createClient 构造亿口邑语音 HTTP 客户端（超时 <=0 时使用默认 10s）。
func (ihuyiVoice *IhuyiVoice) createClient(timeout time.Duration) *http.Client {
	if timeout <= 0 {
		timeout = 10 * time.Second
	}
	return &http.Client{Timeout: timeout}
}
