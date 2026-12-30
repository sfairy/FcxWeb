package protocol

// Decode 解析 QN=2031 报文。
func (m *HJ212_2031) Decode(buf []byte) (int, error) {
	var msg Message
	n, err := msg.Decode(buf)
	if err != nil {
		return 0, err
	}
	*m = HJ212_2031{CPayload: *parseCP(msg.Data)}
	return n, nil
}

// Encode 编码 QN=2031 报文。
func (m *HJ212_2031) Encode() []byte {
	msg := &Message{Data: JoinFields(m.PayloadFields())}
	msg.Header = Header{QN: "2031", Raw: JoinFields([]HJ212Field{
		{Key: "QN", Value: "2031"},
		{Key: "PW", Value: m.PW},
		{Key: "MN", Value: m.MN},
		{Key: "Flag", Value: m.Flag},
	})}
	return msg.Encode()
}
