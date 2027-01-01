// Package packet —— ISMServer 逆向还原（Rtcp.go）。
//
// 依据 legacy/analysis/symbols.json：sendSR 发送 RTP Sender Report，startRTCP 启动
// SR 周期任务（RFC 3550 第 6.4.1 节 SR 报文：NTP 时间戳 + RTP 时间戳 +
// 包/字节计数）。
package packet

import (
	"encoding/binary"
	"time"
)

// RTCP 报文类型与常量。
const (
	rtcpPTSR     = 200 // Sender Report
	rtcpPTRR     = 201 // Receiver Report
	rtcpMinLen   = 8
	rtcpNTPEpoch = 2208988800
	rtcpVerShift = 2
)

// sendSR 构造并返回一个 RTP Sender Report 报文。
func (rtpTransfer *RtpTransfer) sendSR(now time.Time) []byte {
	rtpTransfer.mu.Lock()
	ssrc := rtpTransfer.SSRC
	packets := rtpTransfer.sentPackets
	bytesSent := rtpTransfer.sentBytes
	rtpTransfer.mu.Unlock()

	secs := uint32(now.Unix() + rtcpNTPEpoch)
	frac := uint32(float64(now.Nanosecond()) / 4294967.296)

	out := make([]byte, 0, 32)
	out = append(out, byte(rtcpVerShift<<6)|rtcpPTSR)
	out = append(out, 6) // length in 32-bit words minus one
	binary.BigEndian.PutUint16(out[len(out):], uint16(len(out)))
	out = append(out, 0x00, 0x00) // 无 SSRC 报告块
	binary.BigEndian.PutUint32(out[len(out):], ssrc)
	out = binary.BigEndian.AppendUint32(out, secs)
	out = binary.BigEndian.AppendUint32(out, frac)
	out = binary.BigEndian.AppendUint32(out, rtpTransfer.TS)
	out = binary.BigEndian.AppendUint32(out, uint32(packets))
	out = binary.BigEndian.AppendUint32(out, uint32(bytesSent))
	_ = rtcpMinLen
	return out
}

// startRTCP 启动 SR 周期发送协程。
func (rtpTransfer *RtpTransfer) startRTCP() {
	rtpTransfer.mu.Lock()
	interval := rtpTransfer.srInterval
	if interval <= 0 {
		interval = 5 * time.Second
	}
	rtpTransfer.mu.Unlock()
	go func() {
		ticker := time.NewTicker(interval)
		defer func() {
			func() {
				ticker.Stop()
			}()
		}()
		for {
			select {
			case <-ticker.C:
				_ = rtpTransfer.sendSR(time.Now())
			case <-rtpTransfer.stopCh:
				return
			}
		}
	}()
}
