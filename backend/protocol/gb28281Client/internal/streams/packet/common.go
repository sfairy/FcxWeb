// Package packet —— ISMServer 逆向还原（common.go）。
//
// 依据 analysis/symbols.json：RtpReceiver / RtpTransfer / encPSPacket 类型声明
// 与 NewRRtpTransfer / NewRtpReceiver 构造函数（实现分布于 rtpenc.go、
// rtprecv.go、rtcp.go、ps_enc.go）。
package packet
