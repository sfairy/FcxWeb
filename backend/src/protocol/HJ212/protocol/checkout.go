// Package protocol —— ISMServer 逆向还原（checkout.go）。
package protocol

// CRCCheckout 计算 HJ212 校验码：逐字节累加后对 65536 取模。
func CRCCheckout(b []byte) uint16 {
	var sum uint32
	for _, c := range b {
		sum += uint32(c)
	}
	return uint16(sum & 0xFFFF)
}
