package packet

// SendPSdata 将 PS 复用流数据推入 RTP 发送队列。
func (rtpTransfer *RtpTransfer) SendPSdata(payloadBuffer []byte) error {
	return rtpTransfer.pushPayload(payloadBuffer, false)
}
