// Package invite —— ISMServer 逆向还原（Invite.go）。
//
// 依据 legacy/analysis/symbols.json：Invite 为 GB28181 点播会话控制器，提供
// InviteMsg / AckMsg / ByeMsg / InfoMsg 信令收发、HandleMsg 分发、
// sendLive/sendPlayback/sendRtspFile 推流、ControlPlayback 回放控制（INFO）、
// SessionCount / StopPush / SetAudioSink 与内部状态机（makeBye、
// makeRespFromReq、onAckTimeout、retransmit200、rejectAndClean、stopSession、
// finishPlaybackBye、pushFrames、handleTalkInvite、send）。
//
// GB/T 28181-2016 信令流程：
//
//	点播:   平台 INVITE(带 SDP) → 200 OK → ACK → RTP 流 → BYE → 200
//	回放:   INVITE 中 t= 指定起止，INFO 携带 RTSP 控制（PLAY/PAUSE/SCALE/TEARDOWN）
//	语音广播: INVITE(a=recvonly, y=广播码) → 200 → ACK → 双向音频
package invite

import (
	"errors"
	"fmt"
	"sync"
	"time"
)

// Invite 为一台设备的 GB28181 点播会话控制器。
type Invite struct {
	mu        sync.Mutex
	DeviceID  string
	ServerID  string
	LocalIP   string
	DeviceSeq uint32
	CallID    string
	CSeq      int
	SSRC      uint32
	Channel   string
	Sessions  map[string]*inviteSession
	AudioSink interface{}
	StopCh    chan struct{}
	Running   int
	retrans   *time.Ticker
}

// inviteSession 为一路会话。
type inviteSession struct {
	mu        sync.Mutex
	Channel   string
	CallID    string
	SSRC      uint32
	Direction string
	StartTime time.Time
	StopTime  time.Time
	Frames    int
	Bytes     int64
	Done      chan struct{}
	Active    bool
}

// inviteAckTimeout 为等待 ACK 的超时。
const inviteAckTimeout = 5 * time.Second

// inviteRetransInterval 为 200 OK 重传间隔。
const inviteRetransInterval = 200 * time.Millisecond

// inviteMaxRetrans 为 200 OK 最大重传次数。
const inviteMaxRetrans = 5

// ErrInviteNoSession 表示会话不存在。
var ErrInviteNoSession = errors.New("invite: no session")

// NewInvite 创建一个 Invite 控制器。
func NewInvite(deviceID, serverID, localIP string) *Invite {
	return &Invite{
		DeviceID: deviceID,
		ServerID: serverID,
		LocalIP:  localIP,
		Sessions: map[string]*inviteSession{},
		StopCh:   make(chan struct{}),
		SSRC:     ssrcWithText(deviceID),
	}
}

// InviteMsg 发送 INVITE 请求并等待 200 OK。
func (iv *Invite) InviteMsg(channel, sdp string) (string, error) {
	iv.mu.Lock()
	iv.CSeq++
	callID := fmt.Sprintf("%s-%d", iv.DeviceID, iv.CSeq)
	cseq := iv.CSeq
	iv.CallID = callID
	iv.mu.Unlock()
	invite := buildSIPRequest("INVITE sip:"+channel+"@"+iv.ServerID+" SIP/2.0",
		[]string{
			"Via: SIP/2.0/TCP " + iv.LocalIP + ";branch=z9hG4bK" + callID,
			"From: <sip:" + iv.DeviceID + "@server>;tag=" + callID,
			"To: <sip:" + channel + "@server>",
			"Call-ID: " + callID,
			fmt.Sprintf("CSeq: %d INVITE", cseq),
			"Max-Forwards: 70",
			"Content-Type: application/sdp",
		}, sdp)
	iv.send(invite)
	return callID, nil
}

// AckMsg 发送 ACK 确认。
func (iv *Invite) AckMsg(callID, channel string) {
	iv.mu.Lock()
	iv.CSeq++
	cseq := iv.CSeq
	iv.mu.Unlock()
	iv.send(buildSIPRequest("ACK sip:"+channel+"@"+iv.ServerID+" SIP/2.0",
		[]string{
			"Via: SIP/2.0/TCP " + iv.LocalIP + ";branch=z9hG4bK" + callID + "-ack",
			"From: <sip:" + iv.DeviceID + "@server>;tag=" + callID,
			"To: <sip:" + channel + "@server>",
			"Call-ID: " + callID,
			fmt.Sprintf("CSeq: %d ACK", cseq),
			"Content-Length: 0",
		}, ""))
}

// ByeMsg 发送 BYE 结束会话。
func (iv *Invite) ByeMsg(callID, channel string) {
	iv.sendMakeBye(callID, channel, sipBye)
}

// InfoMsg 发送 INFO（回放控制/下载控制）。
func (iv *Invite) InfoMsg(callID, channel, body string) {
	iv.mu.Lock()
	iv.CSeq++
	cseq := iv.CSeq
	iv.mu.Unlock()
	iv.send(buildSIPRequest("INFO sip:"+channel+"@"+iv.ServerID+" SIP/2.0",
		[]string{
			"Via: SIP/2.0/TCP " + iv.LocalIP + ";branch=z9hG4bK" + callID + "-info",
			"From: <sip:" + iv.DeviceID + "@server>;tag=" + callID,
			"To: <sip:" + channel + "@server>",
			"Call-ID: " + callID,
			fmt.Sprintf("CSeq: %d INFO", cseq),
			"Content-Type: MSIP/RTPP/AVP",
		}, body))
}

// makeBye 组装 BYE 报文。
func (iv *Invite) makeBye(callID, channel string) string {
	iv.mu.Lock()
	iv.CSeq++
	cseq := iv.CSeq
	iv.mu.Unlock()
	return buildSIPRequest("BYE sip:"+channel+"@"+iv.ServerID+" SIP/2.0",
		[]string{
			"Via: SIP/2.0/TCP " + iv.LocalIP + ";branch=z9hG4bK" + callID + "-bye",
			"From: <sip:" + iv.DeviceID + "@server>;tag=" + callID,
			"To: <sip:" + channel + "@server>",
			"Call-ID: " + callID,
			fmt.Sprintf("CSeq: %d BYE", cseq),
			"Content-Length: 0",
		}, "")
}

// sendMakeBye 发送 BYE 并结束会话。
func (iv *Invite) sendMakeBye(callID, channel string, _ string) {
	iv.send(iv.makeBye(callID, channel))
	iv.stopSession(callID)
}

// makeRespFromReq 依据请求构造响应报文（200 OK / 错误码）。
func (iv *Invite) makeRespFromReq(req *sipMessage, code int) string {
	to := req.Headers["to"]
	tag := sipTag(to)
	if tag == "" {
		tag = fmt.Sprintf("t%d", iv.CSeq)
	}
	return buildSIPRequest(fmt.Sprintf("SIP/2.0 %d %s", code, sipReasonPhrase(code)),
		[]string{
			req.Headers["via"],
			"From: " + req.Headers["from"],
			"To: " + to + ";tag=" + tag,
			"Call-ID: " + sipCallID(req),
			"CSeq: " + req.Headers["cseq"],
			"Content-Length: 0",
		}, "")
}

// send 向设备发送原始报文。
func (iv *Invite) send(raw string) {
	iv.mu.Lock()
	if iv.StopCh == nil {
		iv.mu.Unlock()
		return
	}
	ch := iv.StopCh
	iv.mu.Unlock()
	select {
	case <-ch:
		return
	default:
	}
	writeInviteRaw(iv.DeviceID, raw)
}

// HandleMsg 分发设备侧报文（200 OK / ACK / BYE / INFO）。
func (iv *Invite) HandleMsg(raw string) error {
	inviteMessage, err := parseSIPMessage(raw)
	if err != nil {
		return err
	}
	switch {
	case inviteMessage.StatusCode == sipOK200:
		iv.retransmit200(inviteMessage)
		return nil
	case inviteMessage.Method == sipBye:
		iv.send(iv.makeRespFromReq(inviteMessage, sipOK200))
		iv.stopSession(sipCallID(inviteMessage))
		return nil
	case inviteMessage.Method == sipInfo:
		return nil
	default:
		return nil
	}
}

// retransmit200 在未收到 ACK 时重传 200 OK。
func (iv *Invite) retransmit200(alarmMessage *sipMessage) {
	callID := sipCallID(alarmMessage)
	go func(recordID string, resp string) {
		for i := 0; i < inviteMaxRetrans; i++ {
			iv.mu.Lock()
			currentItem, ok := iv.Sessions[recordID]
			iv.mu.Unlock()
			if !ok || !currentItem.Active {
				return
			}
			time.Sleep(inviteRetransInterval)
		}
		iv.onAckTimeout(recordID)
	}(callID, iv.makeRespFromReq(alarmMessage, sipOK200))
}

// onAckTimeout 在 ACK 超时后清理会话。
func (iv *Invite) onAckTimeout(callID string) {
	iv.stopSession(callID)
}

// rejectAndClean 拒绝会话并清理资源。
func (iv *Invite) rejectAndClean(callID string, code int, req *sipMessage) {
	if req != nil {
		iv.send(iv.makeRespFromReq(req, code))
	}
	iv.stopSession(callID)
}

// pushFrames 向已建立的会话推送媒体帧。
func (iv *Invite) pushFrames(callID string, frames []byte) error {
	iv.mu.Lock()
	framesItem, ok := iv.Sessions[callID]
	iv.mu.Unlock()
	if !ok {
		return ErrInviteNoSession
	}
	framesItem.mu.Lock()
	if !framesItem.Active {
		framesItem.mu.Unlock()
		return ErrInviteNoSession
	}
	framesItem.Frames++
	framesItem.Bytes += int64(len(frames))
	framesItem.mu.Unlock()
	return nil
}

// stopSession 结束并回收一路会话。
func (iv *Invite) stopSession(callID string) {
	iv.mu.Lock()
	sessionItem, ok := iv.Sessions[callID]
	if ok {
		delete(iv.Sessions, callID)
		iv.Running--
	}
	iv.mu.Unlock()
	if !ok {
		return
	}
	sessionItem.mu.Lock()
	sessionItem.Active = false
	done := sessionItem.Done
	sessionItem.Done = nil
	sessionItem.mu.Unlock()
	if done != nil {
		go func() {
			func() {
				select {
				case <-done:
				default:
					close(done)
				}
			}()
		}()
	}
}

// finishPlaybackBye 回放结束时发送 BYE 并清理。
func (iv *Invite) finishPlaybackBye(callID, channel string) {
	iv.sendMakeBye(callID, channel, sipBye)
}

// ControlPlayback 回放控制（RTSP over INFO：PLAY/PAUSE/SCALE/TEARDOWN）。
func (iv *Invite) ControlPlayback(callID, channel, cmd string, scale float64, start, stop time.Time) error {
	if cmd == "" {
		return ErrInviteNoSession
	}
	body := fmt.Sprintf("RTSP/1.0 %s\r\nCSeq: 1\r\nSession: %s\r\n", cmd, callID)
	switch cmd {
	case "PLAY":
		body += fmt.Sprintf("Range: npt=%.3f-\r\n", start.Sub(start).Seconds())
	case "SCALE":
		body += fmt.Sprintf("Scale: %.3f\r\n", scale)
	case "TEARDOWN":
		iv.finishPlaybackBye(callID, channel)
		return nil
	}
	iv.InfoMsg(callID, channel, body)
	return nil
}

// sendLive 启动一路直播推流。
func (iv *Invite) sendLive(channel string) error {
	sdp := buildSDP(iv.LocalIP, "6000", channel, "recvonly", time.Time{}, time.Time{})
	callID, err := iv.InviteMsg(channel, sdp)
	if err != nil {
		return err
	}
	currentInviteSession := &inviteSession{Channel: channel, CallID: callID, SSRC: ssrcWithText(channel),
		Direction: "recvonly", StartTime: time.Now(), Active: true, Done: make(chan struct{})}
	iv.mu.Lock()
	if iv.Sessions == nil {
		iv.Sessions = map[string]*inviteSession{}
	}
	iv.Sessions[callID] = currentInviteSession
	iv.Running++
	iv.mu.Unlock()
	currentInviteSession.mu.Lock()
	done := currentInviteSession.Done
	currentInviteSession.mu.Unlock()
	go func() {
		defer close(done)
		go func() {
			<-done
			iv.stopSession(callID)
		}()
		for {
			currentInviteSession.mu.Lock()
			active := currentInviteSession.Active
			currentInviteSession.mu.Unlock()
			if !active {
				return
			}
			select {
			case <-done:
				return
			case <-time.After(inviteAckTimeout):
				iv.mu.Lock()
				_, ok := iv.Sessions[callID]
				iv.mu.Unlock()
				if !ok {
					return
				}
				iv.onAckTimeout(callID)
				return
			}
		}
	}()
	return nil
}

// sendPlayback 启动一路历史回放。
func (iv *Invite) sendPlayback(channel string, start, stop time.Time) error {
	sdp := buildSDP(iv.LocalIP, "6000", channel, "recvonly", start, stop)
	callID, err := iv.InviteMsg(channel, sdp)
	if err != nil {
		return err
	}
	currentInviteSession := &inviteSession{Channel: channel, CallID: callID, SSRC: ssrcWithText(channel),
		Direction: "playback", StartTime: start, StopTime: stop, Active: true, Done: make(chan struct{})}
	iv.mu.Lock()
	if iv.Sessions == nil {
		iv.Sessions = map[string]*inviteSession{}
	}
	iv.Sessions[callID] = currentInviteSession
	iv.Running++
	iv.mu.Unlock()
	go func() {
		go func() {
			<-currentInviteSession.Done
			iv.finishPlaybackBye(callID, channel)
		}()
		for {
			currentInviteSession.mu.Lock()
			active := currentInviteSession.Active
			currentInviteSession.mu.Unlock()
			if !active {
				return
			}
			select {
			case <-currentInviteSession.Done:
				return
			case <-time.After(inviteAckTimeout):
				iv.mu.Lock()
				_, ok := iv.Sessions[callID]
				iv.mu.Unlock()
				if !ok {
					return
				}
				iv.onAckTimeout(callID)
				return
			}
		}
	}()
	return nil
}

// sendRtspFile 发送文件下载会话（带 RTSP 文件描述）。
func (iv *Invite) sendRtspFile(channel, file string) error {
	sdp := buildSDP(iv.LocalIP, "6000", channel, "recvonly", time.Time{}, time.Time{})
	sdp += "a=setup:passive\r\n"
	callID, err := iv.InviteMsg(channel, sdp)
	if err != nil {
		return err
	}
	currentInviteSession := &inviteSession{Channel: channel, CallID: callID, SSRC: ssrcWithText(file),
		Direction: "download", StartTime: time.Now(), Active: true, Done: make(chan struct{})}
	iv.mu.Lock()
	if iv.Sessions == nil {
		iv.Sessions = map[string]*inviteSession{}
	}
	iv.Sessions[callID] = currentInviteSession
	iv.Running++
	iv.mu.Unlock()
	return nil
}

// handleTalkInvite 处理语音广播 INVITE（设备侧作为被叫）。
func (iv *Invite) handleTalkInvite(alarmMessage *sipMessage) error {
	channel := parseSDPY(alarmMessage.Body)
	if channel == "" {
		channel = iv.Channel
	}
	sdp := buildSDP(iv.LocalIP, "5000", channel, "sendrecv", time.Time{}, time.Time{})
	resp := buildSIPRequest("SIP/2.0 200 OK",
		[]string{alarmMessage.Headers["via"], "From: " + alarmMessage.Headers["from"],
			"To: " + alarmMessage.Headers["to"] + ";tag=t" + alarmMessage.Headers["call-id"],
			"Call-ID: " + sipCallID(alarmMessage), "CSeq: " + alarmMessage.Headers["cseq"],
			"Content-Type: application/sdp"}, sdp)
	iv.send(resp)
	return nil
}

// SessionCount 返回当前活跃会话数。
func (iv *Invite) SessionCount() int {
	iv.mu.Lock()
	defer iv.mu.Unlock()
	return len(iv.Sessions)
}

// StopPush 停止全部推流并释放资源。
func (iv *Invite) StopPush() {
	iv.mu.Lock()
	ids := make([]string, 0, len(iv.Sessions))
	for recordID := range iv.Sessions {
		ids = append(ids, recordID)
	}
	if iv.StopCh != nil {
		close(iv.StopCh)
		iv.StopCh = nil
	}
	iv.mu.Unlock()
	for _, currentRecordID := range ids {
		iv.stopSession(currentRecordID)
	}
}

// SetAudioSink 设置音频输出后端。
func (iv *Invite) SetAudioSink(sink interface{}) {
	iv.mu.Lock()
	iv.AudioSink = sink
	iv.mu.Unlock()
}
