package server

import "strings"

// CascadeTargets 返回当前级联上级平台地址列表（parentId:addr）。
func (server *Server) CascadeTargets() []string {
	clients := server.cascadeClients()
	out := make([]string, 0, len(clients))
	for _, value := range clients {
		if value == nil {
			continue
		}
		out = append(out, value.parentID+"@"+value.parentAddr)
	}
	return out
}

// ForwardAlarmToCascade 向全部级联上级转发报警，返回成功条数。
func (server *Server) ForwardAlarmToCascade(deviceID, alarmType string) int {
	number := 0
	for _, value := range server.cascadeClients() {
		if value != nil && value.ForwardAlarm(deviceID, alarmType) == nil {
			number++
		}
	}
	return number
}

// ForwardPositionToCascade 向全部级联上级转发设备位置。
func (server *Server) ForwardPositionToCascade(deviceID, data string) int {
	number := 0
	for _, value := range server.cascadeClients() {
		if value != nil && value.ForwardPosition(deviceID, data) == nil {
			number++
		}
	}
	return number
}

// PushCatalogToCascade 主动向全部级联上级推送完整目录。
func (server *Server) PushCatalogToCascade() int {
	number := 0
	for _, value := range server.cascadeClients() {
		if value != nil && value.pushCatalog() == nil {
			number++
		}
	}
	return number
}

// PushDeviceInfoToCascade 向全部级联上级推送设备信息。
func (server *Server) PushDeviceInfoToCascade(deviceID string) int {
	server.mu.RLock()
	var copies []*DeviceInfo
	if deviceID != "" {
		if item, ok := server.devices[deviceID]; ok {
			cp := *item
			copies = append(copies, &cp)
		}
	} else {
		for _, value := range server.devices {
			if value == nil || strings.TrimSpace(value.ID) == "" {
				continue
			}
			cp := *value
			copies = append(copies, &cp)
		}
	}
	server.mu.RUnlock()
	number := 0
	for _, value2 := range server.cascadeClients() {
		if value2 == nil {
			continue
		}
		for _, value3 := range copies {
			if err := value2.pushDeviceInfo(value3); err == nil {
				number++
			}
		}
	}
	return number
}

// StartCascade 创建并启动一个级联上级客户端（幂等由调用方保证）。
func (server *Server) StartCascade(parentAddr, parentID, deviceID, username, password string) error {
	value := NewCascadeClient(server, parentAddr, parentID, deviceID, username, password)
	if err := value.Start(); err != nil {
		return err
	}
	server.AddCascade(value)
	return nil
}
