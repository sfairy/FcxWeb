package gb28181server

import (
	"context"
	"encoding/xml"
	"log"
	"strings"
	"sync"
	"time"

	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/protocol/gb28181server/media"
	"fcxweb/backend/internal/protocol/videoanalysis"
)

// dispatchAlarmEvent 向 SubscribeAlarmEvents 注册的回调广播事件。
func dispatchAlarmEvent(itemName, deviceID, alarmType string) {
	alarmEventMu.RLock()
	subs := make([]func(deviceID, alarmType string), 0, len(alarmEventSubs))
	for _, eventHandler := range alarmEventSubs {
		if eventHandler != nil {
			subs = append(subs, eventHandler)
		}
	}
	alarmEventMu.RUnlock()
	for _, currentEventHandler := range subs {
		currentEventHandler(deviceID, alarmType)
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
	if activeValue := instance(); activeValue != nil && channelID != "" {
		if active {
			activeValue.Hub().Publish("stream-active:"+channelID, []byte(deviceID))
		} else {
			activeValue.Hub().Publish("stream-inactive:"+channelID, []byte(deviceID))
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
	onlineValue := instance()
	if online {
		if onlineValue != nil {
			go func() {
				onlineValue.PushCatalogToCascade()
				onlineValue.PushDeviceInfoToCascade(deviceID)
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
func updateGB28181DevicePosition(deviceID, payloadText string) {
	pos := models.Gb28181Position{
		DeviceId:     strings.TrimSpace(deviceID),
		ChannelId:    strings.TrimSpace(deviceID),
		PositionTime: time.Now().Format("2006-01-02T15:04:05"),
		HappenTime:   time.Now(),
	}
	if strings.Contains(payloadText, "<") {
		var doc positionDoc
		if err := xml.Unmarshal([]byte(payloadText), &doc); err == nil {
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
		parts := strings.Split(payloadText, ",")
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
	if positionValue := instance(); positionValue != nil && pos.Longitude != "" {
		positionValue.SendPositionNotify(deviceID, payloadText)
	}
}

// mediaPacketSource 基于 gbMediaHub 的分析码流来源：按通道订阅 PS 帧转码流包。
type mediaPacketSource struct{}

func (currentMediaPacketSource *mediaPacketSource) SubscribePackets(ctx context.Context, channelID, deviceID string) (<-chan videoanalysis.Packet, func(), error) {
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
			case packetsValue, ok := <-sub.Frames():
				if !ok {
					return
				}
				if !packetsValue.IsVideo || len(packetsValue.Data) == 0 {
					continue
				}
				codec := "h264"
				if packetsValue.Codec == 0x0C {
					codec = "h265"
				}
				pkt := videoanalysis.Packet{
					Data:     packetsValue.Data,
					Codec:    codec,
					PTS:      int64(packetsValue.PTS),
					DTS:      int64(packetsValue.PTS),
					KeyFrame: isAnnexBKeyFrame(packetsValue.Data, codec),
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
func isAnnexBKeyFrame(payloadBuffer []byte, codec string) bool {
	for i := 0; i+3 < len(payloadBuffer); i++ {
		if payloadBuffer[i] != 0 || payloadBuffer[i+1] != 0 {
			continue
		}
		var nal []byte
		if payloadBuffer[i+2] == 1 {
			nal = payloadBuffer[i+3:]
		} else if payloadBuffer[i+2] == 0 && payloadBuffer[i+3] == 1 && i+4 < len(payloadBuffer) {
			nal = payloadBuffer[i+4:]
		}
		if len(nal) == 0 {
			continue
		}
		if codec == "h265" {
			frameValue := (nal[0] >> 1) & 0x3F
			if frameValue >= 16 && frameValue <= 21 || frameValue == 32 || frameValue == 33 || frameValue == 34 {
				return true
			}
		} else {
			currentFrameValue := nal[0] & 0x1F
			if currentFrameValue == 5 || currentFrameValue == 7 || currentFrameValue == 8 {
				return true
			}
		}
	}
	return false
}
