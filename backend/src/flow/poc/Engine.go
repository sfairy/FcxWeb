// Package poc —— ISMServer 逆向还原（Engine.go）。
// 流程编排引擎：节点拓扑执行、消息传递、调试事件、上下文取消。
package poc

import (
	"context"
	"sync"
	"time"
)

// Message 节点间传递的消息。
type Message struct {
	// FlowUUID 所属流程
	FlowUUID string `json:"flow_uuid"`
	// NodeID 产生消息的节点
	NodeID string `json:"node_id"`
	// DataType 数据类型（device_data/alarm/history/derived 等）
	DataType string `json:"data_type"`
	// Key 数据键（device::point 等）
	Key string `json:"key"`
	// Value 数据值
	Value string `json:"value"`
	// Timestamp 消息时间戳
	Timestamp time.Time `json:"timestamp"`
	// Payload 附加负载
	Payload map[string]interface{} `json:"payload,omitempty"`
	// TellNext 是否继续向后传递
	TellNext bool `json:"tell_next"`
}

// DebugEvent 调试事件。
type DebugEvent struct {
	// FlowUUID 流程
	FlowUUID string `json:"flow_uuid"`
	// NodeID 节点
	NodeID string `json:"node_id"`
	// Phase 阶段（init/run/end/error）
	Phase string `json:"phase"`
	// Message 描述
	Message string `json:"message"`
	// At 时间
	At time.Time `json:"at"`
}

// Node 流程节点接口。
type Node interface {
	// Type 返回节点类型标识
	Type() string
	// Init 初始化节点
	Init(ctx context.Context, cfg map[string]interface{}) error
	// OnMsg 处理消息，返回需发往下游的消息
	OnMsg(ctx context.Context, msg Message) ([]Message, error)
	// Destroy 释放节点资源
	Destroy()
}

// EngineOption 引擎构造选项。
type EngineOption func(*Engine)

// NewEngine 创建流程引擎，debugEvents 为调试事件接收通道容量。
func NewEngine(debugBuffer int, opts ...EngineOption) *Engine {
	if debugBuffer <= 0 {
		debugBuffer = 256
	}
	engine := &Engine{
		nodes:       make(map[string]Node),
		debugEvents: make(chan DebugEvent, debugBuffer),
		factories:   make(map[string]NodeFactory),
	}
	for _, engineValue := range opts {
		engineValue(engine)
	}
	return engine
}

// WithStartNode 设置起始节点（选项）。
func WithStartNode(recordID string) EngineOption {
	return func(engine *Engine) { engine.startNode = recordID }
}

// WithOnEnd 设置流程结束回调（选项）。
func WithOnEnd(callbackFunc func(Message)) EngineOption {
	return func(engine *Engine) { engine.onEnd = callbackFunc }
}

// WithSkipTellNext 设置跳过 TellNext 检查（选项）。
func WithSkipTellNext(operationSucceeded bool) EngineOption {
	return func(engine *Engine) { engine.skipTellNext = operationSucceeded }
}

// WithOnAllNodeCompleted 设置全部节点完成回调（选项）。
func WithOnAllNodeCompleted(callbackFunc func()) EngineOption {
	return func(engine *Engine) { engine.onAllNodeCompleted = callbackFunc }
}

// WithContext 绑定引擎上下文（选项）。
func WithContext(ctx context.Context) EngineOption {
	return func(engine *Engine) {
		if ctx != nil {
			engine.ctx = ctx
		}
	}
}

// NodeFactory 节点构造器。
type NodeFactory func() Node

// RegisterNode 注册节点类型工厂。
func (engine *Engine) RegisterNode(nodeType string, nodeFactory NodeFactory) {
	engine.mu.Lock()
	defer engine.mu.Unlock()
	engine.factories[nodeType] = nodeFactory
}

// AddNode 添加节点实例。
func (engine *Engine) AddNode(recordID string, node Node) {
	engine.mu.Lock()
	defer engine.mu.Unlock()
	engine.nodes[recordID] = node
}

// onDebug 向调试通道投递事件（非阻塞，队列满时丢弃最旧）。
func (engine *Engine) onDebug(ev DebugEvent) {
	if engine.debugEvents == nil {
		return
	}
	if ev.At.IsZero() {
		ev.At = time.Now()
	}
	select {
	case engine.debugEvents <- ev:
	default:
		// 队列满：丢弃最旧一条后重试
		select {
		case <-engine.debugEvents:
		default:
		}
		select {
		case engine.debugEvents <- ev:
		default:
		}
	}
}

// drainDebugEventsOnce 非阻塞抽取一批调试事件。
func (engine *Engine) drainDebugEventsOnce(limit int) []DebugEvent {
	out := make([]DebugEvent, 0, 8)
	if engine.debugEvents == nil {
		return out
	}
	for i := 0; i < limit; i++ {
		select {
		case ev := <-engine.debugEvents:
			out = append(out, ev)
		default:
			return out
		}
	}
	return out
}

// DrainDebugEventsWithGrace 排空调试事件，最多等待 grace 收敛。
func (engine *Engine) DrainDebugEventsWithGrace(grace time.Duration) []DebugEvent {
	if engine.debugEvents == nil {
		return nil
	}
	deadline := time.Now().Add(grace)
	for time.Now().Before(deadline) {
		batch := engine.drainDebugEventsOnce(64)
		if len(batch) == 0 {
			return nil
		}
		// 继续排空直到通道暂时为空
	}
	return engine.drainDebugEventsOnce(1024)
}

// Process 执行流程：从起始节点开始按拓扑推进，逐节点处理消息。
// ctx 取消时立即中止；返回本次执行产生的终止消息。
func (engine *Engine) Process(ctx context.Context, startID string, in Message) ([]Message, error) {
	if ctx == nil {
		ctx = context.Background()
	}
	if startID == "" {
		startID = engine.startNode
	}
	engine.mu.RLock()
	node := engine.nodes[startID]
	engine.mu.RUnlock()
	if node == nil {
		return nil, ErrNodeNotFound(startID)
	}
	engine.onDebug(DebugEvent{FlowUUID: in.FlowUUID, NodeID: startID, Phase: "run", Message: "start"})

	msgs := []Message{in}
	processed := 0
	const maxHops = 1024
	for i := 0; i < maxHops && len(msgs) > 0; i++ {
		if err := ctx.Err(); err != nil {
			engine.onDebug(DebugEvent{FlowUUID: in.FlowUUID, Phase: "error", Message: err.Error()})
			return msgs, err
		}
		current := msgs[0]
		msgs = msgs[1:]
		processed++

		out, err := node.OnMsg(ctx, current)
		if err != nil {
			engine.onDebug(DebugEvent{FlowUUID: current.FlowUUID, NodeID: node.Type(), Phase: "error", Message: err.Error()})
			return msgs, err
		}
		for _, engineValue := range out {
			if engineValue.Timestamp.IsZero() {
				engineValue.Timestamp = time.Now()
			}
			if engineValue.FlowUUID == "" {
				engineValue.FlowUUID = current.FlowUUID
			}
			if engineValue.NodeID == "" {
				engineValue.NodeID = node.Type()
			}
			if !engine.skipTellNext && !engineValue.TellNext {
				continue
			}
			msgs = append(msgs, engineValue)
		}
	}

	if engine.onEnd != nil && len(msgs) > 0 {
		engine.onEnd(msgs[len(msgs)-1])
	}
	engine.onDebug(DebugEvent{FlowUUID: in.FlowUUID, Phase: "end", Message: "processed"})
	if engine.onAllNodeCompleted != nil && processed > 0 {
		engine.onAllNodeCompleted()
	}
	return msgs, nil
}

// Stop 停止引擎：销毁全部节点并关闭调试通道。
func (engine *Engine) Stop() {
	engine.mu.Lock()
	nodes := make([]Node, 0, len(engine.nodes))
	for _, engineValue := range engine.nodes {
		nodes = append(nodes, engineValue)
	}
	engine.nodes = make(map[string]Node)
	engine.mu.Unlock()
	for _, currentEngineValue := range nodes {
		currentEngineValue.Destroy()
	}
	close(engine.debugEvents)
	engine.debugEvents = nil
}

// Engine 流程引擎。
type Engine struct {
	mu sync.RWMutex

	nodes     map[string]Node
	factories map[string]NodeFactory

	// debugEvents 调试事件通道
	debugEvents chan DebugEvent
	// ctx 引擎上下文
	ctx context.Context

	// startNode 起始节点
	startNode string
	// skipTellNext 忽略 TellNext 过滤
	skipTellNext bool

	onEnd              func(Message)
	onAllNodeCompleted func()
}

// waitWithContext 可取消等待。
func waitWithContext(ctx context.Context, duration time.Duration) bool {
	if duration <= 0 {
		return ctx.Err() == nil
	}
	contextValue := time.NewTimer(duration)
	defer contextValue.Stop()
	select {
	case <-ctx.Done():
		return false
	case <-contextValue.C:
		return true
	}
}
