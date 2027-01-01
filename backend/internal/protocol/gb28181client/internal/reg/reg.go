// Package reg —— ISMServer 逆向还原（Reg.go）。
//
// 依据 legacy/analysis/symbols.json：Registar 为 GB28181 客户端注册器，负责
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

	"fcxweb/backend/internal/protocol/gb28181server/sip"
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

	transport     *sip.Transport
	registarState int
	registeredAt  time.Time
	nextRefresh   time.Time
	cseq          int
	callID        string
	tag           string
	creds         credentials
	keepalive     keepalive

	done     chan struct{}
	doneOnce sync.Once
	closeReq chan struct{}
}

// NewRegistar 创建注册器。
func NewRegistar() *Registar {
	return &Registar{
		Domain:        sip.SIPRealm(),
		Expires:       defaultExpires,
		done:          make(chan struct{}),
		closeReq:      make(chan struct{}),
		registarState: regStateIdle,
	}
}

// Configure 设置注册参数与传输层，返回本地信令地址。
func (registar *Registar) Configure(deviceID, serverID, password, localIP, serverAddr string, transport *sip.Transport) {
	registar.mu.Lock()
	defer registar.mu.Unlock()
	registar.DeviceID = deviceID
	registar.ServerID = serverID
	registar.Password = password
	registar.LocalIP = localIP
	registar.ServerAddr = serverAddr
	registar.transport = transport
	if registar.Expires <= 0 {
		registar.Expires = defaultExpires
	}
	if registar.Domain == "" {
		registar.Domain = sip.SIPRealm()
	}
}

// Status 返回当前注册状态（字符串形式）。
func (registar *Registar) Status() string {
	registar.mu.Lock()
	defer registar.mu.Unlock()
	switch registar.registarState {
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
func (registar *Registar) Registered() bool { return registar.Status() == "Registered" }

// Done 返回注册器结束信号通道。
func (registar *Registar) Done() <-chan struct{} { return registar.done }

// RequestClose 请求终止注册并发送 REGISTER Expires=0 注销。
func (registar *Registar) RequestClose() {
	registar.doneOnce.Do(func() {
		close(registar.closeReq)
	})
}

// Run 启动注册循环：首次注册 → 401 鉴权重发 → 有效期刷新 → 心跳保活。
func (registar *Registar) Run(ctx context.Context) {
	defer func() {
		registar.mu.Lock()
		registar.registarState = regStateClosed
		registar.mu.Unlock()
		registar.doneOnce.Do(func() { close(registar.done) })
	}()

	regTimer := time.NewTicker(registar.refreshInterval())
	defer regTimer.Stop()
	kaTimer := time.NewTicker(keepAliveGap)
	defer kaTimer.Stop()

	// 首次注册（可能触发 401，由 handleRegResp 续做鉴权重发）。
	registar.sendRegister(ctx, false)

	for {
		select {
		case <-ctx.Done():
			return
		case <-registar.closeReq:
			registar.sendUnRegister(ctx)
			return
		case <-regTimer.C:
			if !registar.inhibitRegister() {
				registar.sendRegister(ctx, true)
			}
		case <-kaTimer.C:
			if registar.Registered() {
				registar.sendKeepalive(ctx)
			}
		}
	}
}

// refreshInterval 返回注册刷新间隔（有效期的 3/4）。
func (registar *Registar) refreshInterval() time.Duration {
	registar.mu.Lock()
	expires := registar.Expires
	registar.mu.Unlock()
	if expires <= 0 {
		expires = defaultExpires
	}
	intervalValue := time.Duration(expires/refreshRatio) * time.Second
	if intervalValue < minRegisterGap {
		intervalValue = minRegisterGap
	}
	return intervalValue
}

// inhibitRegister 判断是否处于两次注册的最小间隔内。
func (registar *Registar) inhibitRegister() bool {
	registar.mu.Lock()
	defer registar.mu.Unlock()
	if registar.registarState == regStateRegistering {
		return time.Since(registar.registeredAt) < regRetransGap
	}
	return false
}

// HandleResponse 处理平台侧响应，交给 handleRegResp 推进鉴权状态机。
func (registar *Registar) HandleResponse(resp *sip.Message) {
	registar.handleRegResp(resp)
}

// sendRegister 发送 REGISTER；auth 为 true 时携带 Authorization 头。
func (registar *Registar) sendRegister(ctx context.Context, auth bool) {
	registar.mu.Lock()
	registar.registarState = regStateRegistering
	registar.registeredAt = time.Now()
	registar.cseq++
	if registar.callID == "" {
		registar.callID = sip.NewNonce()
		registar.tag = sip.NewNonce()
	}
	cseq := registar.cseq
	var req *sip.Message
	if auth {
		req = registar.newAuthRegMsg(cseq)
	} else {
		req = registar.newRegMsg(cseq)
	}
	registar.mu.Unlock()
	registar.transmit(ctx, req)
}

// sendUnRegister 发送 REGISTER Expires=0 注销当前注册。
func (registar *Registar) sendUnRegister(ctx context.Context) {
	registar.mu.Lock()
	registar.cseq++
	cseq := registar.cseq
	req := registar.newUnRegMsg(cseq)
	registar.mu.Unlock()
	registar.transmit(ctx, req)
}

// sendKeepalive 发送 keepalive MESSAGE 保活。
func (registar *Registar) sendKeepalive(ctx context.Context) {
	registar.mu.Lock()
	registar.cseq++
	cseq := registar.cseq
	keepaliveMessage := registar.newKeepaliveMsg(cseq)
	registar.mu.Unlock()
	registar.transmit(ctx, keepaliveMessage)
}

// transmit 通过传输层发出请求；无传输层时静默丢弃。
func (registar *Registar) transmit(ctx context.Context, message *sip.Message) {
	registar.mu.Lock()
	transport := registar.transport
	registar.mu.Unlock()
	if transport == nil {
		return
	}
	_ = transport.Send(ctx, message)
}

// registerURI 返回本注册器的 REGISTER Request-URI。
func (registar *Registar) registerURI() string {
	return "sip:" + registar.DeviceID + "@" + registar.serverHost()
}

// buildRegMsg 组装 REGISTER 公共头域（Via/From/To/Call-ID/CSeq/Max-Forwards/Expires）。
func (registar *Registar) buildRegMsg(cseq int, expires int) [][2]string {
	return [][2]string{
		{"Via", "SIP/2.0/UDP " + registar.viaHost() + ";branch=z9hG4bK" + sip.NewNonce() + ";rport"},
		{"From", "<sip:" + registar.DeviceID + "@" + registar.Domain + ">;tag=" + registar.tag},
		{"To", "<sip:" + registar.DeviceID + "@" + registar.Domain + ">"},
		{"Call-ID", registar.callID},
		{"CSeq", strconv.Itoa(cseq) + " REGISTER"},
		{"Max-Forwards", "70"},
		{"Expires", strconv.Itoa(expires)},
	}
}

// newRegMsg 构造首次 REGISTER 请求（不带 Authorization）。
func (registar *Registar) newRegMsg(cseq int) *sip.Message {
	headers := registar.buildRegMsg(cseq, registar.Expires)
	return sip.BuildRequest("REGISTER", registar.registerURI(), headers, nil)
}

// newAuthRegMsg 构造带 Authorization 头的 REGISTER（响应 401 后重发）。
func (registar *Registar) newAuthRegMsg(cseq int) *sip.Message {
	target := registar.registerURI()
	headers := registar.buildRegMsg(cseq, registar.Expires)
	registar.mu.Lock()
	cred := registar.creds
	registar.mu.Unlock()
	if hdr := cred.authorize("REGISTER", target, registar.DeviceID, registar.ServerID, registar.Password); hdr != "" {
		headers = append(headers, [2]string{"Authorization", hdr})
	}
	return sip.BuildRequest("REGISTER", target, headers, nil)
}

// newUnRegMsg 构造注销用 REGISTER（Expires=0，带鉴权）。
func (registar *Registar) newUnRegMsg(cseq int) *sip.Message {
	target := registar.registerURI()
	headers := registar.buildRegMsg(cseq, 0)
	registar.mu.Lock()
	cred := registar.creds
	registar.mu.Unlock()
	if hdr := cred.authorize("REGISTER", target, registar.DeviceID, registar.ServerID, registar.Password); hdr != "" {
		headers = append(headers, [2]string{"Authorization", hdr})
	}
	return sip.BuildRequest("REGISTER", target, headers, nil)
}

// newKeepaliveMsg 构造 GB28181 keepalive MESSAGE（XML 正文）。
func (registar *Registar) newKeepaliveMsg(cseq int) *sip.Message {
	body := []byte("<Msg><CmdType>Keepalive</CmdType><SN>" + strconv.Itoa(cseq) +
		"</SN><DeviceID>" + registar.DeviceID + "</DeviceID><Result>OK</Result></Msg>")
	target := "sip:" + registar.ServerID + "@" + registar.serverHost()
	return sip.BuildRequest("MESSAGE", target, [][2]string{
		{"Via", "SIP/2.0/UDP " + registar.viaHost() + ";branch=z9hG4bK" + sip.NewNonce() + ";rport"},
		{"From", "<sip:" + registar.DeviceID + "@" + registar.Domain + ">;tag=" + registar.tag},
		{"To", "<sip:" + registar.ServerID + "@" + registar.Domain + ">"},
		{"Call-ID", sip.NewNonce()},
		{"CSeq", strconv.Itoa(cseq) + " MESSAGE"},
		{"Max-Forwards", "70"},
		{"Content-Type", "Application/MANSCDP+xml"},
	}, body)
}

// handleRegResp 处理 REGISTER 的响应：2xx 标记注册成功并计划刷新，
// 401 解析 challenge 后带鉴权重发。
func (registar *Registar) handleRegResp(resp *sip.Message) {
	if resp == nil || resp.IsRequest {
		return
	}
	if !registar.isSession(resp.ViaHost()) {
		return
	}
	switch {
	case resp.StatusCode >= 200 && resp.StatusCode < 300:
		expires := registar.parseExpires(resp)
		registar.mu.Lock()
		registar.registarState = regStateRegistered
		registar.registeredAt = time.Now()
		if expires > 0 {
			registar.Expires = expires
		}
		registar.nextRefresh = time.Now().Add(time.Duration(registar.Expires/refreshRatio) * time.Second)
		registar.mu.Unlock()
		h(resp, registar.Status())
	case resp.StatusCode == 401 || resp.StatusCode == 407:
		registar.mu.Lock()
		registar.creds.ensureCnonce(resp)
		registar.mu.Unlock()
		if kd(resp) {
			// 收到重复 challenge 表示 nonce 已失效，清缓存后重发。
			registar.mu.Lock()
			registar.creds = credentials{}
			registar.mu.Unlock()
		}
		ctx, cancel := context.WithTimeout(context.Background(), regRetransGap)
		defer cancel()
		registar.sendRegister(ctx, true)
	case resp.StatusCode >= 300:
		registar.mu.Lock()
		registar.registarState = regStateFailed
		registar.mu.Unlock()
		h(resp, registar.Status())
	}
}

// parseExpires 从响应 Expires / Contact expires 解析注册有效期。
func (registar *Registar) parseExpires(resp *sip.Message) int {
	for _, expiresValue := range resp.Headers {
		if !strings.EqualFold(expiresValue[0], "Expires") {
			continue
		}
		if number, err := strconv.Atoi(strings.TrimSpace(expiresValue[1])); err == nil && number > 0 {
			return number
		}
	}
	contact := ""
	for _, currentExpiresValue := range resp.Headers {
		if strings.EqualFold(currentExpiresValue[0], "Contact") {
			contact = currentExpiresValue[1]
		}
	}
	if i := strings.Index(contact, "expires="); i >= 0 {
		if previousExpiresValue := parseExpiresSeconds(contact[i+len("expires="):]); previousExpiresValue > 0 {
			return previousExpiresValue
		}
	}
	return 0
}

// viaHost 返回本地 Via host:port。
func (registar *Registar) viaHost() string {
	if registar.LocalIP == "" {
		return sip.ProbeOutboundIP() + ":5060"
	}
	return registar.LocalIP
}

// serverHost 返回平台地址 host:port。
func (registar *Registar) serverHost() string {
	if registar.ServerAddr == "" {
		return registar.ServerID + ":5060"
	}
	return registar.ServerAddr
}

// tagOfAddr 从地址中提取用于关联的标签（无端口时有端口部分被丢弃）。
func tagOfAddr(addr string) string {
	return sip.AddrTag(addr)
}

// isSession 判断响应来源地址是否与本地信令地址属同一 host
// （用于确认 REGISTER 响应来自被注册的平台）。
func (registar *Registar) isSession(remote string) bool {
	registar.mu.Lock()
	local := registar.viaHost()
	registar.mu.Unlock()
	hl, _, sessionError := net.SplitHostPort(local)
	hr, _, currentSessionError := net.SplitHostPort(remote)
	if sessionError != nil || currentSessionError != nil {
		return remote == "" || tagOfAddr(remote) == tagOfAddr(local)
	}
	return hl == hr
}

// keepAliveLeg 发送一次保活并返回是否已注册（供外部心跳调度使用）。
func (registar *Registar) keepAliveLeg(ctx context.Context) bool {
	if !registar.Registered() {
		return false
	}
	registar.mu.Lock()
	registar.keepalive.DeviceID = registar.DeviceID
	registar.keepalive.SN = registar.cseq
	registar.keepalive.SentAt = time.Now()
	registar.cseq++
	cseq := registar.cseq
	legMessage := registar.newKeepaliveMsg(cseq)
	registar.mu.Unlock()
	registar.transmit(ctx, legMessage)
	registar.mu.Lock()
	registar.keepalive.OK = true
	registar.mu.Unlock()
	return true
}
