// Package cjt188pack —— ISMServer 逆向还原（Decode.go）。
//
// CJT188 帧解码入口：Decode 解析整帧，DecodeAddress/DecodeData/
// DecodeException/DecodeRead 解析各组成段。
package cjt188pack

import "errors"

// ErrShortFrame 表示帧长度不足。
var ErrShortFrame = errors.New("cjt188: short frame")

// Decode 解析一个完整原始帧为 Protocol（含定界符与校验和校验）。
func Decode(frame []byte) (*Protocol, error) {
	if err := validateCjt188Request(frame); err != nil {
		return nil, err
	}
	return decodeProtocolFrame(frame)
}

// DecodeAddress 从帧中解析 7 字节地址域（BCD 表号 + 仪表类型）。
func DecodeAddress(frame []byte) ([cjt188AddrLen]byte, error) {
	var addr [cjt188AddrLen]byte
	if len(frame) < 1+cjt188AddrLen+1+1+1+1 {
		return addr, ErrShortFrame
	}
	copy(addr[:], frame[1:1+cjt188AddrLen])
	return addr, nil
}

// DecodeData 从帧数据域按 DI 解析读数据项列表。
func DecodeData(payloadBytes []byte) ([]*ReadData, error) {
	var out []*ReadData
	for len(payloadBytes) >= 4 {
		var di DataIdentifier
		copy(di.DI[:], payloadBytes[:4])
		width := di.ValueOffset()
		if len(payloadBytes) < 4+width {
			break
		}
		out = append(out, &ReadData{DI: di, Value: payloadBytes[4 : 4+width]})
		payloadBytes = payloadBytes[4+width:]
	}
	return out, nil
}

// DecodeException 解析异常应答控制码：bit7=1 且功能码（低 6 位）为 0x7F 时构造
// Exception，异常编码取控制码低 5 位；非异常控制码返回 nil。
func DecodeException(ctrl byte) *Exception {
	if ctrl&0x80 == 0 || (ctrl&0x3F) != (cjt188CtrlException&0x3F) {
		return nil
	}
	return &Exception{Code: ctrl & 0x1F}
}

// DecodeRead 解析读数据应答帧：校验控制码为读应答后解出数据项列表。
func DecodeRead(frame []byte) ([]*ReadData, error) {
	rawFieldValue, err := Decode(frame)
	if err != nil {
		return nil, err
	}
	currentFieldValueItem, err := DecodeControl(rawFieldValue.Ctrl)
	if err != nil {
		return nil, err
	}
	if (currentFieldValueItem.Code & 0x3F) != cjt188CtrlRead {
		return nil, errors.New("cjt188: not a read response")
	}
	return DecodeData(rawFieldValue.Data)
}
