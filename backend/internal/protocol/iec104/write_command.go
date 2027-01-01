// Package iec104 —— ISMServer 逆向还原（WriteCommand.go）。
//
// 依据 legacy/analysis/symbols.json：IEC1045Ctl 提供 APDU 分发（APDUHandler）、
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
func (iEC1045Ctl *IEC1045Ctl) APDUHandler(aPDU *APDU) error {
	if iEC1045Ctl == nil || aPDU == nil {
		return ErrCtlReleased
	}
	iEC1045Ctl.mu.Lock()
	if iEC1045Ctl.released {
		iEC1045Ctl.mu.Unlock()
		return ErrCtlReleased
	}
	if iEC1045Ctl.conn == nil {
		iEC1045Ctl.mu.Unlock()
		return ErrNotConnected
	}
	iEC1045Ctl.mu.Unlock()

	switch aPDU.Kind {
	case 'U':
		return iEC1045Ctl.handleUFrame(aPDU.UFunc)
	case 'S':
		return iEC1045Ctl.handleSFrame(aPDU.Rcv)
	case 'I':
		if err := iEC1045Ctl.checkSequence(aPDU); err != nil {
			return err
		}
		if aPDU.ASDU == nil {
			return ErrASDUShort
		}
		return iEC1045Ctl.dispatchASDU(aPDU.ASDU)
	}
	return ErrLenRange
}

// handleUFrame 处理 U 格式：STARTDT/STOPDT 切换数据传输状态，TESTFR 回应测试帧。
func (iEC1045Ctl *IEC1045Ctl) handleUFrame(ufunc byte) error {
	iEC1045Ctl.mu.Lock()
	defer iEC1045Ctl.mu.Unlock()
	switch ufunc {
	case uStartDtAct:
		iEC1045Ctl.ctlState = linkStarted
		iEC1045Ctl.sndSeq, iEC1045Ctl.rcvSeq, iEC1045Ctl.unacked = 0, 0, 0
		return iEC1045Ctl.writeLocked(EncodeUFrame(uStartDtCon))
	case uStopDtAct:
		iEC1045Ctl.ctlState = linkStopped
		iEC1045Ctl.unacked = 0
		return iEC1045Ctl.writeLocked(EncodeUFrame(uStopDtCon))
	case uTestFrAct:
		return iEC1045Ctl.writeLocked(EncodeUFrame(uTestFrCon))
	case uStopDtCon, uTestFrCon, uStartDtCon:
		if ufunc == uTestFrCon && iEC1045Ctl.ctlState == linkTestPending {
			iEC1045Ctl.ctlState = linkStarted
			iEC1045Ctl.testAt = time.Time{}
		}
		return nil
	}
	return nil
}

// handleSFrame 处理 S 格式：确认对端已收到的 I 帧，释放未确认计数。
func (iEC1045Ctl *IEC1045Ctl) handleSFrame(rcv uint16) error {
	iEC1045Ctl.mu.Lock()
	defer iEC1045Ctl.mu.Unlock()
	if !SeqAcked(iEC1045Ctl.sndSeq, rcv) && iEC1045Ctl.unacked > 0 {
		iEC1045Ctl.unacked = 0
	}
	return nil
}

// checkSequence 序号校验：接收序号必须等于期望值（模 32768），
// 未确认 I 帧数不得超过窗口 k。
func (iEC1045Ctl *IEC1045Ctl) checkSequence(aPDU *APDU) error {
	iEC1045Ctl.mu.Lock()
	defer iEC1045Ctl.mu.Unlock()
	if aPDU.Rcv != iEC1045Ctl.rcvSeq {
		return ErrSeqMismatch
	}
	if iEC1045Ctl.K > 0 && iEC1045Ctl.unacked >= iEC1045Ctl.K {
		return ErrSeqMismatch
	}
	return nil
}

// dispatchASDU 按类型标识分发 ASDU。
func (iEC1045Ctl *IEC1045Ctl) dispatchASDU(aSDU *ASDU) error {
	switch aSDU.TypeID {
	case tiCICNA1:
		return iEC1045Ctl.CounterInterrogationHandler(aSDU)
	case tiCISNB1:
		return iEC1045Ctl.CounterInterrogationHandler(aSDU)
	case tiClockSyn:
		return iEC1045Ctl.ClockSynchronizationHandler(aSDU)
	case tiCRNA1:
		return iEC1045Ctl.ReadCommandHandler(aSDU)
	case tiCSNDA1, tiCDCNA1, tiRCMNA1, tiCSCNA1, tiCDSCNA1:
		return iEC1045Ctl.DelayAcquisitionCommandHandler(aSDU)
	case tiMSPNA1, tiMDPNA1, tiMMDNA1, tiMMEUNA1, tiMMEXNA1:
		return iEC1045Ctl.ReadCommandHandler(aSDU)
	}
	return iEC1045Ctl.GeneralInterrogationHandler(aSDU)
}

// TestCommandHandler 主动发出 TESTFR act 探活，并进入等待 TESTFR con 状态。
func (iEC1045Ctl *IEC1045Ctl) TestCommandHandler() error {
	if iEC1045Ctl == nil {
		return ErrCtlReleased
	}
	iEC1045Ctl.mu.Lock()
	defer iEC1045Ctl.mu.Unlock()
	if iEC1045Ctl.conn == nil {
		return ErrNotConnected
	}
	if iEC1045Ctl.ctlState != linkStarted {
		return ErrDataNotStarted
	}
	iEC1045Ctl.ctlState = linkTestPending
	iEC1045Ctl.testAt = time.Now()
	return iEC1045Ctl.writeLocked(EncodeUFrame(uTestFrAct))
}

// ClockSynchronization 向对端发出时钟同步命令（C_CS_NA_1，IOA=0，CP56Time2a）。
func (iEC1045Ctl *IEC1045Ctl) ClockSynchronization(timestamp time.Time) error {
	if iEC1045Ctl == nil {
		return ErrCtlReleased
	}
	iEC1045Ctl.mu.Lock()
	defer iEC1045Ctl.mu.Unlock()
	if iEC1045Ctl.conn == nil {
		return ErrNotConnected
	}
	return iEC1045Ctl.sendASDULocked(tiClockSyn, 1, cotActivation, 0, EncodeClockSync(timestamp))
}

// ClockSynchronizationHandler 处理主站下发的时钟同步：校验信息体长度后确认
// （COT=激活终止），不回写系统时钟。
func (iEC1045Ctl *IEC1045Ctl) ClockSynchronizationHandler(aSDU *ASDU) error {
	if aSDU == nil || len(aSDU.Body) < 7 {
		return ErrASDUShort
	}
	if !QualityValid(aSDU.Body[len(aSDU.Body)-1]) {
		return nil
	}
	iEC1045Ctl.mu.Lock()
	defer iEC1045Ctl.mu.Unlock()
	return iEC1045Ctl.sendASDULocked(tiClockSyn, 1, cotActivationTerm, 0, nil)
}

// CounterInterrogationHandler 处理计数器请求（C_IC_NA_1 / C_CI_NB_1）：
// 以 COT=响应站请求 回送当前实时值。
func (iEC1045Ctl *IEC1045Ctl) CounterInterrogationHandler(aSDU *ASDU) error {
	if aSDU == nil {
		return ErrASDUShort
	}
	ioas, err := BuildSequence(aSDU)
	if err != nil {
		return err
	}
	iEC1045Ctl.mu.Lock()
	defer iEC1045Ctl.mu.Unlock()
	for _, ioa := range ioas {
		handlerItem := iEC1045Ctl.RealData[ioa]
		numberValue := iEC1045Ctl.pointByIOA(ioa)
		body, berr := EncodeMeasured(numberValue.TypeID, handlerItem, time.Now(), 0)
		if berr != nil {
			continue
		}
		if err := iEC1045Ctl.sendASDULocked(numberValue.TypeID, 1, cotResponse, numberValue.IOA, body); err != nil {
			return err
		}
	}
	return nil
}

// GeneralInterrogationHandler 处理总召：遍历点表，按 COT=请求标志 逐点回送。
func (iEC1045Ctl *IEC1045Ctl) GeneralInterrogationHandler(aSDU *ASDU) error {
	iEC1045Ctl.mu.Lock()
	defer iEC1045Ctl.mu.Unlock()
	if len(iEC1045Ctl.Points) == 0 {
		return ErrPointNotFound
	}
	for _, handlerValue := range iEC1045Ctl.Points {
		handlerItem := iEC1045Ctl.RealData[handlerValue.IOA]
		body, err := EncodeMeasured(handlerValue.TypeID, handlerItem, time.Now(), 0)
		if err != nil {
			continue
		}
		if err := iEC1045Ctl.sendASDULocked(handlerValue.TypeID, 1, cotRequest, handlerValue.IOA, body); err != nil {
			return err
		}
	}
	return nil
}

// ReadCommandHandler 处理读命令（C_RD_NA_1 或状态量读取）：回索定位点的当前值。
func (iEC1045Ctl *IEC1045Ctl) ReadCommandHandler(aSDU *ASDU) error {
	if aSDU == nil {
		return ErrASDUShort
	}
	iEC1045Ctl.mu.Lock()
	defer iEC1045Ctl.mu.Unlock()
	numberValue := iEC1045Ctl.pointByIOA(aSDU.IOA)
	handlerItem := iEC1045Ctl.RealData[aSDU.IOA]
	switch numberValue.TypeID {
	case tiMSPNA1:
		return iEC1045Ctl.sendASDULocked(numberValue.TypeID, 1, cotResponse, numberValue.IOA, EncodeSinglePoint(handlerItem != 0))
	case tiMDPNA1:
		dpi := byte(0)
		if handlerItem != 0 {
			dpi = 1
		}
		return iEC1045Ctl.sendASDULocked(numberValue.TypeID, 1, cotResponse, numberValue.IOA, EncodeDoublePoint(dpi))
	}
	body, err := EncodeMeasured(numberValue.TypeID, handlerItem, time.Now(), 0)
	if err != nil {
		return err
	}
	return iEC1045Ctl.sendASDULocked(numberValue.TypeID, 1, cotResponse, numberValue.IOA, body)
}

// ResetProcessCommandHandler 处理进程复位：清零序号与未确认计数，
// 并以 COT=站点初始化 回送一帧表示被控站已重新初始化。
func (iEC1045Ctl *IEC1045Ctl) ResetProcessCommandHandler() error {
	iEC1045Ctl.mu.Lock()
	defer iEC1045Ctl.mu.Unlock()
	iEC1045Ctl.sndSeq, iEC1045Ctl.rcvSeq, iEC1045Ctl.unacked = 0, 0, 0
	iEC1045Ctl.History = map[uint32][]float64{}
	for ioa := range iEC1045Ctl.AlarmState {
		iEC1045Ctl.AlarmState[ioa] = false
	}
	return iEC1045Ctl.sendASDULocked(tiMSPNA1, 0, cotStationInit, 0, nil)
}

// DelayAcquisitionCommandHandler 处理遥控/遥调/设点命令（延时采集类）：
// 校验点位可写后写入实时数据缓存，并以 COT=激活终止 回确认。
func (iEC1045Ctl *IEC1045Ctl) DelayAcquisitionCommandHandler(aSDU *ASDU) error {
	if aSDU == nil {
		return ErrASDUShort
	}
	iEC1045Ctl.mu.Lock()
	defer iEC1045Ctl.mu.Unlock()
	durationValue := iEC1045Ctl.pointByIOA(aSDU.IOA)
	if !pointWritable(durationValue.Auth) {
		return ErrPointReadOnly
	}
	currentDurationValue := 0.0
	if len(aSDU.Body) >= 3 {
		handlerValue, _, _, err := DecodeCommand(aSDU.Body)
		if err != nil {
			return err
		}
		currentDurationValue = handlerValue
	}
	iEC1045Ctl.RealData[aSDU.IOA] = currentDurationValue
	appendIEC104History(iEC1045Ctl, aSDU.IOA, currentDurationValue)
	return iEC1045Ctl.sendASDULocked(durationValue.TypeID, 1, cotActivationTerm, durationValue.IOA, aSDU.Body)
}

// OnConnectHandler 处理一次连接建立：登记连接、复位序号，
// 并启动读循环、探活循环与确认循环三条协程。
func (iEC1045Ctl *IEC1045Ctl) OnConnectHandler(conn net.Conn) error {
	if iEC1045Ctl == nil {
		return ErrCtlReleased
	}
	if conn == nil {
		return ErrNotConnected
	}
	iEC1045Ctl.mu.Lock()
	if iEC1045Ctl.released {
		iEC1045Ctl.mu.Unlock()
		return ErrCtlReleased
	}
	iEC1045Ctl.conn = conn
	iEC1045Ctl.ctlState = linkStopped
	iEC1045Ctl.sndSeq, iEC1045Ctl.rcvSeq, iEC1045Ctl.unacked = 0, 0, 0
	iEC1045Ctl.testAt = time.Now()
	ctx, cancel := context.WithCancel(context.Background())
	iEC1045Ctl.mu.Unlock()

	// 读循环：解析 APDU 并分发。
	go func() {
		defer cancel()
		iEC1045Ctl.readLoop(ctx, conn)
	}()
	// 探活循环：按 TestInterval 发 TESTFR。
	go func() {
		iEC1045Ctl.testLoop(ctx)
	}()
	// 确认循环：按窗口 w 回送 S 帧。
	go func() {
		iEC1045Ctl.ackLoop(ctx)
	}()
	iec104RuntimeEvent("connect", conn.RemoteAddr().String(), nil)
	return nil
}

// OnDisConnectHandler 处理连接断开：关闭连接、复位链路状态并推送设备离线。
func (iEC1045Ctl *IEC1045Ctl) OnDisConnectHandler() error {
	if iEC1045Ctl == nil {
		return ErrCtlReleased
	}
	iEC1045Ctl.mu.Lock()
	conn := iEC1045Ctl.conn
	iEC1045Ctl.conn = nil
	iEC1045Ctl.ctlState = linkStopped
	iEC1045Ctl.sndSeq, iEC1045Ctl.rcvSeq, iEC1045Ctl.unacked = 0, 0, 0
	iEC1045Ctl.mu.Unlock()
	if conn != nil {
		_ = conn.Close()
		iec104RuntimeEvent("disconnect", conn.RemoteAddr().String(), nil)
	}
	for ioa := range iEC1045Ctl.Points {
		iEC1045Ctl.pushStaticDeviceOffline(ioa)
	}
	return nil
}

// readLoop 读循环：按 0x68 起始字节切分 APDU 并交由 APDUHandler 处理。
func (iEC1045Ctl *IEC1045Ctl) readLoop(ctx context.Context, conn net.Conn) {
	readBuffer := make([]byte, 0, readBufSize)
	scratchValue := make([]byte, 1024)
	for {
		select {
		case <-ctx.Done():
			return
		default:
		}
		_ = conn.SetReadDeadline(time.Now().Add(ioReadTimeout))
		loopValue, err := conn.Read(scratchValue)
		if loopValue > 0 {
			readBuffer = append(readBuffer, scratchValue[:loopValue]...)
			for {
				currentLoopValue, used, derr := DecodeAPDU(readBuffer)
				if derr != nil {
					if errors.Is(derr, ErrShortAPDU) {
						break
					}
					readBuffer = readBuffer[:0]
					break
				}
				readBuffer = readBuffer[used:]
				if herr := iEC1045Ctl.APDUHandler(&currentLoopValue); herr != nil {
					iec104RuntimeEvent("apdu", conn.RemoteAddr().String(), herr)
					return
				}
			}
		}
		if err != nil {
			_ = iEC1045Ctl.OnDisConnectHandler()
			return
		}
	}
}

// testLoop 探活循环：超过 TestInterval 未收到帧则发 TESTFR act。
func (iEC1045Ctl *IEC1045Ctl) testLoop(ctx context.Context) {
	ticker := time.NewTicker(iEC1045Ctl.testIntervalOr(iEC1045Ctl.TestInterval))
	defer ticker.Stop()
	for {
		select {
		case <-ctx.Done():
			return
		case <-ticker.C:
			if err := iEC1045Ctl.TestCommandHandler(); err != nil {
				iec104RuntimeEvent("testfr", "self", err)
				return
			}
		}
	}
}

// ackLoop 确认循环：未确认 I 帧达到窗口 w 时回送 S 帧。
func (iEC1045Ctl *IEC1045Ctl) ackLoop(ctx context.Context) {
	ticker := time.NewTicker(defaultAckTimeout)
	defer ticker.Stop()
	for {
		select {
		case <-ctx.Done():
			return
		case <-ticker.C:
			iEC1045Ctl.mu.Lock()
			need := iEC1045Ctl.unacked > 0 && (iEC1045Ctl.W == 0 || iEC1045Ctl.unacked >= iEC1045Ctl.W)
			var frame []byte
			if need {
				frame = EncodeSFrame(iEC1045Ctl.rcvSeq)
				iEC1045Ctl.unacked = 0
			}
			iEC1045Ctl.mu.Unlock()
			if need {
				if err := iEC1045Ctl.writeFrame(frame); err != nil {
					return
				}
			}
		}
	}
}

// testIntervalOr 返回有效的探活间隔。
func (iEC1045Ctl *IEC1045Ctl) testIntervalOr(duration time.Duration) time.Duration {
	if duration <= 0 {
		return defaultTestInterval
	}
	return duration
}

// sendASDULocked 组装并发送一条 I 帧（调用方需持锁）。
func (iEC1045Ctl *IEC1045Ctl) sendASDULocked(typeID, vs, cause uint8, ioa uint32, body []byte) error {
	if iEC1045Ctl.conn == nil {
		return ErrNotConnected
	}
	if iEC1045Ctl.ctlState != linkStarted {
		return ErrDataNotStarted
	}
	seq := iEC1045Ctl.sndSeq
	iEC1045Ctl.sndSeq = SeqNext(iEC1045Ctl.sndSeq)
	iEC1045Ctl.unacked++
	asdu := EncodeASDU(typeID, vs, cause, iEC1045Ctl.Originator, iEC1045Ctl.COMAddress, ioa, body)
	return iEC1045Ctl.writeLocked(EncodeAPDU('I', seq, iEC1045Ctl.rcvSeq, 0, asdu))
}

// writeLocked 在持锁状态下写出一条报文。
func (iEC1045Ctl *IEC1045Ctl) writeLocked(payload []byte) error {
	if iEC1045Ctl.conn == nil {
		return ErrNotConnected
	}
	_ = iEC1045Ctl.conn.SetWriteDeadline(time.Now().Add(ioWriteTimeout))
	_, err := iEC1045Ctl.conn.Write(payload)
	return err
}

// writeFrame 写出一条已编码报文（不持锁路径）。
func (iEC1045Ctl *IEC1045Ctl) writeFrame(payload []byte) error {
	if iEC1045Ctl == nil {
		return ErrCtlReleased
	}
	iEC1045Ctl.mu.Lock()
	defer iEC1045Ctl.mu.Unlock()
	return iEC1045Ctl.writeLocked(payload)
}
