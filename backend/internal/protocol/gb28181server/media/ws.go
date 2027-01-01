// Package media —— ISMServer 逆向还原（ws.go）。
//
// 极简 WebSocket 服务端（RFC6455 子集）：仅支持 HTTP/1.1 Upgrade、
// 文本/二进制帧服务端写出与客户端关闭帧回收，满足 WS-FLV 分发需求。
package media

import (
	"bufio"
	"crypto/sha1"
	"encoding/base64"
	"encoding/binary"
	"errors"
	"fmt"
	"io"
	"net"
	"net/http"
	"strings"
)

const wsGUID = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11"

// WSConn WebSocket 连接封装。
type WSConn struct {
	conn net.Conn
	br   *bufio.Reader
}

// wsUpgrade 执行 WebSocket 握手。
func wsUpgrade(writer http.ResponseWriter, request *http.Request) (*WSConn, error) {
	if !strings.EqualFold(request.Header.Get("Upgrade"), "websocket") {
		return nil, errors.New("not a websocket upgrade request")
	}
	upgradeKey := request.Header.Get("Sec-Websocket-Key")
	if upgradeKey == "" {
		return nil, errors.New("missing Sec-WebSocket-Key")
	}
	hj, ok := writer.(http.Hijacker)
	if !ok {
		return nil, errors.New("hijack unsupported")
	}
	conn, brw, err := hj.Hijack()
	if err != nil {
		return nil, err
	}
	upgradeValue := sha1.Sum([]byte(upgradeKey + wsGUID))
	resp := "HTTP/1.1 101 Switching Protocols\r\n" +
		"Upgrade: websocket\r\n" +
		"Connection: Upgrade\r\n" +
		"Sec-WebSocket-Accept: " + base64.StdEncoding.EncodeToString(upgradeValue[:]) + "\r\n\r\n"
	if _, err := conn.Write([]byte(resp)); err != nil {
		conn.Close()
		return nil, err
	}
	return &WSConn{conn: conn, br: brw.Reader}, nil
}

// Close 关闭连接。
func (wSConn *WSConn) Close() error { return wSConn.conn.Close() }

// wsWriteFrame 写二进制数据帧（服务端帧不掩码）。
func wsWriteFrame(wSConn *WSConn, payloadBuffer []byte) error {
	hdr := []byte{0x82} // FIN + binary
	count := len(payloadBuffer)
	switch {
	case count < 126:
		hdr = append(hdr, byte(count))
	case count < 65536:
		hdr = append(hdr, 126, byte(count>>8), byte(count))
	default:
		scratchValue := make([]byte, 8)
		binary.BigEndian.PutUint64(scratchValue, uint64(count))
		hdr = append(hdr, 127)
		hdr = append(hdr, scratchValue...)
	}
	if _, err := wSConn.conn.Write(hdr); err != nil {
		return err
	}
	_, err := wSConn.conn.Write(payloadBuffer)
	return err
}

// wsReadClose 读取并处理控制帧；返回 err 表示连接应终止。
// 服务端在写循环中周期调用以感知客户端关闭。
func wsReadClose(wSConn *WSConn) error {
	byteBuffer, err := wSConn.br.ReadByte()
	if err != nil {
		return err
	}
	if byteBuffer&0x0F != 0x08 { // 非 close 帧忽略（分发场景无入站数据）
		return nil
	}
	return io.EOF
}

var _ = fmt.Sprintf
var _ = net.Dial
