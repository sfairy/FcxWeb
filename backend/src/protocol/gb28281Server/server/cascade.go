package server

import (
	"net"
	"strconv"
	"strings"
	"sync"
	"time"
)

// CascadeClient 连接上级平台（级联）的 SIP 客户端。
type CascadeClient struct {
	server         *Server
	parentAddr     string // 上级 SIP 地址
	parentID       string // 上级平台 ID
	deviceID       string // 本级编号
	username       string
	password       string
	transport      string // UDP/TCP
	conn           *sipCtlConn
	running        bool
	lastCatalogSig string
}

// NewCascadeClient 创建级联客户端。
func NewCascadeClient(server *Server, parentAddr, parentID, deviceID, username, password string) *CascadeClient {
	return &CascadeClient{
		server:     server,
		parentAddr: parentAddr,
		parentID:   parentID,
		deviceID:   deviceID,
		username:   username,
		password:   password,
		transport:  "UDP",
	}
}

// sipCtlConn SIP over UDP/TCP 双向连接。
type sipCtlConn struct {
	mu     sync.Mutex
	conn   net.Conn
	closed bool
}

func newSIPConn(conn net.Conn) *sipCtlConn { return &sipCtlConn{conn: conn} }

func (sipCtlConn2 *sipCtlConn) addr() string {
	if sipCtlConn2 == nil || sipCtlConn2.conn == nil {
		return ""
	}
	return sipCtlConn2.conn.RemoteAddr().String()
}

func (sipCtlConn2 *sipCtlConn) localAddr() string {
	if sipCtlConn2 == nil || sipCtlConn2.conn == nil {
		return ""
	}
	return sipCtlConn2.conn.LocalAddr().String()
}

func (sipCtlConn2 *sipCtlConn) write(data []byte) error {
	sipCtlConn2.mu.Lock()
	defer sipCtlConn2.mu.Unlock()
	if sipCtlConn2.closed || sipCtlConn2.conn == nil {
		return net.ErrClosed
	}
	_, err := sipCtlConn2.conn.Write(data)
	return err
}

func (sipCtlConn2 *sipCtlConn) close() {
	sipCtlConn2.mu.Lock()
	defer sipCtlConn2.mu.Unlock()
	if !sipCtlConn2.closed && sipCtlConn2.conn != nil {
		sipCtlConn2.closed = true
		sipCtlConn2.conn.Close()
	}
}

// Start 启动注册与心跳，保持与上级平台的级联注册。
func (cascadeClient *CascadeClient) Start() error {
	conn, err := net.Dial("udp", cascadeClient.parentAddr)
	if err != nil {
		return err
	}
	cascadeClient.conn = newSIPConn(conn)
	cascadeClient.running = true
	go cascadeClient.run()
	return nil
}

// Stop 注销并关闭级联连接。
func (cascadeClient *CascadeClient) Stop() {
	cascadeClient.running = false
	cascadeClient.stopRelay()
	if cascadeClient.isRegistered() {
		cascadeClient.sendParentMessage("BYE", "", "")
	}
	if cascadeClient.conn != nil {
		cascadeClient.conn.close()
	}
}

// Status 返回级联状态描述。
func (cascadeClient *CascadeClient) Status() string {
	if !cascadeClient.running {
		return "stopped"
	}
	if cascadeClient.isRegistered() {
		return "registered"
	}
	return "connecting"
}

// run 收上级平台下行报文。
func (cascadeClient *CascadeClient) run() {
	buf := make([]byte, 64*1024)
	for cascadeClient.running {
		if cascadeClient.conn == nil || cascadeClient.conn.conn == nil {
			return
		}
		_ = cascadeClient.conn.conn.SetReadDeadline(time.Now().Add(time.Second))
		value, err := cascadeClient.conn.conn.Read(buf)
		if err != nil {
			if ne, ok := err.(net.Error); ok && ne.Timeout() {
				cascadeClient.keepalive()
				continue
			}
			return
		}
		msg, err := parseSIPMessage(buf[:value])
		if err != nil {
			continue
		}
		if msg.Method == "" {
			cascadeClient.handleResponse(msg)
			continue
		}
		go cascadeClient.dispatchRequest(msg)
	}
}

func (cascadeClient *CascadeClient) dispatchRequest(msg *sipMessage) {
	peer := cascadeClient.conn.conn.RemoteAddr()
	switch msg.Method {
	case "REGISTER":
		cascadeClient.sendParentResponse(msg, peer, 401, "Unauthorized", challengeHeader(cascadeClient.getChallenge()))
	case "MESSAGE":
		cascadeClient.HandleQuery(msg, peer)
	case "SUBSCRIBE":
		cascadeClient.HandleSubscribe(msg, peer)
	default:
		cascadeClient.sendParentResponse(msg, peer, 200, "OK", "")
	}
}

// ---------- 注册与鉴权 ----------

func (cascadeClient *CascadeClient) getChallenge() string {
	cascadeClient.server.mu.RLock()
	nonce := cascadeClient.server.nonce
	cascadeClient.server.mu.RUnlock()
	if nonce == "" {
		nonce = newChallenge()
	}
	return nonce
}

func (cascadeClient *CascadeClient) isRegistered() bool {
	cascadeClient.server.mu.RLock()
	defer cascadeClient.server.mu.RUnlock()
	if item, ok := cascadeClient.server.devices[cascadeClient.deviceID]; ok {
		return item.Registered
	}
	return false
}

func (cascadeClient *CascadeClient) isFromParent(msg *sipMessage) bool {
	from := msg.get("From")
	return strings.Contains(from, cascadeClient.parentID)
}

// sendRegister 发送 REGISTER（携带 Digest 鉴权）。
func (cascadeClient *CascadeClient) sendRegister(auth bool) error {
	if cascadeClient.conn == nil {
		return net.ErrClosed
	}
	from := "<sip:" + cascadeClient.username + "@" + cascadeClient.parentID + ">"
	to := "<sip:" + cascadeClient.parentID + "@" + cascadeClient.parentID + ">"
	extra := map[string]string{
		"Max-Forwards": "70",
		"Expires":      "3600",
		"Contact":      "<sip:" + cascadeClient.deviceID + "@" + outboundHost(nil) + ">",
	}
	if auth {
		extra["Authorization"] = buildAuth(cascadeClient.username, cascadeClient.password, cascadeClient.getChallenge())
	}
	data := buildRequest("REGISTER", "sip:"+cascadeClient.parentID+":"+cascadeClient.parentAddr, from, to,
		newCallID(), fmtCSeq(nextCSeq()), cascadeClient.localAddr(), extra, "")
	return cascadeClient.conn.write(data)
}

// buildAuthHeader 构造完整 Authorization 头。
func (cascadeClient *CascadeClient) buildAuth(username, password, nonce string) string {
	return md5HexStr(username + ":" + password + ":" + nonce)
}

func (cascadeClient *CascadeClient) keepalive() {
	if !cascadeClient.running {
		return
	}
	body := `<?xml version="1.0"?>` +
		`<Notify><CmdType>Keepalive</CmdType><SN>` + newCatalogSN() + `</SN>` +
		`<DeviceID>` + escapeXML(cascadeClient.deviceID) + `</DeviceID></Notify>`
	_ = cascadeClient.sendParentMessage("MESSAGE", "", body)
}

func (cascadeClient *CascadeClient) handleResponse(msg *sipMessage) {
	if msg.Code == 401 {
		_ = cascadeClient.sendRegister(true)
		return
	}
	if msg.Code == 200 {
		cascadeClient.server.mu.Lock()
		item, ok := cascadeClient.server.devices[cascadeClient.deviceID]
		if !ok {
			item = &DeviceInfo{ID: cascadeClient.deviceID, Name: "cascade", Registered: false, Channels: map[string]*ChannelInfo{}}
			cascadeClient.server.devices[cascadeClient.deviceID] = item
		}
		item.Registered = true
		item.Online = true
		item.LastKeepalive = time.Now()
		if item.Channels == nil {
			item.Channels = map[string]*ChannelInfo{}
		}
		cascadeClient.server.mu.Unlock()
		go func() {
			_ = cascadeClient.pushCatalogIfChanged(cascadeClient.deviceID + ":" + "online")
			_ = cascadeClient.pushDeviceInfo(&DeviceInfo{ID: cascadeClient.deviceID, Name: cascadeClient.displayName()})
		}()
	}
}

func (cascadeClient *CascadeClient) setRegisterError(err error) {
	cascadeClient.server.mu.Lock()
	defer cascadeClient.server.mu.Unlock()
	if item, ok := cascadeClient.server.devices[cascadeClient.deviceID]; ok {
		item.Registered = false
	}
}

// ---------- 报文收发 ----------

func (cascadeClient *CascadeClient) sendParentMessage(method, uri, body string) error {
	if cascadeClient.conn == nil {
		return net.ErrClosed
	}
	if uri == "" {
		uri = "sip:" + cascadeClient.parentID + ":" + cascadeClient.parentAddr
	}
	from := "<sip:" + cascadeClient.username + "@" + cascadeClient.parentID + ">"
	to := "<sip:" + cascadeClient.parentID + "@" + cascadeClient.parentID + ">"
	data := buildRequest(method, uri, from, to, newCallID(), fmtCSeq(nextCSeq()), cascadeClient.localAddr(),
		map[string]string{"Max-Forwards": "70"}, body)
	return cascadeClient.conn.write(data)
}

func (cascadeClient *CascadeClient) sendParentNotify(eventID string, data string) error {
	return cascadeClient.sendParentMessage("MESSAGE", "sip:"+cascadeClient.parentID+":"+cascadeClient.parentAddr, data)
}

func (cascadeClient *CascadeClient) sendParentEventFallback(eventID string, data string) error {
	if cascadeClient.isRegistered() {
		return cascadeClient.sendParentNotify(eventID, data)
	}
	return cascadeClient.sendParentMessage("NOTIFY", "sip:"+cascadeClient.parentID+":"+cascadeClient.parentAddr, data)
}

func (cascadeClient *CascadeClient) sendParentResponse(msg *sipMessage, peer net.Addr, code int, reason, body string) {
	resp := newSIPMessage()
	resp.Code = code
	resp.Headers["Via"] = msg.get("Via")
	resp.Headers["From"] = msg.get("From")
	resp.Headers["To"] = msg.get("To") + ";tag=" + newTag()
	resp.Headers["Call-ID"] = msg.get("Call-ID")
	resp.Headers["CSeq"] = msg.get("CSeq")
	resp.Body = body
	_ = cascadeClient.conn.write([]byte(resp.String()))
}

// ---------- 转发能力 ----------

// ForwardAlarm 向上级转发报警事件。
func (cascadeClient *CascadeClient) ForwardAlarm(deviceID string, alarmType string) error {
	body := `<?xml version="1.0"?>` +
		`<Event><AlarmPriority>3</AlarmPriority><AlarmMethod>1</AlarmMethod>` +
		`<DeviceID>` + escapeXML(deviceID) + `</DeviceID>` +
		`<Describe>` + escapeXML(alarmType) + `</Describe>` +
		`<StartTime>` + formalTimeRange(time.Now()) + `</StartTime></Event>`
	return cascadeClient.sendParentMessage("MESSAGE", "sip:"+cascadeClient.parentID+":"+cascadeClient.parentAddr, body)
}

// ForwardPosition 向上级转发设备位置。
func (cascadeClient *CascadeClient) ForwardPosition(deviceID string, data string) error {
	return cascadeClient.sendParentMessage("MESSAGE", "sip:"+cascadeClient.parentID+":"+cascadeClient.parentAddr, positionXML(deviceID, data))
}

// ForwardPTZPosition 向上级转发云台位置通知。
func (cascadeClient *CascadeClient) ForwardPTZPosition(deviceID string, data string) error {
	body := `<?xml version="1.0"?>` +
		`<MobilePosition><DeviceID>` + escapeXML(deviceID) + `</DeviceID>` +
		`<PTZData>` + escapeXML(data) + `</PTZData>` +
		`<Time>` + formalTimeRange(time.Now()) + `</Time></MobilePosition>`
	return cascadeClient.sendParentMessage("MESSAGE", "sip:"+cascadeClient.parentID+":"+cascadeClient.parentAddr, body)
}

// ForwardControlAck 向上级转发控制应答。
func (cascadeClient *CascadeClient) ForwardControlAck(deviceID string) error {
	return cascadeClient.sendParentMessage("MESSAGE", "sip:"+cascadeClient.parentID+":"+cascadeClient.parentAddr, "")
}

// ForwardDeviceControlEx 向上级转发带扩展字段的设备控制指令。
func (cascadeClient *CascadeClient) ForwardDeviceControlEx(cmd, cmdType string) error {
	body := `<?xml version="1.0"?>` +
		`<Control><CmdType>` + escapeXML(cmdType) + `</CmdType>` +
		`<CmdKey><cmdName>` + escapeXML(cmd) + `</cmdName></CmdKey></Control>`
	return cascadeClient.sendParentMessage("MESSAGE", "sip:"+cascadeClient.parentID+":"+cascadeClient.parentAddr, body)
}

// HandleQuery 处理上级平台查询（目录/设备信息/设备状态等）。
func (cascadeClient *CascadeClient) HandleQuery(msg *sipMessage, peer net.Addr) {
	body := msg.Body
	cmdType := ""
	if i := strings.Index(body, "<CmdType>"); i >= 0 {
		rest := body[i+len("<CmdType>"):]
		if value := strings.Index(rest, "</CmdType>"); value >= 0 {
			cmdType = strings.TrimSpace(rest[:value])
		}
	}
	switch {
	case cmdType == "Catalog" || strings.Contains(body, "<DeviceList"):
		cascadeClient.server.mu.RLock()
		chans := cascadeClient.catalogItems(nil)
		cascadeClient.server.mu.RUnlock()
		cascadeClient.sendParentResponse(msg, peer, 200, "OK", catalogXML(cascadeClient.cascadeDeviceID(), newCatalogSN(), chans))
	case cmdType == "DeviceInfo":
		cascadeClient.server.mu.RLock()
		item := cascadeClient.server.devices[cascadeClient.deviceID]
		cascadeClient.server.mu.RUnlock()
		resp := `<?xml version="1.0"?><Response><CmdType>DeviceInfo</CmdType><SN>` + newCatalogSN() +
			`</SN><DeviceID>` + escapeXML(cascadeClient.deviceID) + `</DeviceID><DeviceName>` + escapeXML(cascadeClient.displayName()) +
			`</DeviceName><Manufacturer>` + escapeXML(cascadeClient.displayManufacturer()) + `</Manufacturer><Result>OK</Result></Response>`
		if item != nil && item.Name != "" {
			resp = strings.Replace(resp, escapeXML(cascadeClient.displayName()), escapeXML(item.Name), 1)
		}
		cascadeClient.sendParentResponse(msg, peer, 200, "OK", resp)
	default:
		cascadeClient.sendParentResponse(msg, peer, 200, "OK", "")
	}
}

// HandleSubscribe 处理上级订阅请求。
func (cascadeClient *CascadeClient) HandleSubscribe(msg *sipMessage, peer net.Addr) {
	cascadeClient.sendParentResponse(msg, peer, 200, "OK", "")
}

// pushCatalog 主动向上级推送完整目录。
func (cascadeClient *CascadeClient) pushCatalog() error {
	cascadeClient.server.mu.RLock()
	chans := cascadeClient.catalogItems(nil)
	cascadeClient.server.mu.RUnlock()
	body := `<?xml version="1.0"?>` +
		`<Response><CmdType>Catalog</CmdType><SN>` + newCatalogSN() + `</SN>` +
		`<DeviceList>` + strings.Join(cascadeClient.catalogItemXML(chans), "") + `</DeviceList></Response>`
	return cascadeClient.sendParentMessage("MESSAGE", "sip:"+cascadeClient.parentID+":"+cascadeClient.parentAddr, body)
}

// pushCatalogIfChanged 目录变化时才推送。
func (cascadeClient *CascadeClient) pushCatalogIfChanged(sig string) error {
	if cascadeClient.lastCatalogSig == sig {
		return nil
	}
	cascadeClient.lastCatalogSig = sig
	return cascadeClient.pushCatalog()
}

// pushDeviceInfo 推送设备信息。
func (cascadeClient *CascadeClient) pushDeviceInfo(deviceInfo *DeviceInfo) error {
	cascadeClient.server.mu.RLock()
	defer cascadeClient.server.mu.RUnlock()
	_ = deviceInfo
	return cascadeClient.pushDeviceInfoLocked(deviceInfo)
}

func (cascadeClient *CascadeClient) pushDeviceInfoLocked(deviceInfo *DeviceInfo) error {
	if deviceInfo == nil || strings.TrimSpace(deviceInfo.ID) == "" {
		return nil
	}
	body := `<?xml version="1.0"?><Response><CmdType>DeviceInfo</CmdType><SN>` + newCatalogSN() +
		`</SN><DeviceID>` + escapeXML(deviceInfo.ID) + `</DeviceID><DeviceName>` + escapeXML(deviceInfo.Name) +
		`</DeviceName><Manufacturer>` + escapeXML(cascadeClient.displayManufacturer()) + `</Manufacturer>` +
		`<Model>ISMServer</Model><Firmware></Firmware><Result>OK</Result></Response>`
	return cascadeClient.sendParentMessage("MESSAGE", "sip:"+cascadeClient.parentID+":"+cascadeClient.parentAddr, body)
}

// pushDeviceInfoWithRetry 带重试的设备信息推送。
func (cascadeClient *CascadeClient) pushDeviceInfoWithRetry(deviceInfo *DeviceInfo, retry int) error {
	var err error
	for i := 0; i < retry; i++ {
		if err = cascadeClient.pushDeviceInfo(deviceInfo); err == nil {
			return nil
		}
		time.Sleep(time.Duration(i+1) * time.Second)
	}
	return err
}

func (cascadeClient *CascadeClient) stopRelay() {
	if cascadeClient == nil {
		return
	}
	cascadeClient.running = false
	if cascadeClient.conn != nil {
		cascadeClient.conn.mu.Lock()
		if cascadeClient.conn.conn != nil && !cascadeClient.conn.closed {
			_ = cascadeClient.conn.conn.Close()
			cascadeClient.conn.closed = true
		}
		cascadeClient.conn.mu.Unlock()
		cascadeClient.conn = nil
	}
}

// DeliverResponse 向上级平台投递事务响应。
func (cascadeClient *CascadeClient) DeliverResponse(msg *sipMessage, peer net.Addr, code int, body string) {
	cascadeClient.sendParentResponse(msg, peer, code, "", body)
}

// register 发起注册流程。
func (cascadeClient *CascadeClient) register() error { return cascadeClient.sendRegister(false) }

// autoPull 开启后自动向上级推目录/设备信息。
func (cascadeClient *CascadeClient) autoPull(enabled bool) {
	cascadeClient.lastCatalogSig = ""
	cascadeClient.server.cfg.AutoPull = enabled
}

func (cascadeClient *CascadeClient) cascadeDeviceID() string { return cascadeClient.deviceID }

func (cascadeClient *CascadeClient) displayName() string {
	if cascadeClient.username != "" {
		return cascadeClient.username
	}
	return cascadeClient.deviceID
}

func (cascadeClient *CascadeClient) displayManufacturer() string { return "ISMServer" }

func (cascadeClient *CascadeClient) catalogItems(chans []*ChannelInfo) []*ChannelInfo {
	if chans != nil {
		return chans
	}
	out := []*ChannelInfo{}
	for _, value := range cascadeClient.server.devices {
		for _, ch := range value.Channels {
			out = append(out, ch)
		}
	}
	return out
}

func (cascadeClient *CascadeClient) catalogItemXML(chans []*ChannelInfo) []string {
	items := make([]string, 0, len(chans))
	for _, ch := range chans {
		items = append(items, `<Device><ID>`+escapeXML(ch.ID)+`</ID><Name>`+escapeXML(ch.Name)+
			`</Name><Parental>`+escapeXML(ch.DeviceID)+`</Parental><Status>`+escapeXML(ch.Status)+`</Status></Device>`)
	}
	return items
}

func (cascadeClient *CascadeClient) outboundHost() string {
	if cascadeClient.conn == nil {
		return "0.0.0.0"
	}
	host, _, err := net.SplitHostPort(cascadeClient.conn.localAddr())
	if err != nil || host == "" {
		return cascadeClient.conn.localAddr()
	}
	return host
}

func (cascadeClient *CascadeClient) localAddr() string {
	if cascadeClient.conn != nil {
		return cascadeClient.conn.localAddr()
	}
	return "0.0.0.0:0"
}

// ---------- 订阅跟踪 ----------

func (cascadeClient *CascadeClient) parentSubsFor(kind string) []*Subscription {
	cascadeClient.server.mu.RLock()
	defer cascadeClient.server.mu.RUnlock()
	out := []*Subscription{}
	for _, sub := range cascadeClient.server.subs {
		if sub.Kind == kind {
			out = append(out, sub)
		}
	}
	return out
}

// fmtCSeq 格式化 CSeq 序号。
func fmtCSeq(count uint32) string {
	return strconv.FormatUint(uint64(count), 10)
}
