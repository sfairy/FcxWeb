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
func NewCascadeClient(s *Server, parentAddr, parentID, deviceID, username, password string) *CascadeClient {
	return &CascadeClient{
		server:     s,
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

func (c *sipCtlConn) addr() string {
	if c == nil || c.conn == nil {
		return ""
	}
	return c.conn.RemoteAddr().String()
}

func (c *sipCtlConn) localAddr() string {
	if c == nil || c.conn == nil {
		return ""
	}
	return c.conn.LocalAddr().String()
}

func (c *sipCtlConn) write(data []byte) error {
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.closed || c.conn == nil {
		return net.ErrClosed
	}
	_, err := c.conn.Write(data)
	return err
}

func (c *sipCtlConn) close() {
	c.mu.Lock()
	defer c.mu.Unlock()
	if !c.closed && c.conn != nil {
		c.closed = true
		c.conn.Close()
	}
}

// Start 启动注册与心跳，保持与上级平台的级联注册。
func (c *CascadeClient) Start() error {
	conn, err := net.Dial("udp", c.parentAddr)
	if err != nil {
		return err
	}
	c.conn = newSIPConn(conn)
	c.running = true
	go c.run()
	return nil
}

// Stop 注销并关闭级联连接。
func (c *CascadeClient) Stop() {
	c.running = false
	c.stopRelay()
	if c.isRegistered() {
		c.sendParentMessage("BYE", "", "")
	}
	if c.conn != nil {
		c.conn.close()
	}
}

// Status 返回级联状态描述。
func (c *CascadeClient) Status() string {
	if !c.running {
		return "stopped"
	}
	if c.isRegistered() {
		return "registered"
	}
	return "connecting"
}

// run 收上级平台下行报文。
func (c *CascadeClient) run() {
	buf := make([]byte, 64*1024)
	for c.running {
		if c.conn == nil || c.conn.conn == nil {
			return
		}
		_ = c.conn.conn.SetReadDeadline(time.Now().Add(time.Second))
		n, err := c.conn.conn.Read(buf)
		if err != nil {
			if ne, ok := err.(net.Error); ok && ne.Timeout() {
				c.keepalive()
				continue
			}
			return
		}
		msg, err := parseSIPMessage(buf[:n])
		if err != nil {
			continue
		}
		if msg.Method == "" {
			c.handleResponse(msg)
			continue
		}
		go c.dispatchRequest(msg)
	}
}

func (c *CascadeClient) dispatchRequest(msg *sipMessage) {
	peer := c.conn.conn.RemoteAddr()
	switch msg.Method {
	case "REGISTER":
		c.sendParentResponse(msg, peer, 401, "Unauthorized", challengeHeader(c.getChallenge()))
	case "MESSAGE":
		c.HandleQuery(msg, peer)
	case "SUBSCRIBE":
		c.HandleSubscribe(msg, peer)
	default:
		c.sendParentResponse(msg, peer, 200, "OK", "")
	}
}

// ---------- 注册与鉴权 ----------

func (c *CascadeClient) getChallenge() string {
	c.server.mu.RLock()
	nonce := c.server.nonce
	c.server.mu.RUnlock()
	if nonce == "" {
		nonce = newChallenge()
	}
	return nonce
}

func (c *CascadeClient) isRegistered() bool {
	c.server.mu.RLock()
	defer c.server.mu.RUnlock()
	if d, ok := c.server.devices[c.deviceID]; ok {
		return d.Registered
	}
	return false
}

func (c *CascadeClient) isFromParent(msg *sipMessage) bool {
	from := msg.get("From")
	return strings.Contains(from, c.parentID)
}

// sendRegister 发送 REGISTER（携带 Digest 鉴权）。
func (c *CascadeClient) sendRegister(auth bool) error {
	if c.conn == nil {
		return net.ErrClosed
	}
	from := "<sip:" + c.username + "@" + c.parentID + ">"
	to := "<sip:" + c.parentID + "@" + c.parentID + ">"
	extra := map[string]string{
		"Max-Forwards": "70",
		"Expires":      "3600",
		"Contact":      "<sip:" + c.deviceID + "@" + outboundHost(nil) + ">",
	}
	if auth {
		extra["Authorization"] = buildAuth(c.username, c.password, c.getChallenge())
	}
	data := buildRequest("REGISTER", "sip:"+c.parentID+":"+c.parentAddr, from, to,
		newCallID(), fmtCSeq(nextCSeq()), c.localAddr(), extra, "")
	return c.conn.write(data)
}

// buildAuthHeader 构造完整 Authorization 头。
func (c *CascadeClient) buildAuth(username, password, nonce string) string {
	return md5HexStr(username + ":" + password + ":" + nonce)
}

func (c *CascadeClient) keepalive() {
	if !c.running {
		return
	}
	body := `<?xml version="1.0"?>` +
		`<Notify><CmdType>Keepalive</CmdType><SN>` + newCatalogSN() + `</SN>` +
		`<DeviceID>` + escapeXML(c.deviceID) + `</DeviceID></Notify>`
	_ = c.sendParentMessage("MESSAGE", "", body)
}

func (c *CascadeClient) handleResponse(msg *sipMessage) {
	if msg.Code == 401 {
		_ = c.sendRegister(true)
		return
	}
	if msg.Code == 200 {
		c.server.mu.Lock()
		d, ok := c.server.devices[c.deviceID]
		if !ok {
			d = &DeviceInfo{ID: c.deviceID, Name: "cascade", Registered: false, Channels: map[string]*ChannelInfo{}}
			c.server.devices[c.deviceID] = d
		}
		d.Registered = true
		d.Online = true
		d.LastKeepalive = time.Now()
		if d.Channels == nil {
			d.Channels = map[string]*ChannelInfo{}
		}
		c.server.mu.Unlock()
		go func() {
			_ = c.pushCatalogIfChanged(c.deviceID + ":" + "online")
			_ = c.pushDeviceInfo(&DeviceInfo{ID: c.deviceID, Name: c.displayName()})
		}()
	}
}

func (c *CascadeClient) setRegisterError(err error) {
	c.server.mu.Lock()
	defer c.server.mu.Unlock()
	if d, ok := c.server.devices[c.deviceID]; ok {
		d.Registered = false
	}
}

// ---------- 报文收发 ----------

func (c *CascadeClient) sendParentMessage(method, uri, body string) error {
	if c.conn == nil {
		return net.ErrClosed
	}
	if uri == "" {
		uri = "sip:" + c.parentID + ":" + c.parentAddr
	}
	from := "<sip:" + c.username + "@" + c.parentID + ">"
	to := "<sip:" + c.parentID + "@" + c.parentID + ">"
	data := buildRequest(method, uri, from, to, newCallID(), fmtCSeq(nextCSeq()), c.localAddr(),
		map[string]string{"Max-Forwards": "70"}, body)
	return c.conn.write(data)
}

func (c *CascadeClient) sendParentNotify(eventID string, data string) error {
	return c.sendParentMessage("MESSAGE", "sip:"+c.parentID+":"+c.parentAddr, data)
}

func (c *CascadeClient) sendParentEventFallback(eventID string, data string) error {
	if c.isRegistered() {
		return c.sendParentNotify(eventID, data)
	}
	return c.sendParentMessage("NOTIFY", "sip:"+c.parentID+":"+c.parentAddr, data)
}

func (c *CascadeClient) sendParentResponse(msg *sipMessage, peer net.Addr, code int, reason, body string) {
	resp := newSIPMessage()
	resp.Code = code
	resp.Headers["Via"] = msg.get("Via")
	resp.Headers["From"] = msg.get("From")
	resp.Headers["To"] = msg.get("To") + ";tag=" + newTag()
	resp.Headers["Call-ID"] = msg.get("Call-ID")
	resp.Headers["CSeq"] = msg.get("CSeq")
	resp.Body = body
	_ = c.conn.write([]byte(resp.String()))
}

// ---------- 转发能力 ----------

// ForwardAlarm 向上级转发报警事件。
func (c *CascadeClient) ForwardAlarm(deviceID string, alarmType string) error {
	body := `<?xml version="1.0"?>` +
		`<Event><AlarmPriority>3</AlarmPriority><AlarmMethod>1</AlarmMethod>` +
		`<DeviceID>` + escapeXML(deviceID) + `</DeviceID>` +
		`<Describe>` + escapeXML(alarmType) + `</Describe>` +
		`<StartTime>` + formalTimeRange(time.Now()) + `</StartTime></Event>`
	return c.sendParentMessage("MESSAGE", "sip:"+c.parentID+":"+c.parentAddr, body)
}

// ForwardPosition 向上级转发设备位置。
func (c *CascadeClient) ForwardPosition(deviceID string, data string) error {
	return c.sendParentMessage("MESSAGE", "sip:"+c.parentID+":"+c.parentAddr, positionXML(deviceID, data))
}

// ForwardPTZPosition 向上级转发云台位置通知。
func (c *CascadeClient) ForwardPTZPosition(deviceID string, data string) error {
	body := `<?xml version="1.0"?>` +
		`<MobilePosition><DeviceID>` + escapeXML(deviceID) + `</DeviceID>` +
		`<PTZData>` + escapeXML(data) + `</PTZData>` +
		`<Time>` + formalTimeRange(time.Now()) + `</Time></MobilePosition>`
	return c.sendParentMessage("MESSAGE", "sip:"+c.parentID+":"+c.parentAddr, body)
}

// ForwardControlAck 向上级转发控制应答。
func (c *CascadeClient) ForwardControlAck(deviceID string) error {
	return c.sendParentMessage("MESSAGE", "sip:"+c.parentID+":"+c.parentAddr, "")
}

// ForwardDeviceControlEx 向上级转发带扩展字段的设备控制指令。
func (c *CascadeClient) ForwardDeviceControlEx(cmd, cmdType string) error {
	body := `<?xml version="1.0"?>` +
		`<Control><CmdType>` + escapeXML(cmdType) + `</CmdType>` +
		`<CmdKey><cmdName>` + escapeXML(cmd) + `</cmdName></CmdKey></Control>`
	return c.sendParentMessage("MESSAGE", "sip:"+c.parentID+":"+c.parentAddr, body)
}

// HandleQuery 处理上级平台查询（目录/设备信息/设备状态等）。
func (c *CascadeClient) HandleQuery(msg *sipMessage, peer net.Addr) {
	body := msg.Body
	cmdType := ""
	if i := strings.Index(body, "<CmdType>"); i >= 0 {
		rest := body[i+len("<CmdType>"):]
		if j := strings.Index(rest, "</CmdType>"); j >= 0 {
			cmdType = strings.TrimSpace(rest[:j])
		}
	}
	switch {
	case cmdType == "Catalog" || strings.Contains(body, "<DeviceList"):
		c.server.mu.RLock()
		chans := c.catalogItems(nil)
		c.server.mu.RUnlock()
		c.sendParentResponse(msg, peer, 200, "OK", catalogXML(c.cascadeDeviceID(), newCatalogSN(), chans))
	case cmdType == "DeviceInfo":
		c.server.mu.RLock()
		d := c.server.devices[c.deviceID]
		c.server.mu.RUnlock()
		resp := `<?xml version="1.0"?><Response><CmdType>DeviceInfo</CmdType><SN>` + newCatalogSN() +
			`</SN><DeviceID>` + escapeXML(c.deviceID) + `</DeviceID><DeviceName>` + escapeXML(c.displayName()) +
			`</DeviceName><Manufacturer>` + escapeXML(c.displayManufacturer()) + `</Manufacturer><Result>OK</Result></Response>`
		if d != nil && d.Name != "" {
			resp = strings.Replace(resp, escapeXML(c.displayName()), escapeXML(d.Name), 1)
		}
		c.sendParentResponse(msg, peer, 200, "OK", resp)
	default:
		c.sendParentResponse(msg, peer, 200, "OK", "")
	}
}

// HandleSubscribe 处理上级订阅请求。
func (c *CascadeClient) HandleSubscribe(msg *sipMessage, peer net.Addr) {
	c.sendParentResponse(msg, peer, 200, "OK", "")
}

// pushCatalog 主动向上级推送完整目录。
func (c *CascadeClient) pushCatalog() error {
	c.server.mu.RLock()
	chans := c.catalogItems(nil)
	c.server.mu.RUnlock()
	body := `<?xml version="1.0"?>` +
		`<Response><CmdType>Catalog</CmdType><SN>` + newCatalogSN() + `</SN>` +
		`<DeviceList>` + strings.Join(c.catalogItemXML(chans), "") + `</DeviceList></Response>`
	return c.sendParentMessage("MESSAGE", "sip:"+c.parentID+":"+c.parentAddr, body)
}

// pushCatalogIfChanged 目录变化时才推送。
func (c *CascadeClient) pushCatalogIfChanged(sig string) error {
	if c.lastCatalogSig == sig {
		return nil
	}
	c.lastCatalogSig = sig
	return c.pushCatalog()
}

// pushDeviceInfo 推送设备信息。
func (c *CascadeClient) pushDeviceInfo(d *DeviceInfo) error {
	c.server.mu.RLock()
	defer c.server.mu.RUnlock()
	_ = d
	return c.pushDeviceInfoLocked(d)
}

func (c *CascadeClient) pushDeviceInfoLocked(d *DeviceInfo) error {
	if d == nil || strings.TrimSpace(d.ID) == "" {
		return nil
	}
	body := `<?xml version="1.0"?><Response><CmdType>DeviceInfo</CmdType><SN>` + newCatalogSN() +
		`</SN><DeviceID>` + escapeXML(d.ID) + `</DeviceID><DeviceName>` + escapeXML(d.Name) +
		`</DeviceName><Manufacturer>` + escapeXML(c.displayManufacturer()) + `</Manufacturer>` +
		`<Model>ISMServer</Model><Firmware></Firmware><Result>OK</Result></Response>`
	return c.sendParentMessage("MESSAGE", "sip:"+c.parentID+":"+c.parentAddr, body)
}

// pushDeviceInfoWithRetry 带重试的设备信息推送。
func (c *CascadeClient) pushDeviceInfoWithRetry(d *DeviceInfo, retry int) error {
	var err error
	for i := 0; i < retry; i++ {
		if err = c.pushDeviceInfo(d); err == nil {
			return nil
		}
		time.Sleep(time.Duration(i+1) * time.Second)
	}
	return err
}

func (c *CascadeClient) stopRelay() {
	if c == nil {
		return
	}
	c.running = false
	if c.conn != nil {
		c.conn.mu.Lock()
		if c.conn.conn != nil && !c.conn.closed {
			_ = c.conn.conn.Close()
			c.conn.closed = true
		}
		c.conn.mu.Unlock()
		c.conn = nil
	}
}

// DeliverResponse 向上级平台投递事务响应。
func (c *CascadeClient) DeliverResponse(msg *sipMessage, peer net.Addr, code int, body string) {
	c.sendParentResponse(msg, peer, code, "", body)
}

// register 发起注册流程。
func (c *CascadeClient) register() error { return c.sendRegister(false) }

// autoPull 开启后自动向上级推目录/设备信息。
func (c *CascadeClient) autoPull(enabled bool) {
	c.lastCatalogSig = ""
	c.server.cfg.AutoPull = enabled
}

func (c *CascadeClient) cascadeDeviceID() string { return c.deviceID }

func (c *CascadeClient) displayName() string {
	if c.username != "" {
		return c.username
	}
	return c.deviceID
}

func (c *CascadeClient) displayManufacturer() string { return "ISMServer" }

func (c *CascadeClient) catalogItems(chans []*ChannelInfo) []*ChannelInfo {
	if chans != nil {
		return chans
	}
	out := []*ChannelInfo{}
	for _, d := range c.server.devices {
		for _, ch := range d.Channels {
			out = append(out, ch)
		}
	}
	return out
}

func (c *CascadeClient) catalogItemXML(chans []*ChannelInfo) []string {
	items := make([]string, 0, len(chans))
	for _, ch := range chans {
		items = append(items, `<Device><ID>`+escapeXML(ch.ID)+`</ID><Name>`+escapeXML(ch.Name)+
			`</Name><Parental>`+escapeXML(ch.DeviceID)+`</Parental><Status>`+escapeXML(ch.Status)+`</Status></Device>`)
	}
	return items
}

func (c *CascadeClient) outboundHost() string {
	if c.conn == nil {
		return "0.0.0.0"
	}
	host, _, err := net.SplitHostPort(c.conn.localAddr())
	if err != nil || host == "" {
		return c.conn.localAddr()
	}
	return host
}

func (c *CascadeClient) localAddr() string {
	if c.conn != nil {
		return c.conn.localAddr()
	}
	return "0.0.0.0:0"
}

// ---------- 订阅跟踪 ----------

func (c *CascadeClient) parentSubsFor(kind string) []*Subscription {
	c.server.mu.RLock()
	defer c.server.mu.RUnlock()
	out := []*Subscription{}
	for _, sub := range c.server.subs {
		if sub.Kind == kind {
			out = append(out, sub)
		}
	}
	return out
}

// fmtCSeq 格式化 CSeq 序号。
func fmtCSeq(n uint32) string {
	return strconv.FormatUint(uint64(n), 10)
}
