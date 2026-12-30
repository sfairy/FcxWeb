// Package manscdp —— ISMServer 逆向还原（xml.go）。
//
// GB/T 28181 MANSCDP XML 报文编解码：命令信封、PTZ 位置与 Notify 叶子字段解析。
package manscdp

import (
	"encoding/xml"
	"errors"
	"strconv"
	"strings"
)

// Decode 解码 MANSCDP 报文为根元素名与内部 XML。
func Decode(data []byte) (string, []byte, error) {
	return DecodeEnvelope(data)
}

// DecodeEnvelope 解析 XML 信封，返回根元素本地名与内部原始 XML 片段。
func DecodeEnvelope(data []byte) (root string, inner []byte, err error) {
	data = []byte(strings.TrimSpace(string(data)))
	if len(data) == 0 {
		return "", nil, errors.New("manscdp: empty xml")
	}
	dec := xml.NewDecoder(strings.NewReader(string(data)))
	var stack []string
	start := -1
	for {
		off := int(dec.InputOffset())
		tok, value := dec.Token()
		if value != nil {
			if root != "" && start >= 0 {
				return root, data[start:off], nil
			}
			return "", nil, value
		}
		switch value2 := tok.(type) {
		case xml.StartElement:
			stack = append(stack, value2.Name.Local)
			if len(stack) == 1 {
				root = value2.Name.Local
				dec := xml.NewDecoder(strings.NewReader(string(data)))
				dec.Token()
				start = int(dec.InputOffset())
			}
		case xml.EndElement:
			if len(stack) == 1 {
				end := int(dec.InputOffset()) - len("</"+value2.Name.Local+">")
				if start <= 0 {
					start = 0
				}
				if end < start {
					end = start
				}
				return root, data[start:end], nil
			}
			if len(stack) > 0 {
				stack = stack[:len(stack)-1]
			}
		}
	}
}

// Encode 将根元素与内部 XML 包装为 MANSCDP 报文。
func Encode(root string, inner []byte) ([]byte, error) {
	root = strings.TrimSpace(root)
	if root == "" {
		return nil, errors.New("manscdp: empty root element")
	}
	var builder strings.Builder
	builder.WriteString("<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<")
	builder.WriteString(root)
	builder.WriteString(">")
	builder.Write(inner)
	builder.WriteString("</")
	builder.WriteString(root)
	builder.WriteString(">")
	return []byte(builder.String()), nil
}

// EncodeAlarmNotify 编码告警通知。
func EncodeAlarmNotify(deviceID, alarmType string) []byte {
	inner := "<DeviceID>" + escape(deviceID) + "</DeviceID><AlarmType>" + escape(alarmType) + "</AlarmType>"
	value, _ := Encode("Notify", []byte(inner))
	return value
}

// EncodePositionNotify 编码设备位置通知。
func EncodePositionNotify(deviceID string, lng, lat, zoom float64) []byte {
	inner := "<DeviceID>" + escape(deviceID) + "</DeviceID><Longitude>" + strconv.FormatFloat(lng, 'f', 6, 64) +
		"</Longitude><Latitude>" + strconv.FormatFloat(lat, 'f', 6, 64) + "</Latitude><Zoom>" +
		strconv.FormatFloat(zoom, 'f', 2, 64) + "</Zoom>"
	value, _ := Encode("Notify", []byte(inner))
	return value
}

// ParseAlarmNotify 解析告警通知中的设备与告警类型。
func ParseAlarmNotify(body []byte) (deviceID, alarmType string) {
	leaves := parseNotifyLeaves(string(body))
	return leaves["DeviceID"], leaves["AlarmType"]
}

// ParsePTZPosition 解析 PTZ 位置报文，返回经度、纬度、缩放倍数。
func ParsePTZPosition(body string) (lng, lat, zoom float64, err error) {
	leaves := parseNotifyLeaves(body)
	parse := func(keys ...string) (float64, bool) {
		for _, value := range keys {
			if raw, ok := leaves[value]; ok {
				if number, number2 := strconv.ParseFloat(strings.TrimSpace(raw), 64); number2 == nil {
					return number, true
				}
			}
		}
		return 0, false
	}
	lng, ok1 := parse("Longitude", "longitude", "Lng", "lng")
	lat, ok2 := parse("Latitude", "latitude", "Lat", "lat")
	if !ok1 || !ok2 {
		// 兼容逗号分隔 "lng,lat[,zoom]"
		parts := strings.Split(strings.TrimSpace(body), ",")
		if len(parts) >= 2 {
			number3, e1 := strconv.ParseFloat(strings.TrimSpace(parts[0]), 64)
			number4, e2 := strconv.ParseFloat(strings.TrimSpace(parts[1]), 64)
			if e1 == nil && e2 == nil {
				lng, lat = number3, number4
				ok1, ok2 = true, true
			}
		}
	}
	if !ok1 || !ok2 {
		return 0, 0, 0, errors.New("manscdp: invalid PTZ position")
	}
	zoom, _ = parse("Zoom", "zoom")
	return lng, lat, zoom, nil
}

// ParsePositionNotify 解析位置通知，返回设备与坐标文本。
func ParsePositionNotify(body []byte) (deviceID string, lng, lat float64, err error) {
	leaves := parseNotifyLeaves(string(body))
	deviceID = leaves["DeviceID"]
	lng, lat, _, err = ParsePTZPosition(string(body))
	if deviceID == "" && err == nil {
		return "", 0, 0, errors.New("manscdp: missing DeviceID")
	}
	return deviceID, lng, lat, err
}

// firstRawValue 查找首个匹配标签的原始文本值。
func firstRawValue(body string, tags ...string) string {
	for _, tag := range tags {
		open := "<" + tag + ">"
		i := strings.Index(body, open)
		if i < 0 {
			continue
		}
		rest := body[i+len(open):]
		if value := strings.Index(rest, "</"+tag+">"); value >= 0 {
			if text := strings.TrimSpace(rest[:value]); text != "" {
				return text
			}
		}
	}
	return ""
}

// parseNotifyLeaves 提取 XML 中所有叶子元素（无子元素）的 name→text 映射。
func parseNotifyLeaves(body string) map[string]string {
	out := map[string]string{}
	dec := xml.NewDecoder(strings.NewReader(strings.TrimSpace(body)))
	var stack []string
	var text strings.Builder
	for {
		tok, err := dec.Token()
		if err != nil {
			break
		}
		switch value := tok.(type) {
		case xml.StartElement:
			if len(stack) > 0 && text.Len() > 0 {
				out[stack[len(stack)-1]] = strings.TrimSpace(text.String())
				text.Reset()
			}
			stack = append(stack, value.Name.Local)
		case xml.CharData:
			text.Write(value)
		case xml.EndElement:
			if len(stack) > 0 {
				if text.Len() > 0 {
					if _, exists := out[stack[len(stack)-1]]; !exists {
						out[stack[len(stack)-1]] = strings.TrimSpace(text.String())
					}
					text.Reset()
				}
				stack = stack[:len(stack)-1]
			}
		}
	}
	return out
}

func escape(text string) string {
	var builder strings.Builder
	_ = xml.EscapeText(&builder, []byte(text))
	return builder.String()
}
