package protocol

import (
	"bytes"
	"fmt"
	"strconv"
	"strings"
)

// Decode 从缓冲区解析报文头，返回消耗的字节数。
func (h *Header) Decode(buf []byte) (int, error) {
	i := bytes.IndexByte(buf, hj212SegSep)
	if i < 0 {
		return 0, ErrHJ212ShortFrame
	}
	n := 0
	if _, err := fmt.Sscanf(string(buf[:i]), "%d", &n); err != nil {
		return 0, err
	}
	j := bytes.IndexByte(buf[i+1:], hj212SegSep)
	if j < 0 {
		return 0, ErrHJ212ShortFrame
	}
	h.DataLen = n
	h.Raw = string(buf[i+1 : i+1+j])
	for _, f := range Fields(h.Raw) {
		switch f.Key {
		case "QN":
			h.QN = f.Value
		case "ST":
			h.ST = f.Value
		case "CN":
			h.CN = f.Value
		case "PW":
			h.PW = f.Value
		case "MN":
			h.MN = f.Value
		case "Flag":
			h.Flag = f.Value
		case "Time":
			h.Time = f.Value
		}
	}
	return i + 1 + j + 1, nil
}

// Encode 编码报文头行（DataLen 行 + 字段行）。
func (h *Header) Encode() []byte {
	var b bytes.Buffer
	fmt.Fprintf(&b, "%04d\n", h.DataLen)
	b.WriteString(h.Raw)
	b.WriteByte(hj212SegSep)
	return b.Bytes()
}

// GetID 返回报文唯一识别码（QN）。
func (h *Header) GetID() string { return h.QN }

// GetQN 返回数据类型编码 QN。
func (h *Header) GetQN() string { return h.QN }

// GetST 返回系统编号 ST。
func (h *Header) GetST() string { return h.ST }

// GetCN 返回命令编号 CN。
func (h *Header) GetCN() string { return h.CN }

// GetMN 返回设备唯一标识 MN。
func (h *Header) GetMN() string { return h.MN }

// GetPW 返回访问密码 PW。
func (h *Header) GetPW() string { return h.PW }

// GetFlag 返回标志位 Flag。
func (h *Header) GetFlag() string { return h.Flag }

// flagBits 解析 Flag 位掩码（非数字时返回 0）。
func (h *Header) flagBits() int {
	v, err := strconv.Atoi(strings.TrimSpace(h.Flag))
	if err != nil {
		return 0
	}
	return v
}

// NeedAck 判断报文是否需要应答（Flag bit0 或 A 应答标志）。
func (h *Header) NeedAck() bool {
	f := strings.TrimSpace(h.Flag)
	if f == "" {
		return false
	}
	if strings.EqualFold(f, "A") {
		return true
	}
	return h.flagBits()&1 == 1
}

// HasPacket 判断报文是否为分包报文（Flag bit1 或 P 标志）。
func (h *Header) HasPacket() bool {
	f := strings.TrimSpace(h.Flag)
	if f == "" {
		return false
	}
	if strings.Contains(strings.ToUpper(f), "P") {
		return true
	}
	return h.flagBits()&2 == 2
}
