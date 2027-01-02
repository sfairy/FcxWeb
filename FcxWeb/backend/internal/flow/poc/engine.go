// Package poc —— FcxWeb 逆向还原（Engine.go）。
// 流程编排引擎：节点拓扑执行、消息传递、调试事件、上下文取消。
package poc

import (
	"context"
	"fmt"
	"strings"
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
func WithSkipTellNext(operationOK bool) EngineOption {
	return func(engine *Engine) { engine.skipTellNext = operationOK }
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

// DrainDebugEventsWithGrace 排空调试事件（同步执行完成后事件已在缓冲通道内）。
func (engine *Engine) DrainDebugEventsWithGrace(grace time.Duration) []DebugEvent {
	if engine.debugEvents == nil {
		return nil
	}
	out := make([]DebugEvent, 0, 16)
	deadline := time.Now().Add(grace)
	for {
		batch := engine.drainDebugEventsOnce(256)
		if len(batch) > 0 {
			out = append(out, batch...)
			continue
		}
		if len(out) > 0 || !time.Now().Before(deadline) {
			return out
		}
		time.Sleep(5 * time.Millisecond)
	}
}

// Process 执行流程：从起始节点开始按拓扑推进，逐节点处理消息并沿连线路由。
// ctx 取消时立即中止；返回本次执行产生的终止消息。
func (engine *Engine) Process(ctx context.Context, startID string, in Message) ([]Message, error) {
	if ctx == nil {
		ctx = context.Background()
	}
	if startID == "" {
		startID = engine.startNode
	}
	engine.mu.RLock()
	startNode := engine.nodes[startID]
	engine.mu.RUnlock()
	if startNode == nil {
		return nil, ErrNodeNotFound(startID)
	}
	if startNode != nil && len(engine.edges) == 0 {
		engine.onDebug(DebugEvent{FlowUUID: in.FlowUUID, NodeID: startID, Phase: "run", Message: "start"})
		out, err := startNode.OnMsg(ctx, in)
		if err != nil {
			engine.onDebug(DebugEvent{FlowUUID: in.FlowUUID, NodeID: startID, Phase: "error", Message: err.Error()})
			return nil, err
		}
		done := make([]Message, 0, len(out))
		for _, m := range out {
			if m.Timestamp.IsZero() {
				m.Timestamp = time.Now()
			}
			if m.FlowUUID == "" {
				m.FlowUUID = in.FlowUUID
			}
			if m.NodeID == "" {
				m.NodeID = startID
			}
			if !engine.skipTellNext && !m.TellNext {
				continue
			}
			done = append(done, m)
		}
		engine.onDebug(DebugEvent{FlowUUID: in.FlowUUID, NodeID: startID, Phase: "end", Message: "processed"})
		if engine.onEnd != nil && len(done) > 0 {
			engine.onEnd(done[len(done)-1])
		}
		if engine.onAllNodeCompleted != nil {
			engine.onAllNodeCompleted()
		}
		return done, nil
	}

	type pendingMessage struct {
		nodeID string
		msg    Message
	}
	queue := []pendingMessage{{nodeID: startID, msg: in}}
	results := make([]Message, 0, 8)
	processed := 0
	const maxHops = 2048
	for len(queue) > 0 && processed < maxHops {
		if err := ctx.Err(); err != nil {
			engine.onDebug(DebugEvent{FlowUUID: in.FlowUUID, Phase: "error", Message: err.Error()})
			return results, err
		}
		current := queue[0]
		queue = queue[1:]
		engine.mu.RLock()
		node := engine.nodes[current.nodeID]
		nodeEdges := append([]EdgeDef(nil), engine.edges[current.nodeID]...)
		engine.mu.RUnlock()
		if node == nil {
			return results, ErrNodeNotFound(current.nodeID)
		}
		processed++
		engine.onDebug(DebugEvent{FlowUUID: in.FlowUUID, NodeID: current.nodeID, Phase: "run", Message: "start"})
		out, err := node.OnMsg(ctx, current.msg)
		if err != nil {
			engine.onDebug(DebugEvent{FlowUUID: in.FlowUUID, NodeID: current.nodeID, Phase: "error", Message: err.Error()})
			return results, err
		}
		engine.onDebug(DebugEvent{FlowUUID: in.FlowUUID, NodeID: current.nodeID, Phase: "end", Message: "processed"})
		for _, nextMsg := range out {
			if nextMsg.Timestamp.IsZero() {
				nextMsg.Timestamp = time.Now()
			}
			if nextMsg.FlowUUID == "" {
				nextMsg.FlowUUID = in.FlowUUID
			}
			if nextMsg.NodeID == "" {
				nextMsg.NodeID = current.nodeID
			}
			if len(nodeEdges) == 0 {
				if !engine.skipTellNext && !nextMsg.TellNext {
					continue
				}
				results = append(results, nextMsg)
				continue
			}
			route := messageRoute(nextMsg)
			matched := matchEdges(nodeEdges, route)
			if len(matched) == 0 {
				continue
			}
			for _, edge := range matched {
				queue = append(queue, pendingMessage{nodeID: edge.To, msg: nextMsg})
			}
		}
	}
	if engine.onEnd != nil && len(results) > 0 {
		engine.onEnd(results[len(results)-1])
	}
	engine.onDebug(DebugEvent{FlowUUID: in.FlowUUID, Phase: "end", Message: "processed"})
	if engine.onAllNodeCompleted != nil && processed > 0 {
		engine.onAllNodeCompleted()
	}
	return results, nil
}

func messageRoute(msg Message) string {
	if msg.Payload != nil {
		for _, key := range []string{"_route", "route", "relation"} {
			if raw, ok := msg.Payload[key]; ok && raw != nil {
				if text := strings.TrimSpace(fmt.Sprint(raw)); text != "" && text != "<nil>" {
					return text
				}
			}
		}
		if _, hasErr := msg.Payload["error"]; hasErr && strings.Contains(strings.ToLower(msg.DataType), "error") {
			return "Failure"
		}
	}
	return "Success"
}

func matchEdges(edges []EdgeDef, route string) []EdgeDef {
	if route == "" {
		route = "Success"
	}
	matched := make([]EdgeDef, 0, 2)
	for _, edge := range edges {
		relation := edge.Relation
		if relation == "" {
			relation = "Success"
		}
		if strings.EqualFold(relation, route) {
			matched = append(matched, edge)
		}
	}
	if len(matched) == 0 && strings.EqualFold(route, "Success") {
		// 兼容仅有未标注 relation 的连线
		for _, edge := range edges {
			if edge.Relation == "" {
				matched = append(matched, edge)
			}
		}
	}
	return matched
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
	edges     map[string][]EdgeDef
	order     map[string]int
	startNodes []string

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
