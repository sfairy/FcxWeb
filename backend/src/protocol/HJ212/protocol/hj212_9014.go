package protocol

// Decode 解析 QN=9014 报文。
func (hJ212_9014 *HJ212_9014) Decode(buf []byte) (int, error) {
	var msg Message
	value, err := msg.Decode(buf)
	if err != nil {
		return 0, err
	}
	*hJ212_9014 = HJ212_9014{CPayload: *parseCP(msg.Data)}
	for _, it := range hJ212_9014.Items {
		hJ212_9014.Rtdata = append(hJ212_9014.Rtdata, parseRtdatum(it))
	}
	return value, nil
}

// Encode 编码 QN=9014 报文。
func (hJ212_9014 *HJ212_9014) Encode() []byte {
	msg := &Message{Data: JoinFields(hJ212_9014.PayloadFields())}
	msg.Header = Header{QN: "9014", Raw: JoinFields([]HJ212Field{
		{Key: "QN", Value: "9014"},
		{Key: "PW", Value: hJ212_9014.PW},
		{Key: "MN", Value: hJ212_9014.MN},
		{Key: "Flag", Value: hJ212_9014.Flag},
	})}
	return msg.Encode()
}
