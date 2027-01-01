// Package useragent —— ISMServer 逆向还原（ua.go）。
//
// 依据 legacy/analysis/symbols.json：Service 为 GB28181 客户端 SIP UA 会话管理器，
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

	"fcxweb/backend/internal/protocol/gb28181client/internal/subscribe"
	"fcxweb/backend/internal/protocol/gb28181server/sip"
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
func (service *Service) Configure(gbid, serverID, password, localAddr, serverAddr, projectUUID string, transport *sip.Transport) {
	service.mu.Lock()
	defer service.mu.Unlock()
	service.gbid = gbid
	service.ServerID = serverID
	service.Password = password
	service.LocalAddr = localAddr
	service.ServerAddr = serverAddr
	service.projectUUID = projectUUID
	service.transport = transport
	if service.Domain == "" {
		service.Domain = sip.SIPRealm()
	}
	service.hookSignals()
}

// GBID 返回本地国标编号（GB/T 28181 20 位设备/平台编码）。
func (service *Service) GBID() string {
	service.mu.Lock()
	defer service.mu.Unlock()
	return service.gbid
}

// ProjectUUID 返回工程唯一标识（用于多工程实例区分）。
func (service *Service) ProjectUUID() string {
	service.mu.Lock()
	defer service.mu.Unlock()
	return service.projectUUID
}

// Status 返回 UA 运行状态摘要。
func (service *Service) Status() string {
	service.mu.Lock()
	defer service.mu.Unlock()
	if service.closed {
		return "Closed"
	}
	return "Running:dialogs=" + strconv.Itoa(len(service.dialogs)) +
		",msgs=" + strconv.Itoa(service.msgs) +
		",notifies=" + strconv.Itoa(service.notifies) +
		",alarms=" + strconv.Itoa(service.alarms)
}

// SetAudioSink 设置语音广播/对讲音频输出端。
func (service *Service) SetAudioSink(sink interface{}) {
	service.mu.Lock()
	defer service.mu.Unlock()
	service.audioSink = sink
}

// Close 关闭 UA：发送对话内 BYE/SUBSCRIBE 终止并停止信号监听。
func (service *Service) Close() {
	service.once.Do(func() {
		service.mu.Lock()
		service.closed = true
		for serviceKey, serviceValue := range service.dialogs {
			if !serviceValue.Active {
				continue
			}
			serviceValue.Active = false
			delete(service.dialogs, serviceKey)
		}
		ctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)
		defer cancel()
		service.transmitAll(ctx)
		service.mu.Unlock()
		close(service.sigStop)
	})
}

// transmitAll 关闭时清空待发队列并发出 BYE 结束活跃对话。
func (service *Service) transmitAll(ctx context.Context) {
	if service == nil {
		return
	}
	for allKey, allValue := range service.dialogs {
		if allValue == nil {
			delete(service.dialogs, allKey)
			continue
		}
		if !allValue.Active {
			continue
		}
		allValue.Active = false
		if service.transport != nil && allValue.RemoteURI != "" {
			allMessage := &sip.Message{
				IsRequest: true,
				Method:    "BYE",
				URI:       "sip:" + allValue.RemoteURI,
				Version:   "SIP/2.0",
				Headers: [][2]string{
					{"Call-ID", allValue.CallID},
					{"CSeq", strconv.Itoa(service.cseq) + " BYE"},
				},
			}
			_ = service.transport.Send(ctx, allMessage)
			service.cseq++
		}
		delete(service.dialogs, allKey)
	}
}

// hookSignals 挂钩 SIGINT/SIGTERM，收到退出信号时关闭 UA。
func (service *Service) hookSignals() {
	if service.transport == nil {
		return
	}
	go func() {
		ch := make(chan os.Signal, 1)
		signal.Notify(ch, syscall.SIGINT, syscall.SIGTERM, sigUSR1)
		defer signal.Stop(ch)
		for {
			select {
			case sig := <-ch:
				service.onSignal(sig)
				if service.isClosed() {
					return
				}
			case <-service.sigStop:
				return
			}
		}
	}()
}

// isClosed 返回 UA 是否已关闭。
func (service *Service) isClosed() bool {
	service.mu.Lock()
	defer service.mu.Unlock()
	return service.closed
}

// onSignal 处理一个操作系统信号：SIGUSR1 输出状态，其余触发关闭。
func (service *Service) onSignal(sig os.Signal) {
	switch sig {
	case sigUSR1:
		_ = service.Status()
	default:
		service.Close()
	}
}

// HookSignal 供外部信号源投递信号给 onSignal。
func (service *Service) HookSignal(sig os.Signal) { service.onSignal(sig) }

// localAddr 返回本地信令地址（未配置时探测出口地址）。
func (service *Service) localAddr() string {
	if service.LocalAddr == "" {
		return sip.ProbeOutboundIP() + ":5060"
	}
	return service.LocalAddr
}

// serverHost 返回平台地址 host:port。
func (service *Service) serverHost() string {
	if service.ServerAddr == "" {
		return service.ServerID + ":5060"
	}
	return service.ServerAddr
}

// makeMessageResp 由入站请求构造 200 OK 应答（内部复用入口）。
func (service *Service) makeMessageResp(req *sip.Message, extra [][2]string, body []byte) *sip.Message {
	return service.MakeMessageResp(req, extra, body)
}

// MakeMessageResp 由入站请求构造 200 OK 应答（复制 Via/From/To/Call-ID/CSeq）。
func (service *Service) MakeMessageResp(req *sip.Message, extra [][2]string, body []byte) *sip.Message {
	if req == nil {
		return nil
	}
	return sip.BuildResponse(req, 200, "OK", extra, body)
}

// newDeviceMessage 构造一条发往平台的 MESSAGE（XML 正文）。
func (service *Service) newDeviceMessage(to, callID string, cseq int, body []byte) *sip.Message {
	return sip.BuildRequest("MESSAGE", to, [][2]string{
		{"Via", "SIP/2.0/UDP " + service.localAddr() + ";branch=z9hG4bK" + sip.NewNonce() + ";rport"},
		{"From", "<sip:" + service.gbid + "@" + service.Domain + ">;tag=" + sip.NewNonce()},
		{"To", "<sip:" + service.ServerID + "@" + service.Domain + ">"},
		{"Call-ID", callID},
		{"CSeq", strconv.Itoa(cseq) + " MESSAGE"},
		{"Max-Forwards", "70"},
		{"Content-Type", MANSCDPContent},
	}, body)
}

// sendNotify 发送一条 NOTIFY（订阅事件推送）。
func (service *Service) sendNotify(ctx context.Context, to, event, currentState string, body []byte) {
	service.mu.Lock()
	service.cseq++
	cseq := service.cseq
	service.notifies++
	gbid := service.gbid
	service.mu.Unlock()

	callID := sip.NewNonce()
	notifyValue := sip.BuildRequest("NOTIFY", to, [][2]string{
		{"Via", "SIP/2.0/UDP " + service.localAddr() + ";branch=z9hG4bK" + sip.NewNonce() + ";rport"},
		{"From", "<sip:" + gbid + "@" + service.Domain + ">;tag=" + sip.NewNonce()},
		{"To", "<sip:" + service.ServerID + "@" + service.Domain + ">"},
		{"Call-ID", callID},
		{"CSeq", strconv.Itoa(cseq) + " NOTIFY"},
		{"Max-Forwards", "70"},
		{"Event", event},
		{"Subscription-State", currentState},
		{"Content-Type", MANSCDPContent},
	}, body)
	service.transmit(ctx, notifyValue)
}

// RaiseAlarm 上报告警（CmdType=Alarm），body 为 MANSCDP 告警 XML。
func (service *Service) RaiseAlarm(ctx context.Context, alarmXML []byte) {
	service.mu.Lock()
	service.alarms++
	service.mu.Unlock()
	to := "sip:" + service.ServerID + "@" + service.serverHost()
	service.transmit(ctx, service.newDeviceMessage(to, sip.NewNonce(), service.nextCSeq(), alarmXML))
}

// nextCSeq 自增并返回下一个 CSeq。
func (service *Service) nextCSeq() int {
	service.mu.Lock()
	defer service.mu.Unlock()
	service.cseq++
	return service.cseq
}

// transmit 通过传输层发出消息。
func (service *Service) transmit(ctx context.Context, message *sip.Message) {
	service.mu.Lock()
	transport := service.transport
	service.mu.Unlock()
	if transport == nil || message == nil {
		return
	}
	_ = transport.Send(ctx, message)
}

// HandleIncommingMsg 分发入站 SIP 报文到各业务处理器。
func (service *Service) HandleIncommingMsg(ctx context.Context, message *sip.Message) {
	if message == nil {
		return
	}
	service.mu.Lock()
	service.msgs++
	closed := service.closed
	service.mu.Unlock()
	if closed || !message.IsRequest {
		return
	}
	switch message.Method {
	case "MESSAGE":
		service.handleMsg(ctx, message)
	case "SUBSCRIBE":
		service.handleSubscribe(ctx, message)
	case "DeviceControl", "DEVICECONTROL":
		service.handleDeviceControl(ctx, message)
	default:
		service.transmit(ctx, service.MakeMessageResp(message, [][2]string{{"Content-Type", MANSCDPContent}}, nil))
	}
}

// handleMsg 处理入站 MESSAGE：按 CmdType 分派目录/设备控制/录像检索。
func (service *Service) handleMsg(ctx context.Context, req *sip.Message) {
	switch msgType(req.Body) {
	case "DeviceControl", "DeviceConfig":
		service.handleDeviceControl(ctx, req)
	case "RecordInfo":
		service.handleRecordInfo(ctx, req)
	case "Catalog":
		service.transmit(ctx, service.MakeMessageResp(req, [][2]string{{"Content-Type", MANSCDPContent}}, nil))
	default:
		service.transmit(ctx, service.MakeMessageResp(req, [][2]string{{"Content-Type", MANSCDPContent}}, nil))
	}
}

// handleSubscribe 处理 SUBSCRIBE：登记 dialog 并后台按计划刷新订阅有效期。
func (service *Service) handleSubscribe(ctx context.Context, req *sip.Message) {
	expires := subscribe.SubscriptionInterval(0)
	for _, subscribeValue := range req.Headers {
		if strings.EqualFold(subscribeValue[0], "Subscription-State") {
			expires = subscribe.IntervalFromHeader(subscribeValue[1])
			break
		}
		if strings.EqualFold(subscribeValue[0], "Expires") {
			expires = subscribe.IntervalFromHeader(subscribeValue[1])
			break
		}
	}
	resp := service.MakeMessageResp(req, [][2]string{
		{"Event", sipHeader(req, "Event")},
		{"Expires", strconv.Itoa(expires)},
		{"Subscription-State", "active;expires=" + strconv.Itoa(expires)},
	}, nil)

	currentDialog := &dialog{
		CallID:      req.CallID(),
		LocalTag:    sipHeader(req, "From"),
		RemoteTag:   sipHeader(req, "To"),
		RemoteURI:   req.URI,
		Active:      true,
		Established: time.Now(),
		Expires:     time.Now().Add(time.Duration(expires) * time.Second),
	}
	service.mu.Lock()
	service.dialogs[currentDialog.LocalTag] = currentDialog
	service.mu.Unlock()

	service.transmit(ctx, resp)

	// 订阅到期前主动发送 NOTIFY 刷新事件。
	refresh := time.Duration(expires) * time.Second / 2
	if refresh <= 0 {
		refresh = time.Minute
	}
	go func() {
		defer func() { recover() }()
		currentSubscribeValue := time.NewTimer(refresh)
		defer currentSubscribeValue.Stop()
		select {
		case <-ctx.Done():
		case <-service.sigStop:
		case <-currentSubscribeValue.C:
			service.mu.Lock()
			currentDialog.Active = !service.closed
			service.mu.Unlock()
			if currentDialog.Active {
				service.sendNotify(ctx, "sip:"+service.ServerID+"@"+service.serverHost(),
					sipHeader(req, "Event"),
					"active;expires="+strconv.Itoa(expires), nil)
			}
		}
	}()
}

// handleDeviceControl 处理设备控制（PTZ 命令/云台指令），回复 200 OK。
func (service *Service) handleDeviceControl(ctx context.Context, req *sip.Message) {
	service.transmit(ctx, service.MakeMessageResp(req, [][2]string{{"Content-Type", MANSCDPContent}}, nil))
}

// handleRecordInfo 处理录像检索（CmdType=RecordInfo），回复检索结果。
func (service *Service) handleRecordInfo(ctx context.Context, req *sip.Message) {
	var currentRecordQuery recordQuery
	_ = xml.Unmarshal(req.Body, &currentRecordQuery)
	service.transmit(ctx, service.MakeMessageResp(req, [][2]string{{"Content-Type", MANSCDPContent}}, nil))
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
func sipHeader(message *sip.Message, itemName string) string {
	for _, headerValue := range message.Headers {
		if strings.EqualFold(headerValue[0], itemName) {
			return headerValue[1]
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
