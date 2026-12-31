package protocol

// Decode 解析 QN=2031 报文。
func (hJ212_2031 *HJ212_2031) Decode(payloadBuffer []byte) (int, error) {
	var alarmMessage Message
	valueItem, err := alarmMessage.Decode(payloadBuffer)
	if err != nil {
		return 0, err
	}
	*hJ212_2031 = HJ212_2031{CPayload: *parseCP(alarmMessage.Data)}
	return valueItem, nil
}

// Encode 编码 QN=2031 报文。
func (hJ212_2031 *HJ212_2031) Encode() []byte {
	alarmMessage := &Message{Data: JoinFields(hJ212_2031.PayloadFields())}
	alarmMessage.Header = Header{QN: "2031", Raw: JoinFields([]HJ212Field{
		{Key: "QN", Value: "2031"},
		{Key: "PW", Value: hJ212_2031.PW},
		{Key: "MN", Value: hJ212_2031.MN},
		{Key: "Flag", Value: hJ212_2031.Flag},
	})}
	return alarmMessage.Encode()
}
