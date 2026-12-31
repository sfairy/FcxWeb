// Package analysis —— ISMServer 逆向还原（Session.go）。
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
	specKey  string
	modelID  string
	channel  string
	engine   string
	interval int
	runner   int
}

// session 单路 (模型, 通道) 分析会话。
type session struct {
	specKey string
	spec    sessionSpec

	model   ModelSpec
	runners []Runner
	notify  func(active bool)

	cancel   context.CancelFunc
	done     chan struct{}
	started  bool
	onceStop sync.Once
}

// newSession 创建会话；runnerIdx 为选中的执行器下标。
func newSession(lookupKey string, model ModelSpec, channel string, runners []Runner, notify func(active bool)) *session {
	sessionIndex := 0
	if len(runners) > 0 {
		sessionIndex = hashIndex(model.ID+channel, len(runners))
	}
	return &session{
		specKey: lookupKey,
		spec: sessionSpec{
			specKey:  lookupKey,
			modelID:  model.ID,
			channel:  channel,
			engine:   model.Engine,
			interval: model.Interval,
			runner:   sessionIndex,
		},
		model:   model,
		runners: runners,
		notify:  notify,
		done:    make(chan struct{}),
	}
}

// sameSessionSpec 判断规格是否一致（一致则无需重建会话）。
func sameSessionSpec(currentSessionSpec, previousSessionSpec sessionSpec) bool {
	return currentSessionSpec.specKey == previousSessionSpec.specKey && currentSessionSpec.modelID == previousSessionSpec.modelID && currentSessionSpec.channel == previousSessionSpec.channel &&
		currentSessionSpec.engine == previousSessionSpec.engine && currentSessionSpec.interval == previousSessionSpec.interval && currentSessionSpec.runner == previousSessionSpec.runner
}

// start 启动会话后台协程。
func (currentSession *session) start() {
	if currentSession.started {
		return
	}
	currentSession.started = true
	ctx, cancel := context.WithCancel(context.Background())
	currentSession.cancel = cancel
	go currentSession.run(ctx)
}

// stop 停止会话并等待退出。
func (currentSession *session) stop() {
	currentSession.onceStop.Do(func() {
		if currentSession.cancel != nil {
			currentSession.cancel()
		}
		close(currentSession.done)
	})
}

func (currentSession *session) run(ctx context.Context) {
	defer func() {
		if sessionValue := recover(); sessionValue != nil {
			currentSession.logWarning(fmt.Sprintf("session %s panic: %v", currentSession.specKey, sessionValue))
		}
		if currentSession.notify != nil {
			currentSession.notify(false)
		}
		if currentSession.cancel != nil {
			currentSession.cancel()
		}
	}()
	if currentSession.notify != nil {
		currentSession.notify(true)
	}
	if len(currentSession.runners) == 0 {
		<-ctx.Done()
		return
	}
	sessionIndex := currentSession.spec.runner
	if sessionIndex < 0 || sessionIndex >= len(currentSession.runners) || currentSession.runners[sessionIndex] == nil {
		sessionIndex = 0
	}
	spec := currentSession.model
	if currentSession.spec.channel != "" {
		spec.ChannelIDs = []string{currentSession.spec.channel}
	}
	currentSession.consume(ctx, currentSession.runners[sessionIndex], spec)
}

// consume 驱动真实分析执行器，直到上下文取消或执行器返回。
func (currentSession *session) consume(ctx context.Context, runner Runner, spec ModelSpec) {
	if runner == nil {
		<-ctx.Done()
		return
	}
	errCh := make(chan error, 1)
	go func() {
		defer func() {
			if consumeValue := recover(); consumeValue != nil {
				currentSession.logWarning(fmt.Sprintf("session %s runner panic: %v", currentSession.specKey, consumeValue))
			}
			close(errCh)
		}()
		if err := runner.Run(ctx, spec); err != nil {
			currentSession.logWarning(fmt.Sprintf("session %s runner exit: %v", currentSession.specKey, err))
		}
	}()
	for {
		select {
		case <-ctx.Done():
			currentSession.sleep(defaultSessionDepth)
			return
		case <-currentSession.done:
			return
		case _, ok := <-errCh:
			if !ok {
				return
			}
		}
	}
}

func (currentSession *session) sleep(duration time.Duration) {
	if duration <= 0 {
		return
	}
	select {
	case <-time.After(duration):
	case <-currentSession.done:
	}
}

func (currentSession *session) logInfo(messageText string) {
	if messageText == "" {
		return
	}
	fmt.Fprintln(os.Stdout, messageText)
}

func (currentSession *session) logWarning(messageText string) {
	if messageText == "" {
		return
	}
	fmt.Fprintln(os.Stderr, messageText)
}

func firstChannel(ids []string) string {
	for _, recordID := range ids {
		if recordID != "" {
			return recordID
		}
	}
	return ""
}

func hashIndex(text string, count int) int {
	if count <= 0 {
		return 0
	}
	var currentCount uint32 = 2166136261
	for i := 0; i < len(text); i++ {
		currentCount ^= uint32(text[i])
		currentCount *= 16777619
	}
	return int(currentCount % uint32(count))
}
