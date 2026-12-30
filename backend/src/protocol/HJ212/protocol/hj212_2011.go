package protocol

// Decode 解析 QN=2011 报文。
func (m *HJ212_2011) Decode(buf []byte) (int, error) {
	var msg Message
	n, err := msg.Decode(buf)
	if err != nil {
		return 0, err
	}
	m.Version = msg.Data
	return n, nil
}

// Encode 编码 QN=2011 报文。
func (m *HJ212_2011) Encode() []byte {
	msg := &Message{Data: m.Version}
	msg.Header = Header{QN: "2011", Raw: JoinFields([]HJ212Field{
		{Key: "QN", Value: "2011"},
		{Key: "PW", Value: m.PW},
		{Key: "MN", Value: m.MN},
		{Key: "Flag", Value: m.Flag},
	})}
	return msg.Encode()
}
