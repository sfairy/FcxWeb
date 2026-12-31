// Package sip —— ISMServer 逆向还原（Digest.go）。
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
	var digestParams2Value digestParams
	for _, part := range splitDigest(header) {
		paramsValue, currentParamsValue, parseSucceeded := strings.Cut(strings.TrimSpace(part), "=")
		if !parseSucceeded {
			continue
		}
		currentParamsValue = strings.Trim(strings.TrimSpace(currentParamsValue), `"`)
		switch strings.ToLower(strings.TrimSpace(paramsValue)) {
		case "username":
			digestParams2Value.Username = currentParamsValue
		case "realm":
			digestParams2Value.Realm = currentParamsValue
		case "nonce":
			digestParams2Value.Nonce = currentParamsValue
		case "opaque":
			digestParams2Value.Opaque = currentParamsValue
		case "algorithm":
			digestParams2Value.Algorithm = currentParamsValue
		case "uri":
			digestParams2Value.URI = currentParamsValue
		case "response":
			digestParams2Value.Response = currentParamsValue
		}
	}
	return digestParams2Value
}

// splitDigest 按逗号分割但尊重引号内的逗号。
func splitDigest(text string) []string {
	var out []string
	depth := 0
	last := 0
	for i := 0; i < len(text); i++ {
		switch text[i] {
		case '"':
			depth ^= 1
		case ',':
			if depth == 0 {
				out = append(out, text[last:i])
				last = i + 1
			}
		}
	}
	return append(out, text[last:])
}

// md5Hex 计算 MD5 hex。
func md5Hex(text string) string {
	sum := md5.Sum([]byte(text))
	return hex.EncodeToString(sum[:])
}

// SetSIPRealm 设置本域 realm（供服务端签发 challenge）。
func SetSIPRealm(text string) { sipRealm = text }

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
	ha := md5Hex(username + ":" + realm + ":" + password)
	currentHa := md5Hex(method + ":" + uri)
	return md5Hex(ha + ":" + nonce + ":" + currentHa)
}

// ApplyReceived 应用 RFC3581 rport/received：将请求的发送目标修正为实际源地址。
// 若 Via 无 received 且 via host 与 remote 不同，则补 received 参数并返回 true。
func ApplyReceived(message *Message, remote string) bool {
	if message == nil || remote == "" {
		return false
	}
	if GetViaParam(message.header("Via"), "received") != "" {
		return false
	}
	host := message.ViaHost()
	if host == "" || sameHost(host, remote) {
		return false
	}
	via := message.header("Via")
	newVia := SetViaParam(via, "received", hostOf(remote))
	for i := range message.Headers {
		if strings.EqualFold(message.Headers[i][0], "Via") {
			message.Headers[i][1] = newVia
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
func SetAddrTag(message *Message, tag string) {
	SetXHeader(message, "X-Addr-Tag", tag)
}

// VerifyDigestEx 扩展 digest 校验：附带期望密码表与允许的 method/uri 覆盖。
func VerifyDigestEx(header, method, uri, password string) bool {
	exValue := ParseDigestParams(header)
	if exValue.Username == "" || exValue.Nonce == "" || exValue.Response == "" {
		return false
	}
	expect := digestResponse(exValue.Username, exValue.Realm, password, exValue.Nonce, uri, method)
	return strings.EqualFold(expect, exValue.Response)
}

// CheckIPAllow 校验来源 IP 是否在允许列表（空列表表示全部允许）。
func CheckIPAllow(ip string, allow []string) bool {
	if len(allow) == 0 {
		return true
	}
	for _, allowValue := range allow {
		if allowValue == ip || allowValue == "*" {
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
	replayGuard := &ReplayGuard{
		nonces:    map[string]time.Time{},
		tokens:    map[string]time.Time{},
		window:    window,
		lastPrune: time.Now(),
	}
	return replayGuard
}

// Accept 校验请求：nonce 未过期且 token 未见过则接受并登记。
func (replayGuard *ReplayGuard) Accept(nonce, token string) bool {
	replayGuard.mu.Lock()
	defer replayGuard.mu.Unlock()
	replayGuard.pruneLocked()
	now := time.Now()
	if exp, ok := replayGuard.nonces[nonce]; ok && now.After(exp) {
		return false
	}
	replayGuard.nonces[nonce] = now.Add(replayGuard.window)
	if _, dup := replayGuard.tokens[token]; dup {
		return false
	}
	replayGuard.tokens[token] = now.Add(replayGuard.window)
	return true
}

// ResetNonce 清除指定 nonce 记录。
func (replayGuard *ReplayGuard) ResetNonce(nonce string) {
	replayGuard.mu.Lock()
	delete(replayGuard.nonces, nonce)
	replayGuard.mu.Unlock()
}

// ContainsToken 检查 token 是否已登记。
func (replayGuard *ReplayGuard) ContainsToken(token string) bool {
	replayGuard.mu.Lock()
	defer replayGuard.mu.Unlock()
	_, ok := replayGuard.tokens[token]
	return ok
}

// pruneLocked 清理过期记录（调用方持锁）。
func (replayGuard *ReplayGuard) pruneLocked() {
	now := time.Now()
	if now.Sub(replayGuard.lastPrune) < replayGuard.window {
		return
	}
	replayGuard.lastPrune = now
	for lockedKey, exp := range replayGuard.nonces {
		if now.After(exp) {
			delete(replayGuard.nonces, lockedKey)
		}
	}
	for currentLockedKey, exp := range replayGuard.tokens {
		if now.After(exp) {
			delete(replayGuard.tokens, currentLockedKey)
		}
	}
}
