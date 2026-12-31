package sip

import (
	"net"
	"strings"
)

// LastResponse 返回事务最近一次收到的响应。
func (ct *ClientTransaction) LastResponse() *Message {
	ct.mu.Lock()
	defer ct.mu.Unlock()
	return ct.lastResp
}

// sendNon2xxACK 对非 2xx 最终响应发送 ACK 确认。
func (ct *ClientTransaction) sendNon2xxACK(resp *Message) error {
	if resp == nil {
		return nil
	}
	ack := BuildRequest("ACK", ct.req.URI,
		[][2]string{
			{"Via", "SIP/2.0/UDP " + ct.hostFromVia()},
			{"From", ct.req.header("From")},
			{"To", resp.header("To")},
			{"Call-ID", ct.callID},
			{"CSeq", itoa(ct.cseq) + " ACK"},
		}, nil)
	return ct.transports.Send(ct.ctx, ack)
}

// headerPresent 判断报文头是否存在（非空）。
func headerPresent(message *Message, itemName string) bool {
	if message == nil {
		return false
	}
	return strings.TrimSpace(message.header(itemName)) != ""
}

// HasTCPPeer 判断指定地址是否存在已登记的 TCP 对端连接。
func (transport *Transport) HasTCPPeer(addr string) bool {
	peerKey := addrKey(addr)
	transport.mu.RLock()
	peer := transport.peers[peerKey]
	transport.mu.RUnlock()
	return peer != nil && peer.Conn != nil
}

// LocalPort 返回本地监听端口。
func (transport *Transport) LocalPort() int {
	if transport == nil || transport.localAddr == nil {
		return 0
	}
	switch addr := transport.localAddr.(type) {
	case *net.UDPAddr:
		return addr.Port
	case *net.TCPAddr:
		return addr.Port
	}
	_, port, err := net.SplitHostPort(transport.localAddr.String())
	if err != nil {
		return 0
	}
	return atoiTrim(port)
}
