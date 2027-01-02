package dnp3

import (
	"encoding/binary"
	"errors"
	"fmt"
)

// crc16DNP 计算 DNP3 使用的 CRC-16/DNP（反射多项式 0xA6BC，init 0，xorout 0xFFFF）。
func crc16DNP(data []byte) uint16 {
	var crc uint16
	for _, b := range data {
		crc ^= uint16(b)
		for i := 0; i < 8; i++ {
			if crc&1 != 0 {
				crc = (crc >> 1) ^ 0xA6BC
			} else {
				crc >>= 1
			}
		}
	}
	return ^crc
}

// buildDNP3LinkFrame 构造仅含链路层头的 DNP3 响应帧。
func buildDNP3LinkFrame(ctrl byte, destination, source uint16) []byte {
	frame := make([]byte, 0, 10)
	frame = append(frame, 0x05, 0x64, 5, ctrl)
	frame = binary.LittleEndian.AppendUint16(frame, destination)
	frame = binary.LittleEndian.AppendUint16(frame, source)
	crc := crc16DNP(frame[:8])
	frame = binary.LittleEndian.AppendUint16(frame, crc)
	return frame
}

// validateDNP3LinkFrame 校验 DNP3 链路层帧边界、用户数据长度与 CRC。
func validateDNP3LinkFrame(frame []byte) (ctrl byte, dest, src uint16, userData []byte, err error) {
	if len(frame) < 10 {
		return 0, 0, 0, nil, errors.New("dnp3: frame shorter than link header")
	}
	if frame[0] != 0x05 || frame[1] != 0x64 {
		return 0, 0, 0, nil, errors.New("dnp3: bad start bytes")
	}
	length := int(frame[2])
	if length < 5 {
		return 0, 0, 0, nil, fmt.Errorf("dnp3: invalid length %d", length)
	}
	userLen := length - 5
	blocks := (userLen + 15) / 16
	expected := 10 + userLen + blocks*2
	if len(frame) < expected {
		return 0, 0, 0, nil, errors.New("dnp3: truncated frame")
	}
	frame = frame[:expected]
	headerCRC := binary.LittleEndian.Uint16(frame[8:10])
	if headerCRC != crc16DNP(frame[:8]) {
		return 0, 0, 0, nil, errors.New("dnp3: bad header crc")
	}
	offset := 10
	for block := 0; block < blocks; block++ {
		blockLen := userLen - block*16
		if blockLen > 16 {
			blockLen = 16
		}
		crc := binary.LittleEndian.Uint16(frame[offset+blockLen : offset+blockLen+2])
		if crc != crc16DNP(frame[offset:offset+blockLen]) {
			return 0, 0, 0, nil, errors.New("dnp3: bad data crc")
		}
		offset += blockLen + 2
	}
	return frame[3], binary.LittleEndian.Uint16(frame[4:6]), binary.LittleEndian.Uint16(frame[6:8]), frame[10 : 10+userLen], nil
}

// handleDNP3LinkFrame 仅处理链路层 Reset/Request Link Status 请求，其余功能显式拒绝，
// 不向对端反射任意报文，也不伪造应用层成功。
func handleDNP3LinkFrame(frame []byte) ([]byte, error) {
	ctrl, dest, src, userData, err := validateDNP3LinkFrame(frame)
	if err != nil {
		return nil, err
	}
	if ctrl&0x40 == 0 { // 非主站请求（PRM=0）
		return nil, fmt.Errorf("dnp3: unexpected secondary frame")
	}
	if len(userData) > 0 {
		return nil, fmt.Errorf("dnp3: application layer disabled")
	}
	switch ctrl & 0x0F {
	case 0: // RESET_LINK_STATES -> ACK (function 0, DIR=1, PRM=0)
		return buildDNP3LinkFrame(0x80, src, dest), nil
	case 9: // REQUEST_LINK_STATUS -> LINK_STATUS (function 11)
		return buildDNP3LinkFrame(0x8B, src, dest), nil
	default:
		return nil, fmt.Errorf("dnp3: unsupported link function %d", ctrl&0x0F)
	}
}
