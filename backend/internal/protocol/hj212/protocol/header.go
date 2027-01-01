package protocol

import (
	"bytes"
	"fmt"
	"strconv"
	"strings"
)

// Decode 从缓冲区解析报文头，返回消耗的字节数。
func (header *Header) Decode(payloadBuffer []byte) (int, error) {
	i := bytes.IndexByte(payloadBuffer, hj212SegSep)
	if i < 0 {
		return 0, ErrHJ212ShortFrame
	}
	number := 0
	if _, err := fmt.Sscanf(string(payloadBuffer[:i]), "%d", &number); err != nil {
		return 0, err
	}
	currentPayloadBuffer := bytes.IndexByte(payloadBuffer[i+1:], hj212SegSep)
	if currentPayloadBuffer < 0 {
		return 0, ErrHJ212ShortFrame
	}
	header.DataLen = number
	header.Raw = string(payloadBuffer[i+1 : i+1+currentPayloadBuffer])
	for _, headerValue := range Fields(header.Raw) {
		switch headerValue.Key {
		case "QN":
			header.QN = headerValue.Value
		case "ST":
			header.ST = headerValue.Value
		case "CN":
			header.CN = headerValue.Value
		case "PW":
			header.PW = headerValue.Value
		case "MN":
			header.MN = headerValue.Value
		case "Flag":
			header.Flag = headerValue.Value
		case "Time":
			header.Time = headerValue.Value
		}
	}
	return i + 1 + currentPayloadBuffer + 1, nil
}

// Encode 编码报文头行（DataLen 行 + 字段行）。
func (header *Header) Encode() []byte {
	var buffer bytes.Buffer
	fmt.Fprintf(&buffer, "%04d\n", header.DataLen)
	buffer.WriteString(header.Raw)
	buffer.WriteByte(hj212SegSep)
	return buffer.Bytes()
}

// GetID 返回报文唯一识别码（QN）。
func (header *Header) GetID() string { return header.QN }

// GetQN 返回数据类型编码 QN。
func (header *Header) GetQN() string { return header.QN }

// GetST 返回系统编号 ST。
func (header *Header) GetST() string { return header.ST }

// GetCN 返回命令编号 CN。
func (header *Header) GetCN() string { return header.CN }

// GetMN 返回设备唯一标识 MN。
func (header *Header) GetMN() string { return header.MN }

// GetPW 返回访问密码 PW。
func (header *Header) GetPW() string { return header.PW }

// GetFlag 返回标志位 Flag。
func (header *Header) GetFlag() string { return header.Flag }

// flagBits 解析 Flag 位掩码（非数字时返回 0）。
func (header *Header) flagBits() int {
	number, err := strconv.Atoi(strings.TrimSpace(header.Flag))
	if err != nil {
		return 0
	}
	return number
}

// NeedAck 判断报文是否需要应答（Flag bit0 或 A 应答标志）。
func (header *Header) NeedAck() bool {
	text := strings.TrimSpace(header.Flag)
	if text == "" {
		return false
	}
	if strings.EqualFold(text, "A") {
		return true
	}
	return header.flagBits()&1 == 1
}

// HasPacket 判断报文是否为分包报文（Flag bit1 或 P 标志）。
func (header *Header) HasPacket() bool {
	text := strings.TrimSpace(header.Flag)
	if text == "" {
		return false
	}
	if strings.Contains(strings.ToUpper(text), "P") {
		return true
	}
	return header.flagBits()&2 == 2
}
