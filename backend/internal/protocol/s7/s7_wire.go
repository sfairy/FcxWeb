// Package S7 —— ISMServer 逆向还原（S7Wire.go）。
//
// 依据 legacy/analysis/symbols.json 与西门子公开规范：
//
//	ISO 8327 / ITU-T X.224 (COTP) 连接建立: CR / CC / DT
//	ISO 8073 (RFC 1006) 会话保活、GB/T 10068 之外的 TPKT (RFC 1006) 封装
//	S7-300/400/1200/1500 Communication Function:
//	  0x04 Function Read（Read Var）、0x05 Function Write（Write Var）
//	  0x06 PLC Stop（PLCStop）、0x07 Upload、0x28 多任务 Read/Write
//	PDU 协商: Setup Communication 请求/应答中的 PDU length 取双方较小值。
//
// 本文件实现 COTP/TPKT/S7 报文结构与编解码，以及连接握手。
package s7

import (
	"encoding/binary"
	"errors"
	"fmt"
	"github.com/robinson/gos7"
	"net"
	"time"
)

// TPKT / COTP / S7 常量。
const (
	tpktVersion   = 0x03
	cotpCR        = 0xE0 // COTP Connection Request
	cotpCC        = 0xD0 // COTP Connection Confirm
	cotpDT        = 0xF0 // COTP Data TPDU (NR)
	cotpDR        = 0x80 // COTP Disconnect Request
	cotpAK        = 0x60 // COTP Data ACK
	tpktMinLen    = 7    // TPKT 头 4 字节 + COTP 头最小 3 字节
	s7FuncRead    = 0x04
	s7FuncWrite   = 0x05
	s7FuncJob     = 0x01
	s7FuncAck     = 0x03
	s7FuncUDR     = 0x07
	s7FuncReadInv = 0xfd

	s7FnSetupComm  = 0xF0 // Setup Communication
	s7FnReadVar    = 0x04
	s7FnWriteVar   = 0x05
	s7FnReqPlcStop = 0x06

	s7ItemBit        = 0x01
	s7ItemVar        = 0x02
	s7ItemV13        = 0x12
	s7RetOK          = 0xFF
	s7RetNoData      = 0x00
	s7RetObjNotFound = 0x05
	s7RetWriteErr    = 0x03

	s7LenMax     = 0xFFFF
	s7PduDefault = 480
	s7PduMin     = 20
)

// ErrS7Handshake 表示 COTP/S7 握手失败。
var ErrS7Handshake = errors.New("s7: handshake failed")

// s7ItemReq 为 Read Var / Write Var 的一项请求。
type s7ItemReq struct {
	Area  s7Area
	DBNo  int
	Start int
	Count int
	BitNo int
	IsBit bool
	Size  byte // 元素字节宽度：0=Bit,1=Byte,2=Word,4=DWord,6=Real
}

// s7ItemResp 为响应中的一条数据项。
type s7ItemResp struct {
	RetCode   byte
	Transport byte // 0x04 = Bit/Byte 数据, 0x09 = 变量数据
	Length    int  // 位数（Bit 型）或字节数
	Data      []byte
}

// s7COTPDT 为 COTP Data（TPDU）负载，携带 S7 报文。
type s7COTPDT struct {
	EOT    bool
	Number byte
	PDU    []byte
}

// encodeCOTPDT 编码 DT TPDU：LI=2, NR(S7 数据无 NR 编号) + EOT。
func encodeCOTPDT(pdu []byte) []byte {
	out := make([]byte, 0, len(pdu)+3)
	out = append(out, 0x02, 0xF0, 0x80)
	out = append(out, pdu...)
	return out
}

// encodeTPKT 为 COTP 报文加 TPKT 头。
func encodeTPKT(body []byte) []byte {
	out := make([]byte, 4, 4+len(body))
	out[0] = tpktVersion
	out[1] = 0x00
	binary.BigEndian.PutUint16(out[2:], uint16(4+len(body)))
	out = append(out, body...)
	return out
}

// parseTPKT 从缓冲区解析一个 TPKT 报文；返回 body 与消耗字节数。
// 数据不足时返回 needMore=true。
func parseTPKT(payloadBuffer []byte) (body []byte, need int, needMore bool, err error) {
	if len(payloadBuffer) < 4 {
		return nil, 4, true, nil
	}
	if payloadBuffer[0] != tpktVersion {
		return nil, 0, false, fmt.Errorf("s7: bad tpkt version 0x%02x", payloadBuffer[0])
	}
	total := int(binary.BigEndian.Uint16(payloadBuffer[2:4]))
	if total < tpktMinLen {
		return nil, 0, false, errors.New("s7: bad tpkt length")
	}
	if len(payloadBuffer) < total {
		return nil, total, true, nil
	}
	return payloadBuffer[4:total], total, false, nil
}

// buildCOTPCR 构造 COTP Connection Request（ISO 8327，携带 S7 参数块）。
func buildCOTPCR(srcRef uint16, pduSize int) []byte {
	// S7 通信参数：MAX services、PDU length
	para := make([]byte, 0, 25)
	para = append(para, 0x11, 0x00, 0x01) // PDU size 参数（长度 + 功能号）
	var pdub [2]byte
	binary.BigEndian.PutUint16(pdub[:], uint16(pduSize))
	para = append(para, pdub[:]...)
	para = append(para, 0x00, 0x00) // overflow 参数
	// COTP CR：LI, CR, dst-ref(2), src-ref(2), class(1), 参数
	body := []byte{0x10, cotpCR, 0x00, 0x00, byte(srcRef >> 8), byte(srcRef)}
	body = append(body, 0x00, 0xC0, 0x01, 0x0A) // class 0, 参数长度
	body = append(body, para...)
	return encodeTPKT(body)
}

// buildCOTPCC 构造 COTP Connection Confirm。
func buildCOTPCC(dstRef, srcRef uint16, pduSize int) []byte {
	body := []byte{0x11, cotpCC, byte(dstRef >> 8), byte(dstRef), byte(srcRef >> 8), byte(srcRef)}
	body = append(body, 0x00, 0xC0, 0x01, 0x0A, 0x11, 0x00, 0x01)
	var cotpccList [2]byte
	binary.BigEndian.PutUint16(cotpccList[:], uint16(pduSize))
	body = append(body, cotpccList[:]...)
	body = append(body, 0xC0, 0x01, 0x0A)
	return encodeTPKT(body)
}

// parseCOTP 解析 COTP 头，返回码与 S7 负载。
func parseCOTP(body []byte) (code byte, payload []byte, err error) {
	if len(body) < 3 {
		return 0, nil, errors.New("s7: short cotp header")
	}
	li := int(body[0])
	if li < 2 || len(body) < 2+li {
		return 0, nil, errors.New("s7: bad cotp length indicator")
	}
	code = body[1] & 0xF0
	if code == cotpDT {
		off := 2 + li
		if off < len(body) {
			payload = body[off:]
		}
		return cotpDT, payload, nil
	}
	return code, nil, nil
}

// buildSetupCommunication 构造 S7 Setup Communication 请求。
func buildSetupCommunication(function string, pdu, sourceRef int) []byte {
	communicationList := make([]byte, 0, 32)
	communicationList = append(communicationList, 0x08, 0x00, 0x00) // S7 header: 协议 ID + 消息类型 + 保留
	binary.BigEndian.PutUint16(communicationList[1:], 0)
	communicationList = append(communicationList, byte(s7FnSetupComm))
	var reserved [2]byte
	communicationList = append(communicationList, reserved[:]...)
	binary.BigEndian.PutUint16(communicationList[len(communicationList):], 0)
	communicationList = append(communicationList, 0x00, 0x08) // 参数长度
	// 函数 + 保留 + PDU 长度 + 块长度
	communicationList = append(communicationList, byte(s7FnSetupComm), 0x00)
	var pduB [2]byte
	binary.BigEndian.PutUint16(pduB[:], uint16(pdu))
	communicationList = append(communicationList, pduB[:]...)
	binary.BigEndian.PutUint16(communicationList[len(communicationList):], 0)
	communicationList = append(communicationList, 0x00, 0x00) // 目标地址（机架/槽位）
	binary.BigEndian.PutUint16(communicationList[len(communicationList):], uint16(sourceRef))
	communicationList = append(communicationList, 0x00) // 参数
	_ = function
	return encodeTPKT(append([]byte{cotpDT, 0x80}, communicationList...))
}

// parseSetupCommunication 解析 Setup Communication 应答，取 PDU 长度。
func parseSetupCommunication(body []byte) (int, error) {
	// body: COTP DT 头 + S7 头
	communicationValue := body
	if len(communicationValue) < 2 {
		return 0, ErrS7Handshake
	}
	communicationValue = communicationValue[2:] // 跳过 COTP DT
	if len(communicationValue) < 3 {
		return 0, ErrS7Handshake
	}
	if communicationValue[0] != 0x32 && communicationValue[0] != 0x08 {
		return 0, ErrS7Handshake
	}
	communicationValue = communicationValue[2:] // 跳过功能号与保留
	if len(communicationValue) < 2 {
		return 0, ErrS7Handshake
	}
	funcNo := communicationValue[0]
	communicationValue = communicationValue[1:]
	if funcNo != s7FnSetupComm {
		return 0, fmt.Errorf("s7: unexpected setup response 0x%02x", funcNo)
	}
	if len(communicationValue) < 1 {
		return 0, ErrS7Handshake
	}
	errByte := communicationValue[0]
	communicationValue = communicationValue[1:]
	if errByte != 0x00 {
		return 0, fmt.Errorf("s7: setup rejected 0x%02x", errByte)
	}
	// 数据项 1：返回长度 + PDU 长度
	if len(communicationValue) < 2 {
		return 0, ErrS7Handshake
	}
	if communicationValue[0] != 0x00 {
		return 0, ErrS7Handshake
	}
	if len(communicationValue) < 4 {
		return 0, ErrS7Handshake
	}
	pdu := int(binary.BigEndian.Uint16(communicationValue[2:4]))
	if pdu < s7PduMin || pdu > s7LenMax {
		return 0, fmt.Errorf("s7: bad pdu length %d", pdu)
	}
	return pdu, nil
}

// encodeItemAddr 编码读写项的地址域（S7ANY）。
func encodeItemAddr(it s7ItemReq) []byte {
	out := make([]byte, 0, 10)
	out = append(out, 0x0A, 0x10)
	var size byte
	switch {
	case it.IsBit:
		size = 0x01
	case it.Size == 0:
		size = 0x01
	default:
		size = it.Size
	}
	out = append(out, size)
	out = append(out, byte(it.Area))
	var db [2]byte
	binary.BigEndian.PutUint16(db[:], uint16(it.DBNo))
	if it.Area == s7AreaDB {
		out = append(out, db[:]...)
	} else {
		out = append(out, 0x00, 0x00)
	}
	var off [3]byte
	off[0] = byte(it.Start>>16) & 0xFF
	if it.IsBit {
		off[0] |= byte((it.BitNo&0x07)<<5) | 0x01
	}
	binary.BigEndian.PutUint16(off[1:], uint16(it.Start))
	out = append(out, off[:]...)
	var cnt [2]byte
	binary.BigEndian.PutUint16(cnt[:], uint16(it.Count))
	return append(out, cnt[:]...)
}

// buildReadRequest 构造 Function Read（Read Var）请求。
func buildReadRequest(s7ItemReqList []s7ItemReq, pduLen int) []byte {
	if len(s7ItemReqList) > 1 {
		return buildMultiRequest(s7ItemReqList, s7FnReadVar, pduLen)
	}
	body := make([]byte, 0, 24)
	body = append(body, 0x08, 0x00, 0x00) // S7 header
	body = append(body, s7FuncJob, 0x00)
	body = append(body, 0x00, 0x00)                                          // PDU ref
	binary.BigEndian.PutUint16(body[len(body):], uint16(len(s7ItemReqList))) // 参数长度
	body = append(body, s7FnReadVar)
	body = append(body, 0x00) // 保留
	var it [12]byte
	binary.BigEndian.PutUint16(it[0:], uint16(len(s7ItemReqList)))
	body = append(body, it[:]...)
	for _, i := range s7ItemReqList {
		body = append(body, encodeItemAddr(i)...)
	}
	return encodeTPKT(append([]byte{cotpDT, 0x80}, body...))
}

// buildWriteRequest 构造 Function Write（Write Var）请求。
func buildWriteRequest(s7ItemReqList []s7ItemReq, payloadBuffer []byte, pduLen int) []byte {
	if len(s7ItemReqList) > 1 {
		return buildMultiRequest(s7ItemReqList, s7FnWriteVar, pduLen)
	}
	body := make([]byte, 0, 32+len(payloadBuffer))
	body = append(body, 0x08, 0x00, 0x00)
	body = append(body, s7FuncJob, 0x00)
	body = append(body, 0x00, 0x00) // PDU ref
	binary.BigEndian.PutUint16(body[len(body):], uint16(21+len(payloadBuffer)))
	body = append(body, s7FnWriteVar)
	body = append(body, 0x00)
	var it [16]byte
	binary.BigEndian.PutUint16(it[0:], uint16(len(s7ItemReqList)))
	body = append(body, it[:]...)
	for _, i := range s7ItemReqList {
		body = append(body, encodeItemAddr(i)...)
	}
	// 数据域：返回码 0x00 + 位/字节长度
	body = append(body, 0x00, 0x00)
	totalBits := 0
	for _, i := range s7ItemReqList {
		count := i.Count
		if i.Size == 0 {
			count = i.Count * i.BitNo
		}
		totalBits += count
	}
	body = append(body, byte(totalBits>>8), byte(totalBits))
	body = append(body, payloadBuffer...)
	return encodeTPKT(append([]byte{cotpDT, 0x80}, body...))
}

// buildMultiRequest 构造 0x28 多任务读写请求（items 同时含读写项）。
func buildMultiRequest(s7ItemReqList []s7ItemReq, callbackFunc byte, pduLen int) []byte {
	body := make([]byte, 0, 64)
	body = append(body, 0x08, 0x00, 0x00)
	body = append(body, s7FuncJob, 0x00)
	body = append(body, 0x00, 0x00)
	body = append(body, 0x00, 0x00) // 参数长度占位
	body = append(body, 0x28)
	body = append(body, 0x00)
	var hdr [4]byte
	binary.BigEndian.PutUint16(hdr[0:], uint16(len(s7ItemReqList)))
	body = append(body, hdr[:]...)
	for _, i := range s7ItemReqList {
		addr := encodeItemAddr(i)
		body = append(body, addr...)
	}
	_ = callbackFunc
	_ = pduLen
	return encodeTPKT(append([]byte{cotpDT, 0x80}, body...))
}

// buildPLCStop 构造 PLC Stop 请求（0x06）。
func buildPLCStop() []byte {
	body := []byte{0x08, 0x00, 0x00, s7FuncJob, 0x00, 0x00, 0x00, 0x00, 0x08}
	body = append(body, byte(s7FnReqPlcStop), 0x00, 0x00, 0x00)
	var pad [3]byte
	body = append(body, pad[:]...)
	body = append(body, 0x00, 0x09, 0x50, 0x57, 0x52, 0x01, 0x00, 0xFF, 0x09)
	return encodeTPKT(append([]byte{cotpDT, 0x80}, body...))
}

// buildUpload 构造 Upload（0x07）请求。
func buildUpload() []byte {
	body := []byte{0x08, 0x00, 0x00, s7FuncJob, 0x00, 0x00, 0x00, 0x00, 0x08}
	body = append(body, byte(s7FuncUDR), 0x00, 0x00, 0x00)
	return encodeTPKT(append([]byte{cotpDT, 0x80}, body...))
}

// buildCCTPControl 构造 COTP DT ACK（用于分段确认）。
func buildCCTPControl() []byte {
	return encodeTPKT([]byte{0x02, cotpAK, 0x80})
}

// parseReadResponse 解析 Read Var 应答中的数据项。
func parseReadResponse(body []byte) ([]s7ItemResp, error) {
	// body: COTP DT(2 字节) + S7 头(10 字节)
	if len(body) < 12 {
		return nil, errors.New("s7: short read response")
	}
	responseList := body[2:]
	funcNo := responseList[2]
	if funcNo != s7FnReadVar {
		return nil, fmt.Errorf("s7: unexpected function 0x%02x", funcNo)
	}
	errByte := responseList[3]
	if errByte != 0x00 {
		return nil, fmt.Errorf("s7: read error 0x%02x", errByte)
	}
	// 参数长度（2 字节）+ 数据项个数（1 字节）
	itemCount := int(responseList[7])
	responseList = responseList[8:]
	out := make([]s7ItemResp, 0, itemCount)
	for i := 0; i < itemCount; i++ {
		if len(responseList) < 4 {
			return out, errors.New("s7: truncated item header")
		}
		s7ItemResp2 := s7ItemResp{RetCode: responseList[0], Transport: responseList[1]}
		if s7ItemResp2.Transport == s7ItemBit {
			s7ItemResp2.Length = int(responseList[2])
			responseList = responseList[3:]
			if s7ItemResp2.Length&0x07 != 0 {
				s7ItemResp2.Length--
			}
			s7ItemResp2.Length >>= 3
			if s7ItemResp2.RetCode == s7RetOK && len(responseList) > 0 {
				s7ItemResp2.Data = append(s7ItemResp2.Data, responseList[0])
				responseList = responseList[1:]
			}
		} else {
			ln := int(binary.BigEndian.Uint16(responseList[2:4]))
			responseList = responseList[4:]
			s7ItemResp2.Length = ln
			if s7ItemResp2.Transport == 0x04 && ln&0x01 != 0 {
				ln--
			}
			if s7ItemResp2.Transport == 0x04 {
				ln >>= 3
			}
			if s7ItemResp2.RetCode == s7RetOK && len(responseList) >= ln {
				s7ItemResp2.Data = append(s7ItemResp2.Data, responseList[:ln]...)
				responseList = responseList[ln:]
			}
		}
		out = append(out, s7ItemResp2)
	}
	return out, nil
}

// parseWriteResponse 解析 Write Var 应答中的返回码。
func parseWriteResponse(body []byte) ([]byte, error) {
	if len(body) < 12 {
		return nil, errors.New("s7: short write response")
	}
	responseList := body[2:]
	funcNo := responseList[2]
	if funcNo != s7FnWriteVar {
		return nil, fmt.Errorf("s7: unexpected function 0x%02x", funcNo)
	}
	if responseList[3] != 0x00 {
		return nil, fmt.Errorf("s7: write error 0x%02x", responseList[3])
	}
	cnt := int(responseList[7])
	responseList = responseList[8:]
	out := make([]byte, 0, cnt)
	for i := 0; i < cnt && len(responseList) >= 1; i++ {
		out = append(out, responseList[0])
		responseList = responseList[1:]
	}
	return out, nil
}

// s7Conn 封装一条已握手的 S7 连接。
type s7Conn struct {
	up        gos7.Client
	handler   *gos7.TCPClientHandler
	nc        net.Conn
	PDU       int
	SourceRef uint16
	Addr      string
	LastAt    time.Time
}

// s7Dial 建立 COTP 连接并完成 S7 PDU 协商。
func s7Dial(addr string, rack, slot, pdu int, timeout time.Duration) (*s7Conn, error) {
	if pdu <= 0 {
		pdu = s7PduDefault
	}
	handler := gos7.NewTCPClientHandler(addr, rack, slot)
	if timeout > 0 {
		handler.Timeout = timeout
	}
	if err := handler.Connect(); err != nil {
		return nil, err
	}
	up := gos7.NewClient(handler)
	return &s7Conn{up: up, handler: handler, PDU: pdu, SourceRef: 0x0100, Addr: addr, LastAt: time.Now()}, nil
}

// handshake 执行 CR/CC + Setup Communication。
func (s7Conn2 *s7Conn) handshake() error {
	_ = s7Conn2.nc.SetDeadline(time.Now().Add(5 * time.Second))
	if _, err := s7Conn2.nc.Write(encodeTPKT(buildCOTPCR(s7Conn2.SourceRef, s7Conn2.PDU))); err != nil {
		return err
	}
	payloadBuffer := make([]byte, 4096)
	handshakeValue, err := s7Conn2.nc.Read(payloadBuffer)
	if err != nil {
		return err
	}
	code, _, err := parseCOTP(payloadBuffer[:handshakeValue])
	if err != nil {
		return err
	}
	if code != cotpCC {
		return ErrS7Handshake
	}
	if _, err := s7Conn2.nc.Write(buildSetupCommunication("S7", s7Conn2.PDU, int(s7Conn2.SourceRef)+1)); err != nil {
		return err
	}
	handshakeValue, err = s7Conn2.nc.Read(payloadBuffer)
	if err != nil {
		return err
	}
	body, _, _, err := parseTPKT(payloadBuffer[:handshakeValue])
	if err != nil {
		return err
	}
	pdu, err := parseSetupCommunication(body)
	if err != nil {
		return err
	}
	if pdu < s7Conn2.PDU {
		s7Conn2.PDU = pdu
	}
	_ = s7Conn2.nc.SetDeadline(time.Time{})
	s7Conn2.LastAt = time.Now()
	return nil
}

// request 下发一个 S7 报文并等待应答。
func (s7Conn2 *s7Conn) request(pkt []byte) ([]byte, error) {
	s7Conn2.LastAt = time.Now()
	if _, err := s7Conn2.nc.Write(pkt); err != nil {
		return nil, err
	}
	_ = s7Conn2.nc.SetDeadline(time.Now().Add(5 * time.Second))
	defer s7Conn2.nc.SetDeadline(time.Time{}) //nolint:errcheck
	payloadBuffer := make([]byte, s7Conn2.PDU+512)
	requestValue, err := s7Conn2.nc.Read(payloadBuffer)
	if err != nil {
		return nil, err
	}
	body, _, _, err := parseTPKT(payloadBuffer[:requestValue])
	if err != nil {
		return nil, err
	}
	return body, nil
}

// close 关闭底层连接。
func (s7Conn2 *s7Conn) close() {
	if s7Conn2.handler != nil {
		_ = s7Conn2.handler.Close()
	}
	if s7Conn2.nc != nil {
		_ = s7Conn2.nc.Close()
	}
}
