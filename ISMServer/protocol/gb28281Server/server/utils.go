package server

import (
	"crypto/md5"
	"crypto/rand"
	"encoding/binary"
	"encoding/hex"
	"fmt"
	"io"
	"net"
	"strings"
	"sync/atomic"
	"time"
)

var cseqCounter uint32
var snCounter uint32

// itoa 将 0-9999 的整数格式化为定长四位编号字段（GB28181 编号段内数值）。
func itoa(n int) string {
	return fmt.Sprintf("%04d", n)
}

// md5HexStr 计算 GB28181 鉴权摘要 md5(...)。
func md5HexStr(s string) string {
	sum := md5.Sum([]byte(s))
	return hex.EncodeToString(sum[:])
}

// newCallID 生成 SIP Call-ID（32 位 hex）。
func newCallID() string {
	b := make([]byte, 16)
	if _, err := io.ReadFull(rand.Reader, b); err != nil {
		return fmt.Sprintf("%x%08x", time.Now().UnixNano(), b[0])
	}
	return hex.EncodeToString(b)
}

// newTag 生成 SIP From/To tag（16 位 hex）。
func newTag() string {
	b := make([]byte, 8)
	if _, err := io.ReadFull(rand.Reader, b); err != nil {
		n := uint32(time.Now().Unix())
		return fmt.Sprintf("%08x%08x", n, uint32(b[0]))
	}
	return hex.EncodeToString(b)
}

// newCatalogSN 生成目录响应序号 SN。
func newCatalogSN() string {
	n := atomic.AddUint32(&snCounter, 1)
	return fmt.Sprintf("%d", n)
}

// nextCSeq 生成递增 CSeq。
func nextCSeq() uint32 {
	return atomic.AddUint32(&cseqCounter, 1)
}

// genSSRC 生成 RTP SSRC（非 0）。
func genSSRC() uint32 {
	for {
		var b [4]byte
		if _, err := io.ReadFull(rand.Reader, b[:]); err != nil {
			continue
		}
		ssrc := binary.BigEndian.Uint32(b[:])
		if ssrc != 0 {
			return ssrc
		}
	}
}

// localUDPAddr 绑定一个本地 UDP 地址用于收流/发流。
func localUDPAddr() (*net.UDPConn, *net.UDPAddr, error) {
	addr, err := net.ResolveUDPAddr("udp", ":0")
	if err != nil {
		return nil, nil, err
	}
	conn, err := net.ListenUDP("udp", addr)
	if err != nil {
		return nil, nil, err
	}
	return conn, conn.LocalAddr().(*net.UDPAddr), nil
}

// formalTimeRange 将时间格式化为 GB28181 时间点 2006-01-02T15:04:05。
func formalTimeRange(t time.Time) string {
	return t.Format("2006-01-02T15:04:05")
}

// escapeXML 转义 XML 文本节点中的特殊字符。
func escapeXML(s string) string {
	s = strings.ReplaceAll(s, "&", "&amp;")
	s = strings.ReplaceAll(s, "<", "&lt;")
	s = strings.ReplaceAll(s, ">", "&gt;")
	s = strings.ReplaceAll(s, "\"", "&quot;")
	return s
}

// txKey 生成会话/信令事务唯一键：设备ID-通道ID-CSeq。
func txKey(deviceID, channelID string, cseq uint32) string {
	return fmt.Sprintf("%s-%s-%d", deviceID, channelID, cseq)
}
