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

	outbox map[string]net.Addr // 设备信令地址表（响应回程）
	tracer *TraceLogger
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
	s := &Server{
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
	s.loadPersist()
	return s
}

// Config 返回当前配置副本。
func (s *Server) Config() ServerConfig {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return s.cfg
}

// SetHooks 挂载设备事件钩子。
func (s *Server) SetHooks(h *ServerHooks) {
	s.mu.Lock()
	s.hooks = h
	s.mu.Unlock()
}

// Hub 返回事件总线。
func (s *Server) Hub() *ServerHub { return s.hub }

// Registry 返回会话注册表。
func (s *Server) Registry() *StreamRegistry { return s.registry }

// Start 启动 SIP 监听与保活维护循环。
func (s *Server) Start() error {
	s.mu.Lock()
	if s.running {
		s.mu.Unlock()
		return fmt.Errorf("gb28181 server already running")
	}
	conn, err := net.ListenPacket("udp", ":"+strconv.Itoa(s.cfg.SIPPort))
	if err != nil {
		s.mu.Unlock()
		return fmt.Errorf("gb28181 listen: %w", err)
	}
	ctx, cancel := context.WithCancel(context.Background())
	s.conn = conn
	s.cancel = cancel
	s.running = true
	s.startAt = time.Now()
	s.mu.Unlock()

	go s.run(ctx)
	go s.maintainLoop(ctx)
	return nil
}

// Stop 停止服务并释放全部会话。
func (s *Server) Stop() {
	s.mu.Lock()
	if !s.running {
		s.mu.Unlock()
		return
	}
	s.running = false
	cancel, conn := s.cancel, s.conn
	s.cancel, s.conn = nil, nil
	s.stopAllLocked()
	s.mu.Unlock()
	if cancel != nil {
		cancel()
	}
	if conn != nil {
		conn.Close()
	}
	s.stopCascadeRelay()
}

// Health 返回运行健康快照。
func (s *Server) Health() HealthStatus {
	s.mu.RLock()
	defer s.mu.RUnlock()
	st := HealthStatus{Running: s.running, DeviceCount: len(s.devices), SessionCount: len(s.registry.sessions), SubscriptionCount: len(s.subs)}
	if s.running {
		st.Uptime = time.Since(s.startAt)
	}
	return st
}

func (s *Server) stopAllLocked() {
	s.cancelAllStreamStops()
	for _, ls := range s.registry.sessions {
		s.cancelCtx(ls)
	}
}

func (s *Server) cancelCtx(ls *LiveSession) {
	if ls.cancel != nil {
		ls.cancel()
	}
}

// ---------- SIP 主循环 ----------

func (s *Server) run(ctx context.Context) {
	buf := make([]byte, 64*1024)
	for {
		select {
		case <-ctx.Done():
			return
		default:
		}
		if s.conn == nil {
			return
		}
		_ = s.conn.SetReadDeadline(time.Now().Add(time.Second))
		n, peer, err := s.conn.ReadFrom(buf)
		if err != nil {
			if ne, ok := err.(net.Error); ok && ne.Timeout() {
				continue
			}
			return
		}
		msg, err := parseSIPMessage(buf[:n])
		if err != nil {
			continue
		}
		s.mu.Lock()
		s.outbox[msg.get("From")] = peer
		s.mu.Unlock()
		go s.handleMsg(msg, peer)
	}
}

func (s *Server) handleMsg(msg *sipMessage, peer net.Addr) {
	switch msg.Method {
	case "REGISTER":
		s.handleRegister(msg, peer)
	case "MESSAGE":
		s.handleMessage(msg, peer)
	case "INVITE":
		s.handleRemoteInvite(msg, peer)
	case "BYE":
		s.handleCancel(msg, peer)
	case "SUBSCRIBE":
		s.handleSubscribe(msg, peer)
	case "NOTIFY":
		s.handleNotify(msg, peer)
	case "INFO":
		s.handleDeviceControl(msg, peer)
	default:
		s.sendGenericResponse(msg, peer, 501, "Not Implemented")
	}
}

func (s *Server) reply(msg *sipMessage, peer net.Addr, code int, reason string) {
	s.replyWith(msg, peer, code, reason, "", nil)
}

// replyEx 发送携带自定义头的 SIP 响应。
func (s *Server) replyEx(msg *sipMessage, peer net.Addr, code int, reason string, extra map[string]string) {
	s.replyWith(msg, peer, code, reason, "", extra)
}

// replyWithBody 发送携带 XML 主体的 SIP 响应。
func (s *Server) replyWithBody(msg *sipMessage, peer net.Addr, code int, reason, body string) {
	s.replyWith(msg, peer, code, reason, body, nil)
}

func (s *Server) replyWith(msg *sipMessage, peer net.Addr, code int, reason, body string, extra map[string]string) {
	resp := newSIPMessage()
	resp.Code = code
	resp.Headers["Via"] = msg.get("Via")
	resp.Headers["From"] = msg.get("From")
	if tag := msg.toTag; tag != "" {
		resp.Headers["To"] = msg.get("To") + ";tag=" + tag
	} else {
		resp.Headers["To"] = msg.get("To") + ";tag=" + newTag()
	}
	resp.Headers["Call-ID"] = msg.get("Call-ID")
	resp.Headers["CSeq"] = msg.get("CSeq")
	resp.Headers["Server"] = "ISMServer GB28181"
	for k, v := range extra {
		resp.Headers[k] = v
	}
	resp.Body = body
	if s.conn != nil && peer != nil {
		_, _ = s.conn.WriteTo([]byte(resp.String()), peer)
	}
}
