// Package common —— 控制通知发布/订阅。
//
// 逆向还原依据：legacy/analysis/symbols.json 的 PublishControlNotice / SubscribeControlNotice
// （含 func1 闭包符号，表明发布经通道异步投递）。
//
// 语义：控制指令通知（下发写值、配方下发、冗余切换）经主题通道广播；
// 订阅者按主题接收，通道满时丢弃（控制通知允许丢失，采集侧有重试）。
package common

import (
	"sync"
	"time"
)

// ControlNotice 控制通知消息
type ControlNotice struct {
	Topic     string    // 主题（如 "write_value" / "recipe" / "redundancy"）
	Payload   string    // 负载（JSON）
	Source    string    // 来源节点（冗余场景）
	Timestamp time.Time // 发布时间
}

const controlNoticeQueueCap = 64

var (
	noticeMu      sync.RWMutex
	noticeSubs    = make(map[string][]chan ControlNotice)
	noticeHistory = make([]ControlNotice, 0, 32)
	noticeStart   time.Time
)

func init() {
	noticeStart = time.Now()
}

// PublishControlNotice 发布控制通知：异步投递给全部订阅者（满则丢最旧）
func PublishControlNotice(topic, payload, source string) {
	controlNotice := ControlNotice{Topic: topic, Payload: payload, Source: source, Timestamp: time.Now()}
	noticeMu.Lock()
	noticeHistory = append(noticeHistory, controlNotice)
	if len(noticeHistory) > 32 {
		noticeHistory = noticeHistory[1:]
	}
	subs := append([]chan ControlNotice(nil), noticeSubs[topic]...)
	noticeMu.Unlock()
	for _, ch := range subs {
		select {
		case ch <- controlNotice:
		default:
			// 通道满：丢弃最旧一条再试
			select {
			case <-ch:
			default:
			}
			select {
			case ch <- controlNotice:
			default:
			}
		}
	}
}

// SubscribeControlNotice 订阅主题通知，返回取消订阅函数与通知通道
func SubscribeControlNotice(topic string) (func(), <-chan ControlNotice) {
	ch := make(chan ControlNotice, controlNoticeQueueCap)
	noticeMu.Lock()
	noticeSubs[topic] = append(noticeSubs[topic], ch)
	noticeMu.Unlock()
	cancel := func() {
		noticeMu.Lock()
		noticeList := noticeSubs[topic]
		out := noticeList[:0]
		for _, noticeValue := range noticeList {
			if noticeValue != ch {
				out = append(out, noticeValue)
			}
		}
		noticeSubs[topic] = out
		noticeMu.Unlock()
		close(ch)
	}
	return cancel, ch
}

// RecentControlNotices 返回最近的通知（回溯用，最多 32 条）
func RecentControlNotices() []ControlNotice {
	noticeMu.RLock()
	defer noticeMu.RUnlock()
	return append([]ControlNotice(nil), noticeHistory...)
}

// ControlNoticeUptime 返回总线运行时长（监控用）
func ControlNoticeUptime() time.Duration {
	return time.Since(noticeStart)
}
