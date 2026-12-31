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
func (server *Server) OnControlAck(branch string) {
	server.mu.Lock()
	defer server.mu.Unlock()
	ackItem, ok := server.pending[branch]
	if !ok {
		return
	}
	delete(server.pending, branch)
	ackList := server.controls[ackItem.DeviceID]
	for i, ackValue := range ackList {
		if ackValue == ackItem {
			server.controls[ackItem.DeviceID] = append(ackList[:i], ackList[i+1:]...)
			break
		}
	}
	if len(server.controls[ackItem.DeviceID]) == 0 {
		delete(server.controls, ackItem.DeviceID)
	}
}

// PTZControl 云台控制。
func (server *Server) PTZControl(deviceID, channelID, action string, speed uint8) error {
	mask := ptzActionMask(action)
	cmd := EncodePTZCmd(mask, speed)
	server.hub.Publish("ptz:"+deviceID, append(cmd, []byte(channelID)...))
	return nil
}

// PendingControls 返回指定设备的待应答控制事务数。
func (server *Server) PendingControls(deviceID string) int {
	server.mu.RLock()
	defer server.mu.RUnlock()
	return len(server.controls[deviceID])
}

// expireControlPending 清理超时未应答控制事务。
func (server *Server) expireControlPending(ttl time.Duration) []string {
	server.mu.Lock()
	defer server.mu.Unlock()
	var expired []string
	for recordID, pendingValue := range server.pending {
		if time.Since(pendingValue.SentAt) > ttl {
			delete(server.pending, recordID)
			expired = append(expired, recordID)
		}
	}
	for dev, pendingList := range server.controls {
		kept := pendingList[:0]
		for _, currentPendingValue := range pendingList {
			if time.Since(currentPendingValue.SentAt) <= ttl {
				kept = append(kept, currentPendingValue)
			} else {
				expired = append(expired, currentPendingValue.Branch)
			}
		}
		if len(kept) == 0 {
			delete(server.controls, dev)
		} else {
			server.controls[dev] = kept
		}
	}
	return expired
}

// trackControl 记录控制事务。
func (server *Server) trackControl(alarmMessage *sipMessage, deviceID, kind string) {
	controlPending := &ControlPending{Branch: alarmMessage.branchOf(), DeviceID: deviceID, Kind: kind, SentAt: time.Now()}
	server.mu.Lock()
	server.pending[controlPending.Branch] = controlPending
	server.controls[deviceID] = append(server.controls[deviceID], controlPending)
	server.mu.Unlock()
}

// PTZPreset 预置位控制（set/goto/del）。
func (server *Server) PTZPreset(deviceID, channelID, action string, preset int) error {
	cmd := fmt.Sprintf("PTZPreset %s %d", strings.ToLower(strings.TrimSpace(action)), preset)
	server.hub.Publish("ptz:"+deviceID, []byte(cmd))
	return server.sendManscdp(deviceID, cmd)
}

// PTZCruise 云台巡航控制（start/stop）。
func (server *Server) PTZCruise(deviceID, channelID, action string, cruise int) error {
	cmd := fmt.Sprintf("PTZCruise %s %d", strings.ToLower(strings.TrimSpace(action)), cruise)
	server.hub.Publish("ptz:"+deviceID, []byte(cmd))
	return server.sendManscdp(deviceID, cmd)
}

// PTZGuard 云台看守位开关。
func (server *Server) PTZGuard(deviceID, channelID string, enabled bool) error {
	cmd := "PTZGuard off"
	if enabled {
		cmd = "PTZGuard on"
	}
	server.hub.Publish("ptz:"+deviceID, []byte(cmd))
	return server.sendManscdp(deviceID, cmd)
}

// DragZoom 拉框变倍控制。
func (server *Server) DragZoom(deviceID, channelID string, coordinateX, coordinateY, currentCoordinateX, currentCoordinateY int) error {
	cmd := fmt.Sprintf("DragZoom %d %d %d %d", coordinateX, coordinateY, currentCoordinateX, currentCoordinateY)
	server.hub.Publish("ptz:"+deviceID, []byte(cmd))
	return server.sendManscdp(deviceID, cmd)
}

// AdvancedControl 对外高级控制入口（委托 manscdp 指令下发）。
func (server *Server) AdvancedControl(deviceID, cmd string) error {
	if strings.TrimSpace(deviceID) == "" {
		return fmt.Errorf("empty device id")
	}
	return server.sendManscdp(deviceID, cmd)
}
