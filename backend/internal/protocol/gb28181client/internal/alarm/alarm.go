// Package alarm —— ISMServer 逆向还原（Alarm.go）。
// GB/T 28181 MANSCDP 告警通知 XML 构造与解析。
package alarm

import (
	"encoding/xml"
	"errors"
	"fmt"
	"strings"
	"sync/atomic"
	"time"
)

// AlarmNotify 国标告警通知载荷（CmdType=Alarm）。
type AlarmNotify struct {
	XMLName          xml.Name `xml:"Notify"`
	CmdType          string   `xml:"CmdType"`
	SN               string   `xml:"SN"`
	DeviceID         string   `xml:"DeviceID"`
	AlarmPriority    string   `xml:"AlarmPriority"`
	AlarmMethod      string   `xml:"AlarmMethod"`
	AlarmTime        string   `xml:"AlarmTime"`
	AlarmDescription string   `xml:"AlarmDescription"`
	Longitude        string   `xml:"Longitude,omitempty"`
	Latitude         string   `xml:"Latitude,omitempty"`
}

var alarmSN uint64

// MakeAlarmNotify 构造告警通知 XML：args 依次为 deviceID、alarmType（描述）、
// 可选 alarmPriority、可选 alarmMethod。无参调用返回带递增 SN 的默认模板。
func MakeAlarmNotify(args ...string) []byte {
	now := time.Now()
	deviceID := "34020000001320000001"
	desc := "alarm"
	priority := "4"
	method := "5"
	if len(args) > 0 && strings.TrimSpace(args[0]) != "" {
		deviceID = strings.TrimSpace(args[0])
	}
	if len(args) > 1 && strings.TrimSpace(args[1]) != "" {
		desc = strings.TrimSpace(args[1])
	}
	if len(args) > 2 && strings.TrimSpace(args[2]) != "" {
		priority = strings.TrimSpace(args[2])
	}
	if len(args) > 3 && strings.TrimSpace(args[3]) != "" {
		method = strings.TrimSpace(args[3])
	}
	numberValue := atomic.AddUint64(&alarmSN, 1)
	notifyMessage := &AlarmNotify{
		CmdType:          "Alarm",
		SN:               fmt.Sprintf("%d", numberValue),
		DeviceID:         deviceID,
		AlarmPriority:    priority,
		AlarmMethod:      method,
		AlarmTime:        now.Format("2006-01-02T15:04:05"),
		AlarmDescription: desc,
	}
	payloadBuffer, err := xml.Marshal(notifyMessage)
	if err != nil {
		return nil
	}
	return append([]byte(xml.Header), payloadBuffer...)
}

// ParseAlarmNotify 解析告警通知 XML。
func ParseAlarmNotify(payloadBuffer []byte) (*AlarmNotify, error) {
	if len(strings.TrimSpace(string(payloadBuffer))) == 0 {
		return nil, errors.New("alarm: empty xml")
	}
	var notifyMessage AlarmNotify
	if err := xml.Unmarshal(payloadBuffer, &notifyMessage); err != nil {
		return nil, err
	}
	if notifyMessage.CmdType != "" && !strings.EqualFold(notifyMessage.CmdType, "Alarm") {
		return nil, fmt.Errorf("alarm: unexpected CmdType %q", notifyMessage.CmdType)
	}
	if notifyMessage.DeviceID == "" {
		return nil, errors.New("alarm: missing DeviceID")
	}
	return &notifyMessage, nil
}
