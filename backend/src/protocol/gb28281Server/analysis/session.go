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

	model   ModelSpec
	runners []Runner
	notify  func(active bool)

	cancel   context.CancelFunc
	done     chan struct{}
	started  bool
	onceStop sync.Once
}

// newSession 创建会话；runnerIdx 为选中的执行器下标。
func newSession(key string, model ModelSpec, channel string, runners []Runner, notify func(active bool)) *session {
	idx := 0
	if len(runners) > 0 {
		idx = hashIndex(model.ID+channel, len(runners))
	}
	return &session{
		key: key,
		spec: sessionSpec{
			key:      key,
			modelID:  model.ID,
			channel:  channel,
			engine:   model.Engine,
			interval: model.Interval,
			runner:   idx,
		},
		model:   model,
		runners: runners,
		notify:  notify,
		done:    make(chan struct{}),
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
		close(s.done)
	})
}

func (s *session) run(ctx context.Context) {
	defer func() {
		if r := recover(); r != nil {
			s.logWarning(fmt.Sprintf("session %s panic: %v", s.key, r))
		}
		if s.notify != nil {
			s.notify(false)
		}
		if s.cancel != nil {
			s.cancel()
		}
	}()
	if s.notify != nil {
		s.notify(true)
	}
	if len(s.runners) == 0 {
		<-ctx.Done()
		return
	}
	idx := s.spec.runner
	if idx < 0 || idx >= len(s.runners) || s.runners[idx] == nil {
		idx = 0
	}
	spec := s.model
	if s.spec.channel != "" {
		spec.ChannelIDs = []string{s.spec.channel}
	}
	s.consume(ctx, s.runners[idx], spec)
}

// consume 驱动真实分析执行器，直到上下文取消或执行器返回。
func (s *session) consume(ctx context.Context, runner Runner, spec ModelSpec) {
	if runner == nil {
		<-ctx.Done()
		return
	}
	errCh := make(chan error, 1)
	go func() {
		defer func() {
			if r := recover(); r != nil {
				s.logWarning(fmt.Sprintf("session %s runner panic: %v", s.key, r))
			}
			close(errCh)
		}()
		if err := runner.Run(ctx, spec); err != nil {
			s.logWarning(fmt.Sprintf("session %s runner exit: %v", s.key, err))
		}
	}()
	for {
		select {
		case <-ctx.Done():
			s.sleep(defaultSessionDepth)
			return
		case <-s.done:
			return
		case _, ok := <-errCh:
			if !ok {
				return
			}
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
