package protocol

// Decode 解析 QN=2061 报文。
func (hJ212_2061 *HJ212_2061) Decode(payloadBuffer []byte) (int, error) {
	var alarmMessage Message
	valueItem, err := alarmMessage.Decode(payloadBuffer)
	if err != nil {
		return 0, err
	}
	*hJ212_2061 = HJ212_2061{CPayload: *parseCP(alarmMessage.Data)}
	for _, it := range hJ212_2061.Items {
		hJ212_2061.Rtdata = append(hJ212_2061.Rtdata, parseRtdatum(it))
	}
	return valueItem, nil
}

// Encode 编码 QN=2061 报文。
func (hJ212_2061 *HJ212_2061) Encode() []byte {
	alarmMessage := &Message{Data: JoinFields(hJ212_2061.PayloadFields())}
	alarmMessage.Header = Header{QN: "2061", Raw: JoinFields([]HJ212Field{
		{Key: "QN", Value: "2061"},
		{Key: "PW", Value: hJ212_2061.PW},
		{Key: "MN", Value: hJ212_2061.MN},
		{Key: "Flag", Value: hJ212_2061.Flag},
	})}
	return alarmMessage.Encode()
}
