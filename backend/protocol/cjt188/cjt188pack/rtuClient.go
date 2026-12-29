// Package cjt188pack —— ISMServer 逆向还原（rtuClient.go）。
//
// 依据 analysis/symbols.json：RTUClientProvider 为 CJT188 over RTU（串口）的
// 客户端提供者，提供 NewRTUClientProvider / SetSerialConfig / Connect / Close /
// Send / SendAndRead / ReadRawFrame，以及内部 readCjt188Frame /
// readCjt188Response / recoverSerialResponseStream。
package cjt188pack

import (
	"errors"
	"io"
	"net"
	"sync"
	"time"
)

// RTUClientProvider 为 CJT188 over RTU 串口透传的客户端提供者。
type RTUClientProvider struct {
	mu      sync.Mutex
	inner   *client
	auto    bool
	serial  *serialPort
	cfg     *serialConfig
	setConn bool
}

// NewRTUClientProvider 创建 RTU 串口客户端提供者。
func NewRTUClientProvider() *RTUClientProvider {
	inner := NewClient()
	cfg := &serialConfig{
		Device:   defaultSerial.Device,
		Baud:     defaultSerial.Baud,
		DataBits: defaultSerial.DataBits,
		Parity:   defaultSerial.Parity,
		StopBits: defaultSerial.StopBits,
		Timeout:  defaultSerial.Timeout,
	}
	sp := newSerialPort(cfg)
	inner.setSerialConfig(cfg)
	return &RTUClientProvider{inner: inner, serial: sp, cfg: cfg}
}

// SetConnect 设置自定义连接建立函数（覆盖串口打开逻辑）。
func (p *RTUClientProvider) SetConnect(fn func() (net.Conn, error)) {
	p.mu.Lock()
	defer p.mu.Unlock()
	p.setConn = fn != nil
	p.inner.SetConnect(fn)
}

// SetAutoReconnect 开启/关闭断线自动重连。
func (p *RTUClientProvider) SetAutoReconnect(on bool) {
	p.mu.Lock()
	defer p.mu.Unlock()
	p.auto = on
}

// SetBeforeCode 设置发送前导码。
func (p *RTUClientProvider) SetBeforeCode(b byte) { p.inner.SetBeforeCode(b) }

// SetTCPTimeout 设置读写超时（RTU 模式下作为读/写超时）。
func (p *RTUClientProvider) SetTCPTimeout(d time.Duration) {
	p.mu.Lock()
	p.inner.SetTCPTimeout(d, d)
	p.mu.Unlock()
}

// SetSerialConfig 设置串口参数（设备、波特率、数据位、校验位、停止位）。
func (p *RTUClientProvider) SetSerialConfig(cfg *serialConfig) {
	p.mu.Lock()
	defer p.mu.Unlock()
	p.setSerialConfig(cfg)
}

// setSerialConfig 内部串口配置入口。
func (p *RTUClientProvider) setSerialConfig(cfg *serialConfig) {
	p.mu.Lock()
	defer p.mu.Unlock()
	if cfg == nil {
		return
	}
	p.cfg = cfg
	if p.serial == nil {
		p.serial = newSerialPort(cfg)
	} else {
		p.serial.setSerialConfig(cfg)
	}
	p.inner.setSerialConfig(cfg)
}

// SetLogProvider 设置日志后端。
func (p *RTUClientProvider) SetLogProvider(lp LogProvider, mode byte) {
	p.inner.SetLogProvider(lp, mode)
}

// LogMode 返回日志级别。
func (p *RTUClientProvider) LogMode() byte { return p.inner.LogMode() }

// Debug 输出调试日志。
func (p *RTUClientProvider) Debug(format string, args ...interface{}) {
	globalLogger.Debug(format, args...)
}

// Error 输出错误日志。
func (p *RTUClientProvider) Error(format string, args ...interface{}) {
	globalLogger.Error(format, args...)
}

// connect 建立 RTU 连接：优先自定义连接函数，否则打开串口设备。
func (p *RTUClientProvider) connect() error {
	p.mu.Lock()
	custom := p.setConn
	sp := p.serial
	p.mu.Unlock()
	if custom {
		return p.inner.Connect()
	}
	if sp == nil || sp.cfg == nil || sp.cfg.Device == "" {
		return errors.New("cjt188: serial device not configured")
	}
	return sp.Connect()
}

// Connect 建立连接。
func (p *RTUClientProvider) Connect() error {
	if err := p.connect(); err != nil {
		p.mu.Lock()
		auto := p.auto
		p.mu.Unlock()
		if auto {
			go p.reconnectLoop()
		}
		return err
	}
	return nil
}

// reconnectLoop 断线重连循环。
func (p *RTUClientProvider) reconnectLoop() {
	for {
		if p.IsConnected() {
			return
		}
		if err := p.connect(); err == nil {
			return
		}
		time.Sleep(time.Second)
	}
}

// close 关闭连接。
func (p *RTUClientProvider) close() error {
	p.mu.Lock()
	sp := p.serial
	p.mu.Unlock()
	if sp != nil {
		_ = sp.close()
	}
	return p.inner.close()
}

// Close 关闭客户端。
func (p *RTUClientProvider) Close() error { return p.close() }

// isConnected 内部连接状态。
func (p *RTUClientProvider) isConnected() bool { return p.inner.isConnected() }

// IsConnected 返回连接状态。
func (p *RTUClientProvider) IsConnected() bool { return p.isConnected() }

// EncodePrefix 以前缀封装一帧。
func (p *RTUClientProvider) EncodePrefix(b []byte) []byte {
	return DefaultPrefix{}.EncodePrefix(b)
}

// DecodePrefix 解出前缀封装内的帧内容。
func (p *RTUClientProvider) DecodePrefix(b []byte) ([]byte, error) {
	return DefaultPrefix{}.DecodePrefix(b)
}

// Send 发送协议帧。
func (p *RTUClientProvider) Send(pr *Protocol) (int, error) { return p.inner.Send(pr) }

// SendRawFrame 发送原始帧。
func (p *RTUClientProvider) SendRawFrame(b []byte) (int, error) { return p.inner.SendRawFrame(b) }

// SendAndRead 发送并等待响应帧。
func (p *RTUClientProvider) SendAndRead(pr *Protocol) ([]byte, error) {
	return p.inner.SendAndRead(pr)
}

// SendRawFrameAndRead 发送原始帧并等待响应帧。
func (p *RTUClientProvider) SendRawFrameAndRead(b []byte) ([]byte, error) {
	return p.inner.SendRawFrameAndRead(b)
}

// ReadRawFrame 读取一个完整原始帧。
func (p *RTUClientProvider) ReadRawFrame() ([]byte, error) { return p.inner.ReadRawFrame() }

// readCjt188Frame 从连接中按字节流式读取一个完整 CJT188 帧：
// 以 0x10 起始、0x16 结束，并按数据长度域推算帧长，校验和在此校验。
// 读不满一帧或校验失败返回错误。
func readCjt188Frame(r io.Reader, deadline time.Time) ([]byte, error) {
	// 帧头：10 + 地址 7 + 控制 1 + 长度 1
	head := make([]byte, 1+cjt188AddrLen+2)
	for {
		if !time.Now().Before(deadline) {
			return nil, errors.New("cjt188: read frame timeout")
		}
		n, err := io.ReadFull(r, head)
		if err != nil {
			if n > 0 {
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
		if _, err := io.ReadFull(r, body); err != nil {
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
func readCjt188Response(r io.Reader, deadline time.Time) (*Protocol, error) {
	raw, err := readCjt188Frame(r, deadline)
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
	p, err := decodeProtocolFrame(raw)
	if err != nil {
		return nil, err
	}
	return p, nil
}

// recoverSerialResponseStream 串口流恢复：在接收缓冲中定位一帧完整响应；
// 缓冲中残留的半帧/杂音字节被丢弃（flush），迟到帧丢弃（drain）。
// 返回定位到的帧与剩余字节；无完整帧时返回 nil 与残留字节。
func (p *RTUClientProvider) recoverSerialResponseStream(buf []byte, read func([]byte) (int, error)) ([]byte, []byte, error) {
	for {
		if frame, rest, ok := findCjt188Frame(buf); ok {
			if err := validateCjt188Request(frame); err != nil {
				// 残帧/坏帧：丢弃后继续查找下一帧
				globalLogger.Debug("cjt188: recover serial stream drop bad frame: %v", err)
				buf = rest
				continue
			}
			return frame, rest, nil
		}
		// 缓冲内没有完整帧：继续读取补充
		tmp := make([]byte, 512)
		n, err := read(tmp)
		if n > 0 {
			buf = append(buf, tmp[:n]...)
			continue
		}
		if err != nil {
			// 丢弃残留半帧与迟到数据
			drainCjt188LateResponse(buf[:0], read)
			_ = flushCjt188Pending(buf)
			return nil, nil, err
		}
	}
}
