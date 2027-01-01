package server

import "strings"

// CascadeTargets 返回当前级联上级平台地址列表（parentId:addr）。
func (server *Server) CascadeTargets() []string {
	clients := server.cascadeClients()
	out := make([]string, 0, len(clients))
	for _, targetsValue := range clients {
		if targetsValue == nil {
			continue
		}
		out = append(out, targetsValue.parentID+"@"+targetsValue.parentAddr)
	}
	return out
}

// ForwardAlarmToCascade 向全部级联上级转发报警，返回成功条数。
func (server *Server) ForwardAlarmToCascade(deviceID, alarmType string) int {
	number := 0
	for _, cascadeValue := range server.cascadeClients() {
		if cascadeValue != nil && cascadeValue.ForwardAlarm(deviceID, alarmType) == nil {
			number++
		}
	}
	return number
}

// ForwardPositionToCascade 向全部级联上级转发设备位置。
func (server *Server) ForwardPositionToCascade(deviceID, payloadText string) int {
	number := 0
	for _, cascadeValue := range server.cascadeClients() {
		if cascadeValue != nil && cascadeValue.ForwardPosition(deviceID, payloadText) == nil {
			number++
		}
	}
	return number
}

// PushCatalogToCascade 主动向全部级联上级推送完整目录。
func (server *Server) PushCatalogToCascade() int {
	number := 0
	for _, cascadeValue := range server.cascadeClients() {
		if cascadeValue != nil && cascadeValue.pushCatalog() == nil {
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
		if cascadeItem, ok := server.devices[deviceID]; ok {
			cp := *cascadeItem
			copies = append(copies, &cp)
		}
	} else {
		for _, cascadeValue := range server.devices {
			if cascadeValue == nil || strings.TrimSpace(cascadeValue.ID) == "" {
				continue
			}
			cp := *cascadeValue
			copies = append(copies, &cp)
		}
	}
	server.mu.RUnlock()
	number := 0
	for _, currentCascadeValue := range server.cascadeClients() {
		if currentCascadeValue == nil {
			continue
		}
		for _, previousCascadeValue := range copies {
			if err := currentCascadeValue.pushDeviceInfo(previousCascadeValue); err == nil {
				number++
			}
		}
	}
	return number
}

// StartCascade 创建并启动一个级联上级客户端（幂等由调用方保证）。
func (server *Server) StartCascade(parentAddr, parentID, deviceID, username, password string) error {
	cascadeValue := NewCascadeClient(server, parentAddr, parentID, deviceID, username, password)
	if err := cascadeValue.Start(); err != nil {
		return err
	}
	server.AddCascade(cascadeValue)
	return nil
}
