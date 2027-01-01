package protocol

// Decode 解析 QN=2051 报文。
func (hJ212_2051 *HJ212_2051) Decode(payloadBytes []byte) (int, error) {
	var alarmMessage Message
	rawFieldValue, err := alarmMessage.Decode(payloadBytes)
	if err != nil {
		return 0, err
	}
	*hJ212_2051 = HJ212_2051{CPayload: *parseCP(alarmMessage.Data)}
	for _, it := range hJ212_2051.Items {
		hJ212_2051.Rtdata = append(hJ212_2051.Rtdata, parseRtdatum(it))
	}
	return rawFieldValue, nil
}

// Encode 编码 QN=2051 报文。
func (hJ212_2051 *HJ212_2051) Encode() []byte {
	alarmMessage := &Message{Data: JoinFields(hJ212_2051.PayloadFields())}
	alarmMessage.Header = Header{QN: "2051", Raw: JoinFields([]HJ212Field{
		{Key: "QN", Value: "2051"},
		{Key: "PW", Value: hJ212_2051.PW},
		{Key: "MN", Value: hJ212_2051.MN},
		{Key: "Flag", Value: hJ212_2051.Flag},
	})}
	return alarmMessage.Encode()
}
