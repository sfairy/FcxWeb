// Package sip —— ISMServer 逆向还原（transport.go）。
//
// SIP 传输层：UDP 收发包循环（readUDPLoop）、TCP 监听 accept（acceptTCPLoop）、
// 单连接读循环（readTCPConn）、帧定界（readSIPFrame/readFull）、事务表管理
// （按 branch 去重/匹配）、响应缓存（CacheResponse/CachedResponse）、
// 事务过期清理（ExpireTransactions）。
package sip

import (
	"bufio"
	"context"
	"io"
	"log"
	"net"
	"strings"
	"sync"
	"time"
)

// TxRecord 事务表记录。
type TxRecord struct {
	Branch   string
	CallID   string
	Req      *Message
	From     string
	State    string
	Resp     *Message
	Deadline time.Time
}

// Peer TCP 对端登记（addrKey→连接）。
type Peer struct {
	Addr string
	Conn net.Conn
}

// Transport SIP 传输层。
type Transport struct {
	mu        sync.RWMutex
	udpConn   *net.UDPConn
	tcpLn     net.Listener
	peers     map[string]*Peer
	txs       map[string]*TxRecord
	responses map[string]*Message // 已发出响应缓存（重传）
	parseErr  func(*Message, error)
	tcpClose  func(string)
	handler   func(*Message, string)
	localAddr net.Addr
	binding   string
	done      chan struct{}
	once      sync.Once
	wg        sync.WaitGroup
}

// NewTransport 创建传输层并启动 UDP/TCP 循环。
func NewTransport(bind string, handler func(*Message, string)) (*Transport, error) {
	t := &Transport{
		peers:     map[string]*Peer{},
		txs:       map[string]*TxRecord{},
		responses: map[string]*Message{},
		handler:   handler,
		done:      make(chan struct{}),
	}
	t.binding = bind
	host, port, err := splitHostPort(bind, "0.0.0.0:5060")
	if err != nil {
		return nil, err
	}
	udpAddr, err := net.ResolveUDPAddr("udp", net.JoinHostPort(host, port))
	if err != nil {
		return nil, err
	}
	uc, err := net.ListenUDP("udp", udpAddr)
	if err != nil {
		return nil, err
	}
	t.udpConn = uc
	t.localAddr = uc.LocalAddr()
	// TCP 监听同端口
	la, err := net.Listen("tcp", net.JoinHostPort(host, port))
	if err == nil {
		t.tcpLn = la
	}
	t.wg.Add(1)
	go t.readUDPLoop()
	if t.tcpLn != nil {
		t.wg.Add(1)
		go t.acceptTCPLoop()
	}
	return t, nil
}

func splitHostPort(bind, def string) (string, string, error) {
	if bind == "" {
		bind = def
	}
	host, port, err := net.SplitHostPort(bind)
	if err != nil {
		host = "0.0.0.0"
		port = bind
	}
	return host, port, nil
}

// LocalAddr 返回本地监听地址。
func (t *Transport) LocalAddr() net.Addr { return t.localAddr }

// LocalHost 返回本地 host（探测出口或监听地址）。
func (t *Transport) LocalHost() string {
	if t.localAddr != nil {
		return localHost(t.localAddr.String())
	}
	return "127.0.0.1"
}

// Protocol 返回主协议名（udp）。
func (t *Transport) Protocol() string { return "udp" }

// SetParseErrorHandler 设置解析错误回调。
func (t *Transport) SetParseErrorHandler(fn func(*Message, error)) {
	t.mu.Lock()
	t.parseErr = fn
	t.mu.Unlock()
}

// SetTCPCloseHandler 设置 TCP 断连回调。
func (t *Transport) SetTCPCloseHandler(fn func(string)) {
	t.mu.Lock()
	t.tcpClose = fn
	t.mu.Unlock()
}

// RegisterPeer 登记 TCP 对端（同一地址旧连接被替换）。
func (t *Transport) RegisterPeer(addr string, c net.Conn) {
	t.mu.Lock()
	t.peers[addrKey(addr)] = &Peer{Addr: addr, Conn: c}
	t.mu.Unlock()
}

func addrKey(addr string) string { return strings.ReplaceAll(addr, " ", "") }

// readUDPLoop UDP 主收包循环。
func (t *Transport) readUDPLoop() {
	defer t.wg.Done()
	buf := make([]byte, 65535)
	for {
		select {
		case <-t.done:
			return
		default:
		}
		_ = t.udpConn.SetReadDeadline(time.Now().Add(2 * time.Second))
		n, remote, err := t.udpConn.ReadFromUDP(buf)
		if err != nil {
			if ne, ok := err.(net.Error); ok && ne.Timeout() {
				continue
			}
			select {
			case <-t.done:
				return
			default:
				continue
			}
		}
		msg, perr := Parse(buf[:n])
		if perr != nil {
			t.mu.RLock()
			fn := t.parseErr
			t.mu.RUnlock()
			if fn != nil {
				fn(msg, perr)
			}
			continue
		}
		t.deliver(msg, remote.String())
	}
}

// deliver 应用 rport/received 并把消息交给业务 handler。
func (t *Transport) deliver(msg *Message, remote string) {
	if GetViaParam(msg.header("Via"), "received") == "" {
		h := msg.ViaHost()
		if h != "" {
			if _, _, err := net.SplitHostPort(h); err == nil && !sameHost(h, remote) {
				SetViaParam(msg.header("Via"), "received", hostOf(remote))
			}
		}
	}
	t.mu.RLock()
	fn := t.handler
	t.mu.RUnlock()
	if fn != nil {
		fn(msg, remote)
	}
}

func sameHost(a, b string) bool {
	ha, _, _ := net.SplitHostPort(a)
	hb, _, _ := net.SplitHostPort(b)
	return ha == hb
}

func hostOf(addr string) string {
	h, _, err := net.SplitHostPort(addr)
	if err != nil {
		return addr
	}
	return h
}

// acceptTCPLoop 接受 TCP 连接并为每个连接启动读循环。
func (t *Transport) acceptTCPLoop() {
	defer t.wg.Done()
	for {
		c, err := t.tcpLn.Accept()
		if err != nil {
			select {
			case <-t.done:
				return
			default:
				return
			}
		}
		t.wg.Add(1)
		go func() {
			defer t.wg.Done()
			t.readTCPConn(c)
		}()
	}
}

// readTCPConn 单连接消息读循环：按 SIP 帧定界解析并分发。
func (t *Transport) readTCPConn(c net.Conn) {
	addr := c.RemoteAddr().String()
	t.RegisterPeer(addr, c)
	br := bufio.NewReader(c)
	defer func() {
		c.Close()
		t.mu.RLock()
		fn := t.tcpClose
		t.mu.RUnlock()
		if fn != nil {
			fn(addr)
		}
	}()
	for {
		select {
		case <-t.done:
			return
		default:
		}
		data, err := readSIPFrame(br)
		if err != nil {
			return
		}
		msg, perr := Parse(data)
		if perr != nil {
			t.mu.RLock()
			fn := t.parseErr
			t.mu.RUnlock()
			if fn != nil {
				fn(msg, perr)
			}
			continue
		}
		t.deliver(msg, addr)
	}
}

// readSIPFrame 从 bufio 读一个 SIP 帧（请求行/状态行 + 头域 + Content-Length body）。
func readSIPFrame(br *bufio.Reader) ([]byte, error) {
	line, err := br.ReadString('\n')
	if err != nil {
		return nil, err
	}
	out := []byte(line)
	cl := 0
	for {
		line, err = br.ReadString('\n')
		if err != nil {
			return nil, err
		}
		out = append(out, line...)
		if line == "\r\n" || line == "\n" {
			break // 头结束
		}
		if strings.HasPrefix(strings.ToLower(line), "content-length:") {
			cl = atoiTrim(line[15:])
		}
	}
	if cl > 0 {
		body := make([]byte, cl)
		if _, err := io.ReadFull(br, body); err != nil {
			return nil, err
		}
		out = append(out, body...)
	}
	return out, nil
}

// readFull 从 r 读满 n 字节。
func readFull(r io.Reader, n int) ([]byte, error) {
	buf := make([]byte, n)
	_, err := io.ReadFull(r, buf)
	return buf, err
}

// Send 发送消息：请求登记事务并按 via transport 选 UDP/TCP；响应查缓存重传。
func (t *Transport) Send(ctx context.Context, m *Message) error {
	select {
	case <-ctx.Done():
		return ctx.Err()
	default:
	}
	if m.IsRequest {
		br := ViaBranch(m.header("Via"))
		rec := &TxRecord{
			Branch:   br,
			CallID:   m.CallID(),
			Req:      m,
			State:    "calling",
			Deadline: time.Now().Add(30 * time.Second),
		}
		t.mu.Lock()
		t.txs[br] = rec
		t.mu.Unlock()
	}
	transport := GetViaParam(m.header("Via"), "transport")
	if transport == "TCP" || transport == "tls" {
		return t.sendTCP(m)
	}
	return t.sendUDP(m)
}

func (t *Transport) sendUDP(m *Message) error {
	data := Encode(m)
	dst := m.header("Via")
	dst = strings.TrimPrefix(strings.TrimPrefix(dst, "SIP/2.0/UDP"), "SIP/2.0/")
	if i := strings.Index(dst, ";"); i >= 0 {
		dst = dst[:i]
	}
	dst = strings.TrimSpace(dst)
	ua, err := net.ResolveUDPAddr("udp", dst)
	if err != nil {
		return err
	}
	_, err = t.udpConn.WriteToUDP(data, ua)
	return err
}

func (t *Transport) sendTCP(m *Message) error {
	data := Encode(m)
	t.mu.RLock()
	var c net.Conn
	for _, p := range t.peers {
		c = p.Conn
		break
	}
	t.mu.RUnlock()
	if c == nil {
		return t.dialTCPAndSend(m.header("Via"), data)
	}
	_, err := c.Write(data)
	return err
}

func (t *Transport) dialTCPAndSend(via string, data []byte) error {
	host := strings.TrimPrefix(strings.TrimPrefix(via, "SIP/2.0/TCP"), "SIP/2.0/")
	if i := strings.Index(host, ";"); i >= 0 {
		host = host[:i]
	}
	c, err := net.DialTimeout("tcp", strings.TrimSpace(host), 3*time.Second)
	if err != nil {
		return err
	}
	go func() {
		defer c.Close()
		_, _ = c.Write(data)
	}()
	return nil
}

// CacheResponse 缓存已发响应（key=branch）。
func (t *Transport) CacheResponse(resp *Message) {
	br := ViaBranch(resp.header("Via"))
	if br == "" {
		return
	}
	t.mu.Lock()
	t.responses[br] = resp
	t.mu.Unlock()
}

// CachedResponse 返回缓存响应（重传用）。
func (t *Transport) CachedResponse(branch string) (*Message, bool) {
	t.mu.RLock()
	defer t.mu.RUnlock()
	r, ok := t.responses[branch]
	return r, ok
}

// RemoveTransaction 移除事务记录。
func (t *Transport) RemoveTransaction(branch string) {
	t.mu.Lock()
	delete(t.txs, branch)
	t.mu.Unlock()
}

// ExpireTransactions 清理过期事务（后台周期调用）。
func (t *Transport) ExpireTransactions() {
	now := time.Now()
	t.mu.Lock()
	for br, rec := range t.txs {
		if now.After(rec.Deadline) {
			delete(t.txs, br)
		}
	}
	n := len(t.txs)
	t.mu.Unlock()
	log.Printf("sip: %d active transactions", n)
}

// Close 停止全部循环。
func (t *Transport) Close() {
	t.once.Do(func() {
		close(t.done)
		if t.udpConn != nil {
			t.udpConn.Close()
		}
		if t.tcpLn != nil {
			t.tcpLn.Close()
		}
		t.mu.RLock()
		for _, p := range t.peers {
			p.Conn.Close()
		}
		t.mu.RUnlock()
	})
	t.wg.Wait()
}

func atoiTrim(s string) int {
	n := 0
	for _, r := range strings.TrimSpace(s) {
		if r < '0' || r > '9' {
			return 0
		}
		n = n*10 + int(r-'0')
	}
	return n
}
