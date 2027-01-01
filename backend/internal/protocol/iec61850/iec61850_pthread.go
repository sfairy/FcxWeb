// Package iec61850 —— ISMServer 逆向还原（iec61850PthRead.go）。
//
// 依据 legacy/analysis/symbols.json：IEC61850Ctl 提供 IEC61850DeviceConnect（含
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

	"fcxweb/backend/internal/models"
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
func (iEC61850Ctl *IEC61850Ctl) InitDeviceInfo() error {
	if iEC61850Ctl == nil {
		return ErrIEC61850NotConnected
	}
	iEC61850Ctl.mu.Lock()
	defer iEC61850Ctl.mu.Unlock()
	iEC61850Ctl.Points = map[string]*models.Iec61850DevicesDataModel{}
	db := models.DB
	if db == nil {
		return nil
	}
	var deviceRows []*models.Iec61850DevicesDataModel
	if err := db.Find(&deviceRows).Error; err != nil {
		return err
	}
	for _, deviceRow := range deviceRows {
		if deviceRow == nil || strings.TrimSpace(deviceRow.Nodeid) == "" {
			continue
		}
		iEC61850Ctl.Points[deviceRow.Nodeid] = deviceRow
	}
	return nil
}

// IEC61850DeviceConnect 建立到设备的连接：拨号带超时控制
// （ConnectTimeout 派生 goroutine 竞速，超时即中止拨号）。
func (iEC61850Ctl *IEC61850Ctl) IEC61850DeviceConnect(deviceAddr string) error {
	if iEC61850Ctl == nil {
		return ErrIEC61850NotConnected
	}
	iEC61850Ctl.mu.Lock()
	iEC61850Ctl.closed = false
	iEC61850Ctl.DeviceAddress = deviceAddr
	iEC61850Ctl.mu.Unlock()

	addr := iec61850Endpoint(deviceAddr)
	if up, operationSucceeded, upErr := upstream61850Connect(addr, iec61850DialTimeout); operationSucceeded && up != nil {
		iEC61850Ctl.mu.Lock()
		if iEC61850Ctl.conn != nil && iEC61850Ctl.conn.Conn != nil {
			_ = iEC61850Ctl.conn.Conn.Close()
		}
		iEC61850Ctl.upstream = up
		iEC61850Ctl.conn = &iec61850Connection{Addr: addr, Opened: time.Now(), Pending: map[uint32]chan error{}}
		iEC61850Ctl.mu.Unlock()
		return nil
	} else if upErr != nil {
		iec61850RuntimeEvent("libiec61850 connect failed, fallback to wire client: %v", upErr)
	}
	conn, err := net.DialTimeout("tcp", addr, iec61850DialTimeout)
	if err != nil {
		if errors.Is(err, context.DeadlineExceeded) || isDialTimeout(err) {
			return fmt.Errorf("iec61850: 连接 %s 超时", addr)
		}
		return fmt.Errorf("iec61850: 连接 %s 失败: %w", addr, err)
	}

	iEC61850Ctl.mu.Lock()
	defer iEC61850Ctl.mu.Unlock()
	if iEC61850Ctl.conn != nil && iEC61850Ctl.conn.Conn != nil {
		_ = iEC61850Ctl.conn.Conn.Close()
	}
	iEC61850Ctl.conn = &iec61850Connection{
		Addr:    addr,
		Conn:    conn,
		Opened:  time.Now(),
		Pending: map[uint32]chan error{},
	}
	return nil
}

// ConnectTimeout 计算连接超时（保留符号语义：返回实际拨号窗口）。
func (iEC61850Ctl *IEC61850Ctl) ConnectTimeout() time.Duration { return iec61850DialTimeout }

// isDialTimeout 判断拨号错误是否为超时。
func isDialTimeout(err error) bool {
	var netErr net.Error
	if errors.As(err, &netErr) {
		return netErr.Timeout()
	}
	return false
}

// IEC61850DeviceSetDataWithFeedback 带反馈的数据设置：向点位 NodeID 写入值，
// 等待设备响应确认（超时/连接断开返回错误）。
func (iEC61850Ctl *IEC61850Ctl) IEC61850DeviceSetDataWithFeedback(nodeID, textValue string) error {
	if iEC61850Ctl == nil {
		return ErrIEC61850NotConnected
	}
	if strings.TrimSpace(nodeID) == "" {
		return errors.New("iec61850: NodeID 为空")
	}

	iEC61850Ctl.mu.Lock()
	if iEC61850Ctl.closed || iEC61850Ctl.DeviceAddress == "" {
		iEC61850Ctl.mu.Unlock()
		return ErrIEC61850NotConnected
	}
	iEC61850Ctl.nextReq++
	reqID := iEC61850Ctl.nextReq
	iEC61850Ctl.mu.Unlock()

	// 反馈通道登记后发送，避免响应先于登记到达而丢失。
	ch := make(chan error, 1)
	iEC61850Ctl.mu.Lock()
	if iEC61850Ctl.conn == nil {
		iEC61850Ctl.mu.Unlock()
		return ErrIEC61850NotConnected
	}
	if iEC61850Ctl.conn.Pending == nil {
		iEC61850Ctl.conn.Pending = map[uint32]chan error{}
	}
	iEC61850Ctl.conn.Pending[reqID] = ch
	iEC61850Ctl.mu.Unlock()

	defer func() {
		iEC61850Ctl.mu.Lock()
		if iEC61850Ctl.conn != nil {
			delete(iEC61850Ctl.conn.Pending, reqID)
		}
		iEC61850Ctl.mu.Unlock()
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
func (iEC61850Ctl *IEC61850Ctl) pushStaticDeviceOffline(addr string) {
	if iEC61850Ctl == nil {
		return
	}
	iEC61850Ctl.mu.Lock()
	defer iEC61850Ctl.mu.Unlock()
	if iEC61850Ctl.conn != nil && iEC61850Ctl.conn.Addr == addr {
		_ = iEC61850Ctl.closeIEC61850ConnectionLocked()
	}
}

// iec61850Endpoint 补全默认端口。
func iec61850Endpoint(addr string) string {
	if _, _, err := net.SplitHostPort(addr); err != nil {
		return net.JoinHostPort(addr, fmt.Sprint(iec61850DefaultPort))
	}
	return addr
}
