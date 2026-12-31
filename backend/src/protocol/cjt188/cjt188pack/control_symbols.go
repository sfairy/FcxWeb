package cjt188pack

// getLen 返回 CJT188 帧长度。
func (control *Control) getLen() int {
	return 1 + cjt188AddrLen + 1 + 1 + 1 + 1
}
