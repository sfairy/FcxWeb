package server

import (
	"strings"
)

// canonicalManscdpCmd 归一化 manscdp 指令为规范形式。
func canonicalManscdpCmd(cmd string) string {
	c := strings.ToUpper(strings.TrimSpace(cmd))
	c = strings.ReplaceAll(c, "LIVE", "REALPLAY")
	switch c {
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
	return c
}
