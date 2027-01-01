// Package subscribe —— ISMServer 逆向还原（Subscribe.go）。
//
// 依据 legacy/analysis/symbols.json：包级提供 GB/T 28181 目录/设备状态/移动位置订阅通知的
// 构造（MakeCatalogNotify / MakeDeviceStatusNotify / MakeMobilePositionNotify）、
// XML 解析（Parse）与订阅有效期（SubscriptionInterval）。
package subscribe

import (
	"encoding/xml"
	"strconv"
	"strings"
	"time"
)

// Query 为一次目录/设备查询的过滤条件（GB/T 28181 附录：CmdType 查询条件）。
type Query struct {
	DeviceID       string // 发起查询的平台/设备国标号
	Sn             string // 查询序列号，与 Notify 的 Sn 对应
	CmdType        string // 查询命令类型，缺省 Catalog
	StartTime      time.Time
	EndTime        time.Time
	AlarmPriority  int    // 告警等级过滤，0 表示不限
	AlarmMethod    int    // 告警方式过滤，0 表示不限
	IsSub          bool   // 是否订阅方式（SUBSCRIBE），false 为 MESSAGE 查询
	SubscriptionID string // 订阅会话标识
}

// ContentType 返回该查询对应的 XML 根标签名。
func (query *Query) ContentType() string {
	if query == nil || query.CmdType == "" {
		return "Query"
	}
	return query.CmdType
}

// Data 返回序列化后的查询 XML 正文。
func (query *Query) Data() []byte {
	payloadBuffer, err := xml.Marshal(query)
	if err != nil {
		return nil
	}
	return payloadBuffer
}

// catalogNotify 为目录订阅通知（CmdType=Catalog）的载荷。
type catalogNotify struct {
	DeviceID   string       `xml:"DeviceID"`
	Sn         string       `xml:"SN"`
	CmdType    string       `xml:"CmdType"`
	SumNum     int          `xml:"SumNum"`
	DeviceList []deviceItem `xml:"DeviceList>Item"`
}

// ContentType 返回 XML 根标签名。
func (currentCatalogNotify *catalogNotify) ContentType() string { return "Response" }

// Data 返回序列化后的通知 XML 正文。
func (currentCatalogNotify *catalogNotify) Data() []byte {
	payloadBuffer, err := xml.Marshal(currentCatalogNotify)
	if err != nil {
		return nil
	}
	return payloadBuffer
}

// deviceStatusNotify 为设备状态订阅通知（CmdType=DeviceStatus）的载荷。
type deviceStatusNotify struct {
	DeviceID string           `xml:"DeviceID"`
	Sn       string           `xml:"SN"`
	CmdType  string           `xml:"CmdType"`
	Status   string           `xml:"Status"` // OK / FAIL / MAYBE / ONLINE / OFFLINE / VLENDING
	Info     deviceStatusInfo `xml:"Info"`
}

// deviceStatusInfo 为设备状态明细（Online/Status/Reason/ChannelLoss）。
type deviceStatusInfo struct {
	DeviceName  string `xml:"DeviceName"`
	Online      string `xml:"Online"`
	Status      string `xml:"Status"`
	Reason      string `xml:"Reason"`
	ChannelLoss string `xml:"ChannelLoss"`
}

// ContentType 返回 XML 根标签名。
func (currentDeviceStatusNotify *deviceStatusNotify) ContentType() string { return "Notify" }

// Data 返回序列化后的通知 XML 正文。
func (currentDeviceStatusNotify *deviceStatusNotify) Data() []byte {
	payloadBuffer, err := xml.Marshal(currentDeviceStatusNotify)
	if err != nil {
		return nil
	}
	return payloadBuffer
}

// mobilePositionNotify 为移动位置订阅通知（CmdType=MobilePosition）的载荷。
type mobilePositionNotify struct {
	DeviceID string         `xml:"DeviceID"`
	Sn       string         `xml:"SN"`
	CmdType  string         `xml:"CmdType"`
	Time     string         `xml:"Time"`
	Pos      mobilePosition `xml:"Pos"`
}

// mobilePosition 为移动位置明细（GPS 经纬度与速度方向）。
type mobilePosition struct {
	SA        bool   `xml:"SA"`
	Longitude string `xml:"Longitude"`
	Latitude  string `xml:"Latitude"`
	Altitude  string `xml:"Altitude"`
	Speed     string `xml:"Speed"`
	Direction string `xml:"Direction"`
	Time      string `xml:"Time"`
}

// ContentType 返回 XML 根标签名。
func (currentMobilePositionNotify *mobilePositionNotify) ContentType() string { return "Notify" }

// Data 返回序列化后的通知 XML 正文。
func (currentMobilePositionNotify *mobilePositionNotify) Data() []byte {
	payloadBuffer, err := xml.Marshal(currentMobilePositionNotify)
	if err != nil {
		return nil
	}
	return payloadBuffer
}

// deviceItem 为目录树中的一个设备/通道条目。
type deviceItem struct {
	DeviceID     string           `xml:"DeviceID"`
	Name         string           `xml:"Name"`
	Status       string           `xml:"Status"`
	Info         deviceStatusInfo `xml:"Info"`
	Manufacturer string           `xml:"Manufacturer"`
	Model        string           `xml:"Model"`
	Owner        string           `xml:"Owner"`
	CivilCode    string           `xml:"CivilCode"`
	Address      string           `xml:"Address"`
	Parental     int              `xml:"Parental"`
	SafetyWay    int              `xml:"SafetyWay"`
	RegisterWay  int              `xml:"RegisterWay"`
	Longitude    string           `xml:"Longitude"`
	Latitude     string           `xml:"Latitude"`
}

// 默认订阅有效期（秒）与订阅到期提前刷新量。
const (
	defaultSubscriptionInterval = 3600
	refreshMarginSeconds        = 60
)

// MakeCatalogNotify 构造一条目录订阅通知，devices 为目录条目列表。
func MakeCatalogNotify(deviceID, sn string, devices []deviceItem) *catalogNotify {
	return &catalogNotify{
		DeviceID:   deviceID,
		Sn:         sn,
		CmdType:    "Catalog",
		SumNum:     len(devices),
		DeviceList: devices,
	}
}

// MakeDeviceStatusNotify 构造一条设备状态订阅通知（online 为在线状态字）。
func MakeDeviceStatusNotify(deviceID, sn, itemName, online, status string) *deviceStatusNotify {
	return &deviceStatusNotify{
		DeviceID: deviceID,
		Sn:       sn,
		CmdType:  "DeviceStatus",
		Status:   status,
		Info: deviceStatusInfo{
			DeviceName:  itemName,
			Online:      online,
			Status:      status,
			Reason:      "ONLINE",
			ChannelLoss: "0",
		},
	}
}

// MakeMobilePositionNotify 构造一条移动位置订阅通知。
func MakeMobilePositionNotify(deviceID, sn string, pos mobilePosition) *mobilePositionNotify {
	if pos.Time == "" {
		pos.Time = time.Now().Format("2006-01-02T15:04:05")
	}
	return &mobilePositionNotify{
		DeviceID: deviceID,
		Sn:       sn,
		CmdType:  "MobilePosition",
		Time:     pos.Time,
		Pos:      pos,
	}
}

// parseEnvelope 解析 XML 信封，取根标签与 CmdType。
type parseEnvelope struct {
	XMLName  xml.Name
	CmdType  string `xml:"CmdType"`
	Sn       string `xml:"SN"`
	DeviceID string `xml:"DeviceID"`
}

// Parse 解析订阅通知/查询报文：返回根标签、CmdType、SN 与设备条目列表。
func Parse(payloadBuffer []byte) (root, cmdType, sn, deviceID string, devices []deviceItem, err error) {
	var env parseEnvelope
	if currentPayloadBuffer := xml.Unmarshal(payloadBuffer, &env); currentPayloadBuffer != nil {
		return "", "", "", "", nil, currentPayloadBuffer
	}
	switch env.CmdType {
	case "Catalog":
		var currentCatalogNotify catalogNotify
		if previousPayloadBuffer := xml.Unmarshal(payloadBuffer, &currentCatalogNotify); previousPayloadBuffer != nil {
			return env.XMLName.Local, env.CmdType, env.Sn, env.DeviceID, nil, previousPayloadBuffer
		}
		return env.XMLName.Local, env.CmdType, env.Sn, env.DeviceID, currentCatalogNotify.DeviceList, nil
	default:
		return env.XMLName.Local, env.CmdType, env.Sn, env.DeviceID, nil, nil
	}
}

// SubscriptionInterval 返回订阅有效期（秒）；expires 为报文 Expires 值，
// 缺省或非法时返回默认值，并保证减去刷新提前量后仍为正。
func SubscriptionInterval(expires int) int {
	if expires <= 0 {
		expires = defaultSubscriptionInterval
	}
	if expires <= refreshMarginSeconds {
		return expires
	}
	return expires - refreshMarginSeconds
}

// IntervalFromHeader 从 Expires 头文本解析订阅有效期。
func IntervalFromHeader(text string) int {
	number, err := strconv.Atoi(strings.TrimSpace(text))
	if err != nil {
		return SubscriptionInterval(0)
	}
	return SubscriptionInterval(number)
}
