// Package cjt188pack —— ISMServer 逆向还原（rtuClient.go）。
//
// 依据 analysis/symbols.json：RTUClientProvider 为 CJT188 over RTU（串口）的
// 客户端提供者，提供 NewRTUClientProvider / SetSerialConfig / Connect / Close /
// Send / SendAndRead / ReadRawFrame，以及内部 readCjt188Frame /
// readCjt188Response / recoverSerialResponseStream。
package cjt188pack

import (
	"errors"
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
	inner.SetConnect(func() (net.Conn, error) {
		if err := sp.connect(); err != nil {
			return nil, err
		}
		sp.mu.Lock()
		defer sp.mu.Unlock()
		return sp.devConn, nil
	})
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
	if err := sp.connect(); err != nil {
		return err
	}
	sp.mu.Lock()
	conn := sp.devConn
	sp.mu.Unlock()
	p.inner.SetConnect(func() (net.Conn, error) { return conn, nil })
	return p.inner.Connect()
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
