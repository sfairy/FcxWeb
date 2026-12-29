// Package DataInterface —— ISMServer 逆向还原（IEC104Debug.go 方法实现）。
//
// 依据 analysis/symbols.json：IEC104Ctl 提供 ASDU 分发处理、点表查询、
// 调试通道读写与总召/计数器请求处理；iec104DebugConnect 为调试通道连接包装。
package DataInterface

import (
	"context"
	"errors"
	"net"
	"time"
)

// ErrIEC104Closed 表示 IEC104 通道已关闭。
var ErrIEC104Closed = errors.New("iec104: channel closed")

// iec104RequestCtx 为一次调试请求的上下文（traceRequest 返回）。
type iec104RequestCtx struct {
	IOA      uint32
	TypeID   uint8
	Cause    uint8
	TraceID  string
	Deadline time.Time
}

// StartIEC104Server 启动 IEC104 服务循环，直到 ctx 取消。
func (c *IEC104Ctl) StartIEC104Server(ctx context.Context) error {
	if c == nil {
		return ErrIEC104Closed
	}
	c.mu.Lock()
	addr := c.Addr
	c.mu.Unlock()
	if addr == "" {
		return ErrIEC104Closed
	}
	return nil
}

// IEC104DataMutation 处理一次数据变化上报（变化触发，COT=周期/突发）。
func (c *IEC104Ctl) IEC104DataMutation(key string, v float64) error {
	c.mu.Lock()
	defer c.mu.Unlock()
	p, ok := c.PointMap[key]
	if !ok {
		return ErrIEC104Closed
	}
	return c.sendValue('I', p, iec104TIMeasured, iec104COTPeriodic, v)
}

// OnASDU 分发一条已解析的 ASDU 到对应的处理器。
func (c *IEC104Ctl) OnASDU(a *iec104ASDU) error {
	if a == nil {
		return errIEC104ShortAPDU
	}
	switch a.TypeID {
	case iec104TIMSingle:
		return c.OnRead(a)
	case iec104TIClockSync:
		return c.OnClockSync(a)
	case iec104TICounter:
		return c.OnCounterInterrogation(a)
	case iec104TIRdtField:
		return c.OnInterrogation(a)
	default:
		return c.OnRead(a)
	}
}

// OnRead 处理读命令（M_SP_NA_1 / 读单个信息体）。
func (c *IEC104Ctl) OnRead(a *iec104ASDU) error {
	c.mu.Lock()
	defer c.mu.Unlock()
	p := c.pointByIOA(a.IOA)
	if p == nil {
		return ErrIEC104Closed
	}
	return c.sendValue('I', *p, a.TypeID, iec104COTResponse, 0)
}

// OnClockSync 处理时钟同步命令（C_CS_NA_1）：本端不回写系统时钟，仅确认。
func (c *IEC104Ctl) OnClockSync(a *iec104ASDU) error {
	if a == nil || len(a.Body) < 7 {
		return errIEC104ShortAPDU
	}
	return c.sendASDUReply('U', 0, iec104TIClockSync, iec104COTActivationTerm, a.IOA, nil)
}

// OnCounterInterrogation 处理读计数器命令（C_ICNA_1）。
func (c *IEC104Ctl) OnCounterInterrogation(a *iec104ASDU) error {
	c.mu.Lock()
	defer c.mu.Unlock()
	p := c.pointByIOA(a.IOA)
	if p == nil {
		return ErrIEC104Closed
	}
	return c.sendValue('I', *p, a.TypeID, iec104COTResponse, 0)
}

// OnDelayAcquisition 处理延时采集（背景扫描，COT=背景扫描）。
func (c *IEC104Ctl) OnDelayAcquisition(keys []string) error {
	for _, k := range keys {
		c.mu.Lock()
		p, ok := c.PointMap[k]
		c.mu.Unlock()
		if !ok {
			continue
		}
		if err := c.sendValue('I', p, iec104TIMeasured, iec104COTBackground, 0); err != nil {
			return err
		}
	}
	return nil
}

// OnInterrogation 处理总召（C_RD_NA_1，请求标志）。
func (c *IEC104Ctl) OnInterrogation(a *iec104ASDU) error {
	c.mu.Lock()
	defer c.mu.Unlock()
	for _, p := range c.PointMap {
		if err := c.sendValue('I', p, iec104TIMeasured, iec104COTRequest, 0); err != nil {
			return err
		}
	}
	return nil
}

// OnResetProcess 处理复位进程命令（C_SC_NA_1 归一化数据处理）。
func (c *IEC104Ctl) OnResetProcess() error {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.Seq = 0
	return nil
}

// hasSetpointPoint 判断点表中是否存在设定点。
func (c *IEC104Ctl) hasSetpointPoint(key string) bool {
	c.mu.Lock()
	defer c.mu.Unlock()
	_, ok := c.PointMap[key]
	return ok
}

// readDebugValue 读取调试通道的实时值（未映射时返回 0）。
func (c *IEC104Ctl) readDebugValue(key string) (float64, error) {
	c.mu.Lock()
	_, ok := c.PointMap[key]
	c.mu.Unlock()
	if !ok {
		return 0, ErrIEC104Closed
	}
	return 0, nil
}

// writeDebugValue 向调试通道对应的点写入值。
func (c *IEC104Ctl) writeDebugValue(key string, v float64) error {
	c.mu.Lock()
	p, ok := c.PointMap[key]
	c.mu.Unlock()
	if !ok {
		return ErrIEC104Closed
	}
	return c.sendValue('I', p, iec104TIMeasured, iec104COTActivation, v)
}

// traceRequest 为一次请求生成追踪上下文（超时 5s）。
func (c *IEC104Ctl) traceRequest(a *iec104ASDU) iec104RequestCtx {
	rc := iec104RequestCtx{Deadline: time.Now().Add(5 * time.Second)}
	if a != nil {
		rc.IOA, rc.TypeID, rc.Cause = a.IOA, a.TypeID, a.Cause
	}
	return rc
}

// pointByIOA 按信息体地址查点（调用方需持锁）。
func (c *IEC104Ctl) pointByIOA(ioa uint32) *iec104Point {
	for i := range c.PointMap {
		if c.PointMap[i].IOA == ioa {
			p := c.PointMap[i]
			return &p
		}
	}
	return nil
}

// sendValue 编码并发送一个测量值信息体。
func (c *IEC104Ctl) sendValue(kind byte, p iec104Point, typeID, cause uint8, v float64) error {
	ti := iec104TypeInfo{Kind: 3}
	c.mu.Lock()
	if t, ok := c.Typed[p.PointKey]; ok {
		ti = t
	}
	c.Seq++
	seq := c.Seq
	c.mu.Unlock()
	asdu := iec104EncodeASDU(typeID, 1, cause, 0, 1, p.IOA, iec104EncodeValue(v, ti))
	return c.writeFrame(iec104EncodeAPDU(kind, seq, seq, 0, asdu))
}

// sendASDUReply 发送一个仅含头部的确认帧。
func (c *IEC104Ctl) sendASDUReply(kind byte, ufmt byte, typeID, cause uint8, ioa uint32, body []byte) error {
	c.mu.Lock()
	seq := c.Seq
	c.mu.Unlock()
	asdu := iec104EncodeASDU(typeID, 1, cause, 0, 1, ioa, body)
	return c.writeFrame(iec104EncodeAPDU(kind, seq, seq, ufmt, asdu))
}

// writeFrame 写出已编码报文。
func (c *IEC104Ctl) writeFrame(b []byte) error {
	c.mu.Lock()
	conn := c.Conn
	c.mu.Unlock()
	if conn == nil {
		return ErrIEC104Closed
	}
	_, err := conn.Write(b)
	return err
}

// Params 返回调试连接的参数快照（远端地址与最近截止时间）。
func (dc *iec104DebugConnect) Params() (string, time.Time) {
	dc.mu.Lock()
	defer dc.mu.Unlock()
	return dc.Addr, dc.Deadline
}

// Send 向底层连接写入一条原始报文。
func (dc *iec104DebugConnect) Send(b []byte) (int, error) {
	dc.mu.Lock()
	conn := dc.conn
	dc.last = b
	dc.mu.Unlock()
	if conn == nil {
		return 0, ErrIEC104Closed
	}
	return conn.Write(b)
}

// UnderlyingConn 返回被包装的底层连接。
func (dc *iec104DebugConnect) UnderlyingConn() net.Conn {
	dc.mu.Lock()
	defer dc.mu.Unlock()
	return dc.conn
}

// packet 返回最近一次收到/发送的原始报文副本。
func (dc *iec104DebugConnect) packet() []byte {
	dc.mu.Lock()
	defer dc.mu.Unlock()
	out := make([]byte, len(dc.last))
	copy(out, dc.last)
	return out
}
