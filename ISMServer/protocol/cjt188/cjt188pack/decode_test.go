// Package cjt188pack —— CJ/T 188 帧编解码 roundtrip 测试。
package cjt188pack

import (
	"bytes"
	"testing"
)

// TestProtocolRoundtrip 验证 Encode -> Decode 往返一致（数据长度为 0 的帧）。
func TestProtocolRoundtrip(t *testing.T) {
	var addr [cjt188AddrLen]byte
	copy(addr[:], []byte{0x01, 0x23, 0x45, 0x67, 0x89, 0x00, 0x11})
	p := NewProtocol(addr, cjt188CtrlRead|cjt188StartFlag, nil)
	raw := p.Encode()
	if raw[0] != cjt188Start || raw[len(raw)-1] != cjt188End {
		t.Fatalf("bad delimiters: % X", raw)
	}
	got, err := Decode(raw)
	if err != nil {
		t.Fatalf("decode: %v", err)
	}
	if got.Addr != addr {
		t.Fatalf("addr mismatch: % X vs % X", got.Addr, addr)
	}
	if got.Ctrl != p.Ctrl {
		t.Fatalf("ctrl mismatch: % X vs % X", got.Ctrl, p.Ctrl)
	}
	if len(got.Data) != 0 {
		t.Fatalf("data mismatch: % X", got.Data)
	}
	if got.Check != raw[len(raw)-2] {
		t.Fatalf("check mismatch")
	}
}

// TestDecodeDataLength 数据域非空时按长度域解析。
func TestDecodeDataLength(t *testing.T) {
	var addr [cjt188AddrLen]byte
	copy(addr[:], []byte{0x01, 0x23, 0x45, 0x67, 0x89, 0x00, 0x11})
	data := []byte{0xAA, 0xBB, 0x01}
	p := NewProtocol(addr, cjt188CtrlRead, data)
	raw := p.Encode()
	if int(raw[2+cjt188AddrLen]) != len(data) {
		t.Fatalf("length field mismatch")
	}
	got, err := Decode(raw)
	if err != nil {
		t.Fatalf("decode: %v", err)
	}
	if !bytes.Equal(got.Data, data) {
		t.Fatalf("data mismatch: % X vs % X", got.Data, data)
	}
}

// TestDecodeChecksumMismatch 校验和被篡改时解码失败。
func TestDecodeChecksumMismatch(t *testing.T) {
	var addr [cjt188AddrLen]byte
	copy(addr[:], []byte{0x01, 0x23, 0x45, 0x67, 0x89, 0x00, 0x11})
	p := NewProtocol(addr, cjt188CtrlWrite, []byte{0x01, 0x02})
	raw := p.Encode()
	raw[len(raw)-2] ^= 0xFF
	if _, err := Decode(raw); err == nil {
		t.Fatal("expected checksum error")
	}
}

// TestDecodeReadData DI + 值解析。
func TestDecodeReadData(t *testing.T) {
	rd := NewReadData(0x90102300, cjt188DTBCD4, []byte{0x12, 0x34, 0x56, 0x78})
	items, err := DecodeData(rd.Encode())
	if err != nil || len(items) != 1 {
		t.Fatalf("decode: %v %d", err, len(items))
	}
	if v := items[0].GetFloat64ValueUnsigned(); v != 12345678 {
		t.Fatalf("value mismatch: %v", v)
	}
}

// TestDecodeException 异常控制码解析。
func TestDecodeException(t *testing.T) {
	if e := DecodeException(0x41); e != nil {
		t.Fatalf("normal ctrl should not be exception: %v", e)
	}
	// 异常应答：bit7=1 | 功能码 0x3F（0x7F 低 6 位）| 异常码 0x1F
	e := DecodeException(0x80 | 0x3F | 0x1F)
	if e == nil || e.Code != 0x1F {
		t.Fatalf("exception mismatch: %v", e)
	}
}
