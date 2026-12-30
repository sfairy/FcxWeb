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
func sameSessionSpec(sessionSpec2, sessionSpec3 sessionSpec) bool {
	return sessionSpec2.key == sessionSpec3.key && sessionSpec2.modelID == sessionSpec3.modelID && sessionSpec2.channel == sessionSpec3.channel &&
		sessionSpec2.engine == sessionSpec3.engine && sessionSpec2.interval == sessionSpec3.interval && sessionSpec2.runner == sessionSpec3.runner
}

// start 启动会话后台协程。
func (session2 *session) start() {
	if session2.started {
		return
	}
	session2.started = true
	ctx, cancel := context.WithCancel(context.Background())
	session2.cancel = cancel
	go session2.run(ctx)
}

// stop 停止会话并等待退出。
func (session2 *session) stop() {
	session2.onceStop.Do(func() {
		if session2.cancel != nil {
			session2.cancel()
		}
		close(session2.done)
	})
}

func (session2 *session) run(ctx context.Context) {
	defer func() {
		if value := recover(); value != nil {
			session2.logWarning(fmt.Sprintf("session %s panic: %v", session2.key, value))
		}
		if session2.notify != nil {
			session2.notify(false)
		}
		if session2.cancel != nil {
			session2.cancel()
		}
	}()
	if session2.notify != nil {
		session2.notify(true)
	}
	if len(session2.runners) == 0 {
		<-ctx.Done()
		return
	}
	idx := session2.spec.runner
	if idx < 0 || idx >= len(session2.runners) || session2.runners[idx] == nil {
		idx = 0
	}
	spec := session2.model
	if session2.spec.channel != "" {
		spec.ChannelIDs = []string{session2.spec.channel}
	}
	session2.consume(ctx, session2.runners[idx], spec)
}

// consume 驱动真实分析执行器，直到上下文取消或执行器返回。
func (session2 *session) consume(ctx context.Context, runner Runner, spec ModelSpec) {
	if runner == nil {
		<-ctx.Done()
		return
	}
	errCh := make(chan error, 1)
	go func() {
		defer func() {
			if value := recover(); value != nil {
				session2.logWarning(fmt.Sprintf("session %s runner panic: %v", session2.key, value))
			}
			close(errCh)
		}()
		if err := runner.Run(ctx, spec); err != nil {
			session2.logWarning(fmt.Sprintf("session %s runner exit: %v", session2.key, err))
		}
	}()
	for {
		select {
		case <-ctx.Done():
			session2.sleep(defaultSessionDepth)
			return
		case <-session2.done:
			return
		case _, ok := <-errCh:
			if !ok {
				return
			}
		}
	}
}

func (session2 *session) sleep(duration time.Duration) {
	if duration <= 0 {
		return
	}
	select {
	case <-time.After(duration):
	case <-session2.done:
	}
}

func (session2 *session) logInfo(msg string) {
	if msg == "" {
		return
	}
	fmt.Fprintln(os.Stdout, msg)
}

func (session2 *session) logWarning(msg string) {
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

func hashIndex(text string, count int) int {
	if count <= 0 {
		return 0
	}
	var count2 uint32 = 2166136261
	for i := 0; i < len(text); i++ {
		count2 ^= uint32(text[i])
		count2 *= 16777619
	}
	return int(count2 % uint32(count))
}
