// Package common —— 实时数据发布、订阅与读取唤醒。
package common

import (
	"sync"
	"sync/atomic"
	"time"
)

// PublishRealData 把自 sinceVersion 以来的变更点交给订阅者（无订阅者时空转）
func PublishRealData(sinceVersion int64) int {
	changed := RealDataForDelivery(sinceVersion)
	count := len(changed)
	if count > 0 {
		notifyRealDataSubscribers(changed)
	}
	return count
}

// PublishVersionedRealData 以版本化方式提交并广播：先自增版本再通知，
// 保证订阅端看到的数据与版本号一致。
func PublishVersionedRealData() int64 {
	realValue := nextRealDataVersion()
	notifyRealDataSubscribers(RealDataForDelivery(0))
	return realValue
}

// CommitVersionedRealData 提交一轮批量写：刷新版本并唤醒读取等待者
func CommitVersionedRealData() {
	atomic.AddInt64(&busVersion, 0)
	WakeRealDataRead()
}

// ---------------- 订阅 ----------------

type realDataSubscriber struct {
	ch             chan map[string]PointValue
	subscriberName string
	filter         map[string]bool
}

var (
	subMu       sync.RWMutex
	subscribers = make(map[*realDataSubscriber]struct{})
)

// SubscribeRealData 注册实时点订阅者，返回取消订阅函数。
// filter 为空表示订阅全部点。
func SubscribeRealData(itemName string, filter []string) (func(), <-chan map[string]PointValue) {
	currentRealDataSubscriber := &realDataSubscriber{ch: make(chan map[string]PointValue, 8), subscriberName: itemName}
	currentRealDataSubscriber.filter = make(map[string]bool, len(filter))
	for _, realValue := range filter {
		currentRealDataSubscriber.filter[realValue] = true
	}
	subMu.Lock()
	subscribers[currentRealDataSubscriber] = struct{}{}
	subMu.Unlock()
	cancel := func() {
		subMu.Lock()
		if _, ok := subscribers[currentRealDataSubscriber]; ok {
			delete(subscribers, currentRealDataSubscriber)
			close(currentRealDataSubscriber.ch)
		}
		subMu.Unlock()
	}
	return cancel, currentRealDataSubscriber.ch
}

// notifyRealDataSubscribers 向订阅者投递变更点（通道满时丢弃最旧，避免背压阻塞采集）
func notifyRealDataSubscribers(changed map[string]PointValue) {
	subMu.RLock()
	defer subMu.RUnlock()
	for subscribersKey := range subscribers {
		payload := changed
		if len(subscribersKey.filter) > 0 {
			payload = make(map[string]PointValue, len(subscribersKey.filter))
			for currentSubscribersKey, subscribersValue := range changed {
				if subscribersKey.filter[currentSubscribersKey] || subscribersKey.filter[subscribersValue.Device] {
					payload[currentSubscribersKey] = subscribersValue
				}
			}
			if len(payload) == 0 {
				continue
			}
		}
		select {
		case <-subscribersKey.ch:
		default:
		}
		select {
		case subscribersKey.ch <- payload:
		default:
		}
	}
}

// ---------------- 读取唤醒 ----------------

var readWake = make(chan struct{}, 1)

// realDataWakeChannel 返回读取唤醒通道
func realDataWakeChannel() chan struct{} {
	return readWake
}

// WakeRealDataRead 唤醒等待读取的采集协程
func WakeRealDataRead() {
	select {
	case readWake <- struct{}{}:
	default:
	}
}

// RealDataReadWake 消费一次唤醒信号（无信号时立即返回 false）
func RealDataReadWake() bool {
	select {
	case <-readWake:
		return true
	default:
		return false
	}
}

// WaitRealDataRead 阻塞等待读唤醒或超时
func WaitRealDataRead(timeout time.Duration) bool {
	timer := time.NewTimer(timeout)
	defer timer.Stop()
	select {
	case <-readWake:
		return true
	case <-timer.C:
		return false
	}
}

// readPointsQueue 待读点队列（采集调度器投递，采集协程消费）
var (
	readPointsMu    sync.Mutex
	readPointsQueue = make([]string, 0, 256)
)

// PushRealDataReadPoint 投递一个待读点（重复投递去重）
func PushRealDataReadPoint(pointKey string) {
	readPointsMu.Lock()
	defer readPointsMu.Unlock()
	for _, pointValue := range readPointsQueue {
		if pointValue == pointKey {
			return
		}
	}
	readPointsQueue = append(readPointsQueue, pointKey)
}

// takeRealDataReadPoint 取出并清空一个待读点
func takeRealDataReadPoint() (string, bool) {
	readPointsMu.Lock()
	defer readPointsMu.Unlock()
	if len(readPointsQueue) == 0 {
		return "", false
	}
	pointItem := readPointsQueue[0]
	readPointsQueue[0] = ""
	readPointsQueue = readPointsQueue[1:]
	return pointItem, true
}

// takeRealDataReadPoints 取出全部待读点并清空队列
func takeRealDataReadPoints() []string {
	readPointsMu.Lock()
	defer readPointsMu.Unlock()
	if len(readPointsQueue) == 0 {
		return nil
	}
	out := readPointsQueue
	readPointsQueue = make([]string, 0, 256)
	return out
}

// RequestRealDataPoint 请求一个待读点（返回点键；当前无待读队列时返回空串）
func RequestRealDataPoint() string {
	if pointKey, ok := takeRealDataReadPoint(); ok {
		return pointKey
	}
	return ""
}

// SeedRealDataIfUnobserved 的批量版本：按 (设备,点,值) 播种
// TakeRealDataReadPoints 取出全部待读点并清空队列。
func TakeRealDataReadPoints() []string {
	return takeRealDataReadPoints()
}
