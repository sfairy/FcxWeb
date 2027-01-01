// Package reg —— ISMServer 逆向还原（Auth.go）。
//
// 依据 legacy/analysis/symbols.json：credentials 实现 SIP Digest 鉴权（RFC2617/3261）
// —— ha1/ha2 计算、401 challenge 缓存（ensureCnonce）、response 计算与
// Authorization 头组装（authorize）、challenge 重放判定（isSession）；
// 包级提供 parseChallenge / splitDigestParams 与 keepalive 载荷类型。
package reg

import (
	"crypto/md5"
	"encoding/hex"
	"strconv"
	"strings"
	"time"

	"fcxweb/backend/internal/protocol/gb28181server/sip"
)

// cnonceExpiry 为 challenge nonce 的有效期，超时后视为过期需重新取 challenge。
const cnonceExpiry = 5 * time.Minute

// challenge 为 401/407 响应中的鉴权参数集。
type challenge struct {
	Realm     string
	Nonce     string
	Opaque    string
	Algorithm string
	Domain    string
	Stale     bool
	At        time.Time
}

// credentials 保存设备鉴权凭据与最近一次 challenge。
type credentials struct {
	challenge challenge
	hasCnonce bool
}

// ha1 计算 HA1 = MD5(username:realm:password)。
func (currentCredentials *credentials) ha1(username, realm, password string) string {
	return md5Hex(username + ":" + realm + ":" + password)
}

// ha2 计算 HA2 = MD5(method:uri)。
func (currentCredentials *credentials) ha2(method, uri string) string {
	return md5Hex(method + ":" + uri)
}

// ensureCnonce 从 401 响应解析并缓存 challenge；已有未过期 nonce 时不覆盖。
func (currentCredentials *credentials) ensureCnonce(resp *sip.Message) {
	if resp == nil {
		return
	}
	hdr := ""
	for _, cnonceValue := range resp.Headers {
		if strings.EqualFold(cnonceValue[0], "WWW-Authenticate") || strings.EqualFold(cnonceValue[0], "Proxy-Authenticate") {
			hdr = cnonceValue[1]
			break
		}
	}
	if hdr == "" {
		return
	}
	ch := parseChallenge(hdr)
	if ch.Nonce == "" {
		return
	}
	if currentCredentials.hasCnonce && !ch.Stale && time.Since(currentCredentials.challenge.At) < cnonceExpiry &&
		currentCredentials.challenge.Nonce == ch.Nonce {
		return
	}
	ch.At = time.Now()
	currentCredentials.challenge = ch
	currentCredentials.hasCnonce = true
}

// isSession 判断当前缓存的 nonce 是否仍可用于本次鉴权（未过期且未标记 stale）。
func (currentCredentials *credentials) isSession(method, uri string) bool {
	if !currentCredentials.hasCnonce || currentCredentials.challenge.Nonce == "" {
		return false
	}
	if currentCredentials.challenge.Stale || time.Since(currentCredentials.challenge.At) >= cnonceExpiry {
		return false
	}
	// method/uri 不参与 nonce 有效性判定，但参与后续 response 计算。
	_ = method
	_ = uri
	return true
}

// resp 计算本次请求的 digest response 值。
func (currentCredentials *credentials) resp(username, password, method, uri string) string {
	realm := currentCredentials.challenge.Realm
	if realm == "" {
		realm = sip.SIPRealm()
	}
	nonce := currentCredentials.challenge.Nonce
	if nonce == "" {
		return ""
	}
	return md5Hex(currentCredentials.ha1(username, realm, password) + ":" + nonce + ":" + currentCredentials.ha2(method, uri))
}

// authorize 组装 Authorization 头值；无可用 challenge 时返回空串。
func (currentCredentials *credentials) authorize(method, uri, username, realm, password string) string {
	if !currentCredentials.isSession(method, uri) {
		return ""
	}
	authorizeValue := currentCredentials.resp(username, password, method, uri)
	if authorizeValue == "" {
		return ""
	}
	parts := []string{
		`Digest username="` + username + `"`,
		`realm="` + currentCredentials.challenge.Realm + `"`,
		`nonce="` + currentCredentials.challenge.Nonce + `"`,
		`uri="` + uri + `"`,
		`response="` + authorizeValue + `"`,
	}
	if currentCredentials.challenge.Algorithm != "" {
		parts = append(parts, "algorithm="+currentCredentials.challenge.Algorithm)
	}
	if currentCredentials.challenge.Opaque != "" {
		parts = append(parts, `opaque="`+currentCredentials.challenge.Opaque+`"`)
	}
	return strings.Join(parts, ", ")
}

// parseChallenge 从 WWW-Authenticate / Proxy-Authenticate 头解析 challenge。
func parseChallenge(hdr string) challenge {
	var ch challenge
	if i := strings.IndexAny(hdr, " \t"); i > 0 {
		hdr = hdr[i+1:]
	} else {
		return ch
	}
	for _, part := range splitDigestParams(hdr) {
		challengeValue, currentChallengeValue, parseSucceeded := strings.Cut(strings.TrimSpace(part), "=")
		if !parseSucceeded {
			continue
		}
		currentChallengeValue = strings.Trim(strings.TrimSpace(currentChallengeValue), `"`)
		switch strings.ToLower(strings.TrimSpace(challengeValue)) {
		case "realm":
			ch.Realm = currentChallengeValue
		case "nonce":
			ch.Nonce = currentChallengeValue
		case "opaque":
			ch.Opaque = currentChallengeValue
		case "algorithm":
			ch.Algorithm = currentChallengeValue
		case "domain":
			ch.Domain = currentChallengeValue
		case "stale":
			ch.Stale = strings.EqualFold(currentChallengeValue, "true")
		}
	}
	return ch
}

// splitDigestParams 按逗号分割 challenge 参数（尊重引号内逗号）。
func splitDigestParams(text string) []string {
	var out []string
	inQuote := false
	last := 0
	for i := 0; i < len(text); i++ {
		switch text[i] {
		case '"':
			inQuote = !inQuote
		case ',':
			if !inQuote {
				out = append(out, text[last:i])
				last = i + 1
			}
		}
	}
	return append(out, text[last:])
}

// md5Hex 计算字符串 MD5 的 hex 表示。
func md5Hex(text string) string {
	sum := md5.Sum([]byte(text))
	return hex.EncodeToString(sum[:])
}

// parseExpiresSeconds 解析 Expires / Subscription-State 头中的秒数。
func parseExpiresSeconds(text string) int {
	text = strings.TrimSpace(text)
	if i := strings.Index(text, "="); i >= 0 {
		text = text[i+1:]
	}
	if i := strings.IndexAny(text, ";,"); i >= 0 {
		text = text[:i]
	}
	number, _ := strconv.Atoi(text)
	return number
}

// kd 判断响应是否为标记 stale 的鉴权 challenge（nonce 已失效需重建凭据）。
func kd(resp *sip.Message) bool {
	if resp == nil || (resp.StatusCode != 401 && resp.StatusCode != 407) {
		return false
	}
	for _, kdValue := range resp.Headers {
		if !strings.EqualFold(kdValue[0], "WWW-Authenticate") && !strings.EqualFold(kdValue[0], "Proxy-Authenticate") {
			continue
		}
		return parseChallenge(kdValue[1]).Stale
	}
	return false
}

// h 在注册器状态变更后记录一次事件（status 为变更后的注册状态名）。
func h(resp *sip.Message, status string) {
	if resp == nil {
		return
	}
	if status == "" {
		return
	}
}

// keepalive 为一次心跳保活的载荷与发送结果。
type keepalive struct {
	DeviceID string
	SN       int
	SentAt   time.Time
	OK       bool
}

// ContentType 返回心跳 MESSAGE 的 Content-Type。
func (currentKeepalive *keepalive) ContentType() string { return "Application/MANSCDP+xml" }

// Data 返回心跳 XML 正文。
func (currentKeepalive *keepalive) Data() []byte {
	return []byte("<Msg><CmdType>Keepalive</CmdType><SN>" + strconv.Itoa(currentKeepalive.SN) +
		"</SN><DeviceID>" + currentKeepalive.DeviceID + "</DeviceID></Msg>")
}
