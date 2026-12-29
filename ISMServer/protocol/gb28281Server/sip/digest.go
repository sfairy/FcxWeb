// Package sip —— ISMServer 逆向还原（digest.go）。
//
// SIP Digest 鉴权（RFC2617/3261）：401 challenge 参数解析、response 计算与
// 校验、重放防护（nonce 缓存 + token 包含检测）、 realms 配置。
package sip

import (
	"crypto/md5"
	"encoding/hex"
	"strings"
	"sync"
	"time"
)

// digestParams digest challenge 参数集。
type digestParams struct {
	Username  string
	Realm     string
	Nonce     string
	Opaque    string
	Algorithm string
	URI       string
	Response  string
}

// ParseDigestParams 解析 Authorization/Proxy-Authorization 头中的 digest 参数。
func ParseDigestParams(header string) digestParams {
	var p digestParams
	for _, part := range splitDigest(header) {
		k, v, ok := strings.Cut(strings.TrimSpace(part), "=")
		if !ok {
			continue
		}
		v = strings.Trim(strings.TrimSpace(v), `"`)
		switch strings.ToLower(strings.TrimSpace(k)) {
		case "username":
			p.Username = v
		case "realm":
			p.Realm = v
		case "nonce":
			p.Nonce = v
		case "opaque":
			p.Opaque = v
		case "algorithm":
			p.Algorithm = v
		case "uri":
			p.URI = v
		case "response":
			p.Response = v
		}
	}
	return p
}

// splitDigest 按逗号分割但尊重引号内的逗号。
func splitDigest(s string) []string {
	var out []string
	depth := 0
	last := 0
	for i := 0; i < len(s); i++ {
		switch s[i] {
		case '"':
			depth ^= 1
		case ',':
			if depth == 0 {
				out = append(out, s[last:i])
				last = i + 1
			}
		}
	}
	return append(out, s[last:])
}

// md5Hex 计算 MD5 hex。
func md5Hex(s string) string {
	sum := md5.Sum([]byte(s))
	return hex.EncodeToString(sum[:])
}

// SetSIPRealm 设置本域 realm（供服务端签发 challenge）。
func SetSIPRealm(r string) { sipRealm = r }

var (
	realmMu  sync.RWMutex
	sipRealm = "ism.local"
)

// SIPRealm 返回当前 realm。
func SIPRealm() string {
	realmMu.RLock()
	defer realmMu.RUnlock()
	return sipRealm
}

// digestResponse 计算 RFC2617 response = MD5(HA1:nonce:HA2)。
func digestResponse(username, realm, password, nonce, uri, method string) string {
	ha1 := md5Hex(username + ":" + realm + ":" + password)
	ha2 := md5Hex(method + ":" + uri)
	return md5Hex(ha1 + ":" + nonce + ":" + ha2)
}

// ApplyReceived 应用 RFC3581 rport/received：将请求的发送目标修正为实际源地址。
// 若 Via 无 received 且 via host 与 remote 不同，则补 received 参数并返回 true。
func ApplyReceived(m *Message, remote string) bool {
	if m == nil || remote == "" {
		return false
	}
	if GetViaParam(m.header("Via"), "received") != "" {
		return false
	}
	host := m.ViaHost()
	if host == "" || sameHost(host, remote) {
		return false
	}
	via := m.header("Via")
	newVia := SetViaParam(via, "received", hostOf(remote))
	for i := range m.Headers {
		if strings.EqualFold(m.Headers[i][0], "Via") {
			m.Headers[i][1] = newVia
			break
		}
	}
	return true
}

// CacheKey 计算响应缓存 key（branch + CSeq），用于重传匹配。
func CacheKey(branch string, cseq int) string {
	return branch + ":" + itoa(cseq)
}

// SetAddrTag 设置地址关联标签（事务与 NAT 映射绑定的外部索引）。
func SetAddrTag(m *Message, tag string) {
	SetXHeader(m, "X-Addr-Tag", tag)
}

// VerifyDigestEx 扩展 digest 校验：附带期望密码表与允许的 method/uri 覆盖。
func VerifyDigestEx(header, method, uri, password string) bool {
	p := ParseDigestParams(header)
	if p.Username == "" || p.Nonce == "" || p.Response == "" {
		return false
	}
	expect := digestResponse(p.Username, p.Realm, password, p.Nonce, uri, method)
	return strings.EqualFold(expect, p.Response)
}

// CheckIPAllow 校验来源 IP 是否在允许列表（空列表表示全部允许）。
func CheckIPAllow(ip string, allow []string) bool {
	if len(allow) == 0 {
		return true
	}
	for _, a := range allow {
		if a == ip || a == "*" {
			return true
		}
	}
	return false
}

// ProbeOutboundIP 通过 UDP Dial 探测本机对外 IP（不实际发包）。
func ProbeOutboundIP() string {
	return probeOutbound()
}

// ReplayGuard 重放防护：nonce 使用窗口 + Call-ID/token 去重。
type ReplayGuard struct {
	mu        sync.Mutex
	nonces    map[string]time.Time
	tokens    map[string]time.Time
	window    time.Duration
	lastPrune time.Time
}

// NewReplayGuard 创建防护器，window 为 token 保留窗口。
func NewReplayGuard(window time.Duration) *ReplayGuard {
	g := &ReplayGuard{
		nonces:    map[string]time.Time{},
		tokens:    map[string]time.Time{},
		window:    window,
		lastPrune: time.Now(),
	}
	return g
}

// Accept 校验请求：nonce 未过期且 token 未见过则接受并登记。
func (g *ReplayGuard) Accept(nonce, token string) bool {
	g.mu.Lock()
	defer g.mu.Unlock()
	g.pruneLocked()
	now := time.Now()
	if exp, ok := g.nonces[nonce]; ok && now.After(exp) {
		return false
	}
	g.nonces[nonce] = now.Add(g.window)
	if _, dup := g.tokens[token]; dup {
		return false
	}
	g.tokens[token] = now.Add(g.window)
	return true
}

// ResetNonce 清除指定 nonce 记录。
func (g *ReplayGuard) ResetNonce(nonce string) {
	g.mu.Lock()
	delete(g.nonces, nonce)
	g.mu.Unlock()
}

// ContainsToken 检查 token 是否已登记。
func (g *ReplayGuard) ContainsToken(token string) bool {
	g.mu.Lock()
	defer g.mu.Unlock()
	_, ok := g.tokens[token]
	return ok
}

// pruneLocked 清理过期记录（调用方持锁）。
func (g *ReplayGuard) pruneLocked() {
	now := time.Now()
	if now.Sub(g.lastPrune) < g.window {
		return
	}
	g.lastPrune = now
	for k, exp := range g.nonces {
		if now.After(exp) {
			delete(g.nonces, k)
		}
	}
	for k, exp := range g.tokens {
		if now.After(exp) {
			delete(g.tokens, k)
		}
	}
}
