// Package analysis —— ISMServer 逆向还原（session.go）。
package analysis

import (
	"context"
	"fmt"
	"os"
	"sync"
	"time"
)

// sessionSpec 会话规格快照，用于判断配置是否变化。
type sessionSpec struct {
	key      string
	modelID  string
	channel  string
	engine   string
	interval int
	runner   int
}

// session 单路 (模型, 通道) 分析会话。
type session struct {
	key  string
	spec sessionSpec

	cancel   context.CancelFunc
	done     chan struct{}
	started  bool
	onceStop sync.Once
}

// newSession 创建会话；runnerIdx 为选中的执行器下标。
func newSession(key string, model ModelSpec, runners []Runner) *session {
	idx := 0
	if len(runners) > 0 {
		idx = hashIndex(model.ID, len(runners))
	}
	return &session{
		key: key,
		spec: sessionSpec{
			key:      key,
			modelID:  model.ID,
			channel:  firstChannel(model.ChannelIDs),
			engine:   model.Engine,
			interval: model.Interval,
			runner:   idx,
		},
		done: make(chan struct{}),
	}
}

// sameSessionSpec 判断规格是否一致（一致则无需重建会话）。
func sameSessionSpec(a, b sessionSpec) bool {
	return a.key == b.key && a.modelID == b.modelID && a.channel == b.channel &&
		a.engine == b.engine && a.interval == b.interval && a.runner == b.runner
}

// start 启动会话后台协程。
func (s *session) start() {
	if s.started {
		return
	}
	s.started = true
	ctx, cancel := context.WithCancel(context.Background())
	s.cancel = cancel
	go s.run(ctx)
}

// stop 停止会话并等待退出。
func (s *session) stop() {
	s.onceStop.Do(func() {
		if s.cancel != nil {
			s.cancel()
		}
		s.sleep(defaultSessionDepth)
		close(s.done)
	})
}

func (s *session) run(ctx context.Context) {
	defer func() {
		if r := recover(); r != nil {
			s.logWarning(fmt.Sprintf("session %s panic: %v", s.key, r))
		}
		if s.cancel != nil {
			s.cancel()
		}
	}()
	s.consume(ctx)
}

// consume 消费循环：按间隔抽帧送入执行器，退出时通知管理器。
func (s *session) consume(ctx context.Context) {
	interval := time.Duration(s.spec.interval) * time.Millisecond
	if interval <= 0 {
		interval = time.Second
	}
	ticker := time.NewTicker(interval)
	defer ticker.Stop()
	for {
		select {
		case <-ctx.Done():
			return
		case <-ticker.C:
			s.logInfo(fmt.Sprintf("session %s tick engine=%s", s.key, s.spec.engine))
		}
	}
}

func (s *session) sleep(d time.Duration) {
	if d <= 0 {
		return
	}
	select {
	case <-time.After(d):
	case <-s.done:
	}
}

func (s *session) logInfo(msg string) {
	if msg == "" {
		return
	}
	fmt.Fprintln(os.Stdout, msg)
}

func (s *session) logWarning(msg string) {
	if msg == "" {
		return
	}
	fmt.Fprintln(os.Stderr, msg)
}

func firstChannel(ids []string) string {
	for _, id := range ids {
		if id != "" {
			return id
		}
	}
	return ""
}

func hashIndex(s string, n int) int {
	if n <= 0 {
		return 0
	}
	var h uint32 = 2166136261
	for i := 0; i < len(s); i++ {
		h ^= uint32(s[i])
		h *= 16777619
	}
	return int(h % uint32(n))
}
