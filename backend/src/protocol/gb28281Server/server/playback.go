package server

import (
	"fmt"
	"net"
	"time"
)

// ControlPlayback 控制回放（暂停/拖拽/倍速），发送 INFO。
func (s *Server) ControlPlayback(key string, cmd string) error {
	ls, ok := s.registry.Get(key)
	if !ok {
		return fmt.Errorf("no session %s", key)
	}
	s.hub.Publish("playback-ctrl:"+ls.Key, []byte(cmd))
	return nil
}

// Playback 发起录像回放点播。
func (s *Server) Playback(deviceID, channelID, start, end string) (*LiveSession, error) {
	ls, err := s.PullStreamWithOptions(deviceID, channelID, StreamOptions{Transport: "UDP"})
	if err != nil {
		return nil, err
	}
	s.hub.Publish("playback:"+ls.Key, []byte(start+"-"+end))
	return ls, nil
}

// ServeRecordFLV 将录像文件以 FLV 封装通过 HTTP 输出（注册记录路径供控制器调用）。
func (s *Server) ServeRecordFLV(key string) (string, error) {
	if !s.HasSession(key) {
		return "", fmt.Errorf("no session %s", key)
	}
	return "/gb28181/record/" + key, nil
}

// handlePlaybackInfo 处理回放相关 INFO。
func (s *Server) handlePlaybackInfo(msg *sipMessage, peer net.Addr) {
	s.reply(msg, peer, 200, "OK")
}

// formalTimeRange 将时间格式化为 GB28181 时间点 2006-01-02T15:04:05。
func formalTimeRange(t time.Time) string {
	return t.Format("2006-01-02T15:04:05")
}
