package server

import (
	"fmt"
	"net"
	"time"
)

// ControlPlayback 控制回放（暂停/拖拽/倍速），发送 INFO。
func (server *Server) ControlPlayback(lookupKey string, cmd string) error {
	ls, ok := server.registry.Get(lookupKey)
	if !ok {
		return fmt.Errorf("no session %s", lookupKey)
	}
	server.hub.Publish("playback-ctrl:"+ls.Key, []byte(cmd))
	return nil
}

// Playback 发起录像回放点播。
func (server *Server) Playback(deviceID, channelID, start, end string) (*LiveSession, error) {
	ls, err := server.PullStreamWithOptions(deviceID, channelID, StreamOptions{Transport: "UDP"})
	if err != nil {
		return nil, err
	}
	server.hub.Publish("playback:"+ls.Key, []byte(start+"-"+end))
	return ls, nil
}

// ServeRecordFLV 将录像文件以 FLV 封装通过 HTTP 输出（注册记录路径供控制器调用）。
func (server *Server) ServeRecordFLV(lookupKey string) (string, error) {
	if !server.HasSession(lookupKey) {
		return "", fmt.Errorf("no session %s", lookupKey)
	}
	return "/gb28181/record/" + lookupKey, nil
}

// handlePlaybackInfo 处理回放相关 INFO。
func (server *Server) handlePlaybackInfo(alarmMessage *sipMessage, peer net.Addr) {
	server.reply(alarmMessage, peer, 200, "OK")
}

// formalTimeRange 将时间格式化为 GB28181 时间点 2006-01-02T15:04:05。
func formalTimeRange(timestamp time.Time) string {
	return timestamp.Format("2006-01-02T15:04:05")
}
