// Package sl651 —— SL651 串口/链路帧辅助补齐。
package sl651

// SL651SerialBytes 将应用层报文封装为串口/链路线帧（7E + 内容 + 校验 + 7E）。
func SL651SerialBytes(payload []byte) []byte {
	body := make([]byte, 0, len(payload)+2)
	body = append(body, payload...)
	body = append(body, sl651Checksum(payload))
	out := make([]byte, 0, len(body)+2)
	out = append(out, sl651LinkFlag)
	out = append(out, body...)
	out = append(out, sl651LinkFlag)
	return out
}
