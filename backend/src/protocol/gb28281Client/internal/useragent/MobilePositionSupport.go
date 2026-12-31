package useragent

import (
	"context"
	"fmt"
	"strconv"
)

// SetMobilePosition 发送设备移动位置通知（MobilePosition Notify）。
func (service *Service) SetMobilePosition(longitude, latitude float64) error {
	service.mu.Lock()
	transport := service.transport
	serverID := service.ServerID
	gbid := service.gbid
	cseq := service.cseq
	service.cseq++
	service.mu.Unlock()
	if transport == nil {
		return fmt.Errorf("useragent: transport not configured")
	}
	body := []byte(fmt.Sprintf(`<?xml version="1.0" encoding="UTF-8"?><Notify><CmdType>MobilePosition</CmdType><SN>%d</SN><DeviceID>%s</DeviceID><Time>%s</Time><Longitude>%s</Longitude><Latitude>%s</Latitude></Notify>`,
		cseq, gbid, serviceStatusTime(), strconv.FormatFloat(longitude, 'f', 6, 64), strconv.FormatFloat(latitude, 'f', 6, 64)))
	positionMessage := service.makeMessageResp(&sipMessagePlaceholder, [][2]string{{"Content-Type", MANSCDPContent}}, body)
	_ = serverID
	ctx, cancel := context.WithTimeout(context.Background(), serviceTimeout())
	defer cancel()
	return transport.Send(ctx, positionMessage)
}
