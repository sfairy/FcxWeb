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
func itoa(count int) string {
	return fmt.Sprintf("%04d", count)
}

// md5HexStr 计算 GB28181 鉴权摘要 md5(...)。
func md5HexStr(text string) string {
	sum := md5.Sum([]byte(text))
	return hex.EncodeToString(sum[:])
}

// newCallID 生成 SIP Call-ID（32 位 hex）。
func newCallID() string {
	itemList := make([]byte, 16)
	if _, err := io.ReadFull(rand.Reader, itemList); err != nil {
		return fmt.Sprintf("%x%08x", time.Now().UnixNano(), itemList[0])
	}
	return hex.EncodeToString(itemList)
}

// newTag 生成 SIP From/To tag（16 位 hex）。
func newTag() string {
	tagList := make([]byte, 8)
	if _, err := io.ReadFull(rand.Reader, tagList); err != nil {
		numberValue := uint32(time.Now().Unix())
		return fmt.Sprintf("%08x%08x", numberValue, uint32(tagList[0]))
	}
	return hex.EncodeToString(tagList)
}

// newCatalogSN 生成目录响应序号 SN。
func newCatalogSN() string {
	numberValue := atomic.AddUint32(&snCounter, 1)
	return fmt.Sprintf("%d", numberValue)
}

// nextCSeq 生成递增 CSeq。
func nextCSeq() uint32 {
	return atomic.AddUint32(&cseqCounter, 1)
}

// genSSRC 生成 RTP SSRC（非 0）。
func genSSRC() uint32 {
	for {
		var ssrcList [4]byte
		if _, err := io.ReadFull(rand.Reader, ssrcList[:]); err != nil {
			continue
		}
		ssrc := binary.BigEndian.Uint32(ssrcList[:])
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

// escapeXML 转义 XML 文本节点中的特殊字符。
func escapeXML(text string) string {
	text = strings.ReplaceAll(text, "&", "&amp;")
	text = strings.ReplaceAll(text, "<", "&lt;")
	text = strings.ReplaceAll(text, ">", "&gt;")
	text = strings.ReplaceAll(text, "\"", "&quot;")
	return text
}

// txKey 生成会话/信令事务唯一键：设备ID-通道ID-CSeq。
func txKey(deviceID, channelID string, cseq uint32) string {
	return fmt.Sprintf("%s-%s-%d", deviceID, channelID, cseq)
}
