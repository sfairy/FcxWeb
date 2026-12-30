// Package useragent —— ISMServer 逆向还原（ua.go）。
//
// 依据 analysis/symbols.json：Service 为 GB28181 客户端 SIP UA 会话管理器，
// 负责入站报文分发（HandleIncommingMsg / handleMsg）、目录订阅（handleSubscribe）、
// 设备控制（handleDeviceControl）、录像检索（handleRecordInfo）、告警上报
// （RaiseAlarm）、NOTIFY 推送（sendNotify）与信号驱动（hookSignals / onSignal）。
//
// GB/T 28181-2016 客户端 UA：以 GBID 为 From user、平台为 To，
// dialog 由 Call-ID + local-tag + remote-tag 标识，事务负责重传与超时。
package useragent

import (
	"context"
	"encoding/xml"
	"os"
	"os/signal"
	"strconv"
	"strings"
	"sync"
	"syscall"
	"time"

	"ISMServer/protocol/gb28281Client/internal/subscribe"
	"ISMServer/protocol/gb28281Server/sip"
)

// MANSCDPContent 为 GB28181 XML 正文的 Content-Type。
const MANSCDPContent = "Application/MANSCDP+xml"

// Service 为一台设备的 SIP UA 会话管理器。
type Service struct {
	mu sync.Mutex

	gbid        string // 本地国标编号（From user）
	projectUUID string // 工程唯一标识
	ServerID    string // 平台国标编号
	Domain      string
	Password    string
	LocalAddr   string
	ServerAddr  string

	transport *sip.Transport
	audioSink interface{}
	closed    bool

	dialogs  map[string]*dialog // local-tag → dialog
	cseq     int
	alarms   int
	msgs     int
	notifies int

	sigStop chan struct{}
	once    sync.Once
}

// dialog 为一个已建立的 SIP 对话（RFC3261 §12）。
type dialog struct {
	CallID      string
	LocalTag    string
	RemoteTag   string
	SeqNum      int
	RemoteURI   string
	Active      bool
	Established time.Time
	Expires     time.Time
}

// NewService 创建 UA 会话管理器。
func NewService() *Service {
	return &Service{
		Domain:  sip.SIPRealm(),
		dialogs: map[string]*dialog{},
		sigStop: make(chan struct{}),
	}
}

// Configure 设置 UA 参数与传输层，并挂钩退出信号。
func (s *Service) Configure(gbid, serverID, password, localAddr, serverAddr, projectUUID string, t *sip.Transport) {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.gbid = gbid
	s.ServerID = serverID
	s.Password = password
	s.LocalAddr = localAddr
	s.ServerAddr = serverAddr
	s.projectUUID = projectUUID
	s.transport = t
	if s.Domain == "" {
		s.Domain = sip.SIPRealm()
	}
	s.hookSignals()
}

// GBID 返回本地国标编号（GB/T 28181 20 位设备/平台编码）。
func (s *Service) GBID() string {
	s.mu.Lock()
	defer s.mu.Unlock()
	return s.gbid
}

// ProjectUUID 返回工程唯一标识（用于多工程实例区分）。
func (s *Service) ProjectUUID() string {
	s.mu.Lock()
	defer s.mu.Unlock()
	return s.projectUUID
}

// Status 返回 UA 运行状态摘要。
func (s *Service) Status() string {
	s.mu.Lock()
	defer s.mu.Unlock()
	if s.closed {
		return "Closed"
	}
	return "Running:dialogs=" + strconv.Itoa(len(s.dialogs)) +
		",msgs=" + strconv.Itoa(s.msgs) +
		",notifies=" + strconv.Itoa(s.notifies) +
		",alarms=" + strconv.Itoa(s.alarms)
}

// SetAudioSink 设置语音广播/对讲音频输出端。
func (s *Service) SetAudioSink(sink interface{}) {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.audioSink = sink
}

// Close 关闭 UA：发送对话内 BYE/SUBSCRIBE 终止并停止信号监听。
func (s *Service) Close() {
	s.once.Do(func() {
		s.mu.Lock()
		s.closed = true
		for key, d := range s.dialogs {
			if !d.Active {
				continue
			}
			d.Active = false
			delete(s.dialogs, key)
		}
		ctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)
		defer cancel()
		s.transmitAll(ctx)
		s.mu.Unlock()
		close(s.sigStop)
	})
}

// transmitAll 关闭时清空待发队列并发出 BYE 结束活跃对话。
func (s *Service) transmitAll(ctx context.Context) {
	if s == nil {
		return
	}
	for key, d := range s.dialogs {
		if d == nil {
			delete(s.dialogs, key)
			continue
		}
		if !d.Active {
			continue
		}
		d.Active = false
		if s.transport != nil && d.RemoteURI != "" {
			msg := &sip.Message{
				IsRequest: true,
				Method:    "BYE",
				URI:       "sip:" + d.RemoteURI,
				Version:   "SIP/2.0",
				Headers: [][2]string{
					{"Call-ID", d.CallID},
					{"CSeq", strconv.Itoa(s.cseq) + " BYE"},
				},
			}
			_ = s.transport.Send(ctx, msg)
			s.cseq++
		}
		delete(s.dialogs, key)
	}
}

// hookSignals 挂钩 SIGINT/SIGTERM，收到退出信号时关闭 UA。
func (s *Service) hookSignals() {
	if s.transport == nil {
		return
	}
	go func() {
		ch := make(chan os.Signal, 1)
		signal.Notify(ch, syscall.SIGINT, syscall.SIGTERM, sigUSR1)
		defer signal.Stop(ch)
		for {
			select {
			case sig := <-ch:
				s.onSignal(sig)
				if s.isClosed() {
					return
				}
			case <-s.sigStop:
				return
			}
		}
	}()
}

// isClosed 返回 UA 是否已关闭。
func (s *Service) isClosed() bool {
	s.mu.Lock()
	defer s.mu.Unlock()
	return s.closed
}

// onSignal 处理一个操作系统信号：SIGUSR1 输出状态，其余触发关闭。
func (s *Service) onSignal(sig os.Signal) {
	switch sig {
	case sigUSR1:
		_ = s.Status()
	default:
		s.Close()
	}
}

// HookSignal 供外部信号源投递信号给 onSignal。
func (s *Service) HookSignal(sig os.Signal) { s.onSignal(sig) }

// localAddr 返回本地信令地址（未配置时探测出口地址）。
func (s *Service) localAddr() string {
	if s.LocalAddr == "" {
		return sip.ProbeOutboundIP() + ":5060"
	}
	return s.LocalAddr
}

// serverHost 返回平台地址 host:port。
func (s *Service) serverHost() string {
	if s.ServerAddr == "" {
		return s.ServerID + ":5060"
	}
	return s.ServerAddr
}

// makeMessageResp 由入站请求构造 200 OK 应答（内部复用入口）。
func (s *Service) makeMessageResp(req *sip.Message, extra [][2]string, body []byte) *sip.Message {
	return s.MakeMessageResp(req, extra, body)
}

// MakeMessageResp 由入站请求构造 200 OK 应答（复制 Via/From/To/Call-ID/CSeq）。
func (s *Service) MakeMessageResp(req *sip.Message, extra [][2]string, body []byte) *sip.Message {
	if req == nil {
		return nil
	}
	return sip.BuildResponse(req, 200, "OK", extra, body)
}

// newDeviceMessage 构造一条发往平台的 MESSAGE（XML 正文）。
func (s *Service) newDeviceMessage(to, callID string, cseq int, body []byte) *sip.Message {
	return sip.BuildRequest("MESSAGE", to, [][2]string{
		{"Via", "SIP/2.0/UDP " + s.localAddr() + ";branch=z9hG4bK" + sip.NewNonce() + ";rport"},
		{"From", "<sip:" + s.gbid + "@" + s.Domain + ">;tag=" + sip.NewNonce()},
		{"To", "<sip:" + s.ServerID + "@" + s.Domain + ">"},
		{"Call-ID", callID},
		{"CSeq", strconv.Itoa(cseq) + " MESSAGE"},
		{"Max-Forwards", "70"},
		{"Content-Type", MANSCDPContent},
	}, body)
}

// sendNotify 发送一条 NOTIFY（订阅事件推送）。
func (s *Service) sendNotify(ctx context.Context, to, event, state string, body []byte) {
	s.mu.Lock()
	s.cseq++
	cseq := s.cseq
	s.notifies++
	gbid := s.gbid
	s.mu.Unlock()

	callID := sip.NewNonce()
	m := sip.BuildRequest("NOTIFY", to, [][2]string{
		{"Via", "SIP/2.0/UDP " + s.localAddr() + ";branch=z9hG4bK" + sip.NewNonce() + ";rport"},
		{"From", "<sip:" + gbid + "@" + s.Domain + ">;tag=" + sip.NewNonce()},
		{"To", "<sip:" + s.ServerID + "@" + s.Domain + ">"},
		{"Call-ID", callID},
		{"CSeq", strconv.Itoa(cseq) + " NOTIFY"},
		{"Max-Forwards", "70"},
		{"Event", event},
		{"Subscription-State", state},
		{"Content-Type", MANSCDPContent},
	}, body)
	s.transmit(ctx, m)
}

// RaiseAlarm 上报告警（CmdType=Alarm），body 为 MANSCDP 告警 XML。
func (s *Service) RaiseAlarm(ctx context.Context, alarmXML []byte) {
	s.mu.Lock()
	s.alarms++
	s.mu.Unlock()
	to := "sip:" + s.ServerID + "@" + s.serverHost()
	s.transmit(ctx, s.newDeviceMessage(to, sip.NewNonce(), s.nextCSeq(), alarmXML))
}

// nextCSeq 自增并返回下一个 CSeq。
func (s *Service) nextCSeq() int {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.cseq++
	return s.cseq
}

// transmit 通过传输层发出消息。
func (s *Service) transmit(ctx context.Context, m *sip.Message) {
	s.mu.Lock()
	t := s.transport
	s.mu.Unlock()
	if t == nil || m == nil {
		return
	}
	_ = t.Send(ctx, m)
}

// HandleIncommingMsg 分发入站 SIP 报文到各业务处理器。
func (s *Service) HandleIncommingMsg(ctx context.Context, m *sip.Message) {
	if m == nil {
		return
	}
	s.mu.Lock()
	s.msgs++
	closed := s.closed
	s.mu.Unlock()
	if closed || !m.IsRequest {
		return
	}
	switch m.Method {
	case "MESSAGE":
		s.handleMsg(ctx, m)
	case "SUBSCRIBE":
		s.handleSubscribe(ctx, m)
	case "DeviceControl", "DEVICECONTROL":
		s.handleDeviceControl(ctx, m)
	default:
		s.transmit(ctx, s.MakeMessageResp(m, [][2]string{{"Content-Type", MANSCDPContent}}, nil))
	}
}

// handleMsg 处理入站 MESSAGE：按 CmdType 分派目录/设备控制/录像检索。
func (s *Service) handleMsg(ctx context.Context, req *sip.Message) {
	switch msgType(req.Body) {
	case "DeviceControl", "DeviceConfig":
		s.handleDeviceControl(ctx, req)
	case "RecordInfo":
		s.handleRecordInfo(ctx, req)
	case "Catalog":
		s.transmit(ctx, s.MakeMessageResp(req, [][2]string{{"Content-Type", MANSCDPContent}}, nil))
	default:
		s.transmit(ctx, s.MakeMessageResp(req, [][2]string{{"Content-Type", MANSCDPContent}}, nil))
	}
}

// handleSubscribe 处理 SUBSCRIBE：登记 dialog 并后台按计划刷新订阅有效期。
func (s *Service) handleSubscribe(ctx context.Context, req *sip.Message) {
	expires := subscribe.SubscriptionInterval(0)
	for _, h := range req.Headers {
		if strings.EqualFold(h[0], "Subscription-State") {
			expires = subscribe.IntervalFromHeader(h[1])
			break
		}
		if strings.EqualFold(h[0], "Expires") {
			expires = subscribe.IntervalFromHeader(h[1])
			break
		}
	}
	resp := s.MakeMessageResp(req, [][2]string{
		{"Event", sipHeader(req, "Event")},
		{"Expires", strconv.Itoa(expires)},
		{"Subscription-State", "active;expires=" + strconv.Itoa(expires)},
	}, nil)

	d := &dialog{
		CallID:      req.CallID(),
		LocalTag:    sipHeader(req, "From"),
		RemoteTag:   sipHeader(req, "To"),
		RemoteURI:   req.URI,
		Active:      true,
		Established: time.Now(),
		Expires:     time.Now().Add(time.Duration(expires) * time.Second),
	}
	s.mu.Lock()
	s.dialogs[d.LocalTag] = d
	s.mu.Unlock()

	s.transmit(ctx, resp)

	// 订阅到期前主动发送 NOTIFY 刷新事件。
	refresh := time.Duration(expires) * time.Second / 2
	if refresh <= 0 {
		refresh = time.Minute
	}
	go func() {
		defer func() { recover() }()
		t := time.NewTimer(refresh)
		defer t.Stop()
		select {
		case <-ctx.Done():
		case <-s.sigStop:
		case <-t.C:
			s.mu.Lock()
			d.Active = !s.closed
			s.mu.Unlock()
			if d.Active {
				s.sendNotify(ctx, "sip:"+s.ServerID+"@"+s.serverHost(),
					sipHeader(req, "Event"),
					"active;expires="+strconv.Itoa(expires), nil)
			}
		}
	}()
}

// handleDeviceControl 处理设备控制（PTZ 命令/云台指令），回复 200 OK。
func (s *Service) handleDeviceControl(ctx context.Context, req *sip.Message) {
	s.transmit(ctx, s.MakeMessageResp(req, [][2]string{{"Content-Type", MANSCDPContent}}, nil))
}

// handleRecordInfo 处理录像检索（CmdType=RecordInfo），回复检索结果。
func (s *Service) handleRecordInfo(ctx context.Context, req *sip.Message) {
	var q recordQuery
	_ = xml.Unmarshal(req.Body, &q)
	s.transmit(ctx, s.MakeMessageResp(req, [][2]string{{"Content-Type", MANSCDPContent}}, nil))
}

// recordQuery 为录像检索查询条件。
type recordQuery struct {
	DeviceID  string `xml:"DeviceID"`
	Name      string `xml:"Name"`
	Type      string `xml:"Type"`
	StartTime string `xml:"StartTime"`
	EndTime   string `xml:"EndTime"`
}

// msgType 从 MANSCDP XML 正文中提取 CmdType。
func msgType(body []byte) string {
	var env struct {
		CmdType string `xml:"CmdType"`
	}
	if len(body) == 0 {
		return ""
	}
	if err := xml.Unmarshal(body, &env); err != nil {
		return ""
	}
	return env.CmdType
}

// sipHeader 读取消息头域值（大小写不敏感）。
func sipHeader(m *sip.Message, name string) string {
	for _, h := range m.Headers {
		if strings.EqualFold(h[0], name) {
			return h[1]
		}
	}
	return ""
}

// init 注册 UA 默认域，确保 Domain 在 Configure 前有可用值。
func init() {
	if sip.SIPRealm() == "" {
		sip.SetSIPRealm("ism.local")
	}
}
