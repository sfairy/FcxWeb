package protocol

// Decode 解析 QN=2031 报文。
func (hJ212_2031 *HJ212_2031) Decode(buf []byte) (int, error) {
	var msg Message
	value, err := msg.Decode(buf)
	if err != nil {
		return 0, err
	}
	*hJ212_2031 = HJ212_2031{CPayload: *parseCP(msg.Data)}
	return value, nil
}

// Encode 编码 QN=2031 报文。
func (hJ212_2031 *HJ212_2031) Encode() []byte {
	msg := &Message{Data: JoinFields(hJ212_2031.PayloadFields())}
	msg.Header = Header{QN: "2031", Raw: JoinFields([]HJ212Field{
		{Key: "QN", Value: "2031"},
		{Key: "PW", Value: hJ212_2031.PW},
		{Key: "MN", Value: hJ212_2031.MN},
		{Key: "Flag", Value: hJ212_2031.Flag},
	})}
	return msg.Encode()
}
