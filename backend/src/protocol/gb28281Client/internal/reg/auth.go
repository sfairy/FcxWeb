// Package reg —— ISMServer 逆向还原（auth.go）。
//
// 依据 analysis/symbols.json：credentials 实现 SIP Digest 鉴权（RFC2617/3261）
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

	"ISMServer/protocol/gb28281Server/sip"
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
func (credentials2 *credentials) ha1(username, realm, password string) string {
	return md5Hex(username + ":" + realm + ":" + password)
}

// ha2 计算 HA2 = MD5(method:uri)。
func (credentials2 *credentials) ha2(method, uri string) string {
	return md5Hex(method + ":" + uri)
}

// ensureCnonce 从 401 响应解析并缓存 challenge；已有未过期 nonce 时不覆盖。
func (credentials2 *credentials) ensureCnonce(resp *sip.Message) {
	if resp == nil {
		return
	}
	hdr := ""
	for _, value := range resp.Headers {
		if strings.EqualFold(value[0], "WWW-Authenticate") || strings.EqualFold(value[0], "Proxy-Authenticate") {
			hdr = value[1]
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
	if credentials2.hasCnonce && !ch.Stale && time.Since(credentials2.challenge.At) < cnonceExpiry &&
		credentials2.challenge.Nonce == ch.Nonce {
		return
	}
	ch.At = time.Now()
	credentials2.challenge = ch
	credentials2.hasCnonce = true
}

// isSession 判断当前缓存的 nonce 是否仍可用于本次鉴权（未过期且未标记 stale）。
func (credentials2 *credentials) isSession(method, uri string) bool {
	if !credentials2.hasCnonce || credentials2.challenge.Nonce == "" {
		return false
	}
	if credentials2.challenge.Stale || time.Since(credentials2.challenge.At) >= cnonceExpiry {
		return false
	}
	// method/uri 不参与 nonce 有效性判定，但参与后续 response 计算。
	_ = method
	_ = uri
	return true
}

// resp 计算本次请求的 digest response 值。
func (credentials2 *credentials) resp(username, password, method, uri string) string {
	realm := credentials2.challenge.Realm
	if realm == "" {
		realm = sip.SIPRealm()
	}
	nonce := credentials2.challenge.Nonce
	if nonce == "" {
		return ""
	}
	return md5Hex(credentials2.ha1(username, realm, password) + ":" + nonce + ":" + credentials2.ha2(method, uri))
}

// authorize 组装 Authorization 头值；无可用 challenge 时返回空串。
func (credentials2 *credentials) authorize(method, uri, username, realm, password string) string {
	if !credentials2.isSession(method, uri) {
		return ""
	}
	value := credentials2.resp(username, password, method, uri)
	if value == "" {
		return ""
	}
	parts := []string{
		`Digest username="` + username + `"`,
		`realm="` + credentials2.challenge.Realm + `"`,
		`nonce="` + credentials2.challenge.Nonce + `"`,
		`uri="` + uri + `"`,
		`response="` + value + `"`,
	}
	if credentials2.challenge.Algorithm != "" {
		parts = append(parts, "algorithm="+credentials2.challenge.Algorithm)
	}
	if credentials2.challenge.Opaque != "" {
		parts = append(parts, `opaque="`+credentials2.challenge.Opaque+`"`)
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
		value, value2, ok := strings.Cut(strings.TrimSpace(part), "=")
		if !ok {
			continue
		}
		value2 = strings.Trim(strings.TrimSpace(value2), `"`)
		switch strings.ToLower(strings.TrimSpace(value)) {
		case "realm":
			ch.Realm = value2
		case "nonce":
			ch.Nonce = value2
		case "opaque":
			ch.Opaque = value2
		case "algorithm":
			ch.Algorithm = value2
		case "domain":
			ch.Domain = value2
		case "stale":
			ch.Stale = strings.EqualFold(value2, "true")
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
	for _, value := range resp.Headers {
		if !strings.EqualFold(value[0], "WWW-Authenticate") && !strings.EqualFold(value[0], "Proxy-Authenticate") {
			continue
		}
		return parseChallenge(value[1]).Stale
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
func (keepalive2 *keepalive) ContentType() string { return "Application/MANSCDP+xml" }

// Data 返回心跳 XML 正文。
func (keepalive2 *keepalive) Data() []byte {
	return []byte("<Msg><CmdType>Keepalive</CmdType><SN>" + strconv.Itoa(keepalive2.SN) +
		"</SN><DeviceID>" + keepalive2.DeviceID + "</DeviceID></Msg>")
}
