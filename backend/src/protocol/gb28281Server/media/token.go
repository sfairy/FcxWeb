// Package media —— ISMServer 逆向还原（token.go）。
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
func SignPlayToken(streamID string, ttl time.Duration, key string) string {
	exp := time.Now().Add(ttl).Unix()
	mac := hmac.New(sha256.New, []byte(key))
	mac.Write([]byte(streamID + ":" + strconv.FormatInt(exp, 10)))
	return hex.EncodeToString(mac.Sum(nil)) + "." + strconv.FormatInt(exp, 10)
}

// VerifyPlayToken 校验 token 是否有效（签名+过期）。
func VerifyPlayToken(streamID, token string, key string) bool {
	i := strings.LastIndex(token, ".")
	if i < 0 {
		return false
	}
	exp, err := strconv.ParseInt(token[i+1:], 10, 64)
	if err != nil || time.Now().Unix() > exp {
		return false
	}
	mac := hmac.New(sha256.New, []byte(key))
	mac.Write([]byte(streamID + ":" + strconv.FormatInt(exp, 10)))
	expect := hex.EncodeToString(mac.Sum(nil))
	return hmac.Equal([]byte(token[:i]), []byte(expect))
}

// SignPlayURL 在 URL query 上追加 token 与过期时间。
func SignPlayURL(rawURL string, ttl time.Duration, key string) string {
	value, err := url.Parse(rawURL)
	if err != nil {
		return rawURL
	}
	id := strings.Trim(value.Path, "/")
	if i := strings.LastIndex(id, "/"); i >= 0 {
		id = id[i+1:]
	}
	value2 := value.Query()
	value2.Set("token", SignPlayToken(id, ttl, key))
	value.RawQuery = value2.Encode()
	return value.String()
}

// VerifyRequestToken 校验 HTTP 请求 URL 中的 token。
func VerifyRequestToken(rawURL, key string) bool {
	value, err := url.Parse(rawURL)
	if err != nil {
		return false
	}
	id := strings.Trim(value.Path, "/")
	if i := strings.LastIndex(id, "/"); i >= 0 {
		id = id[i+1:]
	}
	return VerifyPlayToken(id, value.Query().Get("token"), key)
}
