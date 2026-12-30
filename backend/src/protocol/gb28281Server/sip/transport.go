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
	transport := &Transport{
		peers:     map[string]*Peer{},
		txs:       map[string]*TxRecord{},
		responses: map[string]*Message{},
		handler:   handler,
		done:      make(chan struct{}),
	}
	transport.binding = bind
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
	transport.udpConn = uc
	transport.localAddr = uc.LocalAddr()
	// TCP 监听同端口
	la, err := net.Listen("tcp", net.JoinHostPort(host, port))
	if err == nil {
		transport.tcpLn = la
	}
	transport.wg.Add(1)
	go transport.readUDPLoop()
	if transport.tcpLn != nil {
		transport.wg.Add(1)
		go transport.acceptTCPLoop()
	}
	return transport, nil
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
func (transport *Transport) LocalAddr() net.Addr { return transport.localAddr }

// LocalHost 返回本地 host（探测出口或监听地址）。
func (transport *Transport) LocalHost() string {
	if transport.localAddr != nil {
		return localHost(transport.localAddr.String())
	}
	return "127.0.0.1"
}

// Protocol 返回主协议名（udp）。
func (transport *Transport) Protocol() string { return "udp" }

// SetParseErrorHandler 设置解析错误回调。
func (transport *Transport) SetParseErrorHandler(fn func(*Message, error)) {
	transport.mu.Lock()
	transport.parseErr = fn
	transport.mu.Unlock()
}

// SetTCPCloseHandler 设置 TCP 断连回调。
func (transport *Transport) SetTCPCloseHandler(fn func(string)) {
	transport.mu.Lock()
	transport.tcpClose = fn
	transport.mu.Unlock()
}

// RegisterPeer 登记 TCP 对端（同一地址旧连接被替换）。
func (transport *Transport) RegisterPeer(addr string, conn net.Conn) {
	transport.mu.Lock()
	transport.peers[addrKey(addr)] = &Peer{Addr: addr, Conn: conn}
	transport.mu.Unlock()
}

func addrKey(addr string) string { return strings.ReplaceAll(addr, " ", "") }

// readUDPLoop UDP 主收包循环。
func (transport *Transport) readUDPLoop() {
	defer transport.wg.Done()
	buf := make([]byte, 65535)
	for {
		select {
		case <-transport.done:
			return
		default:
		}
		_ = transport.udpConn.SetReadDeadline(time.Now().Add(2 * time.Second))
		value, remote, err := transport.udpConn.ReadFromUDP(buf)
		if err != nil {
			if ne, ok := err.(net.Error); ok && ne.Timeout() {
				continue
			}
			select {
			case <-transport.done:
				return
			default:
				continue
			}
		}
		msg, perr := Parse(buf[:value])
		if perr != nil {
			transport.mu.RLock()
			fn := transport.parseErr
			transport.mu.RUnlock()
			if fn != nil {
				fn(msg, perr)
			}
			continue
		}
		transport.deliver(msg, remote.String())
	}
}

// deliver 应用 rport/received 并把消息交给业务 handler。
func (transport *Transport) deliver(msg *Message, remote string) {
	if GetViaParam(msg.header("Via"), "received") == "" {
		value := msg.ViaHost()
		if value != "" {
			if _, _, err := net.SplitHostPort(value); err == nil && !sameHost(value, remote) {
				SetViaParam(msg.header("Via"), "received", hostOf(remote))
			}
		}
	}
	transport.mu.RLock()
	fn := transport.handler
	transport.mu.RUnlock()
	if fn != nil {
		fn(msg, remote)
	}
}

func sameHost(text, text2 string) bool {
	ha, _, _ := net.SplitHostPort(text)
	hb, _, _ := net.SplitHostPort(text2)
	return ha == hb
}

func hostOf(addr string) string {
	value, _, err := net.SplitHostPort(addr)
	if err != nil {
		return addr
	}
	return value
}

// acceptTCPLoop 接受 TCP 连接并为每个连接启动读循环。
func (transport *Transport) acceptTCPLoop() {
	defer transport.wg.Done()
	for {
		value, err := transport.tcpLn.Accept()
		if err != nil {
			select {
			case <-transport.done:
				return
			default:
				return
			}
		}
		transport.wg.Add(1)
		go func() {
			defer transport.wg.Done()
			transport.readTCPConn(value)
		}()
	}
}

// readTCPConn 单连接消息读循环：按 SIP 帧定界解析并分发。
func (transport *Transport) readTCPConn(conn net.Conn) {
	addr := conn.RemoteAddr().String()
	transport.RegisterPeer(addr, conn)
	br := bufio.NewReader(conn)
	defer func() {
		conn.Close()
		transport.mu.RLock()
		fn := transport.tcpClose
		transport.mu.RUnlock()
		if fn != nil {
			fn(addr)
		}
	}()
	for {
		select {
		case <-transport.done:
			return
		default:
		}
		data, err := readSIPFrame(br)
		if err != nil {
			return
		}
		msg, perr := Parse(data)
		if perr != nil {
			transport.mu.RLock()
			fn := transport.parseErr
			transport.mu.RUnlock()
			if fn != nil {
				fn(msg, perr)
			}
			continue
		}
		transport.deliver(msg, addr)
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
func readFull(reader io.Reader, count int) ([]byte, error) {
	buf := make([]byte, count)
	_, err := io.ReadFull(reader, buf)
	return buf, err
}

// Send 发送消息：请求登记事务并按 via transport 选 UDP/TCP；响应查缓存重传。
func (transport2 *Transport) Send(ctx context.Context, message *Message) error {
	select {
	case <-ctx.Done():
		return ctx.Err()
	default:
	}
	if message.IsRequest {
		br := ViaBranch(message.header("Via"))
		rec := &TxRecord{
			Branch:   br,
			CallID:   message.CallID(),
			Req:      message,
			State:    "calling",
			Deadline: time.Now().Add(30 * time.Second),
		}
		transport2.mu.Lock()
		transport2.txs[br] = rec
		transport2.mu.Unlock()
	}
	transport := GetViaParam(message.header("Via"), "transport")
	if transport == "TCP" || transport == "tls" {
		return transport2.sendTCP(message)
	}
	return transport2.sendUDP(message)
}

func (transport *Transport) sendUDP(message *Message) error {
	data := Encode(message)
	dst := message.header("Via")
	dst = strings.TrimPrefix(strings.TrimPrefix(dst, "SIP/2.0/UDP"), "SIP/2.0/")
	if i := strings.Index(dst, ";"); i >= 0 {
		dst = dst[:i]
	}
	dst = strings.TrimSpace(dst)
	ua, err := net.ResolveUDPAddr("udp", dst)
	if err != nil {
		return err
	}
	_, err = transport.udpConn.WriteToUDP(data, ua)
	return err
}

func (transport *Transport) sendTCP(message *Message) error {
	data := Encode(message)
	transport.mu.RLock()
	var conn net.Conn
	for _, value := range transport.peers {
		conn = value.Conn
		break
	}
	transport.mu.RUnlock()
	if conn == nil {
		return transport.dialTCPAndSend(message.header("Via"), data)
	}
	_, err := conn.Write(data)
	return err
}

func (transport *Transport) dialTCPAndSend(via string, data []byte) error {
	host := strings.TrimPrefix(strings.TrimPrefix(via, "SIP/2.0/TCP"), "SIP/2.0/")
	if i := strings.Index(host, ";"); i >= 0 {
		host = host[:i]
	}
	value, err := net.DialTimeout("tcp", strings.TrimSpace(host), 3*time.Second)
	if err != nil {
		return err
	}
	go func() {
		defer value.Close()
		_, _ = value.Write(data)
	}()
	return nil
}

// CacheResponse 缓存已发响应（key=branch）。
func (transport *Transport) CacheResponse(resp *Message) {
	br := ViaBranch(resp.header("Via"))
	if br == "" {
		return
	}
	transport.mu.Lock()
	transport.responses[br] = resp
	transport.mu.Unlock()
}

// CachedResponse 返回缓存响应（重传用）。
func (transport *Transport) CachedResponse(branch string) (*Message, bool) {
	transport.mu.RLock()
	defer transport.mu.RUnlock()
	item, ok := transport.responses[branch]
	return item, ok
}

// RemoveTransaction 移除事务记录。
func (transport *Transport) RemoveTransaction(branch string) {
	transport.mu.Lock()
	delete(transport.txs, branch)
	transport.mu.Unlock()
}

// ExpireTransactions 清理过期事务（后台周期调用）。
func (transport *Transport) ExpireTransactions() {
	now := time.Now()
	transport.mu.Lock()
	for br, rec := range transport.txs {
		if now.After(rec.Deadline) {
			delete(transport.txs, br)
		}
	}
	count := len(transport.txs)
	transport.mu.Unlock()
	log.Printf("sip: %d active transactions", count)
}

// Close 停止全部循环。
func (transport *Transport) Close() {
	transport.once.Do(func() {
		close(transport.done)
		if transport.udpConn != nil {
			transport.udpConn.Close()
		}
		if transport.tcpLn != nil {
			transport.tcpLn.Close()
		}
		transport.mu.RLock()
		for _, value := range transport.peers {
			value.Conn.Close()
		}
		transport.mu.RUnlock()
	})
	transport.wg.Wait()
}

func atoiTrim(text string) int {
	number := 0
	for _, value := range strings.TrimSpace(text) {
		if value < '0' || value > '9' {
			return 0
		}
		number = number*10 + int(value-'0')
	}
	return number
}
