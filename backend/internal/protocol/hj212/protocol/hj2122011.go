package protocol

// Decode 解析 QN=2011 报文。
func (hJ212_2011 *HJ212_2011) Decode(payloadBytes []byte) (int, error) {
	var alarmMessage Message
	rawFieldValue, err := alarmMessage.Decode(payloadBytes)
	if err != nil {
		return 0, err
	}
	hJ212_2011.Version = alarmMessage.Data
	return rawFieldValue, nil
}

// Encode 编码 QN=2011 报文。
func (hJ212_2011 *HJ212_2011) Encode() []byte {
	alarmMessage := &Message{Data: hJ212_2011.Version}
	alarmMessage.Header = Header{QN: "2011", Raw: JoinFields([]HJ212Field{
		{Key: "QN", Value: "2011"},
		{Key: "PW", Value: hJ212_2011.PW},
		{Key: "MN", Value: hJ212_2011.MN},
		{Key: "Flag", Value: hJ212_2011.Flag},
	})}
	return alarmMessage.Encode()
}
