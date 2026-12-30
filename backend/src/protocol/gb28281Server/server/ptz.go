package server

import (
	"fmt"
	"strings"
	"time"
)

// EncodePTZCmd 编码 PTZ 控制指令：命令字 + 速度 + 通道（GB28181 附录 A 风格）。
func EncodePTZCmd(cmd uint8, speed uint8) []byte {
	return []byte{cmd, speed, 0x00}
}

// OnControlAck 控制应答回调：完成事务并从待应答列表移除。
func (s *Server) OnControlAck(branch string) {
	s.mu.Lock()
	defer s.mu.Unlock()
	p, ok := s.pending[branch]
	if !ok {
		return
	}
	delete(s.pending, branch)
	list := s.controls[p.DeviceID]
	for i, q := range list {
		if q == p {
			s.controls[p.DeviceID] = append(list[:i], list[i+1:]...)
			break
		}
	}
	if len(s.controls[p.DeviceID]) == 0 {
		delete(s.controls, p.DeviceID)
	}
}

// PTZControl 云台控制。
func (s *Server) PTZControl(deviceID, channelID, action string, speed uint8) error {
	mask := ptzActionMask(action)
	cmd := EncodePTZCmd(mask, speed)
	s.hub.Publish("ptz:"+deviceID, append(cmd, []byte(channelID)...))
	return nil
}

// PendingControls 返回指定设备的待应答控制事务数。
func (s *Server) PendingControls(deviceID string) int {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return len(s.controls[deviceID])
}

// expireControlPending 清理超时未应答控制事务。
func (s *Server) expireControlPending(ttl time.Duration) []string {
	s.mu.Lock()
	defer s.mu.Unlock()
	var expired []string
	for id, p := range s.pending {
		if time.Since(p.SentAt) > ttl {
			delete(s.pending, id)
			expired = append(expired, id)
		}
	}
	for dev, list := range s.controls {
		kept := list[:0]
		for _, p := range list {
			if time.Since(p.SentAt) <= ttl {
				kept = append(kept, p)
			} else {
				expired = append(expired, p.Branch)
			}
		}
		if len(kept) == 0 {
			delete(s.controls, dev)
		} else {
			s.controls[dev] = kept
		}
	}
	return expired
}

// trackControl 记录控制事务。
func (s *Server) trackControl(msg *sipMessage, deviceID, kind string) {
	p := &ControlPending{Branch: msg.branchOf(), DeviceID: deviceID, Kind: kind, SentAt: time.Now()}
	s.mu.Lock()
	s.pending[p.Branch] = p
	s.controls[deviceID] = append(s.controls[deviceID], p)
	s.mu.Unlock()
}

// PTZPreset 预置位控制（set/goto/del）。
func (s *Server) PTZPreset(deviceID, channelID, action string, preset int) error {
	cmd := fmt.Sprintf("PTZPreset %s %d", strings.ToLower(strings.TrimSpace(action)), preset)
	s.hub.Publish("ptz:"+deviceID, []byte(cmd))
	return s.sendManscdp(deviceID, cmd)
}

// PTZCruise 云台巡航控制（start/stop）。
func (s *Server) PTZCruise(deviceID, channelID, action string, cruise int) error {
	cmd := fmt.Sprintf("PTZCruise %s %d", strings.ToLower(strings.TrimSpace(action)), cruise)
	s.hub.Publish("ptz:"+deviceID, []byte(cmd))
	return s.sendManscdp(deviceID, cmd)
}

// PTZGuard 云台看守位开关。
func (s *Server) PTZGuard(deviceID, channelID string, enabled bool) error {
	cmd := "PTZGuard off"
	if enabled {
		cmd = "PTZGuard on"
	}
	s.hub.Publish("ptz:"+deviceID, []byte(cmd))
	return s.sendManscdp(deviceID, cmd)
}

// DragZoom 拉框变倍控制。
func (s *Server) DragZoom(deviceID, channelID string, x1, y1, x2, y2 int) error {
	cmd := fmt.Sprintf("DragZoom %d %d %d %d", x1, y1, x2, y2)
	s.hub.Publish("ptz:"+deviceID, []byte(cmd))
	return s.sendManscdp(deviceID, cmd)
}

// AdvancedControl 对外高级控制入口（委托 manscdp 指令下发）。
func (s *Server) AdvancedControl(deviceID, cmd string) error {
	if strings.TrimSpace(deviceID) == "" {
		return fmt.Errorf("empty device id")
	}
	return s.sendManscdp(deviceID, cmd)
}
