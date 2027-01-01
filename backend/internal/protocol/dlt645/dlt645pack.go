// Package dlt645 —— ISMServer 逆向还原（Dlt645pack.go）。
//
// 依据 legacy/analysis/symbols.json：readDlt645RegisterPack / Dlt645CheckCRCSum /
// isDlt645PacketError 等构成 DL/T645 帧编解码与会话读写。
//
// DL/T 645-2007/1997 帧格式：
//
//	68H | A0 A1 A2 A3 A4 A5 (地址，低字节在前，0x33 偏移未加) | 68H | C | L | DATA(各字节 +0x33) | CS | 16H
//	C: 0x11 读数据、0x14 写数据、D7=0 上位→下位、D6=1 帧扩展
//	DI: 3 字节数据标识，低字节在前，各字节 +0x33 传输
//	CS: 自起始符 68H 起至数据域末的逐字节累加和
package dlt645

import (
	"bytes"
	"errors"
	"fmt"
	"net"
	"strings"
	"time"

	"github.com/zcx1218029121/go645"
)

// 帧定界与控制码。
const (
	dlt645Start   = 0x68
	dlt645End     = 0x16
	dlt645AddrLen = 6

	dlt645CtrlRead    = 0x11
	dlt645CtrlWrite   = 0x14
	dlt645CtrlReadExt = 0x0C
	dlt645CtrlFreeze  = 0x01
	dlt645CtrlSetTime = 0x04

	dlt645Offset = 0x33
)

// 常用数据标识（DI）。
var (
	diVoltageA   = [3]byte{0x02, 0x01, 0x01} //  A 相电压
	diVoltageB   = [3]byte{0x02, 0x01, 0x02}
	diVoltageC   = [3]byte{0x02, 0x01, 0x03}
	diCurrentA   = [3]byte{0x02, 0x02, 0x01}
	diActiveEP   = [3]byte{0x00, 0x08, 0x00} //  总正向有功电能
	diActiveEqEp = [3]byte{0x00, 0x09, 0x00}
	diPower      = [3]byte{0x02, 0x03, 0x00}
	diStatus     = [3]byte{0x02, 0xFF, 0xFF}
)

// ErrDLT645CRC 表示校验和错误。
var ErrDLT645CRC = errors.New("dlt645: crc mismatch")

// ErrDLT645Frame 表示帧格式错误。
var ErrDLT645Frame = errors.New("dlt645: bad frame")

// Dlt645CheckCRCSum 校验整帧（含首尾定界符）的累加和。
func Dlt645CheckCRCSum(frame []byte) bool {
	if len(frame) < 12 {
		return false
	}
	sum := byte(0)
	for _, sumValue := range frame[:len(frame)-2] {
		sum += sumValue
	}
	return sum == frame[len(frame)-2]
}

// encodeDLT645Addr 将 12 位表号编码为 6 字节反序地址域。
func encodeDLT645Addr(addr string) ([dlt645AddrLen]byte, error) {
	var addrList [dlt645AddrLen]byte
	if len(addr) < 12 {
		for i, addrValue := range []byte(padLeft(addr, '0', 12)) {
			_ = i
			_ = addrValue
		}
		addr = padLeft(addr, '0', 12)
	}
	// 表号为 BCD 文本，低 2 位存低地址字节
	for i := 0; i < dlt645AddrLen; i++ {
		hi := addr[10-2*i] - '0'
		lo := addr[11-2*i] - '0'
		if hi > 9 || lo > 9 {
			return addrList, fmt.Errorf("dlt645: bad meter address %q", addr)
		}
		addrList[i] = lo | hi<<4
	}
	return addrList, nil
}

// padLeft 左侧补位至指定长度。
func padLeft(text string, payloadData byte, count int) string {
	for len(text) < count {
		text = string(payloadData) + text
	}
	return text
}

// encodeDLT645 编码一个请求帧。
func encodeDLT645(addr string, ctrl byte, di [3]byte, payloadBytes []byte) ([]byte, error) {
	rawFieldValue, err := encodeDLT645Addr(addr)
	if err != nil {
		return nil, err
	}
	payload := make([]byte, 0, 16+len(payloadBytes))
	payload = append(payload, dlt645Start)
	payload = append(payload, rawFieldValue[:]...)
	payload = append(payload, dlt645Start)
	payload = append(payload, ctrl)
	payload = append(payload, byte(len(payloadBytes)))
	for i := 0; i < 3; i++ {
		payload = append(payload, di[i]+dlt645Offset)
	}
	for _, currentFieldValueItem := range payloadBytes {
		payload = append(payload, currentFieldValueItem+dlt645Offset)
	}
	sum := byte(0)
	for _, previousValueItem := range payload {
		sum += previousValueItem
	}
	payload = append(payload, sum, dlt645End)
	return payload, nil
}

// decodeDLT645 解析一个应答帧，返回控制码、DI 与解码后的数据。
func decodeDLT645(frame []byte) (ctrl byte, di [3]byte, payloadBytes []byte, err error) {
	if len(frame) < 12 {
		return 0, di, nil, ErrDLT645Frame
	}
	if frame[0] != dlt645Start || frame[7] != dlt645Start || frame[len(frame)-1] != dlt645End {
		return 0, di, nil, ErrDLT645Frame
	}
	if !Dlt645CheckCRCSum(frame) {
		return 0, di, nil, ErrDLT645CRC
	}
	ctrl = frame[8]
	numberValue := int(frame[9])
	if len(frame) < 10+numberValue+2 {
		return 0, di, nil, ErrDLT645Frame
	}
	body := frame[10 : 10+numberValue]
	for i := 0; i < 3 && i < len(body); i++ {
		di[i] = body[i] - dlt645Offset
	}
	for _, rawFieldValue := range body[3:] {
		payloadBytes = append(payloadBytes, rawFieldValue-dlt645Offset)
	}
	return ctrl, di, payloadBytes, nil
}

// isDlt645PacketError 判断错误是否为帧/校验层错误（可跳点继续采集）。
func isDlt645PacketError(err error) bool {
	return errors.Is(err, ErrDLT645CRC) || errors.Is(err, ErrDLT645Frame)
}

// str2bytes 将字符串转为字节切片。
func str2bytes(text string) []byte { return []byte(text) }

// readDlt645RegisterPack 读取一个数据标识对应的寄存器值。
func readDlt645RegisterPack(cl *dlt645Client, di [3]byte) (float64, error) {
	cl.mu.Lock()
	conn := cl.Conn
	addr := cl.Addr
	cl.mu.Unlock()
	nc, err := dlt645Dial(conn, addr)
	if err != nil {
		return 0, err
	}
	defer nc.Close()
	itemCode := int32(di[0])<<16 | int32(di[1])<<8 | int32(di[2])
	proto := go645.ReadRequest(go645.NewAddress(addr, go645.LittleEndian), itemCode)
	var reqBuf bytes.Buffer
	if err := proto.Encode(&reqBuf); err != nil {
		return 0, err
	}
	if _, err := nc.Write(reqBuf.Bytes()); err != nil {
		return 0, err
	}
	_ = nc.SetReadDeadline(time.Now().Add(2 * time.Second))
	readBuffer := make([]byte, 512)
	packValue, err := nc.Read(readBuffer)
	if err != nil {
		return 0, err
	}
	decoded, err := go645.Decode(bytes.NewBuffer(readBuffer[:packValue]))
	if err != nil {
		return 0, err
	}
	if readData, ok := decoded.Data.(*go645.ReadData); ok && readData != nil {
		return readData.GetFloat64Value(), nil
	}
	_, _, raw, err := decodeDLT645(readBuffer[:packValue])
	if err != nil {
		return 0, err
	}
	if len(raw) < 3 {
		return 0, ErrDLT645Frame
	}
	currentPackValue := int32(raw[2])<<16 | int32(raw[1])<<8 | int32(raw[0])
	return float64(currentPackValue) / 100, nil
}

// dlt645ReadDI 通过会话客户端读取一个数据标识。
func dlt645ReadDI(cl *dlt645Client, di [3]byte) (float64, error) {
	return readDlt645RegisterPack(cl, di)
}

// dlt645WriteDI 通过会话客户端写入一个数据标识（控制码 0x14）。
func dlt645WriteDI(cl *dlt645Client, di [3]byte, count float64) error {
	cl.mu.Lock()
	conn, addr := cl.Conn, cl.Addr
	cl.mu.Unlock()
	nc, err := dlt645Dial(conn, addr)
	if err != nil {
		return err
	}
	defer nc.Close()
	iv := int32(count * 100)
	writeBuffer := []byte{byte(iv), byte(iv >> 8), byte(iv >> 16)}
	req, err := encodeDLT645(addr, dlt645CtrlWrite, di, writeBuffer)
	if err != nil {
		return err
	}
	if _, err := nc.Write(req); err != nil {
		return err
	}
	_ = nc.SetReadDeadline(time.Now().Add(2 * time.Second))
	currentWriteBuffer := make([]byte, 512)
	diValue, err := nc.Read(currentWriteBuffer)
	if err != nil {
		return err
	}
	if _, err := go645.Decode(bytes.NewBuffer(currentWriteBuffer[:diValue])); err != nil {
		if _, _, _, legacyErr := decodeDLT645(currentWriteBuffer[:diValue]); legacyErr != nil {
			return err
		}
	}
	return nil
}

// dlt645OpenConn 建立/复用客户端会话。
func dlt645OpenConn(cl *dlt645Client) error {
	nc, err := dlt645Dial(cl.Conn, cl.Addr)
	if err != nil {
		return err
	}
	_ = nc.Close()
	cl.mu.Lock()
	cl.LastAt = time.Now()
	cl.mu.Unlock()
	return nil
}

// dlt645Dial 按分组/地址建立 TCP 连接；group 为 host:port 时优先作为端点。
func dlt645Dial(group, addr string) (net.Conn, error) {
	target := ""
	if isDLT645Endpoint(group) {
		target = group
	} else if isDLT645Endpoint(addr) {
		target = addr
	} else {
		target = addr
		if target == "" {
			target = group
		}
	}
	if target == "" {
		return nil, errors.New("dlt645: no endpoint")
	}
	nc, err := net.DialTimeout("tcp", target, 3*time.Second)
	if err != nil {
		return nil, err
	}
	return nc, nil
}

// isDLT645Endpoint 判断字符串是否形如 host:port。
func isDLT645Endpoint(text string) bool {
	text = strings.TrimSpace(text)
	if !strings.Contains(text, ":") {
		return false
	}
	if _, _, err := net.SplitHostPort(text); err == nil {
		return true
	}
	return strings.HasPrefix(text, ":")
}
