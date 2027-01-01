// Package iec104 —— 上游 yobol/go-iec104 与 wendy512/iec104 接入。
package iec104

import (
	"fmt"
	"time"

	wclient "github.com/wendy512/iec104/client"
	yiec "github.com/yobol/go-iec104"
)

// validateUpstreamIEC104Frame 使用 yobol/go-iec104 解析 APDU 控制域与 ASDU 结构，
// 作为本地解码前的上游契约校验。
func validateUpstreamIEC104Frame(body []byte) error {
	var apdu yiec.APDU
	if err := apdu.Parse(body); err != nil {
		return fmt.Errorf("iec104: upstream parse: %w", err)
	}
	return nil
}

// upstreamWendy104Defaults 读取 wendy512/iec104 默认规约参数（k/w/t3）。
func upstreamWendy104Defaults() (count, currentCount uint16, idle time.Duration) {
	defaultsValue := wclient.NewSettings()
	if defaultsValue == nil || defaultsValue.Cfg104 == nil {
		return defaultK, defaultW, defaultTestInterval
	}
	return defaultsValue.Cfg104.SendUnAckLimitK, defaultsValue.Cfg104.RecvUnAckLimitW, defaultsValue.Cfg104.IdleTimeout3
}
