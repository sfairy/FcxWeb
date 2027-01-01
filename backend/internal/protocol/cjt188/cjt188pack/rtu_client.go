// Package cjt188pack —— ISMServer 逆向还原（RtuClient.go）。
//
// 依据 legacy/analysis/symbols.json：RTUClientProvider 为 CJT188 over RTU（串口）的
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
func (rTUClientProvider *RTUClientProvider) SetConnect(callbackFunc func() (net.Conn, error)) {
	rTUClientProvider.mu.Lock()
	defer rTUClientProvider.mu.Unlock()
	rTUClientProvider.setConn = callbackFunc != nil
	rTUClientProvider.inner.SetConnect(callbackFunc)
}

// SetAutoReconnect 开启/关闭断线自动重连。
func (rTUClientProvider *RTUClientProvider) SetAutoReconnect(on bool) {
	rTUClientProvider.mu.Lock()
	defer rTUClientProvider.mu.Unlock()
	rTUClientProvider.auto = on
}

// SetBeforeCode 设置发送前导码。
func (rTUClientProvider *RTUClientProvider) SetBeforeCode(payloadData byte) {
	rTUClientProvider.inner.SetBeforeCode(payloadData)
}

// SetTCPTimeout 设置读写超时（RTU 模式下作为读/写超时）。
func (rTUClientProvider *RTUClientProvider) SetTCPTimeout(duration time.Duration) {
	rTUClientProvider.mu.Lock()
	rTUClientProvider.inner.SetTCPTimeout(duration, duration)
	rTUClientProvider.mu.Unlock()
}

// SetSerialConfig 设置串口参数（设备、波特率、数据位、校验位、停止位）。
func (rTUClientProvider *RTUClientProvider) SetSerialConfig(cfg *serialConfig) {
	rTUClientProvider.mu.Lock()
	defer rTUClientProvider.mu.Unlock()
	rTUClientProvider.setSerialConfig(cfg)
}

// setSerialConfig 内部串口配置入口。
func (rTUClientProvider *RTUClientProvider) setSerialConfig(cfg *serialConfig) {
	rTUClientProvider.mu.Lock()
	defer rTUClientProvider.mu.Unlock()
	if cfg == nil {
		return
	}
	rTUClientProvider.cfg = cfg
	if rTUClientProvider.serial == nil {
		rTUClientProvider.serial = newSerialPort(cfg)
	} else {
		rTUClientProvider.serial.setSerialConfig(cfg)
	}
	rTUClientProvider.inner.setSerialConfig(cfg)
}

// SetLogProvider 设置日志后端。
func (rTUClientProvider *RTUClientProvider) SetLogProvider(lp LogProvider, mode byte) {
	rTUClientProvider.inner.SetLogProvider(lp, mode)
}

// LogMode 返回日志级别。
func (rTUClientProvider *RTUClientProvider) LogMode() byte { return rTUClientProvider.inner.LogMode() }

// Debug 输出调试日志。
func (rTUClientProvider *RTUClientProvider) Debug(format string, args ...interface{}) {
	globalLogger.Debug(format, args...)
}

// Error 输出错误日志。
func (rTUClientProvider *RTUClientProvider) Error(format string, args ...interface{}) {
	globalLogger.Error(format, args...)
}

// connect 建立 RTU 连接：优先自定义连接函数，否则打开串口设备。
func (rTUClientProvider *RTUClientProvider) connect() error {
	rTUClientProvider.mu.Lock()
	custom := rTUClientProvider.setConn
	sp := rTUClientProvider.serial
	rTUClientProvider.mu.Unlock()
	if custom {
		return rTUClientProvider.inner.Connect()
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
	rTUClientProvider.inner.SetConnect(func() (net.Conn, error) { return conn, nil })
	return rTUClientProvider.inner.Connect()
}

// Connect 建立连接。
func (rTUClientProvider *RTUClientProvider) Connect() error {
	if err := rTUClientProvider.connect(); err != nil {
		rTUClientProvider.mu.Lock()
		auto := rTUClientProvider.auto
		rTUClientProvider.mu.Unlock()
		if auto {
			go rTUClientProvider.reconnectLoop()
		}
		return err
	}
	return nil
}

// reconnectLoop 断线重连循环。
func (rTUClientProvider *RTUClientProvider) reconnectLoop() {
	for {
		if rTUClientProvider.IsConnected() {
			return
		}
		if err := rTUClientProvider.connect(); err == nil {
			return
		}
		time.Sleep(time.Second)
	}
}

// close 关闭连接。
func (rTUClientProvider *RTUClientProvider) close() error {
	rTUClientProvider.mu.Lock()
	sp := rTUClientProvider.serial
	rTUClientProvider.mu.Unlock()
	if sp != nil {
		_ = sp.close()
	}
	return rTUClientProvider.inner.close()
}

// Close 关闭客户端。
func (rTUClientProvider *RTUClientProvider) Close() error { return rTUClientProvider.close() }

// isConnected 内部连接状态。
func (rTUClientProvider *RTUClientProvider) isConnected() bool {
	return rTUClientProvider.inner.isConnected()
}

// IsConnected 返回连接状态。
func (rTUClientProvider *RTUClientProvider) IsConnected() bool {
	return rTUClientProvider.isConnected()
}

// EncodePrefix 以前缀封装一帧。
func (rTUClientProvider *RTUClientProvider) EncodePrefix(payload []byte) []byte {
	return DefaultPrefix{}.EncodePrefix(payload)
}

// DecodePrefix 解出前缀封装内的帧内容。
func (rTUClientProvider *RTUClientProvider) DecodePrefix(payload []byte) ([]byte, error) {
	return DefaultPrefix{}.DecodePrefix(payload)
}

// Send 发送协议帧。
func (rTUClientProvider *RTUClientProvider) Send(pr *Protocol) (int, error) {
	return rTUClientProvider.inner.Send(pr)
}

// SendRawFrame 发送原始帧。
func (rTUClientProvider *RTUClientProvider) SendRawFrame(payload []byte) (int, error) {
	return rTUClientProvider.inner.SendRawFrame(payload)
}

// SendAndRead 发送并等待响应帧。
func (rTUClientProvider *RTUClientProvider) SendAndRead(pr *Protocol) ([]byte, error) {
	return rTUClientProvider.inner.SendAndRead(pr)
}

// SendRawFrameAndRead 发送原始帧并等待响应帧。
func (rTUClientProvider *RTUClientProvider) SendRawFrameAndRead(payload []byte) ([]byte, error) {
	return rTUClientProvider.inner.SendRawFrameAndRead(payload)
}

// ReadRawFrame 读取一个完整原始帧。
func (rTUClientProvider *RTUClientProvider) ReadRawFrame() ([]byte, error) {
	return rTUClientProvider.inner.ReadRawFrame()
}

// recoverSerialResponseStream 串口流恢复：在接收缓冲中定位一帧完整响应；
// 缓冲中残留的半帧/杂音字节被丢弃（flush），迟到帧丢弃（drain）。
// 返回定位到的帧与剩余字节；无完整帧时返回 nil 与残留字节。
func (rTUClientProvider *RTUClientProvider) recoverSerialResponseStream(payloadBuffer []byte, read func([]byte) (int, error)) ([]byte, []byte, error) {
	for {
		if frame, rest, operationSucceeded := findCjt188Frame(payloadBuffer); operationSucceeded {
			if err := validateCjt188Request(frame); err != nil {
				// 残帧/坏帧：丢弃后继续查找下一帧
				globalLogger.Debug("cjt188: recover serial stream drop bad frame: %v", err)
				payloadBuffer = rest
				continue
			}
			return frame, rest, nil
		}
		// 缓冲内没有完整帧：继续读取补充
		scratchValue := make([]byte, 512)
		streamValue, err := read(scratchValue)
		if streamValue > 0 {
			payloadBuffer = append(payloadBuffer, scratchValue[:streamValue]...)
			continue
		}
		if err != nil {
			// 丢弃残留半帧与迟到数据
			drainCjt188LateResponse(payloadBuffer[:0], read)
			_ = flushCjt188Pending(payloadBuffer)
			return nil, nil, err
		}
	}
}
