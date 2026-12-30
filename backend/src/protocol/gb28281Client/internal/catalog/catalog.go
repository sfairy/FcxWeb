// Package catalog —— ISMServer 逆向还原（catalog.go）。
//
// 依据 analysis/symbols.json：Catalog 为 GB28181 目录订阅与查询控制器，提供
// 目录订阅变更通知（NotifyCatalogChange / buildItems / Items）、目录与设备
// 信息应答（makeCatalogRespFromReq / sendCatalogResp / sendDeviceInfoResp /
// DeviceInfoHandle）、入站报文分发（Handle / newMessage）。
//
// GB/T 28181-2016 目录流程：
//
//	平台 MESSAGE(CmdType=Catalog, Query) → 设备 MESSAGE(CmdType=Catalog, Response, SumNum/DeviceList)
//	平台 SUBSCRIBE(Event: Catalog) → 设备 NOTIFY(CmdType=Catalog)
package catalog

import (
	"context"
	"encoding/xml"
	"strconv"
	"strings"
	"sync"

	"ISMServer/protocol/gb28281Client/internal/subscribe"
	"ISMServer/protocol/gb28281Server/sip"
)

// MANSCDPContent 为 GB28181 XML 正文的 Content-Type。
const MANSCDPContent = "Application/MANSCDP+xml"

// catalogItem 为目录树中的一个设备/通道条目。
type catalogItem struct {
	DeviceID string          `xml:"DeviceID"`
	Name     string          `xml:"Name"`
	Status   string          `xml:"Status"`
	Info     catalogInfoItem `xml:"Info"`
}

// catalogInfoItem 为条目状态明细。
type catalogInfoItem struct {
	DeviceName  string `xml:"DeviceName"`
	Online      string `xml:"Online"`
	Status      string `xml:"Status"`
	ChannelLoss string `xml:"ChannelLoss"`
}

// Catalog 为一台设备的目录订阅控制器。
type Catalog struct {
	mu sync.Mutex

	DeviceID     string
	ServerID     string
	Domain       string
	LocalIP      string
	ServerAddr   string
	cached       []catalogItem // 最近一次目录查询结果
	Subscription *subscribe.Subscription
	NotifyEvent  string

	transport *sip.Transport
	cseq      int
}

// NewCatalog 创建目录订阅控制器。
func NewCatalog() *Catalog {
	return &Catalog{Domain: sip.SIPRealm()}
}

// Configure 设置目录控制器参数与传输层。
func (catalog *Catalog) Configure(deviceID, serverID, localIP, serverAddr string, transport2 *sip.Transport) {
	catalog.mu.Lock()
	defer catalog.mu.Unlock()
	catalog.DeviceID = deviceID
	catalog.ServerID = serverID
	catalog.LocalIP = localIP
	catalog.ServerAddr = serverAddr
	catalog.transport = transport2
	if catalog.Domain == "" {
		catalog.Domain = sip.SIPRealm()
	}
}

// Items 返回最近一次目录查询得到的条目副本。
func (catalog *Catalog) Items() []catalogItem {
	catalog.mu.Lock()
	defer catalog.mu.Unlock()
	return append([]catalogItem(nil), catalog.cached...)
}

// deviceInfo 为设备信息（CmdType=DeviceInfo）应答载荷。
type deviceInfo struct {
	DeviceID   string `xml:"DeviceID"`
	DeviceName string `xml:"DeviceName"`
	Result     string `xml:"Result"`
}

// ContentType 返回 XML 根标签名。
func (deviceInfo2 *deviceInfo) ContentType() string { return "Response" }

// Data 返回序列化后的应答 XML 正文。
func (deviceInfo2 *deviceInfo) Data() []byte {
	value, err := xml.Marshal(deviceInfo2)
	if err != nil {
		return nil
	}
	return value
}

// catalogInfo 为目录（CmdType=Catalog）应答载荷。
type catalogInfo struct {
	DeviceID   string        `xml:"DeviceID"`
	SumNum     int           `xml:"SumNum"`
	DeviceList []catalogItem `xml:"DeviceList>Item"`
}

// ContentType 返回 XML 根标签名。
func (catalogInfo2 *catalogInfo) ContentType() string { return "Response" }

// Data 返回序列化后的应答 XML 正文。
func (catalogInfo2 *catalogInfo) Data() []byte {
	value, err := xml.Marshal(catalogInfo2)
	if err != nil {
		return nil
	}
	return value
}

// onOff 把 GB28181 在线状态字（OK/FAIL/MAYBE 与 1/0）归一化为 ON/OFF。
func onOff(text string) string {
	switch strings.ToUpper(strings.TrimSpace(text)) {
	case "OK", "ON", "ONLINE", "1", "TRUE":
		return "ON"
	default:
		return "OFF"
	}
}

// NotifyCatalogChange 目录发生变化时发出订阅通知（NOTIFY Catalog）。
func (catalog *Catalog) NotifyCatalogChange(ctx context.Context, items []catalogItem) {
	catalog.mu.Lock()
	catalog.cached = items
	catalog.cseq++
	cseq := catalog.cseq
	serverID := catalog.ServerID
	deviceID := catalog.DeviceID
	sub := catalog.Subscription
	catalog.mu.Unlock()

	info := catalog.buildItems(items)
	body := info.Data()
	target := "sip:" + serverID + "@" + catalog.serverHost()
	headers := [][2]string{
		{"Via", "SIP/2.0/UDP " + catalog.viaHost() + ";branch=z9hG4bK" + sip.NewNonce() + ";rport"},
		{"From", "<sip:" + deviceID + "@" + catalog.Domain + ">"},
		{"To", "<sip:" + serverID + "@" + catalog.Domain + ">"},
		{"Call-ID", sip.NewNonce()},
		{"CSeq", strconv.Itoa(cseq) + " MESSAGE"},
		{"Max-Forwards", "70"},
		{"Content-Type", MANSCDPContent},
	}
	if sub != nil && sub.SubscriptionID != "" {
		headers = append(headers,
			[2]string{"Event", "Catalog"},
			[2]string{"Subscription-State", "active;expires=" + strconv.Itoa(sub.Expires)},
		)
	}
	if sub == nil {
		catalog.transmit(ctx, sip.BuildRequest("MESSAGE", target, headers, body))
		return
	}
	catalog.sendNotify(ctx, target, headers, body)
}

// buildItems 依据条目列表构造目录应答载荷（含 SumNum 与 DeviceList）。
func (catalog *Catalog) buildItems(items []catalogItem) *catalogInfo {
	list := make([]catalogItem, 0, len(items))
	for _, it := range items {
		it.Status = onOff(it.Info.Online)
		list = append(list, it)
	}
	return &catalogInfo{
		DeviceID:   catalog.DeviceID,
		SumNum:     len(list),
		DeviceList: list,
	}
}

// makeCatalogRespFromReq 依据平台的目录查询请求构造应答消息。
func (catalog *Catalog) makeCatalogRespFromReq(req *sip.Message, items []catalogItem) *sip.Message {
	catalog.mu.Lock()
	catalog.cached = items
	catalog.cseq++
	catalog.mu.Unlock()

	info := catalog.buildItems(items)
	return sip.BuildResponse(req, 200, "OK", [][2]string{
		{"Content-Type", MANSCDPContent},
	}, info.Data())
}

// sendCatalogResp 直接发送目录应答 MESSAGE（不依赖入站请求）。
func (catalog *Catalog) sendCatalogResp(ctx context.Context, to string, items []catalogItem) {
	catalog.mu.Lock()
	catalog.cached = items
	catalog.cseq++
	cseq := catalog.cseq
	deviceID := catalog.DeviceID
	catalog.mu.Unlock()

	info := catalog.buildItems(items)
	catalog.transmit(ctx, sip.BuildRequest("MESSAGE", to, [][2]string{
		{"Via", "SIP/2.0/UDP " + catalog.viaHost() + ";branch=z9hG4bK" + sip.NewNonce() + ";rport"},
		{"From", "<sip:" + deviceID + "@" + catalog.Domain + ">"},
		{"To", to},
		{"Call-ID", sip.NewNonce()},
		{"CSeq", strconv.Itoa(cseq) + " MESSAGE"},
		{"Max-Forwards", "70"},
		{"Content-Type", MANSCDPContent},
	}, info.Data()))
}

// sendDeviceInfoResp 回复设备信息（CmdType=DeviceInfo）应答。
func (catalog *Catalog) sendDeviceInfoResp(ctx context.Context, to, name string) {
	catalog.mu.Lock()
	catalog.cseq++
	cseq := catalog.cseq
	deviceID := catalog.DeviceID
	catalog.mu.Unlock()

	info := &deviceInfo{DeviceID: deviceID, DeviceName: name, Result: "OK"}
	catalog.transmit(ctx, sip.BuildRequest("MESSAGE", to, [][2]string{
		{"Via", "SIP/2.0/UDP " + catalog.viaHost() + ";branch=z9hG4bK" + sip.NewNonce() + ";rport"},
		{"From", "<sip:" + deviceID + "@" + catalog.Domain + ">"},
		{"To", to},
		{"Call-ID", sip.NewNonce()},
		{"CSeq", strconv.Itoa(cseq) + " MESSAGE"},
		{"Max-Forwards", "70"},
		{"Content-Type", MANSCDPContent},
	}, info.Data()))
}

// DeviceInfoHandle 处理设备信息应答/请求：CmdType=DeviceInfo，
// 请求时回复应答，应答时返回设备名。
func (catalog *Catalog) DeviceInfoHandle(data []byte) (name string, resp []byte, err error) {
	var deviceInfo2 deviceInfo
	if value := xml.Unmarshal(data, &deviceInfo2); value != nil {
		return "", nil, value
	}
	if deviceInfo2.DeviceName == "" && deviceInfo2.Result == "" {
		// 空载荷：视为平台请求，回复 OK 应答。
		return deviceInfo2.DeviceID, (&deviceInfo{DeviceID: deviceInfo2.DeviceID, Result: "OK"}).Data(), nil
	}
	return deviceInfo2.DeviceName, deviceInfo2.Data(), nil
}

// Handle 分发入站 SIP 报文：2xx 事务应答、目录订阅刷新、目录通知。
func (catalog *Catalog) Handle(ctx context.Context, message *sip.Message) error {
	if message == nil {
		return nil
	}
	if !message.IsRequest {
		catalog.handleResponse(message)
		return nil
	}
	switch message.Method {
	case "MESSAGE":
		catalog.handleCatalogQuery(ctx, message)
	case "SUBSCRIBE":
		catalog.handleSubscribe(ctx, message)
	case "NOTIFY":
		catalog.handleNotify(message)
	}
	return nil
}

// handleResponse 处理目录相关事务响应（更新订阅有效期）。
func (catalog *Catalog) handleResponse(resp *sip.Message) {
	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		return
	}
	catalog.mu.Lock()
	catalog.Subscription = subscribe.NewSubscription(resp.Headers, catalog.DeviceID, "Catalog")
	catalog.mu.Unlock()
}

// handleCatalogQuery 处理平台目录查询：解析 Query/CmdType，回复目录应答。
func (catalog *Catalog) handleCatalogQuery(ctx context.Context, req *sip.Message) {
	_, _, _, _, devices, err := subscribe.Parse(req.Body)
	if err != nil {
		catalog.sendCatalogResp(ctx, sipHeader(req, "From"), nil)
		return
	}
	items := make([]catalogItem, 0, len(devices))
	for _, value := range devices {
		items = append(items, catalogItem{
			DeviceID: value.DeviceID,
			Name:     value.Name,
			Status:   value.Status,
			Info: catalogInfoItem{
				DeviceName:  value.Name,
				Online:      value.Info.Online,
				Status:      value.Status,
				ChannelLoss: value.Info.ChannelLoss,
			},
		})
	}
	catalog.mu.Lock()
	catalog.cached = items
	catalog.cseq++
	catalog.mu.Unlock()
	info := catalog.buildItems(items)
	catalog.transmit(ctx, sip.BuildResponse(req, 200, "OK", [][2]string{
		{"Content-Type", MANSCDPContent},
	}, info.Data()))
}

// handleSubscribe 处理平台 SUBSCRIBE(Catalog)：回复 200 并记录订阅。
func (catalog *Catalog) handleSubscribe(ctx context.Context, req *sip.Message) {
	catalog.mu.Lock()
	catalog.cseq++
	catalog.mu.Unlock()

	resp := sip.BuildResponse(req, 200, "OK", [][2]string{
		{"Event", sipHeader(req, "Event")},
		{"Subscription-State", "active;expires=" + strconv.Itoa(subscribe.SubscriptionInterval(0))},
		{"Expires", strconv.Itoa(subscribe.SubscriptionInterval(0))},
	}, nil)
	catalog.mu.Lock()
	catalog.Subscription = subscribe.NewSubscription(resp.Headers, catalog.DeviceID, "Catalog")
	catalog.mu.Unlock()
	catalog.transmit(ctx, resp)
}

// handleNotify 处理平台/设备侧目录 NOTIFY：解析条目并合并到本地目录。
func (catalog *Catalog) handleNotify(message *sip.Message) {
	_, _, _, _, devices, err := subscribe.Parse(message.Body)
	if err != nil || len(devices) == 0 {
		return
	}
	items := make([]catalogItem, 0, len(devices))
	for _, value := range devices {
		items = append(items, catalogItem{DeviceID: value.DeviceID, Name: value.Name, Status: value.Status})
	}
	catalog.mu.Lock()
	catalog.cached = catalog.buildItems(items).DeviceList
	catalog.mu.Unlock()
}

// newMessage 构造一条目录相关 MESSAGE（cmdType 为 CmdType，body 为原始 XML）。
func (catalog *Catalog) newMessage(method, to, callID string, cseq int, body []byte) *sip.Message {
	catalog.mu.Lock()
	deviceID := catalog.DeviceID
	catalog.mu.Unlock()
	return sip.BuildRequest(method, to, [][2]string{
		{"Via", "SIP/2.0/UDP " + catalog.viaHost() + ";branch=z9hG4bK" + sip.NewNonce() + ";rport"},
		{"From", "<sip:" + deviceID + "@" + catalog.Domain + ">"},
		{"To", to},
		{"Call-ID", callID},
		{"CSeq", strconv.Itoa(cseq) + " " + method},
		{"Max-Forwards", "70"},
		{"Content-Type", MANSCDPContent},
	}, body)
}

// sendNotify 在已有订阅下发送 NOTIFY 目录通知。
func (catalog *Catalog) sendNotify(ctx context.Context, to string, headers [][2]string, body []byte) {
	headers = append(headers, [2]string{"Event", "Catalog"})
	catalog.mu.Lock()
	cNotifyEvent := catalog.NotifyEvent
	catalog.mu.Unlock()
	if cNotifyEvent != "" {
		headers[len(headers)-1][1] = cNotifyEvent
	}
	catalog.transmit(ctx, sip.BuildRequest("NOTIFY", to, headers, body))
}

// transmit 通过传输层发出消息。
func (catalog *Catalog) transmit(ctx context.Context, message *sip.Message) {
	catalog.mu.Lock()
	transport2 := catalog.transport
	catalog.mu.Unlock()
	if transport2 == nil {
		return
	}
	_ = transport2.Send(ctx, message)
}

// viaHost 返回本地 Via host:port。
func (catalog *Catalog) viaHost() string {
	if catalog.LocalIP == "" {
		return sip.ProbeOutboundIP() + ":5060"
	}
	return catalog.LocalIP
}

// sipHeader 读取消息头域值（大小写不敏感）。
func sipHeader(message *sip.Message, name string) string {
	for _, value := range message.Headers {
		if strings.EqualFold(value[0], name) {
			return value[1]
		}
	}
	return ""
}

// serverHost 返回平台地址 host:port。
func (catalog *Catalog) serverHost() string {
	if catalog.ServerAddr == "" {
		return catalog.ServerID + ":5060"
	}
	return catalog.ServerAddr
}
