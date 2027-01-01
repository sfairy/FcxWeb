// Package alarm —— ISMServer 逆向还原（AliyunSms.go 补充：阿里云短信发送）。
// 阿里云短信按官方签名规则做 HMAC-SHA1 签名（此处仅使用标准库 crypto/hmac + sha1）。
package alarm

import (
	"crypto/hmac"
	"crypto/sha1"
	"encoding/base64"
	"encoding/json"
	"io"
	"net/http"
	"net/url"
	"sort"
	"strconv"
	"strings"
	"time"
)

// aliyunSmsEndpoint 阿里云短信 API 地址
const aliyunSmsEndpoint = "https://dysmsapi.aliyuncs.com/"

// aliyunSmsConfig 阿里云短信凭据（从配置文件读取）。
type aliyunSmsConfig struct {
	// AccessKeyID 访问密钥 ID
	AccessKeyID string
	// AccessKeySecret 访问密钥
	AccessKeySecret string
	// SignName 短信签名
	SignName string
	// TemplateCode 模板 CODE
	TemplateCode string
	// RegionID 地域
	RegionID string
}

// loadAliyunSmsConfig 从应用配置读取阿里云短信凭据。
func loadAliyunSmsConfig() aliyunSmsConfig {
	return aliyunSmsConfig{
		AccessKeyID:     configString("sms_aliyun_access_key_id", ""),
		AccessKeySecret: configString("sms_aliyun_access_key_secret", ""),
		SignName:        configString("sms_aliyun_sign_name", ""),
		TemplateCode:    configString("sms_aliyun_template_code", ""),
		RegionID:        configString("sms_aliyun_region", "cn-hangzhou"),
	}
}

// createClient 构造 HTTP 客户端（带超时）。
func (aliyunSms *AliyunSms) createClient(timeout time.Duration) *http.Client {
	if timeout <= 0 {
		timeout = 10 * time.Second
	}
	return &http.Client{Timeout: timeout}
}

// SendAliyunSms 发送阿里云短信。phones 为逗号分隔号码，params 为模板变量。
// 返回是否成功与错误信息。
func (aliyunSms *AliyunSms) SendAliyunSms(phones string, content string, requestParams map[string]string) (bool, string) {
	cfg := loadAliyunSmsConfig()
	if cfg.AccessKeyID == "" || cfg.AccessKeySecret == "" {
		return false, "阿里云短信未配置访问凭据"
	}
	template, err := json.Marshal(mergeTemplateParams(requestParams, content))
	if err != nil {
		return false, err.Error()
	}
	values := url.Values{}
	values.Set("AccessKeyId", cfg.AccessKeyID)
	values.Set("Action", "SendSms")
	values.Set("Format", "JSON")
	values.Set("RegionId", cfg.RegionID)
	values.Set("PhoneNumbers", phones)
	values.Set("SignName", cfg.SignName)
	values.Set("TemplateCode", cfg.TemplateCode)
	values.Set("TemplateParam", string(template))
	values.Set("SignatureMethod", "HMAC-SHA1")
	values.Set("SignatureNonce", strconv.FormatInt(time.Now().UnixNano(), 10))
	values.Set("SignatureVersion", "1.0")
	values.Set("Timestamp", time.Now().UTC().Format("2006-01-02T15:04:05Z"))
	values.Set("Version", "2017-05-25")
	values.Set("Signature", aliyunSignature("POST", values, cfg.AccessKeySecret))

	resp, err := aliyunSms.createClient(0).PostForm(aliyunSmsEndpoint, values)
	if err != nil {
		return false, err.Error()
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(io.LimitReader(resp.Body, 1<<20))
	var out struct {
		Code    string `json:"Code"`
		Message string `json:"Message"`
	}
	if err := json.Unmarshal(body, &out); err != nil {
		return false, string(body)
	}
	if out.Code != "OK" {
		return false, out.Message
	}
	return true, ""
}

// SendAliyunSmsTest 发送测试短信（使用固定测试模板变量）。
func (aliyunSms *AliyunSms) SendAliyunSmsTest(phone string) (bool, string) {
	if strings.TrimSpace(phone) == "" {
		return false, "测试号码为空"
	}
	return aliyunSms.SendAliyunSms(phone, "测试短信", map[string]string{"content": "ISMServer 短信通道连通性测试"})
}

// mergeTemplateParams 合并模板变量与正文，保证 JSON 可序列化。
func mergeTemplateParams(requestParams map[string]string, content string) map[string]string {
	out := make(map[string]string, len(requestParams)+1)
	for paramsKey, paramsValue := range requestParams {
		out[paramsKey] = paramsValue
	}
	if _, ok := out["content"]; !ok && content != "" {
		out["content"] = content
	}
	return out
}

// aliyunSignature 计算阿里云 API 签名（HMAC-SHA1 + Base64）。
func aliyunSignature(method string, values url.Values, secret string) string {
	keys := make([]string, 0, len(values))
	for signatureKey := range values {
		keys = append(keys, signatureKey)
	}
	sort.Strings(keys)

	var canon strings.Builder
	for i, signatureValue := range keys {
		if i > 0 {
			canon.WriteByte('&')
		}
		canon.WriteString(aliyunPercentEncode(signatureValue))
		canon.WriteByte('=')
		canon.WriteString(aliyunPercentEncode(values.Get(signatureValue)))
	}
	stringToSign := strings.ToUpper(method) + "&" + aliyunPercentEncode("/") + "&" + aliyunPercentEncode(canon.String())

	mac := hmac.New(sha1.New, []byte(secret+"&"))
	mac.Write([]byte(stringToSign))
	return base64.StdEncoding.EncodeToString(mac.Sum(nil))
}

// aliyunPercentEncode 阿里云规范化的百分号编码（RFC3986）。
func aliyunPercentEncode(text string) string {
	percentValue := url.QueryEscape(text)
	percentValue = strings.ReplaceAll(percentValue, "+", "%20")
	percentValue = strings.ReplaceAll(percentValue, "*", "%2A")
	percentValue = strings.ReplaceAll(percentValue, "%7E", "~")
	return percentValue
}
