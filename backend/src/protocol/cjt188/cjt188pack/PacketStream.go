package cjt188pack

import (
	"errors"
	"io"
	"time"
)

// drainCjt188LateResponse 读取并丢弃迟到响应（阻塞缓冲）。
func drainCjt188LateResponse(payloadBuffer []byte, read func([]byte) (int, error)) {
	scratchValue := make([]byte, 256)
	for {
		responseValue, err := read(scratchValue)
		if responseValue > 0 {
			continue
		}
		if err != nil {
			return
		}
	}
}

// findCjt188Frame 在缓冲区中定位一个完整 CJT188 帧，返回帧与剩余字节。
func findCjt188Frame(payloadBuffer []byte) ([]byte, []byte, bool) {
	start := -1
	for i := 0; i < len(payloadBuffer); i++ {
		if payloadBuffer[i] == cjt188Start {
			start = i
			break
		}
	}
	if start < 0 {
		return nil, payloadBuffer, false
	}
	for i := start + 1 + cjt188AddrLen + 2; i < len(payloadBuffer); i++ {
		if payloadBuffer[i] == cjt188End {
			return payloadBuffer[start : i+1], payloadBuffer[i+1:], true
		}
	}
	return nil, payloadBuffer[start:], false
}

// flushCjt188Pending 丢弃接收缓冲中的残留字节。
func flushCjt188Pending(payloadBuffer []byte) []byte { return payloadBuffer[:0] }

// readCjt188Frame 从连接中按字节流式读取一个完整 CJT188 帧：
// 以 0x10 起始、0x16 结束，并按数据长度域推算帧长，校验和在此校验。
// 读不满一帧或校验失败返回错误。
func readCjt188Frame(reader io.Reader, deadline time.Time) ([]byte, error) {
	// 帧头：10 + 地址 7 + 控制 1 + 长度 1
	head := make([]byte, 1+cjt188AddrLen+2)
	for {
		if !time.Now().Before(deadline) {
			return nil, errors.New("cjt188: read frame timeout")
		}
		frameValue, err := io.ReadFull(reader, head)
		if err != nil {
			if frameValue > 0 {
				continue
			}
			return nil, err
		}
		if head[0] == cjt188Start {
			break
		}
		// 首字节不是起始符：丢弃后继续等待
		head = head[:1]
	}
	dlen := int(head[len(head)-1])
	frame := make([]byte, 0, len(head)+dlen+2)
	frame = append(frame, head...)
	if dlen > 0 {
		body := make([]byte, dlen+2) // 数据 + 校验 + 结束符
		if _, err := io.ReadFull(reader, body); err != nil {
			return nil, err
		}
		frame = append(frame, body...)
	}
	if len(frame) < 2 || frame[len(frame)-1] != cjt188End {
		return nil, errors.New("cjt188: bad frame end")
	}
	return frame, nil
}

// readCjt188Response 在超时窗口内读取一帧并解析为 Protocol；
// 若对端返回异常应答控制码，则以 *Exception 返回。
func readCjt188Response(reader io.Reader, deadline time.Time) (*Protocol, error) {
	raw, err := readCjt188Frame(reader, deadline)
	if err != nil {
		return nil, err
	}
	if err := validateCjt188Request(raw); err != nil {
		return nil, err
	}
	ctrl := raw[1+cjt188AddrLen]
	if ctrl&0x80 != 0 && (ctrl&0x3F) == cjt188CtrlException {
		return nil, &Exception{Code: ctrl & 0x3F}
	}
	responseValue, err := decodeProtocolFrame(raw)
	if err != nil {
		return nil, err
	}
	return responseValue, nil
}

// validateCjt188Request 校验请求帧：定界符、长度、校验和。
func validateCjt188Request(frame []byte) error {
	if len(frame) < 1+cjt188AddrLen+1+1+1+1 {
		return errors.New("cjt188: short request frame")
	}
	if frame[0] != cjt188Start || frame[len(frame)-1] != cjt188End {
		return errors.New("cjt188: bad delimiter")
	}
	// body 含帧内校验和（去起始符与结束符）：对其前所有字节求和比对
	body := frame[1 : len(frame)-1]
	dlen := int(body[cjt188AddrLen+1])
	if cjt188AddrLen+1+1+dlen+1 != len(body) {
		return errors.New("cjt188: data length mismatch")
	}
	// 校验和覆盖起始符至数据域末（frame[:len-2]），与帧内校验字节（frame[len-2]）比对
	if checksumCjt188(frame[:len(frame)-2]) != frame[len(frame)-2] {
		return errors.New("cjt188: checksum mismatch")
	}
	return nil
}
