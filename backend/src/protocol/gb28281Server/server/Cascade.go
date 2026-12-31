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

func (currentSipCtlConn *sipCtlConn) addr() string {
	if currentSipCtlConn == nil || currentSipCtlConn.conn == nil {
		return ""
	}
	return currentSipCtlConn.conn.RemoteAddr().String()
}

func (currentSipCtlConn *sipCtlConn) localAddr() string {
	if currentSipCtlConn == nil || currentSipCtlConn.conn == nil {
		return ""
	}
	return currentSipCtlConn.conn.LocalAddr().String()
}

func (currentSipCtlConn *sipCtlConn) write(payloadBuffer []byte) error {
	currentSipCtlConn.mu.Lock()
	defer currentSipCtlConn.mu.Unlock()
	if currentSipCtlConn.closed || currentSipCtlConn.conn == nil {
		return net.ErrClosed
	}
	_, err := currentSipCtlConn.conn.Write(payloadBuffer)
	return err
}

func (currentSipCtlConn *sipCtlConn) close() {
	currentSipCtlConn.mu.Lock()
	defer currentSipCtlConn.mu.Unlock()
	if !currentSipCtlConn.closed && currentSipCtlConn.conn != nil {
		currentSipCtlConn.closed = true
		currentSipCtlConn.conn.Close()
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
	payloadBuffer := make([]byte, 64*1024)
	for cascadeClient.running {
		if cascadeClient.conn == nil || cascadeClient.conn.conn == nil {
			return
		}
		_ = cascadeClient.conn.conn.SetReadDeadline(time.Now().Add(time.Second))
		clientValue, err := cascadeClient.conn.conn.Read(payloadBuffer)
		if err != nil {
			if ne, ok := err.(net.Error); ok && ne.Timeout() {
				cascadeClient.keepalive()
				continue
			}
			return
		}
		clientMessage, err := parseSIPMessage(payloadBuffer[:clientValue])
		if err != nil {
			continue
		}
		if clientMessage.Method == "" {
			cascadeClient.handleResponse(clientMessage)
			continue
		}
		go cascadeClient.dispatchRequest(clientMessage)
	}
}

func (cascadeClient *CascadeClient) dispatchRequest(alarmMessage *sipMessage) {
	peer := cascadeClient.conn.conn.RemoteAddr()
	switch alarmMessage.Method {
	case "REGISTER":
		cascadeClient.sendParentResponse(alarmMessage, peer, 401, "Unauthorized", challengeHeader(cascadeClient.getChallenge()))
	case "MESSAGE":
		cascadeClient.HandleQuery(alarmMessage, peer)
	case "SUBSCRIBE":
		cascadeClient.HandleSubscribe(alarmMessage, peer)
	default:
		cascadeClient.sendParentResponse(alarmMessage, peer, 200, "OK", "")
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
	if registeredItem, ok := cascadeClient.server.devices[cascadeClient.deviceID]; ok {
		return registeredItem.Registered
	}
	return false
}

func (cascadeClient *CascadeClient) isFromParent(alarmMessage *sipMessage) bool {
	from := alarmMessage.get("From")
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
	registerData := buildRequest("REGISTER", "sip:"+cascadeClient.parentID+":"+cascadeClient.parentAddr, from, to,
		newCallID(), fmtCSeq(nextCSeq()), cascadeClient.localAddr(), extra, "")
	return cascadeClient.conn.write(registerData)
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

func (cascadeClient *CascadeClient) handleResponse(alarmMessage *sipMessage) {
	if alarmMessage.Code == 401 {
		_ = cascadeClient.sendRegister(true)
		return
	}
	if alarmMessage.Code == 200 {
		cascadeClient.server.mu.Lock()
		responseItem, ok := cascadeClient.server.devices[cascadeClient.deviceID]
		if !ok {
			responseItem = &DeviceInfo{ID: cascadeClient.deviceID, Name: "cascade", Registered: false, Channels: map[string]*ChannelInfo{}}
			cascadeClient.server.devices[cascadeClient.deviceID] = responseItem
		}
		responseItem.Registered = true
		responseItem.Online = true
		responseItem.LastKeepalive = time.Now()
		if responseItem.Channels == nil {
			responseItem.Channels = map[string]*ChannelInfo{}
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
	if registerItem, ok := cascadeClient.server.devices[cascadeClient.deviceID]; ok {
		registerItem.Registered = false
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
	parentData := buildRequest(method, uri, from, to, newCallID(), fmtCSeq(nextCSeq()), cascadeClient.localAddr(),
		map[string]string{"Max-Forwards": "70"}, body)
	return cascadeClient.conn.write(parentData)
}

func (cascadeClient *CascadeClient) sendParentNotify(eventID string, payloadText string) error {
	return cascadeClient.sendParentMessage("MESSAGE", "sip:"+cascadeClient.parentID+":"+cascadeClient.parentAddr, payloadText)
}

func (cascadeClient *CascadeClient) sendParentEventFallback(eventID string, payloadText string) error {
	if cascadeClient.isRegistered() {
		return cascadeClient.sendParentNotify(eventID, payloadText)
	}
	return cascadeClient.sendParentMessage("NOTIFY", "sip:"+cascadeClient.parentID+":"+cascadeClient.parentAddr, payloadText)
}

func (cascadeClient *CascadeClient) sendParentResponse(alarmMessage *sipMessage, peer net.Addr, code int, reason, body string) {
	resp := newSIPMessage()
	resp.Code = code
	resp.Headers["Via"] = alarmMessage.get("Via")
	resp.Headers["From"] = alarmMessage.get("From")
	resp.Headers["To"] = alarmMessage.get("To") + ";tag=" + newTag()
	resp.Headers["Call-ID"] = alarmMessage.get("Call-ID")
	resp.Headers["CSeq"] = alarmMessage.get("CSeq")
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
func (cascadeClient *CascadeClient) ForwardPosition(deviceID string, payloadText string) error {
	return cascadeClient.sendParentMessage("MESSAGE", "sip:"+cascadeClient.parentID+":"+cascadeClient.parentAddr, positionXML(deviceID, payloadText))
}

// ForwardPTZPosition 向上级转发云台位置通知。
func (cascadeClient *CascadeClient) ForwardPTZPosition(deviceID string, payloadText string) error {
	body := `<?xml version="1.0"?>` +
		`<MobilePosition><DeviceID>` + escapeXML(deviceID) + `</DeviceID>` +
		`<PTZData>` + escapeXML(payloadText) + `</PTZData>` +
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
func (cascadeClient *CascadeClient) HandleQuery(alarmMessage *sipMessage, peer net.Addr) {
	body := alarmMessage.Body
	cmdType := ""
	if i := strings.Index(body, "<CmdType>"); i >= 0 {
		rest := body[i+len("<CmdType>"):]
		if numberValue := strings.Index(rest, "</CmdType>"); numberValue >= 0 {
			cmdType = strings.TrimSpace(rest[:numberValue])
		}
	}
	switch {
	case cmdType == "Catalog" || strings.Contains(body, "<DeviceList"):
		cascadeClient.server.mu.RLock()
		chans := cascadeClient.catalogItems(nil)
		cascadeClient.server.mu.RUnlock()
		cascadeClient.sendParentResponse(alarmMessage, peer, 200, "OK", catalogXML(cascadeClient.cascadeDeviceID(), newCatalogSN(), chans))
	case cmdType == "DeviceInfo":
		cascadeClient.server.mu.RLock()
		clientItem := cascadeClient.server.devices[cascadeClient.deviceID]
		cascadeClient.server.mu.RUnlock()
		resp := `<?xml version="1.0"?><Response><CmdType>DeviceInfo</CmdType><SN>` + newCatalogSN() +
			`</SN><DeviceID>` + escapeXML(cascadeClient.deviceID) + `</DeviceID><DeviceName>` + escapeXML(cascadeClient.displayName()) +
			`</DeviceName><Manufacturer>` + escapeXML(cascadeClient.displayManufacturer()) + `</Manufacturer><Result>OK</Result></Response>`
		if clientItem != nil && clientItem.Name != "" {
			resp = strings.Replace(resp, escapeXML(cascadeClient.displayName()), escapeXML(clientItem.Name), 1)
		}
		cascadeClient.sendParentResponse(alarmMessage, peer, 200, "OK", resp)
	default:
		cascadeClient.sendParentResponse(alarmMessage, peer, 200, "OK", "")
	}
}

// HandleSubscribe 处理上级订阅请求。
func (cascadeClient *CascadeClient) HandleSubscribe(alarmMessage *sipMessage, peer net.Addr) {
	cascadeClient.sendParentResponse(alarmMessage, peer, 200, "OK", "")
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
func (cascadeClient *CascadeClient) DeliverResponse(alarmMessage *sipMessage, peer net.Addr, code int, body string) {
	cascadeClient.sendParentResponse(alarmMessage, peer, code, "", body)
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
	for _, catalogValue := range cascadeClient.server.devices {
		for _, ch := range catalogValue.Channels {
			out = append(out, ch)
		}
	}
	return out
}

func (cascadeClient *CascadeClient) catalogItemXML(chans []*ChannelInfo) []string {
	xmlList := make([]string, 0, len(chans))
	for _, ch := range chans {
		xmlList = append(xmlList, `<Device><ID>`+escapeXML(ch.ID)+`</ID><Name>`+escapeXML(ch.Name)+
			`</Name><Parental>`+escapeXML(ch.DeviceID)+`</Parental><Status>`+escapeXML(ch.Status)+`</Status></Device>`)
	}
	return xmlList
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
