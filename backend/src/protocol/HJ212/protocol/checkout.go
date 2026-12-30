// Package protocol —— ISMServer 逆向还原（checkout.go）。
package protocol

// CRCCheckout 计算 HJ212 校验码：逐字节累加后对 65536 取模。
func CRCCheckout(payload []byte) uint16 {
	var sum uint32
	for _, value := range payload {
		sum += uint32(value)
	}
	return uint16(sum & 0xFFFF)
}
