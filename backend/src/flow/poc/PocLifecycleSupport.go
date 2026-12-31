package poc

import (
	"encoding/json"
	"strings"
)

// DebugEvents 返回调试事件通道的只读视图。
func (engine *Engine) DebugEvents() <-chan DebugEvent {
	if engine == nil {
		return nil
	}
	return engine.debugEvents
}

// DrainDebugEvents 非阻塞排空当前全部调试事件。
func (engine *Engine) DrainDebugEvents() []DebugEvent {
	if engine == nil {
		return nil
	}
	return engine.drainDebugEventsOnce(4096)
}

// Reload 以新定义重载引擎节点拓扑。
func (engine *Engine) Reload(definition string) error {
	if engine == nil {
		return nil
	}
	return engine.ReloadDefinition(definition)
}

// ReloadDefinition 解析流程定义 JSON 并重建节点链。
func (engine *Engine) ReloadDefinition(definition string) error {
	if engine == nil || strings.TrimSpace(definition) == "" {
		return nil
	}
	var root map[string]interface{}
	if err := json.Unmarshal([]byte(definition), &root); err != nil {
		return err
	}
	engine.mu.Lock()
	defer engine.mu.Unlock()
	if engine.nodes == nil {
		engine.nodes = map[string]Node{}
	}
	chainDefinition(root, engine)
	return nil
}

// chainDefinition 将定义中的节点链表构建到引擎中。
func chainDefinition(definition map[string]interface{}, engine *Engine) []string {
	if definition == nil || engine == nil {
		return nil
	}
	nodes, _ := definition["nodes"].([]interface{})
	out := make([]string, 0, len(nodes))
	for _, definitionItem := range nodes {
		mapping, ok := definitionItem.(map[string]interface{})
		if !ok {
			continue
		}
		definitionID, _ := mapping["id"].(string)
		if definitionID == "" {
			continue
		}
		out = append(out, definitionID)
		if engine.startNode == "" {
			engine.startNode = definitionID
		}
	}
	return out
}
