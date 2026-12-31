package cjt188pack

import (
	"time"
)

// setPrefixHandler 设置客户端前缀编解码器。
func (cJT188TCPClientProvider *CJT188TCPClientProvider) setPrefixHandler(handler Prefix) {
	if cJT188TCPClientProvider == nil || handler == nil {
		return
	}
	cJT188TCPClientProvider.mu.Lock()
	cJT188TCPClientProvider.inner.mu.Lock()
	cJT188TCPClientProvider.inner.prefix = handler
	cJT188TCPClientProvider.inner.mu.Unlock()
	cJT188TCPClientProvider.mu.Unlock()
}

// flush 将 payload 写入底层连接并返回写入长度。
func (cJT188TCPClientProvider *CJT188TCPClientProvider) flush(payload []byte) error {
	cJT188TCPClientProvider.mu.Lock()
	conn := cJT188TCPClientProvider.inner.conn
	to := cJT188TCPClientProvider.tcpTO
	cJT188TCPClientProvider.mu.Unlock()
	if conn == nil {
		return errNotConnected
	}
	if to > 0 {
		_ = conn.SetWriteDeadline(time.Now().Add(to))
	}
	_, err := conn.Write(payload)
	return err
}

// setPrefixHandler 设置服务端侧提供者的前缀编解码器。
func (dlt645TCPServerProvider *Dlt645TCPServerProvider) setPrefixHandler(handler Prefix) {
	if dlt645TCPServerProvider == nil || handler == nil {
		return
	}
	dlt645TCPServerProvider.mu.Lock()
	dlt645TCPServerProvider.inner.mu.Lock()
	dlt645TCPServerProvider.inner.prefix = handler
	dlt645TCPServerProvider.inner.mu.Unlock()
	dlt645TCPServerProvider.mu.Unlock()
}

// flush 将 payload 写入服务端侧底层连接。
func (dlt645TCPServerProvider *Dlt645TCPServerProvider) flush(payload []byte) error {
	dlt645TCPServerProvider.mu.Lock()
	conn := dlt645TCPServerProvider.inner.conn
	to := dlt645TCPServerProvider.tcpTO
	dlt645TCPServerProvider.mu.Unlock()
	if conn == nil {
		return errNotConnected
	}
	if to > 0 {
		_ = conn.SetWriteDeadline(time.Now().Add(to))
	}
	_, err := conn.Write(payload)
	return err
}

// setPrefixHandler 设置 RTU 提供者的前缀编解码器。
func (rTUClientProvider *RTUClientProvider) setPrefixHandler(handler Prefix) {
	if rTUClientProvider == nil || handler == nil {
		return
	}
	rTUClientProvider.mu.Lock()
	rTUClientProvider.inner.mu.Lock()
	rTUClientProvider.inner.prefix = handler
	rTUClientProvider.inner.mu.Unlock()
	rTUClientProvider.mu.Unlock()
}

// calculateDelay 按串口波特率估算传输 frameSize 字节所需延时。
func (rTUClientProvider *RTUClientProvider) calculateDelay(frameSize int) time.Duration {
	baud := uint32(0)
	rTUClientProvider.mu.Lock()
	if rTUClientProvider.cfg != nil {
		baud = rTUClientProvider.cfg.Baud
	}
	rTUClientProvider.mu.Unlock()
	var perChar, fixed uint64
	if baud == 0 || baud > 19200 {
		perChar, fixed = 750, 1750
	} else {
		perChar = 35000000 / uint64(baud)
		fixed = 15000000 / uint64(baud)
	}
	if frameSize < 0 {
		frameSize = 0
	}
	return time.Duration((perChar*uint64(frameSize)+fixed)*1000) * time.Nanosecond
}

// setTCPTimeout 设置串口设备写超时（串口读写在连接上以 Deadline 表示）。
func (currentSerialPort *serialPort) setTCPTimeout(duration time.Duration) {
	currentSerialPort.mu.Lock()
	conn := currentSerialPort.devConn
	currentSerialPort.mu.Unlock()
	if conn != nil {
		_ = conn.SetDeadline(time.Now().Add(duration))
	}
}
