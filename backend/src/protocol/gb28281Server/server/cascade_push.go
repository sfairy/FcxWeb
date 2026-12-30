package server

import "strings"

// CascadeTargets 返回当前级联上级平台地址列表（parentId:addr）。
func (s *Server) CascadeTargets() []string {
	clients := s.cascadeClients()
	out := make([]string, 0, len(clients))
	for _, c := range clients {
		if c == nil {
			continue
		}
		out = append(out, c.parentID+"@"+c.parentAddr)
	}
	return out
}

// ForwardAlarmToCascade 向全部级联上级转发报警，返回成功条数。
func (s *Server) ForwardAlarmToCascade(deviceID, alarmType string) int {
	n := 0
	for _, c := range s.cascadeClients() {
		if c != nil && c.ForwardAlarm(deviceID, alarmType) == nil {
			n++
		}
	}
	return n
}

// ForwardPositionToCascade 向全部级联上级转发设备位置。
func (s *Server) ForwardPositionToCascade(deviceID, data string) int {
	n := 0
	for _, c := range s.cascadeClients() {
		if c != nil && c.ForwardPosition(deviceID, data) == nil {
			n++
		}
	}
	return n
}

// PushCatalogToCascade 主动向全部级联上级推送完整目录。
func (s *Server) PushCatalogToCascade() int {
	n := 0
	for _, c := range s.cascadeClients() {
		if c != nil && c.pushCatalog() == nil {
			n++
		}
	}
	return n
}

// PushDeviceInfoToCascade 向全部级联上级推送设备信息。
func (s *Server) PushDeviceInfoToCascade(deviceID string) int {
	s.mu.RLock()
	var copies []*DeviceInfo
	if deviceID != "" {
		if d, ok := s.devices[deviceID]; ok {
			cp := *d
			copies = append(copies, &cp)
		}
	} else {
		for _, d := range s.devices {
			if d == nil || strings.TrimSpace(d.ID) == "" {
				continue
			}
			cp := *d
			copies = append(copies, &cp)
		}
	}
	s.mu.RUnlock()
	n := 0
	for _, c := range s.cascadeClients() {
		if c == nil {
			continue
		}
		for _, d := range copies {
			if err := c.pushDeviceInfo(d); err == nil {
				n++
			}
		}
	}
	return n
}

// StartCascade 创建并启动一个级联上级客户端（幂等由调用方保证）。
func (s *Server) StartCascade(parentAddr, parentID, deviceID, username, password string) error {
	c := NewCascadeClient(s, parentAddr, parentID, deviceID, username, password)
	if err := c.Start(); err != nil {
		return err
	}
	s.AddCascade(c)
	return nil
}
