package server

import (
	"encoding/xml"
	"fmt"
	"strings"
	"time"
)

// envXMLRoot 依据负载内容识别 Event/DeviceList/Control 等 XML 根节点名。
func envXMLRoot(payload string) string {
	if payload == "" {
		return "Response"
	}
	dec := xml.NewDecoder(strings.NewReader(payload))
	for {
		tok, err := dec.Token()
		if err != nil {
			break
		}
		if se, ok := tok.(xml.StartElement); ok {
			return se.Name.Local
		}
	}
	return "Response"
}

// EncodePTZCmd 编码 PTZ 控制指令：命令字 + 速度 + 通道（GB28181 附录 A 风格）。
func EncodePTZCmd(cmd uint8, speed uint8) []byte {
	return []byte{cmd, speed, 0x00}
}

// ptzActionMask 将动作串（up/down/left/right/zoomin/zoomout/stop）映射为位掩码。
func ptzActionMask(action string) uint8 {
	var mask uint8
	switch strings.ToLower(strings.TrimSpace(action)) {
	case "up":
		mask |= 0x01
	case "down":
		mask |= 0x02
	case "left":
		mask |= 0x04
	case "right":
		mask |= 0x08
	case "zoomin", "zoom+":
		mask |= 0x10
	case "zoomout", "zoom-":
		mask |= 0x20
	case "stop":
		mask |= 0x40
	}
	return mask
}

// PTZAction 解析 PTZ 指令首字节为动作名。
func PTZAction(cmd uint8) string {
	switch cmd {
	case 0x01:
		return "up"
	case 0x02:
		return "down"
	case 0x04:
		return "left"
	case 0x08:
		return "right"
	case 0x10:
		return "zoomin"
	case 0x20:
		return "zoomout"
	case 0x40:
		return "stop"
	}
	return "unknown"
}

// ptzXML 构造 PTZ 控制 XML 报文。
func ptzXML(deviceID, cmd, channel string) string {
	return fmt.Sprintf(`<?xml version="1.0"?>`+
		`<Control><CmdKey><cmdName>%s</cmdName>`+
		`<cmdParam>channel=%s;command=%s</cmdParam></CmdKey>`+
		`<PTZCmd><cmdCode>%s</cmdCode></PTZCmd></Control>`,
		cmd, escapeXML(channel), escapeXML(cmd), escapeXML(channel))
}

// catalogXML 构造目录响应 XML。
func catalogXML(deviceID, sn string, chans []*ChannelInfo) string {
	var b strings.Builder
	b.WriteString(`<?xml version="1.0"?>`)
	b.WriteString(fmt.Sprintf(`<DeviceList Num="%d" Version="1.0" SN="%s">`, len(chans), escapeXML(sn)))
	for i, c := range chans {
		b.WriteString(fmt.Sprintf(`<Device><ID>%s</ID><Name>%s</Name>`+
			`<Manufacturer></Manufacturer><Model></Model><Owner></Owner>`+
			`<CivilCode></CivilCode><Address></Address><Parental>%s</Parental>`+
			`<ParentIDs></ParentIDs><Status>%s</Status><Info></Info>`+
			`<PTZType></PTZType><PositionType></PositionType><PositionBelng></PositionBelng>`+
			`<MapLabel></MapLabel><ResourceCA></ResourceCA><IPAddress></IPAddress>`,
			escapeXML(c.ID), escapeXML(c.Name), escapeXML(deviceID), escapeXML(c.Status)))
		_ = i
		b.WriteString(`</Device>`)
	}
	b.WriteString(`</DeviceList>`)
	return b.String()
}

// notifyXML 构造通用 Notify XML。
func notifyXML(deviceID, sn, typ, data string) string {
	return fmt.Sprintf(`<?xml version="1.0"?>`+
		`<Notify><Event id="%s"><SN>%s</SN></Event>`,
		escapeXML(typ), escapeXML(sn))
}

// deviceStatusXML 构造设备状态 XML（离线报警 AlarmMethod 场景）。
func deviceStatusXML(deviceID string, online bool) string {
	state := "OK"
	if !online {
		state = "OFF"
	}
	return fmt.Sprintf(`<?xml version="1.0"?>`+
		`<Notify><CmdType>DeviceStatus</CmdType><SN>1</SN><DeviceID>%s</DeviceID>`+
		`<Online>%d</Online><Status>%s</Status><Encode></Encode></Notify>`,
		escapeXML(deviceID), map[bool]int{true: 1, false: 0}[online], state)
}

// alarmXML 构造报警事件 Notify。
func alarmXML(deviceID, alarmType string) string {
	return fmt.Sprintf(`<?xml version="1.0"?>`+
		`<Event><AlarmPriority>3</AlarmPriority><AlarmMethod>1</AlarmMethod>`+
		`<Describe>%s</Describe><DeviceID>%s</DeviceID><StartTime>%s</StartTime>`+
		`</Event>`, escapeXML(alarmType), escapeXML(deviceID),
		formalTimeRange(time.Now()))
}

// positionXML 构造移动位置查询/通知 XML。
func positionXML(deviceID, data string) string {
	return fmt.Sprintf(`<?xml version="1.0"?>`+
		`<MobilePosition><DeviceID>%s</DeviceID><Time>%s</Time><Data>%s</Data>`+
		`</MobilePosition>`, escapeXML(deviceID),
		formalTimeRange(time.Now()), escapeXML(data))
}
