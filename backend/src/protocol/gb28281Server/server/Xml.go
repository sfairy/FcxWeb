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
	var builder strings.Builder
	builder.WriteString(`<?xml version="1.0"?>`)
	builder.WriteString(fmt.Sprintf(`<DeviceList Num="%d" Version="1.0" SN="%s">`, len(chans), escapeXML(sn)))
	for i, xmlValue := range chans {
		builder.WriteString(fmt.Sprintf(`<Device><ID>%s</ID><Name>%s</Name>`+
			`<Manufacturer></Manufacturer><Model></Model><Owner></Owner>`+
			`<CivilCode></CivilCode><Address></Address><Parental>%s</Parental>`+
			`<ParentIDs></ParentIDs><Status>%s</Status><Info></Info>`+
			`<PTZType></PTZType><PositionType></PositionType><PositionBelng></PositionBelng>`+
			`<MapLabel></MapLabel><ResourceCA></ResourceCA><IPAddress></IPAddress>`,
			escapeXML(xmlValue.ID), escapeXML(xmlValue.Name), escapeXML(deviceID), escapeXML(xmlValue.Status)))
		_ = i
		builder.WriteString(`</Device>`)
	}
	builder.WriteString(`</DeviceList>`)
	return builder.String()
}

// notifyXML 构造通用 Notify XML。
func notifyXML(deviceID, sn, typ, payloadText string) string {
	return fmt.Sprintf(`<?xml version="1.0"?>`+
		`<Notify><Event id="%s"><SN>%s</SN></Event>`,
		escapeXML(typ), escapeXML(sn))
}

// deviceStatusXML 构造设备状态 XML（离线报警 AlarmMethod 场景）。
func deviceStatusXML(deviceID string, online bool) string {
	xmlState := "OK"
	if !online {
		xmlState = "OFF"
	}
	return fmt.Sprintf(`<?xml version="1.0"?>`+
		`<Notify><CmdType>DeviceStatus</CmdType><SN>1</SN><DeviceID>%s</DeviceID>`+
		`<Online>%d</Online><Status>%s</Status><Encode></Encode></Notify>`,
		escapeXML(deviceID), map[bool]int{true: 1, false: 0}[online], xmlState)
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
func positionXML(deviceID, payloadText string) string {
	return fmt.Sprintf(`<?xml version="1.0"?>`+
		`<MobilePosition><DeviceID>%s</DeviceID><Time>%s</Time><Data>%s</Data>`+
		`</MobilePosition>`, escapeXML(deviceID),
		formalTimeRange(time.Now()), escapeXML(payloadText))
}

// CatalogDevice 目录响应中的一条设备/通道项。
type CatalogDevice struct {
	ID       string
	Name     string
	Parental string
	Status   string
}

// parseCatalogXML 解析 Catalog 响应/Notify XML，返回设备编号与通道列表。
func parseCatalogXML(body string) (string, []*ChannelInfo, error) {
	type xmlDevice struct {
		ID       string `xml:"ID"`
		Name     string `xml:"Name"`
		Parental string `xml:"Parental"`
		Status   string `xml:"Status"`
	}
	type xmlDeviceList struct {
		Devices []xmlDevice `xml:"Device"`
	}
	var doc struct {
		DeviceID   string        `xml:"DeviceID"`
		DeviceList xmlDeviceList `xml:"DeviceList"`
	}
	if err := xml.Unmarshal([]byte(body), &doc); err != nil {
		return "", nil, err
	}
	deviceID := strings.TrimSpace(doc.DeviceID)
	chans := make([]*ChannelInfo, 0, len(doc.DeviceList.Devices))
	for _, xmlValue := range doc.DeviceList.Devices {
		xmlID := strings.TrimSpace(xmlValue.ID)
		if xmlID == "" {
			continue
		}
		parent := strings.TrimSpace(xmlValue.Parental)
		if parent == "" {
			parent = deviceID
		}
		status := strings.TrimSpace(xmlValue.Status)
		if status == "" {
			status = "ON"
		}
		chans = append(chans, &ChannelInfo{
			ID:       xmlID,
			Name:     strings.TrimSpace(xmlValue.Name),
			DeviceID: parent,
			Status:   status,
		})
	}
	return deviceID, chans, nil
}
