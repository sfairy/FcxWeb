package server

import (
	"context"
	"fmt"
	"net"
	"strconv"
	"sync"
	"time"
)

// Server GB28181 SIP 服务端。
type Server struct {
	mu       sync.RWMutex
	cfg      ServerConfig
	hooks    *ServerHooks
	hub      *ServerHub
	registry *StreamRegistry

	conn    net.PacketConn
	cancel  context.CancelFunc
	running bool
	startAt time.Time

	devices     map[string]*DeviceInfo
	pending     map[string]*ControlPending
	controls    map[string][]*ControlPending
	leases      map[string]*TalkLease
	subs        map[string]*Subscription
	nonce       string
	nonceAt     time.Time
	streamStops map[string]context.CancelFunc

	// cascade 级联上级客户端列表
	cascade []*CascadeClient

	outbox     map[string]net.Addr // 设备信令地址表（响应回程）
	audioSinks map[string]func([]byte)
	tracer     *TraceLogger
}

// New 创建 GB28181 服务端实例。
func New(cfg ServerConfig) *Server {
	if cfg.SIPPort == 0 {
		cfg.SIPPort = 5060
	}
	if cfg.SIPID == "" {
		cfg.SIPID = "34020000000000000001"
	}
	if cfg.SIPDomain == "" {
		cfg.SIPDomain = "3402000000"
	}
	if cfg.MediaPortMin == 0 {
		cfg.MediaPortMin, cfg.MediaPortMax = 30000, 39999
	}
	if cfg.KeepaliveGap == 0 {
		cfg.KeepaliveGap = 3
	}
	server := &Server{
		cfg:         cfg,
		hub:         newHub(),
		registry:    newRegistry(),
		devices:     map[string]*DeviceInfo{},
		pending:     map[string]*ControlPending{},
		controls:    map[string][]*ControlPending{},
		leases:      map[string]*TalkLease{},
		subs:        map[string]*Subscription{},
		streamStops: map[string]context.CancelFunc{},
		outbox:      map[string]net.Addr{},
		cascade:     []*CascadeClient{},
	}
	server.loadPersist()
	return server
}

// Config 返回当前配置副本。
func (server *Server) Config() ServerConfig {
	server.mu.RLock()
	defer server.mu.RUnlock()
	return server.cfg
}

// SetHooks 挂载设备事件钩子。
func (server *Server) SetHooks(serverHooks *ServerHooks) {
	server.mu.Lock()
	server.hooks = serverHooks
	server.mu.Unlock()
}

// Hub 返回事件总线。
func (server *Server) Hub() *ServerHub { return server.hub }

// Registry 返回会话注册表。
func (server *Server) Registry() *StreamRegistry { return server.registry }

// Start 启动 SIP 监听与保活维护循环。
func (server *Server) Start() error {
	server.mu.Lock()
	if server.running {
		server.mu.Unlock()
		return fmt.Errorf("gb28181 server already running")
	}
	conn, err := net.ListenPacket("udp", ":"+strconv.Itoa(server.cfg.SIPPort))
	if err != nil {
		server.mu.Unlock()
		return fmt.Errorf("gb28181 listen: %w", err)
	}
	ctx, cancel := context.WithCancel(context.Background())
	server.conn = conn
	server.cancel = cancel
	server.running = true
	server.startAt = time.Now()
	server.mu.Unlock()

	go server.run(ctx)
	go server.maintainLoop(ctx)
	return nil
}

// Stop 停止服务并释放全部会话。
func (server *Server) Stop() {
	server.mu.Lock()
	if !server.running {
		server.mu.Unlock()
		return
	}
	server.running = false
	cancel, conn := server.cancel, server.conn
	server.cancel, server.conn = nil, nil
	server.stopAllLocked()
	server.mu.Unlock()
	if cancel != nil {
		cancel()
	}
	if conn != nil {
		conn.Close()
	}
	server.stopCascadeRelay()
}

func (server *Server) stopAllLocked() {
	server.cancelAllStreamStops()
	for _, ls := range server.registry.sessions {
		server.cancelCtx(ls)
	}
}

func (server *Server) cancelCtx(ls *LiveSession) {
	if ls.cancel != nil {
		ls.cancel()
	}
}

// ---------- SIP 主循环 ----------

func (server *Server) run(ctx context.Context) {
	payloadBuffer := make([]byte, 64*1024)
	for {
		select {
		case <-ctx.Done():
			return
		default:
		}
		if server.conn == nil {
			return
		}
		_ = server.conn.SetReadDeadline(time.Now().Add(time.Second))
		serverValue, peer, err := server.conn.ReadFrom(payloadBuffer)
		if err != nil {
			if ne, ok := err.(net.Error); ok && ne.Timeout() {
				continue
			}
			return
		}
		serverMessage, err := parseSIPMessage(payloadBuffer[:serverValue])
		if err != nil {
			continue
		}
		server.mu.Lock()
		server.outbox[serverMessage.get("From")] = peer
		server.mu.Unlock()
		go server.handleMsg(serverMessage, peer)
	}
}

func (server *Server) handleMsg(alarmMessage *sipMessage, peer net.Addr) {
	switch alarmMessage.Method {
	case "REGISTER":
		server.handleRegister(alarmMessage, peer)
	case "MESSAGE":
		server.handleMessage(alarmMessage, peer)
	case "INVITE":
		server.handleRemoteInvite(alarmMessage, peer)
	case "BYE":
		server.handleCancel(alarmMessage, peer)
	case "SUBSCRIBE":
		server.handleSubscribe(alarmMessage, peer)
	case "NOTIFY":
		server.handleNotify(alarmMessage, peer)
	case "INFO":
		server.handleDeviceControl(alarmMessage, peer)
	default:
		server.sendGenericResponse(alarmMessage, peer, 501, "Not Implemented")
	}
}

func (server *Server) reply(alarmMessage *sipMessage, peer net.Addr, code int, reason string) {
	server.replyWith(alarmMessage, peer, code, reason, "", nil)
}

// replyEx 发送携带自定义头的 SIP 响应。
func (server *Server) replyEx(alarmMessage *sipMessage, peer net.Addr, code int, reason string, extra map[string]string) {
	server.replyWith(alarmMessage, peer, code, reason, "", extra)
}

// replyWithBody 发送携带 XML 主体的 SIP 响应。
func (server *Server) replyWithBody(alarmMessage *sipMessage, peer net.Addr, code int, reason, body string) {
	server.replyWith(alarmMessage, peer, code, reason, body, nil)
}

func (server *Server) replyWith(alarmMessage *sipMessage, peer net.Addr, code int, reason, body string, extra map[string]string) {
	resp := newSIPMessage()
	resp.Code = code
	resp.Headers["Via"] = alarmMessage.get("Via")
	resp.Headers["From"] = alarmMessage.get("From")
	if tag := alarmMessage.toTag; tag != "" {
		resp.Headers["To"] = alarmMessage.get("To") + ";tag=" + tag
	} else {
		resp.Headers["To"] = alarmMessage.get("To") + ";tag=" + newTag()
	}
	resp.Headers["Call-ID"] = alarmMessage.get("Call-ID")
	resp.Headers["CSeq"] = alarmMessage.get("CSeq")
	resp.Headers["Server"] = "ISMServer GB28181"
	for replyKey, replyValue := range extra {
		resp.Headers[replyKey] = replyValue
	}
	resp.Body = body
	if server.conn != nil && peer != nil {
		_, _ = server.conn.WriteTo([]byte(resp.String()), peer)
	}
}
