package protocol

// Decode 解析 QN=2061 报文。
func (m *HJ212_2061) Decode(buf []byte) (int, error) {
	var msg Message
	n, err := msg.Decode(buf)
	if err != nil {
		return 0, err
	}
	*m = HJ212_2061{CPayload: *parseCP(msg.Data)}
	for _, it := range m.Items {
		m.Rtdata = append(m.Rtdata, parseRtdatum(it))
	}
	return n, nil
}

// Encode 编码 QN=2061 报文。
func (m *HJ212_2061) Encode() []byte {
	msg := &Message{Data: JoinFields(m.PayloadFields())}
	msg.Header = Header{QN: "2061", Raw: JoinFields([]HJ212Field{
		{Key: "QN", Value: "2061"},
		{Key: "PW", Value: m.PW},
		{Key: "MN", Value: m.MN},
		{Key: "Flag", Value: m.Flag},
	})}
	return msg.Encode()
}
