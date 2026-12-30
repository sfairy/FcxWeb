package gb28281Server

import (
	"context"
	"encoding/xml"
	"log"
	"strings"
	"sync"
	"time"

	"ISMServer/models"
	"ISMServer/protocol/gb28281Server/media"
	"ISMServer/protocol/videoanalysis"
)

// dispatchAlarmEvent 向 SubscribeAlarmEvents 注册的回调广播事件。
func dispatchAlarmEvent(name, deviceID, alarmType string) {
	alarmEventMu.RLock()
	subs := make([]func(deviceID, alarmType string), 0, len(alarmEventSubs))
	for _, fn := range alarmEventSubs {
		if fn != nil {
			subs = append(subs, fn)
		}
	}
	alarmEventMu.RUnlock()
	for _, fn := range subs {
		fn(deviceID, alarmType)
	}
}

// handleGB28181StreamActive 流会话激活/停止钩子：同步分析活跃状态并广播事件。
func handleGB28181StreamActive(deviceID, channelID string, active bool) {
	if channelID == "" {
		channelID = deviceID
	}
	log.Printf("[gb28281Server] stream active=%v device=%s channel=%s", active, deviceID, channelID)
	if gbMgr != nil && channelID != "" {
		gbMgr.Notify(channelID, "stream", active)
	}
	if value := instance(); value != nil && channelID != "" {
		if active {
			value.Hub().Publish("stream-active:"+channelID, []byte(deviceID))
		} else {
			value.Hub().Publish("stream-inactive:"+channelID, []byte(deviceID))
		}
	}
	if active {
		dispatchAlarmEvent("StreamActive", deviceID, channelID)
	}
}

// handleGB28181DeviceOnline 设备上下线钩子：上线推送级联目录/设备信息，离线推送状态报警。
func handleGB28181DeviceOnline(deviceID string, online bool) {
	if strings.TrimSpace(deviceID) == "" {
		return
	}
	log.Printf("[gb28281Server] device online=%v device=%s", online, deviceID)
	value := instance()
	if online {
		if value != nil {
			go func() {
				value.PushCatalogToCascade()
				value.PushDeviceInfoToCascade(deviceID)
			}()
		}
		dispatchAlarmEvent("DeviceOnline", deviceID, "online")
		return
	}
	pushGB28181StatusAlarm(deviceID, "DeviceOffline")
	dispatchAlarmEvent("DeviceOffline", deviceID, "offline")
}

// recordAndPersistGB28181Alarm 报警事件入库 gb28181_alarm_event。
func recordAndPersistGB28181Alarm(deviceID, alarmType string) {
	db := models.EnsureDB()
	if db == nil {
		return
	}
	ev := &models.Gb28181AlarmEvent{
		DeviceId:         deviceID,
		ChannelId:        deviceID,
		AlarmPriority:    3,
		AlarmMethod:      "1",
		AlarmTime:        time.Now().Format("2006-01-02T15:04:05"),
		AlarmDescription: alarmType,
		AlarmType:        alarmType,
		HappenTime:       time.Now(),
	}
	if err := db.Create(ev).Error; err != nil {
		log.Printf("[gb28281Server] 报警入库失败: %v", err)
	}
}

// positionDoc 移动位置 XML 结构。
type positionDoc struct {
	DeviceID  string `xml:"DeviceID"`
	Time      string `xml:"Time"`
	Longitude string `xml:"Longitude"`
	Latitude  string `xml:"Latitude"`
	Speed     string `xml:"Speed"`
	Direction string `xml:"Direction"`
	Altitude  string `xml:"Altitude"`
	Data      string `xml:"Data"`
	PTZData   struct {
		PanAngle      string `xml:"Pan>PanAngle"`
		TiltAngle     string `xml:"Tilt>TiltAngle"`
		ZoomMultiple  string `xml:"Zoom>ZoomMultiple"`
		HorizontalFov string `xml:"Pan>HorizontalFov"`
		VerticalFov   string `xml:"Tilt>VerticalFov"`
		ViewDistance  string `xml:"Tilt>ViewDistance"`
		RawXML        string `xml:",innerxml"`
	} `xml:"PTZData"`
}

// updateGB28181DevicePosition 解析位置 JSON/XML/坐标串并落库 gb28181_position。
func updateGB28181DevicePosition(deviceID, data string) {
	pos := models.Gb28181Position{
		DeviceId:     strings.TrimSpace(deviceID),
		ChannelId:    strings.TrimSpace(deviceID),
		PositionTime: time.Now().Format("2006-01-02T15:04:05"),
		HappenTime:   time.Now(),
	}
	if strings.Contains(data, "<") {
		var doc positionDoc
		if err := xml.Unmarshal([]byte(data), &doc); err == nil {
			if doc.DeviceID != "" {
				pos.DeviceId = strings.TrimSpace(doc.DeviceID)
			}
			pos.PositionTime = doc.Time
			pos.Longitude = doc.Longitude
			pos.Latitude = doc.Latitude
			pos.Speed = doc.Speed
			pos.Bearing = doc.Direction
			pos.Altitude = doc.Altitude
			if pos.Longitude == "" && doc.Data != "" {
				parts := strings.Split(doc.Data, ",")
				if len(parts) >= 2 {
					pos.Longitude = strings.TrimSpace(parts[0])
					pos.Latitude = strings.TrimSpace(parts[1])
				}
			}
		}
	} else {
		parts := strings.Split(data, ",")
		if len(parts) >= 2 {
			pos.Longitude = strings.TrimSpace(parts[0])
			pos.Latitude = strings.TrimSpace(parts[1])
			if len(parts) >= 3 {
				pos.Speed = strings.TrimSpace(parts[2])
			}
		}
	}
	if db := models.EnsureDB(); db != nil && pos.Longitude != "" {
		if err := db.Create(&pos).Error; err != nil {
			log.Printf("[gb28281Server] 位置入库失败: %v", err)
		}
	}
	if value := instance(); value != nil && pos.Longitude != "" {
		value.SendPositionNotify(deviceID, data)
	}
}

// mediaPacketSource 基于 gbMediaHub 的分析码流来源：按通道订阅 PS 帧转码流包。
type mediaPacketSource struct{}

func (mediaPacketSource2 *mediaPacketSource) SubscribePackets(ctx context.Context, channelID, deviceID string) (<-chan videoanalysis.Packet, func(), error) {
	out := make(chan videoanalysis.Packet, 128)
	done := make(chan struct{})
	var once sync.Once
	var stream *media.Stream
	var sub *media.Subscriber
	cleanup := func() {
		once.Do(func() {
			close(done)
			if stream != nil && sub != nil {
				stream.Unsubscribe(sub)
			}
		})
	}
	go func() {
		defer close(out)
		for {
			stream = gbMediaHub.Get(channelID)
			if stream == nil && deviceID != "" {
				stream = gbMediaHub.Get(deviceID)
			}
			if stream != nil {
				break
			}
			select {
			case <-ctx.Done():
				return
			case <-done:
				return
			case <-time.After(200 * time.Millisecond):
			}
		}
		sub = stream.Subscribe()
		for {
			select {
			case <-ctx.Done():
				stream.Unsubscribe(sub)
				return
			case <-done:
				return
			case value, ok := <-sub.Frames():
				if !ok {
					return
				}
				if !value.IsVideo || len(value.Data) == 0 {
					continue
				}
				codec := "h264"
				if value.Codec == 0x0C {
					codec = "h265"
				}
				pkt := videoanalysis.Packet{
					Data:     value.Data,
					Codec:    codec,
					PTS:      int64(value.PTS),
					DTS:      int64(value.PTS),
					KeyFrame: isAnnexBKeyFrame(value.Data, codec),
				}
				select {
				case out <- pkt:
				case <-ctx.Done():
					return
				case <-done:
					return
				}
			}
		}
	}()
	return out, cleanup, nil
}

// isAnnexBKeyFrame 判断 Annex-B 帧是否为关键帧（H264: IDR/SPS; H265: IRAP/VPS/SPS）。
func isAnnexBKeyFrame(data []byte, codec string) bool {
	for i := 0; i+3 < len(data); i++ {
		if data[i] != 0 || data[i+1] != 0 {
			continue
		}
		var nal []byte
		if data[i+2] == 1 {
			nal = data[i+3:]
		} else if data[i+2] == 0 && data[i+3] == 1 && i+4 < len(data) {
			nal = data[i+4:]
		}
		if len(nal) == 0 {
			continue
		}
		if codec == "h265" {
			value := (nal[0] >> 1) & 0x3F
			if value >= 16 && value <= 21 || value == 32 || value == 33 || value == 34 {
				return true
			}
		} else {
			value2 := nal[0] & 0x1F
			if value2 == 5 || value2 == 7 || value2 == 8 {
				return true
			}
		}
	}
	return false
}
