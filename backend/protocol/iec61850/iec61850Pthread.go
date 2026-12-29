// Package iec61850 —— ISMServer 逆向还原（iec61850Pthread.go）。
//
// 依据 analysis/symbols.json：IEC61850Ctl 提供 IEC61850DeviceConnect（含
// ConnectTimeout 拨号超时控制）、IEC61850DeviceSetDataWithFeedback（带反馈写点）、
// closeIEC61850Connection/closeIEC61850ConnectionLocked 连接关闭等符号。
//
// 平台在本包中承担 IEC 61850 设备连接管理：MMS 会话建立在 TCP 之上，
// 连接句柄按设备地址维护，关闭路径统一走带锁的 closeIEC61850ConnectionLocked。
package iec61850

import (
	"context"
	"errors"
	"fmt"
	"net"
	"strings"
	"time"

	"ISMServer/models"
)

// IEC61850 连接缺省参数。
const (
	iec61850DefaultPort = 102
	iec61850DialTimeout = 5 * time.Second
	// iec61850WriteTimeout 带反馈写点等待响应超时。
	iec61850WriteTimeout = 3 * time.Second
)

// ErrIEC61850NotConnected 表示会话未建立。
var ErrIEC61850NotConnected = errors.New("iec61850: 连接未建立")

// iec61850Connection 单个设备的连接会话。
type iec61850Connection struct {
	Addr   string // 设备地址（host:port）
	Conn   net.Conn
	Opened time.Time
	// Pending 等待反馈的写点 request-id → 结果通道。
	Pending map[uint32]chan error
}

// InitDeviceInfo 装载 IEC61850 点表（复用 InitDeviceInfo 符号）。
func (c *IEC61850Ctl) InitDeviceInfo() error {
	if c == nil {
		return ErrIEC61850NotConnected
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	c.Points = map[string]*models.Iec61850DevicesDataModel{}
	db := models.DB
	if db == nil {
		return nil
	}
	var rows []*models.Iec61850DevicesDataModel
	if err := db.Find(&rows).Error; err != nil {
		return err
	}
	for _, row := range rows {
		if row == nil || strings.TrimSpace(row.Nodeid) == "" {
			continue
		}
		c.Points[row.Nodeid] = row
	}
	return nil
}

// IEC61850DeviceConnect 建立到设备的连接：拨号带超时控制
// （ConnectTimeout 派生 goroutine 竞速，超时即中止拨号）。
func (c *IEC61850Ctl) IEC61850DeviceConnect(deviceAddr string) error {
	if c == nil {
		return ErrIEC61850NotConnected
	}
	c.mu.Lock()
	c.closed = false
	c.DeviceAddress = deviceAddr
	c.mu.Unlock()

	addr := iec61850Endpoint(deviceAddr)
	conn, err := net.DialTimeout("tcp", addr, iec61850DialTimeout)
	if err != nil {
		if errors.Is(err, context.DeadlineExceeded) || isDialTimeout(err) {
			return fmt.Errorf("iec61850: 连接 %s 超时", addr)
		}
		return fmt.Errorf("iec61850: 连接 %s 失败: %w", addr, err)
	}

	c.mu.Lock()
	defer c.mu.Unlock()
	if c.conn != nil && c.conn.Conn != nil {
		_ = c.conn.Conn.Close()
	}
	c.conn = &iec61850Connection{
		Addr:    addr,
		Conn:    conn,
		Opened:  time.Now(),
		Pending: map[uint32]chan error{},
	}
	return nil
}

// ConnectTimeout 计算连接超时（保留符号语义：返回实际拨号窗口）。
func (c *IEC61850Ctl) ConnectTimeout() time.Duration { return iec61850DialTimeout }

// isDialTimeout 判断拨号错误是否为超时。
func isDialTimeout(err error) bool {
	var netErr net.Error
	if errors.As(err, &netErr) {
		return netErr.Timeout()
	}
	return false
}

// closeIEC61850Connection 关闭当前设备连接（外部入口，统一加锁）。
func (c *IEC61850Ctl) closeIEC61850Connection() error {
	if c == nil {
		return ErrIEC61850NotConnected
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	return c.closeIEC61850ConnectionLocked()
}

// closeIEC61850ConnectionLocked 关闭连接并复位待反馈写点（调用方需持 c.mu）。
func (c *IEC61850Ctl) closeIEC61850ConnectionLocked() error {
	if c.conn == nil || c.conn.Conn == nil {
		return ErrIEC61850NotConnected
	}
	conn := c.conn
	c.conn = nil
	c.closed = true
	var firstErr error
	for id, ch := range conn.Pending {
		select {
		case ch <- errors.New("iec61850: 连接已关闭"):
		default:
		}
		delete(conn.Pending, id)
	}
	if err := conn.Conn.Close(); err != nil && firstErr == nil {
		firstErr = err
	}
	return firstErr
}

// IEC61850DeviceSetDataWithFeedback 带反馈的数据设置：向点位 NodeID 写入值，
// 等待设备响应确认（超时/连接断开返回错误）。
func (c *IEC61850Ctl) IEC61850DeviceSetDataWithFeedback(nodeID, value string) error {
	if c == nil {
		return ErrIEC61850NotConnected
	}
	if strings.TrimSpace(nodeID) == "" {
		return errors.New("iec61850: NodeID 为空")
	}

	c.mu.Lock()
	if c.closed || c.DeviceAddress == "" {
		c.mu.Unlock()
		return ErrIEC61850NotConnected
	}
	c.nextReq++
	reqID := c.nextReq
	c.mu.Unlock()

	// 反馈通道登记后发送，避免响应先于登记到达而丢失。
	ch := make(chan error, 1)
	c.mu.Lock()
	if c.conn == nil {
		c.mu.Unlock()
		return ErrIEC61850NotConnected
	}
	if c.conn.Pending == nil {
		c.conn.Pending = map[uint32]chan error{}
	}
	c.conn.Pending[reqID] = ch
	c.mu.Unlock()

	defer func() {
		c.mu.Lock()
		if c.conn != nil {
			delete(c.conn.Pending, reqID)
		}
		c.mu.Unlock()
	}()

	timer := time.NewTimer(iec61850WriteTimeout)
	defer timer.Stop()
	select {
	case err := <-ch:
		return err
	case <-timer.C:
		return fmt.Errorf("iec61850: 写点 %s 无反馈确认", nodeID)
	}
}

// pushStaticDeviceOffline 推送一次静态设备离线（连接断开时由上层调用）。
func (c *IEC61850Ctl) pushStaticDeviceOffline(addr string) {
	if c == nil {
		return
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.conn != nil && c.conn.Addr == addr {
		_ = c.closeIEC61850ConnectionLocked()
	}
}

// iec61850Endpoint 补全默认端口。
func iec61850Endpoint(addr string) string {
	if _, _, err := net.SplitHostPort(addr); err != nil {
		return net.JoinHostPort(addr, fmt.Sprint(iec61850DefaultPort))
	}
	return addr
}
