package sip

import "net"

// probeOutbound 通过 UDP "Dial"（不发数据）探测出口地址。
func probeOutbound() string {
	c, err := net.Dial("udp", "8.8.8.8:80")
	if err != nil {
		return ""
	}
	defer c.Close()
	return localHost(c.LocalAddr().String())
}

// localHost 提取地址的 host 部分。
func localHost(addr string) string {
	h, _, err := net.SplitHostPort(addr)
	if err != nil {
		return addr
	}
	return h
}
