package protocol

// Decode 解析 QN=9014 报文。
func (hJ212_9014 *HJ212_9014) Decode(payloadBytes []byte) (int, error) {
	var alarmMessage Message
	rawFieldValue, err := alarmMessage.Decode(payloadBytes)
	if err != nil {
		return 0, err
	}
	*hJ212_9014 = HJ212_9014{CPayload: *parseCP(alarmMessage.Data)}
	for _, it := range hJ212_9014.Items {
		hJ212_9014.Rtdata = append(hJ212_9014.Rtdata, parseRtdatum(it))
	}
	return rawFieldValue, nil
}

// Encode 编码 QN=9014 报文。
func (hJ212_9014 *HJ212_9014) Encode() []byte {
	alarmMessage := &Message{Data: JoinFields(hJ212_9014.PayloadFields())}
	alarmMessage.Header = Header{QN: "9014", Raw: JoinFields([]HJ212Field{
		{Key: "QN", Value: "9014"},
		{Key: "PW", Value: hJ212_9014.PW},
		{Key: "MN", Value: hJ212_9014.MN},
		{Key: "Flag", Value: hJ212_9014.Flag},
	})}
	return alarmMessage.Encode()
}
