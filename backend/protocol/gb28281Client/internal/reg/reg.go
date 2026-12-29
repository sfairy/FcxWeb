// Package reg —— ISMServer 逆向还原（reg.go）。
//
// 依据 analysis/symbols.json：Registar 为 GB28181 客户端注册器，负责
// REGISTER 发送（newRegMsg / newAuthRegMsg / newUnRegMsg）、心跳保活（newKeepaliveMsg
// / keepAliveLeg）、401 Challenge 处理（handleRegResp）与运行循环（Run/Status/
// RequestClose/Done/HandleResponse）。
//
// GB/T 28181-2016 注册流程：
//
//	REGISTER(Expires) → 401 Unauthorized(WWW-Authenticate)
//	  → REGISTER + Authorization(digest response) → 200 OK
//	注册有效期到 3/4 时刷新；REGISTER Expires=0 为注销。
package reg

import (
	"context"
	"net"
	"strconv"
	"strings"
	"sync"
	"time"

	"ISMServer/protocol/gb28281Server/sip"
)

// 注册相关常量。
const (
	defaultExpires = 3600             // 默认注册有效期（秒）
	refreshRatio   = 3                // 有效期 3/4 时刷新
	minRegisterGap = 5 * time.Second  // 两次 REGISTER 最小间隔
	keepAliveGap   = 60 * time.Second // 心跳（keepalive MESSAGE）间隔
	regRetransGap  = 5 * time.Second  // REGISTER 重传间隔
)

// 注册状态。
const (
	regStateIdle = iota
	regStateRegistering
	regStateAuthorized
	regStateRegistered
	regStateFailed
	regStateClosed
)

// Registar 为一台设备的注册器。
type Registar struct {
	mu sync.Mutex

	DeviceID   string // 设备国标号
	ServerID   string // 平台国标号
	Domain     string // SIP 域
	Password   string // 鉴权密码
	LocalIP    string // 本地信令地址 host:port
	ServerAddr string // 平台地址 host:port
	Expires    int    // 注册有效期（秒）

	transport    *sip.Transport
	state        int
	registeredAt time.Time
	nextRefresh  time.Time
	cseq         int
	callID       string
	tag          string
	creds        credentials
	keepalive    keepalive

	done     chan struct{}
	doneOnce sync.Once
	closeReq chan struct{}
}

// NewRegistar 创建注册器。
func NewRegistar() *Registar {
	return &Registar{
		Domain:   sip.SIPRealm(),
		Expires:  defaultExpires,
		done:     make(chan struct{}),
		closeReq: make(chan struct{}),
		state:    regStateIdle,
	}
}

// Configure 设置注册参数与传输层，返回本地信令地址。
func (r *Registar) Configure(deviceID, serverID, password, localIP, serverAddr string, t *sip.Transport) {
	r.mu.Lock()
	defer r.mu.Unlock()
	r.DeviceID = deviceID
	r.ServerID = serverID
	r.Password = password
	r.LocalIP = localIP
	r.ServerAddr = serverAddr
	r.transport = t
	if r.Expires <= 0 {
		r.Expires = defaultExpires
	}
	if r.Domain == "" {
		r.Domain = sip.SIPRealm()
	}
}

// Status 返回当前注册状态（字符串形式）。
func (r *Registar) Status() string {
	r.mu.Lock()
	defer r.mu.Unlock()
	switch r.state {
	case regStateRegistering:
		return "Registering"
	case regStateAuthorized:
		return "Authorized"
	case regStateRegistered:
		return "Registered"
	case regStateFailed:
		return "Failed"
	case regStateClosed:
		return "Closed"
	default:
		return "Idle"
	}
}

// Registered 返回是否已注册成功。
func (r *Registar) Registered() bool { return r.Status() == "Registered" }

// Done 返回注册器结束信号通道。
func (r *Registar) Done() <-chan struct{} { return r.done }

// RequestClose 请求终止注册并发送 REGISTER Expires=0 注销。
func (r *Registar) RequestClose() {
	r.doneOnce.Do(func() {
		close(r.closeReq)
	})
}

// Run 启动注册循环：首次注册 → 401 鉴权重发 → 有效期刷新 → 心跳保活。
func (r *Registar) Run(ctx context.Context) {
	defer func() {
		r.mu.Lock()
		r.state = regStateClosed
		r.mu.Unlock()
		r.doneOnce.Do(func() { close(r.done) })
	}()

	regTimer := time.NewTicker(r.refreshInterval())
	defer regTimer.Stop()
	kaTimer := time.NewTicker(keepAliveGap)
	defer kaTimer.Stop()

	// 首次注册（可能触发 401，由 handleRegResp 续做鉴权重发）。
	r.sendRegister(ctx, false)

	for {
		select {
		case <-ctx.Done():
			return
		case <-r.closeReq:
			r.sendUnRegister(ctx)
			return
		case <-regTimer.C:
			if !r.inhibitRegister() {
				r.sendRegister(ctx, true)
			}
		case <-kaTimer.C:
			if r.Registered() {
				r.sendKeepalive(ctx)
			}
		}
	}
}

// refreshInterval 返回注册刷新间隔（有效期的 3/4）。
func (r *Registar) refreshInterval() time.Duration {
	r.mu.Lock()
	e := r.Expires
	r.mu.Unlock()
	if e <= 0 {
		e = defaultExpires
	}
	d := time.Duration(e/refreshRatio) * time.Second
	if d < minRegisterGap {
		d = minRegisterGap
	}
	return d
}

// inhibitRegister 判断是否处于两次注册的最小间隔内。
func (r *Registar) inhibitRegister() bool {
	r.mu.Lock()
	defer r.mu.Unlock()
	if r.state == regStateRegistering {
		return time.Since(r.registeredAt) < regRetransGap
	}
	return false
}

// HandleResponse 处理平台侧响应，交给 handleRegResp 推进鉴权状态机。
func (r *Registar) HandleResponse(resp *sip.Message) {
	r.handleRegResp(resp)
}

// sendRegister 发送 REGISTER；auth 为 true 时携带 Authorization 头。
func (r *Registar) sendRegister(ctx context.Context, auth bool) {
	r.mu.Lock()
	r.state = regStateRegistering
	r.registeredAt = time.Now()
	r.cseq++
	if r.callID == "" {
		r.callID = sip.NewNonce()
		r.tag = sip.NewNonce()
	}
	cseq := r.cseq
	var req *sip.Message
	if auth {
		req = r.newAuthRegMsg(cseq)
	} else {
		req = r.newRegMsg(cseq)
	}
	r.mu.Unlock()
	r.transmit(ctx, req)
}

// sendUnRegister 发送 REGISTER Expires=0 注销当前注册。
func (r *Registar) sendUnRegister(ctx context.Context) {
	r.mu.Lock()
	r.cseq++
	cseq := r.cseq
	req := r.newUnRegMsg(cseq)
	r.mu.Unlock()
	r.transmit(ctx, req)
}

// sendKeepalive 发送 keepalive MESSAGE 保活。
func (r *Registar) sendKeepalive(ctx context.Context) {
	r.mu.Lock()
	r.cseq++
	cseq := r.cseq
	msg := r.newKeepaliveMsg(cseq)
	r.mu.Unlock()
	r.transmit(ctx, msg)
}

// transmit 通过传输层发出请求；无传输层时静默丢弃。
func (r *Registar) transmit(ctx context.Context, m *sip.Message) {
	r.mu.Lock()
	t := r.transport
	r.mu.Unlock()
	if t == nil {
		return
	}
	_ = t.Send(ctx, m)
}

// registerURI 返回本注册器的 REGISTER Request-URI。
func (r *Registar) registerURI() string { return "sip:" + r.DeviceID + "@" + r.serverHost() }

// buildRegMsg 组装 REGISTER 公共头域（Via/From/To/Call-ID/CSeq/Max-Forwards/Expires）。
func (r *Registar) buildRegMsg(cseq int, expires int) [][2]string {
	return [][2]string{
		{"Via", "SIP/2.0/UDP " + r.viaHost() + ";branch=z9hG4bK" + sip.NewNonce() + ";rport"},
		{"From", "<sip:" + r.DeviceID + "@" + r.Domain + ">;tag=" + r.tag},
		{"To", "<sip:" + r.DeviceID + "@" + r.Domain + ">"},
		{"Call-ID", r.callID},
		{"CSeq", strconv.Itoa(cseq) + " REGISTER"},
		{"Max-Forwards", "70"},
		{"Expires", strconv.Itoa(expires)},
	}
}

// newRegMsg 构造首次 REGISTER 请求（不带 Authorization）。
func (r *Registar) newRegMsg(cseq int) *sip.Message {
	headers := r.buildRegMsg(cseq, r.Expires)
	return sip.BuildRequest("REGISTER", r.registerURI(), headers, nil)
}

// newAuthRegMsg 构造带 Authorization 头的 REGISTER（响应 401 后重发）。
func (r *Registar) newAuthRegMsg(cseq int) *sip.Message {
	target := r.registerURI()
	headers := r.buildRegMsg(cseq, r.Expires)
	r.mu.Lock()
	cred := r.creds
	r.mu.Unlock()
	if hdr := cred.authorize("REGISTER", target, r.DeviceID, r.ServerID, r.Password); hdr != "" {
		headers = append(headers, [2]string{"Authorization", hdr})
	}
	return sip.BuildRequest("REGISTER", target, headers, nil)
}

// newUnRegMsg 构造注销用 REGISTER（Expires=0，带鉴权）。
func (r *Registar) newUnRegMsg(cseq int) *sip.Message {
	target := r.registerURI()
	headers := r.buildRegMsg(cseq, 0)
	r.mu.Lock()
	cred := r.creds
	r.mu.Unlock()
	if hdr := cred.authorize("REGISTER", target, r.DeviceID, r.ServerID, r.Password); hdr != "" {
		headers = append(headers, [2]string{"Authorization", hdr})
	}
	return sip.BuildRequest("REGISTER", target, headers, nil)
}

// newKeepaliveMsg 构造 GB28181 keepalive MESSAGE（XML 正文）。
func (r *Registar) newKeepaliveMsg(cseq int) *sip.Message {
	body := []byte("<Msg><CmdType>Keepalive</CmdType><SN>" + strconv.Itoa(cseq) +
		"</SN><DeviceID>" + r.DeviceID + "</DeviceID><Result>OK</Result></Msg>")
	target := "sip:" + r.ServerID + "@" + r.serverHost()
	return sip.BuildRequest("MESSAGE", target, [][2]string{
		{"Via", "SIP/2.0/UDP " + r.viaHost() + ";branch=z9hG4bK" + sip.NewNonce() + ";rport"},
		{"From", "<sip:" + r.DeviceID + "@" + r.Domain + ">;tag=" + r.tag},
		{"To", "<sip:" + r.ServerID + "@" + r.Domain + ">"},
		{"Call-ID", sip.NewNonce()},
		{"CSeq", strconv.Itoa(cseq) + " MESSAGE"},
		{"Max-Forwards", "70"},
		{"Content-Type", "Application/MANSCDP+xml"},
	}, body)
}

// handleRegResp 处理 REGISTER 的响应：2xx 标记注册成功并计划刷新，
// 401 解析 challenge 后带鉴权重发。
func (r *Registar) handleRegResp(resp *sip.Message) {
	if resp == nil || resp.IsRequest {
		return
	}
	if !r.isSession(resp.ViaHost()) {
		return
	}
	switch {
	case resp.StatusCode >= 200 && resp.StatusCode < 300:
		expires := r.parseExpires(resp)
		r.mu.Lock()
		r.state = regStateRegistered
		r.registeredAt = time.Now()
		if expires > 0 {
			r.Expires = expires
		}
		r.nextRefresh = time.Now().Add(time.Duration(r.Expires/refreshRatio) * time.Second)
		r.mu.Unlock()
		h(resp, r.Status())
	case resp.StatusCode == 401 || resp.StatusCode == 407:
		r.mu.Lock()
		r.creds.ensureCnonce(resp)
		r.mu.Unlock()
		if kd(resp) {
			// 收到重复 challenge 表示 nonce 已失效，清缓存后重发。
			r.mu.Lock()
			r.creds = credentials{}
			r.mu.Unlock()
		}
		ctx, cancel := context.WithTimeout(context.Background(), regRetransGap)
		defer cancel()
		r.sendRegister(ctx, true)
	case resp.StatusCode >= 300:
		r.mu.Lock()
		r.state = regStateFailed
		r.mu.Unlock()
		h(resp, r.Status())
	}
}

// parseExpires 从响应 Expires / Contact expires 解析注册有效期。
func (r *Registar) parseExpires(resp *sip.Message) int {
	for _, h := range resp.Headers {
		if !strings.EqualFold(h[0], "Expires") {
			continue
		}
		if n, err := strconv.Atoi(strings.TrimSpace(h[1])); err == nil && n > 0 {
			return n
		}
	}
	contact := ""
	for _, h := range resp.Headers {
		if strings.EqualFold(h[0], "Contact") {
			contact = h[1]
		}
	}
	if i := strings.Index(contact, "expires="); i >= 0 {
		if n := parseExpiresSeconds(contact[i+len("expires="):]); n > 0 {
			return n
		}
	}
	return 0
}

// viaHost 返回本地 Via host:port。
func (r *Registar) viaHost() string {
	if r.LocalIP == "" {
		return sip.ProbeOutboundIP() + ":5060"
	}
	return r.LocalIP
}

// serverHost 返回平台地址 host:port。
func (r *Registar) serverHost() string {
	if r.ServerAddr == "" {
		return r.ServerID + ":5060"
	}
	return r.ServerAddr
}

// tagOfAddr 从地址中提取用于关联的标签（无端口时有端口部分被丢弃）。
func tagOfAddr(addr string) string {
	return sip.AddrTag(addr)
}

// isSession 判断响应来源地址是否与本地信令地址属同一 host
// （用于确认 REGISTER 响应来自被注册的平台）。
func (r *Registar) isSession(remote string) bool {
	r.mu.Lock()
	local := r.viaHost()
	r.mu.Unlock()
	hl, _, err1 := net.SplitHostPort(local)
	hr, _, err2 := net.SplitHostPort(remote)
	if err1 != nil || err2 != nil {
		return remote == "" || tagOfAddr(remote) == tagOfAddr(local)
	}
	return hl == hr
}

// keepAliveLeg 发送一次保活并返回是否已注册（供外部心跳调度使用）。
func (r *Registar) keepAliveLeg(ctx context.Context) bool {
	if !r.Registered() {
		return false
	}
	r.mu.Lock()
	r.keepalive.DeviceID = r.DeviceID
	r.keepalive.SN = r.cseq
	r.keepalive.SentAt = time.Now()
	r.cseq++
	cseq := r.cseq
	msg := r.newKeepaliveMsg(cseq)
	r.mu.Unlock()
	r.transmit(ctx, msg)
	r.mu.Lock()
	r.keepalive.OK = true
	r.mu.Unlock()
	return true
}
