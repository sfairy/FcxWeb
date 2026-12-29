// Package subscribe —— ISMServer 逆向还原（notify.go）。
//
// 订阅有效期管理：从 SUBSCRIBE/NOTIFY 的 Expires / Subscription-State 头推导
// 到期时间与刷新时刻，供上层驱动刷新订阅。
package subscribe

import (
	"strconv"
	"strings"
	"time"
)

// Subscription 表示一条已建立的订阅（SUBSCRIBE dialog）的有效期状态。
type Subscription struct {
	SubscriptionState string
	SubscriptionID    string
	Expires           int
	ActiveAt          time.Time
	Event             string
	DeviceID          string
}

// IsTerminated 判断订阅是否已终止（Subscription-State: terminated）。
func (s *Subscription) IsTerminated() bool {
	return s != nil && strings.EqualFold(s.SubscriptionState, "terminated")
}

// Deadline 返回订阅到期时刻。
func (s *Subscription) Deadline() time.Time {
	if s == nil {
		return time.Time{}
	}
	return s.ActiveAt.Add(time.Duration(s.Expires) * time.Second)
}

// RefreshAt 返回建议刷新时刻（到期前 refreshMarginSeconds 秒）。
func (s *Subscription) RefreshAt() time.Time {
	return s.Deadline().Add(-refreshMarginSeconds * time.Second)
}

// NewSubscription 依据报文头建立订阅状态。
func NewSubscription(headers [][2]string, deviceID, event string) *Subscription {
	s := &Subscription{
		SubscriptionID: headerValue(headers, "Subscription-State"),
		Event:          event,
		DeviceID:       deviceID,
		ActiveAt:       time.Now(),
		Expires:        defaultSubscriptionInterval,
	}
	state := headerValue(headers, "Subscription-State")
	if i := strings.Index(state, ";expires="); i >= 0 {
		if n, err := strconv.Atoi(strings.TrimSpace(state[i+len(";expires="):])); err == nil {
			s.Expires = n
		}
	} else if n, err := strconv.Atoi(strings.TrimSpace(headerValue(headers, "Expires"))); err == nil {
		s.Expires = n
	}
	if s.SubscriptionID == "" {
		s.SubscriptionID = headerValue(headers, "Event")
	}
	if i := strings.Index(s.SubscriptionID, ";"); i >= 0 {
		s.SubscriptionID = s.SubscriptionID[:i]
	}
	return s
}

// headerValue 取第一个匹配头域值（大小写不敏感）。
func headerValue(headers [][2]string, name string) string {
	for _, h := range headers {
		if strings.EqualFold(h[0], name) {
			return h[1]
		}
	}
	return ""
}
