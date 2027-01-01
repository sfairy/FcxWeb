// Package media —— ISMServer 逆向还原（Token.go）。
//
// 播放 URL token：HMAC-SHA256(streamID+expiry, key) 生成防篡改签名，
// 校验时同时验证签名与过期时间。
package media

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"net/url"
	"strconv"
	"strings"
	"time"
)

// SignPlayToken 为 streamID 生成有效期 ttl 的 token（hex HMAC-SHA256），
// 过期时间直接编码于签名输入中。
func SignPlayToken(streamID string, ttl time.Duration, lookupKey string) string {
	exp := time.Now().Add(ttl).Unix()
	mac := hmac.New(sha256.New, []byte(lookupKey))
	mac.Write([]byte(streamID + ":" + strconv.FormatInt(exp, 10)))
	return hex.EncodeToString(mac.Sum(nil)) + "." + strconv.FormatInt(exp, 10)
}

// VerifyPlayToken 校验 token 是否有效（签名+过期）。
func VerifyPlayToken(streamID, token string, lookupKey string) bool {
	i := strings.LastIndex(token, ".")
	if i < 0 {
		return false
	}
	exp, err := strconv.ParseInt(token[i+1:], 10, 64)
	if err != nil || time.Now().Unix() > exp {
		return false
	}
	mac := hmac.New(sha256.New, []byte(lookupKey))
	mac.Write([]byte(streamID + ":" + strconv.FormatInt(exp, 10)))
	expect := hex.EncodeToString(mac.Sum(nil))
	return hmac.Equal([]byte(token[:i]), []byte(expect))
}

// SignPlayURL 在 URL query 上追加 token 与过期时间。
func SignPlayURL(rawURL string, ttl time.Duration, lookupKey string) string {
	urlValue, err := url.Parse(rawURL)
	if err != nil {
		return rawURL
	}
	urlID := strings.Trim(urlValue.Path, "/")
	if i := strings.LastIndex(urlID, "/"); i >= 0 {
		urlID = urlID[i+1:]
	}
	currentUrlValue := urlValue.Query()
	currentUrlValue.Set("token", SignPlayToken(urlID, ttl, lookupKey))
	urlValue.RawQuery = currentUrlValue.Encode()
	return urlValue.String()
}

// VerifyRequestToken 校验 HTTP 请求 URL 中的 token。
func VerifyRequestToken(rawURL, lookupKey string) bool {
	tokenValue, err := url.Parse(rawURL)
	if err != nil {
		return false
	}
	tokenID := strings.Trim(tokenValue.Path, "/")
	if i := strings.LastIndex(tokenID, "/"); i >= 0 {
		tokenID = tokenID[i+1:]
	}
	return VerifyPlayToken(tokenID, tokenValue.Query().Get("token"), lookupKey)
}
