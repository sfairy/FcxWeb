package alarm

import (
	"encoding/xml"
	"strconv"
	"time"
)

// alarmNotify 为告警通知报文模型（兼容旧类型名）。
type alarmNotify struct {
	DeviceID         string
	AlarmPriority    string
	AlarmMethod      string
	AlarmTime        string
	AlarmDescription string
	SN               uint64
	payload          []byte
}

// ContentType 返回 MANSCDP XML 内容类型。
func (alarm *alarmNotify) ContentType() string { return "Application/MANSCDP+xml" }

// Data 返回告警通知 XML 字节（lazy 生成，序列化失败时返回 nil）。
func (alarm *alarmNotify) Data() []byte {
	if alarm == nil {
		return nil
	}
	if len(alarm.payload) > 0 {
		return append([]byte(nil), alarm.payload...)
	}
	priority := alarm.AlarmPriority
	if priority == "" {
		priority = "4"
	}
	method := alarm.AlarmMethod
	if method == "" {
		method = "5"
	}
	alarmTime := alarm.AlarmTime
	if alarmTime == "" {
		alarmTime = time.Now().Format("2006-01-02T15:04:05")
	}
	notifyMessage := &AlarmNotify{
		XMLName:          xml.Name{Local: "Notify"},
		CmdType:          "Alarm",
		SN:               strconv.FormatUint(alarm.SN, 10),
		DeviceID:         alarm.DeviceID,
		AlarmPriority:    priority,
		AlarmMethod:      method,
		AlarmTime:        alarmTime,
		AlarmDescription: alarm.AlarmDescription,
	}
	payloadBuffer, err := xml.Marshal(notifyMessage)
	if err != nil {
		return nil
	}
	return append([]byte(xml.Header), payloadBuffer...)
}
