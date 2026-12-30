package protocol

// Decode 解析 QN=2051 报文。
func (hJ212_2051 *HJ212_2051) Decode(buf []byte) (int, error) {
	var msg Message
	value, err := msg.Decode(buf)
	if err != nil {
		return 0, err
	}
	*hJ212_2051 = HJ212_2051{CPayload: *parseCP(msg.Data)}
	for _, it := range hJ212_2051.Items {
		hJ212_2051.Rtdata = append(hJ212_2051.Rtdata, parseRtdatum(it))
	}
	return value, nil
}

// Encode 编码 QN=2051 报文。
func (hJ212_2051 *HJ212_2051) Encode() []byte {
	msg := &Message{Data: JoinFields(hJ212_2051.PayloadFields())}
	msg.Header = Header{QN: "2051", Raw: JoinFields([]HJ212Field{
		{Key: "QN", Value: "2051"},
		{Key: "PW", Value: hJ212_2051.PW},
		{Key: "MN", Value: hJ212_2051.MN},
		{Key: "Flag", Value: hJ212_2051.Flag},
	})}
	return msg.Encode()
}
