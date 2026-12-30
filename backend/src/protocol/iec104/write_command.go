// Package iec104 —— ISMServer 逆向还原（write_command.go）。
//
// 依据 analysis/symbols.json：IEC1045Ctl 提供 APDU 分发（APDUHandler）、
// 连接/断开回调（OnConnectHandler / OnDisConnectHandler）、测试帧（TestCommandHandler）、
// 时钟同步（ClockSynchronization / ClockSynchronizationHandler）、
// 计数器请求（CounterInterrogationHandler）、总召（GeneralInterrogationHandler）、
// 读命令（ReadCommandHandler）、进程复位（ResetProcessCommandHandler）、
// 延时采集（DelayAcquisitionCommandHandler）。
package iec104

import (
	"context"
	"errors"
	"net"
	"time"
)

// 命令处理错误。
var (
	// ErrPointReadOnly 点位不允许写入。
	ErrPointReadOnly = errors.New("iec104: 点位只读")
	// ErrPointNotFound 信息体地址未在点表中。
	ErrPointNotFound = errors.New("iec104: 信息体地址未配置")
)

// APDUHandler 处理一条 APDU：校验序号、维护链路状态、分发到对应处理器。
// 读循环与探活循环均经由本方法，故内部不再阻塞。
func (c *IEC1045Ctl) APDUHandler(a *APDU) error {
	if c == nil || a == nil {
		return ErrCtlReleased
	}
	c.mu.Lock()
	if c.released {
		c.mu.Unlock()
		return ErrCtlReleased
	}
	if c.conn == nil {
		c.mu.Unlock()
		return ErrNotConnected
	}
	c.mu.Unlock()

	switch a.Kind {
	case 'U':
		return c.handleUFrame(a.UFunc)
	case 'S':
		return c.handleSFrame(a.Rcv)
	case 'I':
		if err := c.checkSequence(a); err != nil {
			return err
		}
		if a.ASDU == nil {
			return ErrASDUShort
		}
		return c.dispatchASDU(a.ASDU)
	}
	return ErrLenRange
}

// handleUFrame 处理 U 格式：STARTDT/STOPDT 切换数据传输状态，TESTFR 回应测试帧。
func (c *IEC1045Ctl) handleUFrame(ufunc byte) error {
	c.mu.Lock()
	defer c.mu.Unlock()
	switch ufunc {
	case uStartDtAct:
		c.state = linkStarted
		c.sndSeq, c.rcvSeq, c.unacked = 0, 0, 0
		return c.writeLocked(EncodeUFrame(uStartDtCon))
	case uStopDtAct:
		c.state = linkStopped
		c.unacked = 0
		return c.writeLocked(EncodeUFrame(uStopDtCon))
	case uTestFrAct:
		return c.writeLocked(EncodeUFrame(uTestFrCon))
	case uStopDtCon, uTestFrCon, uStartDtCon:
		if ufunc == uTestFrCon && c.state == linkTestPending {
			c.state = linkStarted
			c.testAt = time.Time{}
		}
		return nil
	}
	return nil
}

// handleSFrame 处理 S 格式：确认对端已收到的 I 帧，释放未确认计数。
func (c *IEC1045Ctl) handleSFrame(rcv uint16) error {
	c.mu.Lock()
	defer c.mu.Unlock()
	if !SeqAcked(c.sndSeq, rcv) && c.unacked > 0 {
		c.unacked = 0
	}
	return nil
}

// checkSequence 序号校验：接收序号必须等于期望值（模 32768），
// 未确认 I 帧数不得超过窗口 k。
func (c *IEC1045Ctl) checkSequence(a *APDU) error {
	c.mu.Lock()
	defer c.mu.Unlock()
	if a.Rcv != c.rcvSeq {
		return ErrSeqMismatch
	}
	if c.K > 0 && c.unacked >= c.K {
		return ErrSeqMismatch
	}
	return nil
}

// dispatchASDU 按类型标识分发 ASDU。
func (c *IEC1045Ctl) dispatchASDU(a *ASDU) error {
	switch a.TypeID {
	case tiCICNA1:
		return c.CounterInterrogationHandler(a)
	case tiCISNB1:
		return c.CounterInterrogationHandler(a)
	case tiClockSyn:
		return c.ClockSynchronizationHandler(a)
	case tiCRNA1:
		return c.ReadCommandHandler(a)
	case tiCSNDA1, tiCDCNA1, tiRCMNA1, tiCSCNA1, tiCDSCNA1:
		return c.DelayAcquisitionCommandHandler(a)
	case tiMSPNA1, tiMDPNA1, tiMMDNA1, tiMMEUNA1, tiMMEXNA1:
		return c.ReadCommandHandler(a)
	}
	return c.GeneralInterrogationHandler(a)
}

// TestCommandHandler 主动发出 TESTFR act 探活，并进入等待 TESTFR con 状态。
func (c *IEC1045Ctl) TestCommandHandler() error {
	if c == nil {
		return ErrCtlReleased
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.conn == nil {
		return ErrNotConnected
	}
	if c.state != linkStarted {
		return ErrDataNotStarted
	}
	c.state = linkTestPending
	c.testAt = time.Now()
	return c.writeLocked(EncodeUFrame(uTestFrAct))
}

// ClockSynchronization 向对端发出时钟同步命令（C_CS_NA_1，IOA=0，CP56Time2a）。
func (c *IEC1045Ctl) ClockSynchronization(t time.Time) error {
	if c == nil {
		return ErrCtlReleased
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.conn == nil {
		return ErrNotConnected
	}
	return c.sendASDULocked(tiClockSyn, 1, cotActivation, 0, EncodeClockSync(t))
}

// ClockSynchronizationHandler 处理主站下发的时钟同步：校验信息体长度后确认
// （COT=激活终止），不回写系统时钟。
func (c *IEC1045Ctl) ClockSynchronizationHandler(a *ASDU) error {
	if a == nil || len(a.Body) < 7 {
		return ErrASDUShort
	}
	if !QualityValid(a.Body[len(a.Body)-1]) {
		return nil
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	return c.sendASDULocked(tiClockSyn, 1, cotActivationTerm, 0, nil)
}

// CounterInterrogationHandler 处理计数器请求（C_IC_NA_1 / C_CI_NB_1）：
// 以 COT=响应站请求 回送当前实时值。
func (c *IEC1045Ctl) CounterInterrogationHandler(a *ASDU) error {
	if a == nil {
		return ErrASDUShort
	}
	ioas, err := BuildSequence(a)
	if err != nil {
		return err
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	for _, ioa := range ioas {
		v := c.RealData[ioa]
		p := c.pointByIOA(ioa)
		body, berr := EncodeMeasured(p.TypeID, v, time.Now(), 0)
		if berr != nil {
			continue
		}
		if err := c.sendASDULocked(p.TypeID, 1, cotResponse, p.IOA, body); err != nil {
			return err
		}
	}
	return nil
}

// GeneralInterrogationHandler 处理总召：遍历点表，按 COT=请求标志 逐点回送。
func (c *IEC1045Ctl) GeneralInterrogationHandler(a *ASDU) error {
	c.mu.Lock()
	defer c.mu.Unlock()
	if len(c.Points) == 0 {
		return ErrPointNotFound
	}
	for _, p := range c.Points {
		v := c.RealData[p.IOA]
		body, err := EncodeMeasured(p.TypeID, v, time.Now(), 0)
		if err != nil {
			continue
		}
		if err := c.sendASDULocked(p.TypeID, 1, cotRequest, p.IOA, body); err != nil {
			return err
		}
	}
	return nil
}

// ReadCommandHandler 处理读命令（C_RD_NA_1 或状态量读取）：回索定位点的当前值。
func (c *IEC1045Ctl) ReadCommandHandler(a *ASDU) error {
	if a == nil {
		return ErrASDUShort
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	p := c.pointByIOA(a.IOA)
	v := c.RealData[a.IOA]
	switch p.TypeID {
	case tiMSPNA1:
		return c.sendASDULocked(p.TypeID, 1, cotResponse, p.IOA, EncodeSinglePoint(v != 0))
	case tiMDPNA1:
		dpi := byte(0)
		if v != 0 {
			dpi = 1
		}
		return c.sendASDULocked(p.TypeID, 1, cotResponse, p.IOA, EncodeDoublePoint(dpi))
	}
	body, err := EncodeMeasured(p.TypeID, v, time.Now(), 0)
	if err != nil {
		return err
	}
	return c.sendASDULocked(p.TypeID, 1, cotResponse, p.IOA, body)
}

// ResetProcessCommandHandler 处理进程复位：清零序号与未确认计数，
// 并以 COT=站点初始化 回送一帧表示被控站已重新初始化。
func (c *IEC1045Ctl) ResetProcessCommandHandler() error {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.sndSeq, c.rcvSeq, c.unacked = 0, 0, 0
	c.History = map[uint32][]float64{}
	for ioa := range c.AlarmState {
		c.AlarmState[ioa] = false
	}
	return c.sendASDULocked(tiMSPNA1, 0, cotStationInit, 0, nil)
}

// DelayAcquisitionCommandHandler 处理遥控/遥调/设点命令（延时采集类）：
// 校验点位可写后写入实时数据缓存，并以 COT=激活终止 回确认。
func (c *IEC1045Ctl) DelayAcquisitionCommandHandler(a *ASDU) error {
	if a == nil {
		return ErrASDUShort
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	p := c.pointByIOA(a.IOA)
	if !pointWritable(p.Auth) {
		return ErrPointReadOnly
	}
	value := 0.0
	if len(a.Body) >= 3 {
		v, _, _, err := DecodeCommand(a.Body)
		if err != nil {
			return err
		}
		value = v
	}
	c.RealData[a.IOA] = value
	appendIEC104History(c, a.IOA, value)
	return c.sendASDULocked(p.TypeID, 1, cotActivationTerm, p.IOA, a.Body)
}

// OnConnectHandler 处理一次连接建立：登记连接、复位序号，
// 并启动读循环、探活循环与确认循环三条协程。
func (c *IEC1045Ctl) OnConnectHandler(conn net.Conn) error {
	if c == nil {
		return ErrCtlReleased
	}
	if conn == nil {
		return ErrNotConnected
	}
	c.mu.Lock()
	if c.released {
		c.mu.Unlock()
		return ErrCtlReleased
	}
	c.conn = conn
	c.state = linkStopped
	c.sndSeq, c.rcvSeq, c.unacked = 0, 0, 0
	c.testAt = time.Now()
	ctx, cancel := context.WithCancel(context.Background())
	c.mu.Unlock()

	// 读循环：解析 APDU 并分发。
	go func() {
		defer cancel()
		c.readLoop(ctx, conn)
	}()
	// 探活循环：按 TestInterval 发 TESTFR。
	go func() {
		c.testLoop(ctx)
	}()
	// 确认循环：按窗口 w 回送 S 帧。
	go func() {
		c.ackLoop(ctx)
	}()
	iec104RuntimeEvent("connect", conn.RemoteAddr().String(), nil)
	return nil
}

// OnDisConnectHandler 处理连接断开：关闭连接、复位链路状态并推送设备离线。
func (c *IEC1045Ctl) OnDisConnectHandler() error {
	if c == nil {
		return ErrCtlReleased
	}
	c.mu.Lock()
	conn := c.conn
	c.conn = nil
	c.state = linkStopped
	c.sndSeq, c.rcvSeq, c.unacked = 0, 0, 0
	c.mu.Unlock()
	if conn != nil {
		_ = conn.Close()
		iec104RuntimeEvent("disconnect", conn.RemoteAddr().String(), nil)
	}
	for ioa := range c.Points {
		c.pushStaticDeviceOffline(ioa)
	}
	return nil
}

// readLoop 读循环：按 0x68 起始字节切分 APDU 并交由 APDUHandler 处理。
func (c *IEC1045Ctl) readLoop(ctx context.Context, conn net.Conn) {
	buf := make([]byte, 0, readBufSize)
	tmp := make([]byte, 1024)
	for {
		select {
		case <-ctx.Done():
			return
		default:
		}
		_ = conn.SetReadDeadline(time.Now().Add(ioReadTimeout))
		n, err := conn.Read(tmp)
		if n > 0 {
			buf = append(buf, tmp[:n]...)
			for {
				a, used, derr := DecodeAPDU(buf)
				if derr != nil {
					if errors.Is(derr, ErrShortAPDU) {
						break
					}
					buf = buf[:0]
					break
				}
				buf = buf[used:]
				if herr := c.APDUHandler(&a); herr != nil {
					iec104RuntimeEvent("apdu", conn.RemoteAddr().String(), herr)
					return
				}
			}
		}
		if err != nil {
			_ = c.OnDisConnectHandler()
			return
		}
	}
}

// testLoop 探活循环：超过 TestInterval 未收到帧则发 TESTFR act。
func (c *IEC1045Ctl) testLoop(ctx context.Context) {
	ticker := time.NewTicker(c.testIntervalOr(c.TestInterval))
	defer ticker.Stop()
	for {
		select {
		case <-ctx.Done():
			return
		case <-ticker.C:
			if err := c.TestCommandHandler(); err != nil {
				iec104RuntimeEvent("testfr", "self", err)
				return
			}
		}
	}
}

// ackLoop 确认循环：未确认 I 帧达到窗口 w 时回送 S 帧。
func (c *IEC1045Ctl) ackLoop(ctx context.Context) {
	ticker := time.NewTicker(defaultAckTimeout)
	defer ticker.Stop()
	for {
		select {
		case <-ctx.Done():
			return
		case <-ticker.C:
			c.mu.Lock()
			need := c.unacked > 0 && (c.W == 0 || c.unacked >= c.W)
			var frame []byte
			if need {
				frame = EncodeSFrame(c.rcvSeq)
				c.unacked = 0
			}
			c.mu.Unlock()
			if need {
				if err := c.writeFrame(frame); err != nil {
					return
				}
			}
		}
	}
}

// testIntervalOr 返回有效的探活间隔。
func (c *IEC1045Ctl) testIntervalOr(d time.Duration) time.Duration {
	if d <= 0 {
		return defaultTestInterval
	}
	return d
}

// sendASDULocked 组装并发送一条 I 帧（调用方需持锁）。
func (c *IEC1045Ctl) sendASDULocked(typeID, vs, cause uint8, ioa uint32, body []byte) error {
	if c.conn == nil {
		return ErrNotConnected
	}
	if c.state != linkStarted {
		return ErrDataNotStarted
	}
	seq := c.sndSeq
	c.sndSeq = SeqNext(c.sndSeq)
	c.unacked++
	asdu := EncodeASDU(typeID, vs, cause, c.Originator, c.COMAddress, ioa, body)
	return c.writeLocked(EncodeAPDU('I', seq, c.rcvSeq, 0, asdu))
}

// writeLocked 在持锁状态下写出一条报文。
func (c *IEC1045Ctl) writeLocked(b []byte) error {
	if c.conn == nil {
		return ErrNotConnected
	}
	_ = c.conn.SetWriteDeadline(time.Now().Add(ioWriteTimeout))
	_, err := c.conn.Write(b)
	return err
}

// writeFrame 写出一条已编码报文（不持锁路径）。
func (c *IEC1045Ctl) writeFrame(b []byte) error {
	if c == nil {
		return ErrCtlReleased
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	return c.writeLocked(b)
}
