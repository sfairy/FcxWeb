// Package cjt188pack —— ISMServer 逆向还原（Request.go）。
//
// 依据 legacy/analysis/symbols.json：
//
//	NewProtocol / NewReadData / ReadRequest / ReadRequestWithBlock /
//	WriteWithOffSet / DecodeControl / Handler / WithSerialConfig
//
// CJT188（CJ/T 188-2004，DL/T645 变体）帧结构：
//
//	10(起始) + 地址(7 字节 BCD) + 控制码(1) + 数据长度(1) + 数据 + 校验(1) + 16(结束)
//	读请求控制码 0x01，读应答 0x81；写请求 0x83/0x93，写应答 0x02。
//	校验和为起始符至数据域末字节逐字节累加取低 8 位。
package cjt188pack

import (
	"errors"
	"time"
)

// 请求超时
const (
	defaultRequestTimeout = 5 * time.Second
)

// WithSerialConfig 为 RTU/TCP 客户端提供者的串口配置选项函数：
// 以串口参数配置一个提供 SetSerialConfig 的客户端。
func WithSerialConfig(cfg *serialConfig) func(interface{}) error {
	return func(valueItem interface{}) error {
		if cfg == nil {
			return errors.New("cjt188: nil serial config")
		}
		switch configValue := valueItem.(type) {
		case *RTUClientProvider:
			configValue.SetSerialConfig(cfg)
			return nil
		case *CJT188TCPClientProvider:
			configValue.SetSerialConfig(cfg)
			return nil
		case *Dlt645TCPServerProvider:
			configValue.SetSerialConfig(cfg)
			return nil
		}
		return errors.New("cjt188: provider does not support serial config")
	}
}

// NewProtocol 由地址域、控制码与数据域构造请求帧。
func NewProtocol(addr [cjt188AddrLen]byte, ctrl byte, payloadBuffer []byte) *Protocol {
	return &Protocol{Addr: addr, Ctrl: ctrl, Data: payloadBuffer}
}

// NewReadData 由 BCD 串与数据类型构造一条读数据项（DI 由类型与 DI 值组合）。
func NewReadData(di uint32, dt byte, payloadBuffer []byte) *ReadData {
	recordID := NewDataIdentifier(di)
	recordID.DI[2] = dt
	return &ReadData{DI: recordID, Value: payloadBuffer}
}

// ReadRequest 组装读数据请求帧：
// addr 为 7 字节地址域，ids 为数据标识列表；控制码为读数据（0x01）。
func ReadRequest(addr [cjt188AddrLen]byte, ids []DataIdentifier) (*Protocol, error) {
	if len(ids) == 0 {
		return nil, errors.New("cjt188: empty data identifier list")
	}
	req := &ReadRequestData{IDs: ids}
	requestValue := NewProtocol(addr, cjt188CtrlRead, req.Encode())
	return requestValue, nil
}

// ReadRequestWithBlock 组装读请求并阻塞等待应答，直到 deadline 到期：
// 在 RTU 客户端上发送请求帧并读取响应帧；连接不可用或超时可恢复时持续重试。
func ReadRequestWithBlock(rTUClientProvider *RTUClientProvider, addr [cjt188AddrLen]byte, ids []DataIdentifier, deadline time.Time) (*Protocol, error) {
	if rTUClientProvider == nil {
		return nil, errNotConnected
	}
	req, err := ReadRequest(addr, ids)
	if err != nil {
		return nil, err
	}
	for time.Now().Before(deadline) {
		if !rTUClientProvider.IsConnected() {
			if err := rTUClientProvider.Connect(); err != nil {
				time.Sleep(50 * time.Millisecond)
				continue
			}
		}
		raw, err := rTUClientProvider.SendAndRead(req)
		if err != nil {
			time.Sleep(50 * time.Millisecond)
			continue
		}
		if err := validateCjt188Request(raw); err != nil {
			time.Sleep(50 * time.Millisecond)
			continue
		}
		ctrl := raw[1+cjt188AddrLen]
		if ctrl&0x80 != 0 && (ctrl&0x3F) == cjt188CtrlException {
			return nil, &Exception{Code: ctrl & 0x3F}
		}
		return decodeProtocolFrame(raw)
	}
	return nil, errors.New("cjt188: read request timeout")
}

// WriteWithOffSet 组装写请求帧：向地址 addr 的偏移 off 处写入 value，
// 控制码为写数据（0x03）。数据域 = DI(4) + 偏移(1) + 数据。
func WriteWithOffSet(addr [cjt188AddrLen]byte, di DataIdentifier, off byte, payloadBuffer []byte) (*Protocol, error) {
	if len(payloadBuffer) == 0 {
		return nil, errors.New("cjt188: empty write value")
	}
	offData := make([]byte, 0, 4+1+len(payloadBuffer))
	offData = append(offData, di.DI[:]...)
	offData = append(offData, off)
	offData = append(offData, payloadBuffer...)
	return NewProtocol(addr, cjt188CtrlWrite, offData), nil
}

// DecodeControl 解码 1 字节控制码：
// bit7 方向（1=中心->表），bit6 启动标志，低 6 位功能码。
func DecodeControl(ctrl byte) (*Control, error) {
	control := &Control{
		Code:    ctrl & 0x3F,
		Started: ctrl&cjt188StartFlag != 0,
	}
	if ctrl&0x80 != 0 {
		control.Dir = cjt188DirToCenter
		return control, nil
	}
	control.Dir = cjt188DirToMeter
	return control, nil
}

// Handler 为 CJT188 请求分发处理函数：
// 解析一帧请求的地址与控制码，读请求返回读数据应答帧，
// 其余控制码回异常应答（0x7F）。respond 用于写出应答。
func Handler(frame []byte, respond func([]byte) error) error {
	if err := validateCjt188Request(frame); err != nil {
		return err
	}
	handlerValue, err := decodeProtocolFrame(frame)
	if err != nil {
		return err
	}
	currentHandlerValue, err := DecodeControl(handlerValue.Ctrl)
	if err != nil {
		return err
	}
	switch currentHandlerValue.Code {
	case cjt188CtrlRead:
		// 读数据：回读数据应答（控制码 0x81，空数据域）
		resp := NewProtocol(handlerValue.Addr, cjt188DirToCenter|cjt188CtrlRead, nil)
		return respond(resp.Encode())
	case cjt188CtrlWrite:
		// 写数据：回写应答（控制码 0x02）
		resp := NewProtocol(handlerValue.Addr, cjt188DirToCenter|cjt188CtrlWriteAck, nil)
		return respond(resp.Encode())
	default:
		// 其余控制码：异常应答
		resp := NewProtocol(handlerValue.Addr, cjt188DirToCenter|cjt188CtrlException, nil)
		return respond(resp.Encode())
	}
}
