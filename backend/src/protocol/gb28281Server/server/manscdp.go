package server

import (
	"strings"
)

// canonicalManscdpCmd 归一化 manscdp 指令为规范形式。
func canonicalManscdpCmd(cmd string) string {
	text := strings.ToUpper(strings.TrimSpace(cmd))
	text = strings.ReplaceAll(text, "LIVE", "REALPLAY")
	switch text {
	case "PTZCONTROL":
		return "PTZControl"
	case "DEVICECONTROL":
		return "DeviceControl"
	case "STARTDSS":
		return "StartDeviceControl"
	case "ALARM":
		return "Alarm"
	case "SUBSCRIBE":
		return "Subscribe"
	}
	return text
}
