package sl651

import (
	"bytes"
	"strconv"
	"strings"
	"time"
)

// parseSL651ASCIIBody 解析 ASCII 正文：剔除标识位与校验和后按十六进制解码。
func parseSL651ASCIIBody(body []byte) ([]byte, error) {
	raw := bytes.Trim(body, "\x7e")
	if len(raw) == 0 {
		return nil, errSL651Frame
	}
	// 末字节为链路校验和，剔除后解码
	return decodeSL651ASCIIFrame(raw[:len(raw)-1]), nil
}

// parseSL651Body 解析正文：识别十六进制/ASCII 数字两种形态。
func parseSL651Body(body []byte) ([]byte, error) {
	if len(body) >= 2 && isHex4(string(body[:2])) {
		return parseSL651HexBody(body), nil
	}
	return append([]byte(nil), body...), nil
}

// parseSL651HexBody 把十六进制 ASCII 串解码为字节。
func parseSL651HexBody(body []byte) []byte {
	hexs := strings.ToUpper(strings.TrimSpace(string(body)))
	if len(hexs)%2 != 0 {
		hexs += "0"
	}
	out := make([]byte, len(hexs)/2)
	for i := range out {
		number, _ := strconv.ParseUint(hexs[2*i:2*i+2], 16, 8)
		out[i] = byte(number)
	}
	return out
}

// sl651BCDTime 解析 6 字节 BCD 时间（yy-mm-dd-hh-mm-ss）。
func sl651BCDTime(body []byte) time.Time {
	if len(body) < 6 {
		return time.Time{}
	}
	year, _ := mustBCD(body[0])
	month, _ := mustBCD(body[1])
	day, _ := mustBCD(body[2])
	hour, _ := mustBCD(body[3])
	min, _ := mustBCD(body[4])
	sec, _ := mustBCD(body[5])
	return time.Date(2000+year, time.Month(month), day, hour, min, sec, 0, time.Local)
}

// sl651BCDValue 解析 4 字节 BCD 数值。
func sl651BCDValue(body []byte) (float64, bool) {
	if len(body) < 4 {
		return 0, false
	}
	var digits strings.Builder
	for _, bcdValue := range body[:4] {
		hi, lo := bcdDigits(bcdValue)
		if hi > 9 || lo > 9 {
			return 0, false
		}
		digits.WriteByte(byte('0' + hi))
		digits.WriteByte(byte('0' + lo))
	}
	number, err := strconv.ParseFloat(digits.String(), 64)
	return number, err == nil
}

// SL651ReportTimeBCD 将时间编码为 SL651 6 字节 BCD 时间（yy-MM-dd-HH-mm-ss）。
func SL651ReportTimeBCD(timestamp time.Time) []byte {
	encode := func(count int) byte {
		return byte((count/10)%10)<<4 | byte(count%10)
	}
	return []byte{
		encode(timestamp.Year() % 100),
		encode(int(timestamp.Month())),
		encode(timestamp.Day()),
		encode(timestamp.Hour()),
		encode(timestamp.Minute()),
		encode(timestamp.Second()),
	}
}
