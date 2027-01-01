// Package manscdp —— ISMServer 逆向还原（Xml.go）。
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
func Decode(payloadBuffer []byte) (string, []byte, error) {
	return DecodeEnvelope(payloadBuffer)
}

// DecodeEnvelope 解析 XML 信封，返回根元素本地名与内部原始 XML 片段。
func DecodeEnvelope(payloadBuffer []byte) (root string, inner []byte, err error) {
	payloadBuffer = []byte(strings.TrimSpace(string(payloadBuffer)))
	if len(payloadBuffer) == 0 {
		return "", nil, errors.New("manscdp: empty xml")
	}
	dec := xml.NewDecoder(strings.NewReader(string(payloadBuffer)))
	var stack []string
	start := -1
	for {
		off := int(dec.InputOffset())
		tok, envelopeValue := dec.Token()
		if envelopeValue != nil {
			if root != "" && start >= 0 {
				return root, payloadBuffer[start:off], nil
			}
			return "", nil, envelopeValue
		}
		switch currentEnvelopeValue := tok.(type) {
		case xml.StartElement:
			stack = append(stack, currentEnvelopeValue.Name.Local)
			if len(stack) == 1 {
				root = currentEnvelopeValue.Name.Local
				dec := xml.NewDecoder(strings.NewReader(string(payloadBuffer)))
				dec.Token()
				start = int(dec.InputOffset())
			}
		case xml.EndElement:
			if len(stack) == 1 {
				end := int(dec.InputOffset()) - len("</"+currentEnvelopeValue.Name.Local+">")
				if start <= 0 {
					start = 0
				}
				if end < start {
					end = start
				}
				return root, payloadBuffer[start:end], nil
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
	notifyValue, _ := Encode("Notify", []byte(inner))
	return notifyValue
}

// EncodePositionNotify 编码设备位置通知。
func EncodePositionNotify(deviceID string, lng, lat, zoom float64) []byte {
	inner := "<DeviceID>" + escape(deviceID) + "</DeviceID><Longitude>" + strconv.FormatFloat(lng, 'f', 6, 64) +
		"</Longitude><Latitude>" + strconv.FormatFloat(lat, 'f', 6, 64) + "</Latitude><Zoom>" +
		strconv.FormatFloat(zoom, 'f', 2, 64) + "</Zoom>"
	notifyValue, _ := Encode("Notify", []byte(inner))
	return notifyValue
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
		for _, positionValue := range keys {
			if raw, ok := leaves[positionValue]; ok {
				if number, currentNumber := strconv.ParseFloat(strings.TrimSpace(raw), 64); currentNumber == nil {
					return number, true
				}
			}
		}
		return 0, false
	}
	lng, parseSucceeded := parse("Longitude", "longitude", "Lng", "lng")
	lat, currentParseSucceeded := parse("Latitude", "latitude", "Lat", "lat")
	if !parseSucceeded || !currentParseSucceeded {
		// 兼容逗号分隔 "lng,lat[,zoom]"
		parts := strings.Split(strings.TrimSpace(body), ",")
		if len(parts) >= 2 {
			previousNumber, elementItem := strconv.ParseFloat(strings.TrimSpace(parts[0]), 64)
			nextNumber, currentElementItem := strconv.ParseFloat(strings.TrimSpace(parts[1]), 64)
			if elementItem == nil && currentElementItem == nil {
				lng, lat = previousNumber, nextNumber
				parseSucceeded, currentParseSucceeded = true, true
			}
		}
	}
	if !parseSucceeded || !currentParseSucceeded {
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
		if numberValue := strings.Index(rest, "</"+tag+">"); numberValue >= 0 {
			if text := strings.TrimSpace(rest[:numberValue]); text != "" {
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
		switch leavesValue := tok.(type) {
		case xml.StartElement:
			if len(stack) > 0 && text.Len() > 0 {
				out[stack[len(stack)-1]] = strings.TrimSpace(text.String())
				text.Reset()
			}
			stack = append(stack, leavesValue.Name.Local)
		case xml.CharData:
			text.Write(leavesValue)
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
