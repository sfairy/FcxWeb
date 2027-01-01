// Package sip —— ISMServer 逆向还原（Transaction.go）。
//
// RFC3261 客户端事务状态机：Calling→Trying→Proceeding→Calling(Ringing)→Confirmed/Terminated。
// ClientTransaction 负责重传、超时、CANCEL（Cancel）、PRACK 可靠临时响应（sendPRACK）、
// 响应分发（HandleResponse）与事件通知（Events）。
package sip

import (
	"context"
	"errors"
	"strings"
	"sync"
	"time"
)

var errTxDTimeout = errors.New("sip: transaction timeout")

// TxState 客户端事务状态。
type TxState int

// 事务状态枚举。
const (
	TxCalled TxState = iota
	TxTrying
	TxProceeding
	TxRinging
	TxConfirmed
	TxTerminated
)

// String 返回状态名。
func (txState TxState) String() string {
	switch txState {
	case TxCalled:
		return "Calling"
	case TxTrying:
		return "Trying"
	case TxProceeding:
		return "Proceeding"
	case TxRinging:
		return "Ringing"
	case TxConfirmed:
		return "Confirmed"
	default:
		return "Terminated"
	}
}

// TxEvent 事务事件。
type TxEvent struct {
	State   TxState
	Code    int
	Message *Message
	Err     error
}

// ClientTransaction 客户端事务。
type ClientTransaction struct {
	mu               sync.Mutex
	req              *Message
	branch           string
	transactionState TxState
	transports       *Transport
	timer            *time.Timer
	events           chan TxEvent
	done             chan struct{}
	doneOnce         sync.Once
	retries          int
	cancelled        bool
	lastResp         *Message
	cseq             int
	callID           string
	ctx              context.Context
	ctxCancel        context.CancelFunc
}

// NewClientTransaction 创建并启动客户端事务（req 需已带 branch/CSeq/Call-ID）。
func NewClientTransaction(transport *Transport, req *Message) *ClientTransaction {
	ctx, cancel := context.WithCancel(context.Background())
	ct := &ClientTransaction{
		req:              req,
		branch:           ViaBranch(req.header("Via")),
		transactionState: TxCalled,
		transports:       transport,
		events:           make(chan TxEvent, 16),
		done:             make(chan struct{}),
		cseq:             req.CSeq(),
		callID:           req.CallID(),
		ctx:              ctx,
		ctxCancel:        cancel,
	}
	return ct
}

// Run 启动事务后台：发送请求 + T1 重传 + 超时终止。
func (ct *ClientTransaction) Run() {
	go ct.run()
}

func (ct *ClientTransaction) run() {
	go func() {
		<-ct.done
		ct.ctxCancel()
	}()
	ct.transports.Send(ct.ctx, ct.req)
	ct.emit(TxEvent{State: ct.transactionState})
	transactionValue := 500 * time.Millisecond
	timeout := time.AfterFunc(32*transactionValue, func() {
		ct.mu.Lock()
		done := ct.transactionState == TxTerminated
		ct.mu.Unlock()
		if !done {
			ct.Terminate(nil)
			ct.emit(TxEvent{Err: errTxDTimeout})
		}
	})
	defer timeout.Stop()
	ticker := time.NewTicker(transactionValue)
	defer ticker.Stop()
	for {
		select {
		case <-ct.done:
			return
		case <-ticker.C:
			ct.mu.Lock()
			st := ct.transactionState
			ct.retries++
			ct.mu.Unlock()
			if st != TxCalled && st != TxTrying {
				ticker.Reset(4 * time.Second)
				continue
			}
			ct.transports.Send(ct.ctx, ct.req)
			if ct.retries > 6 {
				ct.Terminate(nil)
				return
			}
		}
	}
}

func (ct *ClientTransaction) emit(txEvent TxEvent) {
	select {
	case ct.events <- txEvent:
	default:
	}
}

// Events 返回事务事件通道。
func (ct *ClientTransaction) Events() <-chan TxEvent { return ct.events }

// CallID 返回事务 Call-ID。
func (ct *ClientTransaction) CallID() string { return ct.callID }

// CSeq 返回事务 CSeq。
func (ct *ClientTransaction) CSeq() int { return ct.cseq }

// State 返回当前状态。
func (ct *ClientTransaction) State() TxState {
	ct.mu.Lock()
	defer ct.mu.Unlock()
	return ct.transactionState
}

// HandleResponse 分发响应：推进状态机（100→Trying，180→Ringing，2xx→Confirmed）。
func (ct *ClientTransaction) HandleResponse(resp *Message) {
	ct.mu.Lock()
	ct.lastResp = resp
	switch {
	case resp.StatusCode >= 100 && resp.StatusCode < 200:
		if resp.StatusCode == 180 {
			ct.transactionState = TxRinging
		} else {
			ct.transactionState = TxProceeding
		}
	case resp.StatusCode >= 200 && resp.StatusCode < 300:
		ct.transactionState = TxConfirmed
		ct.doneOnce.Do(func() { close(ct.done) })
	default:
		ct.transactionState = TxTerminated
		ct.doneOnce.Do(func() { close(ct.done) })
	}
	st := ct.transactionState
	ct.mu.Unlock()
	if resp.StatusCode >= 300 {
		_ = ct.sendNon2xxACK(resp)
	}
	ct.emit(TxEvent{State: st, Code: resp.StatusCode, Message: resp})
}

// Cancel 发送 CANCEL 请求（仅 Calling/Trying 状态有效）。
func (ct *ClientTransaction) Cancel(reason string) error {
	ct.mu.Lock()
	if ct.cancelled || (ct.transactionState != TxCalled && ct.transactionState != TxTrying) {
		ct.mu.Unlock()
		return nil
	}
	ct.cancelled = true
	req := ct.req
	ct.mu.Unlock()
	cancel := BuildRequest("CANCEL", req.URI,
		[][2]string{
			{"Via", "SIP/2.0/UDP " + ct.hostFromVia()},
			{"From", req.header("From")},
			{"To", req.header("To")},
			{"Call-ID", req.CallID()},
			{"CSeq", "1 CANCEL"},
		}, nil)
	_ = reason
	return ct.transports.Send(ct.ctx, cancel)
}

func (ct *ClientTransaction) hostFromVia() string {
	via := ct.req.header("Via")
	via = strings.TrimPrefix(strings.TrimPrefix(via, "SIP/2.0/UDP"), "SIP/2.0/TCP")
	if i := strings.IndexAny(via, "; \t"); i >= 0 {
		return via[:i]
	}
	return via
}

// sendPRACK 对 1xx 可靠临时响应发送 PRACK（RAck 携带 CSeq/本地 tag）。
func (ct *ClientTransaction) sendPRACK(resp *Message) error {
	if resp == nil {
		return nil
	}
	racl := "0 " + itoa(ct.cseq)
	prack := BuildRequest("PRACK", ct.req.URI,
		[][2]string{
			{"Via", "SIP/2.0/UDP z9hG4bK" + NewNonce()},
			{"From", ct.req.header("From")},
			{"To", resp.header("To")},
			{"Call-ID", ct.callID},
			{"CSeq", itoa(ct.cseq+100) + " PRACK"},
			{"RAck", racl},
		}, nil)
	return ct.transports.Send(ct.ctx, prack)
}

// Terminate 终止事务并关闭事件通道。
func (ct *ClientTransaction) Terminate(err error) {
	ct.mu.Lock()
	if ct.transactionState == TxTerminated {
		ct.mu.Unlock()
		return
	}
	ct.transactionState = TxTerminated
	ct.mu.Unlock()
	ct.doneOnce.Do(func() { close(ct.done) })
	if err != nil {
		ct.emit(TxEvent{State: TxTerminated, Err: err})
	} else {
		ct.emit(TxEvent{State: TxTerminated})
	}
}

// WaitDone 等待事务结束（confirmed/terminated/timeout）。
func (ct *ClientTransaction) WaitDone() { <-ct.done }
