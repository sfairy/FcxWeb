package protocol

// Decode 解析 QN=9014 报文。
func (m *HJ212_9014) Decode(buf []byte) (int, error) {
	var msg Message
	n, err := msg.Decode(buf)
	if err != nil {
		return 0, err
	}
	*m = HJ212_9014{CPayload: *parseCP(msg.Data)}
	for _, it := range m.Items {
		m.Rtdata = append(m.Rtdata, parseRtdatum(it))
	}
	return n, nil
}

// Encode 编码 QN=9014 报文。
func (m *HJ212_9014) Encode() []byte {
	msg := &Message{Data: JoinFields(m.PayloadFields())}
	msg.Header = Header{QN: "9014", Raw: JoinFields([]HJ212Field{
		{Key: "QN", Value: "9014"},
		{Key: "PW", Value: m.PW},
		{Key: "MN", Value: m.MN},
		{Key: "Flag", Value: m.Flag},
	})}
	return msg.Encode()
}
