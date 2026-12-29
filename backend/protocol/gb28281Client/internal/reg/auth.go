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
func (c *credentials) ha1(username, realm, password string) string {
	return md5Hex(username + ":" + realm + ":" + password)
}

// ha2 计算 HA2 = MD5(method:uri)。
func (c *credentials) ha2(method, uri string) string {
	return md5Hex(method + ":" + uri)
}

// ensureCnonce 从 401 响应解析并缓存 challenge；已有未过期 nonce 时不覆盖。
func (c *credentials) ensureCnonce(resp *sip.Message) {
	if resp == nil {
		return
	}
	hdr := ""
	for _, h := range resp.Headers {
		if strings.EqualFold(h[0], "WWW-Authenticate") || strings.EqualFold(h[0], "Proxy-Authenticate") {
			hdr = h[1]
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
	if c.hasCnonce && !ch.Stale && time.Since(c.challenge.At) < cnonceExpiry &&
		c.challenge.Nonce == ch.Nonce {
		return
	}
	ch.At = time.Now()
	c.challenge = ch
	c.hasCnonce = true
}

// isSession 判断当前缓存的 nonce 是否仍可用于本次鉴权（未过期且未标记 stale）。
func (c *credentials) isSession(method, uri string) bool {
	if !c.hasCnonce || c.challenge.Nonce == "" {
		return false
	}
	if c.challenge.Stale || time.Since(c.challenge.At) >= cnonceExpiry {
		return false
	}
	// method/uri 不参与 nonce 有效性判定，但参与后续 response 计算。
	_ = method
	_ = uri
	return true
}

// resp 计算本次请求的 digest response 值。
func (c *credentials) resp(username, password, method, uri string) string {
	realm := c.challenge.Realm
	if realm == "" {
		realm = sip.SIPRealm()
	}
	nonce := c.challenge.Nonce
	if nonce == "" {
		return ""
	}
	return md5Hex(c.ha1(username, realm, password) + ":" + nonce + ":" + c.ha2(method, uri))
}

// authorize 组装 Authorization 头值；无可用 challenge 时返回空串。
func (c *credentials) authorize(method, uri, username, realm, password string) string {
	if !c.isSession(method, uri) {
		return ""
	}
	r := c.resp(username, password, method, uri)
	if r == "" {
		return ""
	}
	parts := []string{
		`Digest username="` + username + `"`,
		`realm="` + c.challenge.Realm + `"`,
		`nonce="` + c.challenge.Nonce + `"`,
		`uri="` + uri + `"`,
		`response="` + r + `"`,
	}
	if c.challenge.Algorithm != "" {
		parts = append(parts, "algorithm="+c.challenge.Algorithm)
	}
	if c.challenge.Opaque != "" {
		parts = append(parts, `opaque="`+c.challenge.Opaque+`"`)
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
		k, v, ok := strings.Cut(strings.TrimSpace(part), "=")
		if !ok {
			continue
		}
		v = strings.Trim(strings.TrimSpace(v), `"`)
		switch strings.ToLower(strings.TrimSpace(k)) {
		case "realm":
			ch.Realm = v
		case "nonce":
			ch.Nonce = v
		case "opaque":
			ch.Opaque = v
		case "algorithm":
			ch.Algorithm = v
		case "domain":
			ch.Domain = v
		case "stale":
			ch.Stale = strings.EqualFold(v, "true")
		}
	}
	return ch
}

// splitDigestParams 按逗号分割 challenge 参数（尊重引号内逗号）。
func splitDigestParams(s string) []string {
	var out []string
	inQuote := false
	last := 0
	for i := 0; i < len(s); i++ {
		switch s[i] {
		case '"':
			inQuote = !inQuote
		case ',':
			if !inQuote {
				out = append(out, s[last:i])
				last = i + 1
			}
		}
	}
	return append(out, s[last:])
}

// md5Hex 计算字符串 MD5 的 hex 表示。
func md5Hex(s string) string {
	sum := md5.Sum([]byte(s))
	return hex.EncodeToString(sum[:])
}

// parseExpiresSeconds 解析 Expires / Subscription-State 头中的秒数。
func parseExpiresSeconds(s string) int {
	s = strings.TrimSpace(s)
	if i := strings.Index(s, "="); i >= 0 {
		s = s[i+1:]
	}
	if i := strings.IndexAny(s, ";,"); i >= 0 {
		s = s[:i]
	}
	n, _ := strconv.Atoi(s)
	return n
}

// kd 判断响应是否为标记 stale 的鉴权 challenge（nonce 已失效需重建凭据）。
func kd(resp *sip.Message) bool {
	if resp == nil || (resp.StatusCode != 401 && resp.StatusCode != 407) {
		return false
	}
	for _, h := range resp.Headers {
		if !strings.EqualFold(h[0], "WWW-Authenticate") && !strings.EqualFold(h[0], "Proxy-Authenticate") {
			continue
		}
		return parseChallenge(h[1]).Stale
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
func (k *keepalive) ContentType() string { return "Application/MANSCDP+xml" }

// Data 返回心跳 XML 正文。
func (k *keepalive) Data() []byte {
	return []byte("<Msg><CmdType>Keepalive</CmdType><SN>" + strconv.Itoa(k.SN) +
		"</SN><DeviceID>" + k.DeviceID + "</DeviceID></Msg>")
}
