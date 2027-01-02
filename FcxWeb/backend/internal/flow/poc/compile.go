package poc

import (
	"context"
	"encoding/json"
	"fmt"
	"sort"
	"strings"
)

// NodeDef 流程定义中的节点声明。
type NodeDef struct {
	ID             string
	Type           string
	Name           string
	Config         map[string]interface{}
	AdditionalInfo map[string]interface{}
}

// EdgeDef 节点连线声明。
type EdgeDef struct {
	From     string
	To       string
	Relation string
}

// Definition 解析后的流程定义（兼容 FcxWeb DSL / RuleGo 规则链格式）。
type Definition struct {
	Nodes      []NodeDef
	Edges      []EdgeDef
	StartNodes []string
}

// ParseDefinition 解析流程定义 JSON，支持 metadata.nodes/metadata.connections 与
// 顶层 nodes/edges 两种结构，以及节点内联 next 连线。
func ParseDefinition(raw string) (*Definition, error) {
	raw = strings.TrimSpace(raw)
	if raw == "" {
		return nil, fmt.Errorf("流程定义为空")
	}
	var root map[string]interface{}
	if err := json.Unmarshal([]byte(raw), &root); err != nil {
		return nil, fmt.Errorf("流程定义 JSON 无效: %w", err)
	}
	def := &Definition{}
	seenNode := map[string]bool{}
	addNode := func(nodeID, nodeType, name string, cfg, extra map[string]interface{}) {
		nodeID = strings.TrimSpace(nodeID)
		if nodeID == "" || seenNode[nodeID] {
			return
		}
		seenNode[nodeID] = true
		def.Nodes = append(def.Nodes, NodeDef{
			ID: nodeID, Type: strings.TrimSpace(nodeType), Name: name,
			Config: cfg, AdditionalInfo: extra,
		})
	}
	parseNodeValue := func(item interface{}) {
		switch typed := item.(type) {
		case map[string]interface{}:
			id := firstStringValue(typed, "id", "nodeId", "node_id", "key")
			nodeType := firstStringValue(typed, "type", "nodeType", "node_type")
			name := firstStringValue(typed, "name", "label")
			cfg := mapValue(typed["configuration"])
			if cfg == nil {
				cfg = mapValue(typed["config"])
			}
			if cfg == nil {
				cfg = mapValue(typed["params"])
			}
			if cfg == nil {
				cfg = mapValue(typed["data"])
			}
			if cfg == nil {
				cfg = map[string]interface{}{}
			}
			extra := mapValue(typed["additionalInfo"])
			if extra == nil {
				extra = mapValue(typed["additional_info"])
			}
			addNode(id, nodeType, name, cfg, extra)
			// 节点内联连线 / routers 目标
			for _, nextID := range stringListValue(typed["next"]) {
				def.Edges = append(def.Edges, EdgeDef{From: id, To: nextID, Relation: "Success"})
			}
			for _, nextID := range stringListValue(typed["nextIds"]) {
				def.Edges = append(def.Edges, EdgeDef{From: id, To: nextID, Relation: "Success"})
			}
			for _, routerItem := range sliceValue(typed["routers"]) {
				router := mapValue(routerItem)
				if router == nil {
					continue
				}
				rel := firstStringValue(router, "id", "relation", "name")
				toMap := mapValue(router["to"])
				target := firstStringValue(toMap, "path", "to")
				if target == "" {
					target = firstStringValue(router, "to")
				}
				if target = extractRouteTarget(target); target != "" {
					if rel == "" {
						rel = "Success"
					}
					def.Edges = append(def.Edges, EdgeDef{From: id, To: target, Relation: rel})
				}
			}
		}
	}
	parseNodes := func(value interface{}) {
		switch typed := value.(type) {
		case []interface{}:
			for _, item := range typed {
				parseNodeValue(item)
			}
		case map[string]interface{}:
			ids := make([]string, 0, len(typed))
			for nodeID := range typed {
				ids = append(ids, nodeID)
			}
			sort.Strings(ids)
			for _, nodeID := range ids {
				if itemMap, ok := typed[nodeID].(map[string]interface{}); ok {
					if firstStringValue(itemMap, "id", "nodeId", "node_id") == "" {
						itemMap = cloneMap(itemMap)
						itemMap["id"] = nodeID
					}
					parseNodeValue(itemMap)
				}
			}
		}
	}
	parseNodes(root["nodes"])
	if metadata := mapValue(root["metadata"]); metadata != nil {
		parseNodes(metadata["nodes"])
		parseNodes(metadata["endpoints"])
		// endpoints routers 引用连线
		for _, endpointItem := range sliceValue(metadata["endpoints"]) {
			endpoint := mapValue(endpointItem)
			if endpoint == nil {
				continue
			}
			fromID := firstStringValue(endpoint, "id")
			for _, routerItem := range sliceValue(endpoint["routers"]) {
				router := mapValue(routerItem)
				if router == nil {
					continue
				}
				toMap := mapValue(router["to"])
				target := firstStringValue(toMap, "path", "to")
				if target == "" {
					target = firstStringValue(router, "to")
				}
				target = extractRouteTarget(target)
				if fromID != "" && target != "" {
					rel := firstStringValue(router, "id", "relation", "name")
					if rel == "" {
						rel = "Success"
					}
					def.Edges = append(def.Edges, EdgeDef{From: fromID, To: target, Relation: rel})
				}
			}
		}
		parseEdges(metadata["connections"], def)
		parseEdges(metadata["edges"], def)
	}
	parseEdges(root["connections"], def)
	parseEdges(root["edges"], def)
	if len(def.Nodes) == 0 {
		return nil, fmt.Errorf("流程定义缺少节点")
	}
	// 去重连线
	seenEdge := map[string]bool{}
	edges := make([]EdgeDef, 0, len(def.Edges))
	for _, edge := range def.Edges {
		edge.From = strings.TrimSpace(edge.From)
		edge.To = strings.TrimSpace(edge.To)
		if edge.From == "" || edge.To == "" || edge.Relation == "" {
			if edge.Relation == "" {
				edge.Relation = "Success"
			}
		}
		if edge.From == "" || edge.To == "" {
			continue
		}
		k := edge.From + "|" + edge.To + "|" + edge.Relation
		if seenEdge[k] {
			continue
		}
		seenEdge[k] = true
		edges = append(edges, edge)
	}
	def.Edges = edges
	def.StartNodes = computeStartNodes(def)
	return def, nil
}

func parseEdges(value interface{}, def *Definition) {
	for _, edgeItem := range sliceValue(value) {
		switch typed := edgeItem.(type) {
		case map[string]interface{}:
			from := firstStringValue(typed, "fromId", "from_id", "source", "from")
			to := firstStringValue(typed, "toId", "to_id", "target", "to")
			if m := mapValue(typed["source"]); m != nil {
				from = firstStringValue(m, "cell", "id", "nodeId")
			}
			if m := mapValue(typed["target"]); m != nil {
				to = firstStringValue(m, "cell", "id", "nodeId")
			}
			relation := firstStringValue(typed, "type", "relation", "relationType", "label")
			if relation == "" {
				relation = "Success"
			}
			if from != "" && to != "" {
				def.Edges = append(def.Edges, EdgeDef{From: extractRouteTarget(from), To: extractRouteTarget(to), Relation: relation})
			}
		case []interface{}:
			if len(typed) >= 2 {
				from := extractRouteTarget(fmt.Sprint(typed[0]))
				to := extractRouteTarget(fmt.Sprint(typed[1]))
				relation := "Success"
				if len(typed) >= 3 && strings.TrimSpace(fmt.Sprint(typed[2])) != "" {
					relation = strings.TrimSpace(fmt.Sprint(typed[2]))
				}
				if from != "" && to != "" {
					def.Edges = append(def.Edges, EdgeDef{From: from, To: to, Relation: relation})
				}
			}
		}
	}
}

func extractRouteTarget(raw string) string {
	raw = strings.TrimSpace(raw)
	if raw == "" {
		return ""
	}
	if strings.HasPrefix(raw, "node:") {
		return strings.TrimSpace(strings.TrimPrefix(raw, "node:"))
	}
	if idx := strings.LastIndex(raw, ":"); idx >= 0 && idx < len(raw)-1 {
		candidate := strings.TrimSpace(raw[idx+1:])
		if candidate != "" && !strings.ContainsAny(candidate, " /") {
			return candidate
		}
	}
	return raw
}

func computeStartNodes(def *Definition) []string {
	incoming := map[string]int{}
	for _, edge := range def.Edges {
		incoming[edge.To]++
	}
	out := []string{}
	for _, node := range def.Nodes {
		if incoming[node.ID] == 0 {
			out = append(out, node.ID)
		}
	}
	if len(out) == 0 && len(def.Nodes) > 0 {
		out = append(out, def.Nodes[0].ID)
	}
	return out
}

func mapValue(value interface{}) map[string]interface{} {
	if value == nil {
		return nil
	}
	if m, ok := value.(map[string]interface{}); ok {
		return m
	}
	return nil
}

func sliceValue(value interface{}) []interface{} {
	if value == nil {
		return nil
	}
	if s, ok := value.([]interface{}); ok {
		return s
	}
	return nil
}

func firstStringValue(mapping map[string]interface{}, keys ...string) string {
	if mapping == nil {
		return ""
	}
	for _, key := range keys {
		if raw, ok := mapping[key]; ok && raw != nil {
			switch typed := raw.(type) {
			case string:
				if strings.TrimSpace(typed) != "" {
					return strings.TrimSpace(typed)
				}
			case map[string]interface{}:
				if v := firstStringValue(typed, "cell", "id", "nodeId", "path", "to"); v != "" {
					return v
				}
			case []interface{}:
				if len(typed) > 0 {
					if s, ok := typed[0].(string); ok && strings.TrimSpace(s) != "" {
						return strings.TrimSpace(s)
					}
				}
			default:
				text := strings.TrimSpace(fmt.Sprint(typed))
				if text != "" && text != "<nil>" {
					return text
				}
			}
		}
	}
	return ""
}

func stringListValue(value interface{}) []string {
	out := []string{}
	switch typed := value.(type) {
	case []interface{}:
		for _, item := range typed {
			text := firstStringValue(map[string]interface{}{"v": item}, "v")
			if text != "" {
				out = append(out, extractRouteTarget(text))
			}
		}
	case string:
		if strings.TrimSpace(typed) != "" {
			out = append(out, extractRouteTarget(typed))
		}
	case map[string]interface{}:
		if cell := firstStringValue(typed, "cell", "id", "nodeId"); cell != "" {
			out = append(out, extractRouteTarget(cell))
		}
	}
	return out
}

func cloneMap(src map[string]interface{}) map[string]interface{} {
	dst := make(map[string]interface{}, len(src)+1)
	for k, v := range src {
		dst[k] = v
	}
	return dst
}

// CompileDefinition 解析并编译流程定义到引擎（节点实例按注册工厂创建）。
func (engine *Engine) CompileDefinition(definition string) error {
	if engine == nil {
		return nil
	}
	def, err := ParseDefinition(definition)
	if err != nil {
		return err
	}
	engine.mu.Lock()
	defer engine.mu.Unlock()
	oldNodes := engine.nodes
	engine.nodes = make(map[string]Node)
	engine.edges = map[string][]EdgeDef{}
	engine.order = make(map[string]int, len(def.Nodes))
	for idx, nodeDef := range def.Nodes {
		engine.order[nodeDef.ID] = idx
		factory := engine.factories[nodeDef.Type]
		if factory == nil {
			factory = engine.factories["*"]
		}
		var node Node
		if factory != nil {
			node = factory()
		}
		if node == nil {
			node = &passThroughNode{baseNode: baseNode{nodeType: nodeDef.Type, engine: engine}}
		}
		cfg := cloneMap(nodeDef.Config)
		cfg["_node_id"] = nodeDef.ID
		cfg["_node_type"] = nodeDef.Type
		cfg["_node_name"] = nodeDef.Name
		initCtx := engine.ctx
		if initCtx == nil {
			initCtx = contextBackground()
		}
		if ierr := node.Init(initCtx, cfg); ierr != nil {
			return fmt.Errorf("初始化节点 %s 失败: %w", nodeDef.ID, ierr)
		}
		engine.nodes[nodeDef.ID] = node
	}
	for _, edge := range def.Edges {
		engine.edges[edge.From] = append(engine.edges[edge.From], edge)
	}
	engine.startNodes = append([]string(nil), def.StartNodes...)
	if len(engine.startNodes) > 0 {
		engine.startNode = engine.startNodes[0]
	}
	for id, oldNode := range oldNodes {
		if _, keep := engine.nodes[id]; !keep && oldNode != nil {
			oldNode.Destroy()
		}
	}
	return nil
}

// StartNodes 返回已编译流程图中的起始节点列表。
func (engine *Engine) StartNodes() []string {
	if engine == nil {
		return nil
	}
	engine.mu.RLock()
	defer engine.mu.RUnlock()
	return append([]string(nil), engine.startNodes...)
}

// NodeCount 返回已编译节点数。
func (engine *Engine) NodeCount() int {
	if engine == nil {
		return 0
	}
	engine.mu.RLock()
	defer engine.mu.RUnlock()
	return len(engine.nodes)
}

func contextBackground() context.Context { return context.Background() }

// passThroughNode 未注册节点类型的默认透传节点。
type passThroughNode struct {
	baseNode
}

func (node *passThroughNode) OnMsg(ctx context.Context, msg Message) ([]Message, error) {
	if err := ctx.Err(); err != nil {
		return nil, err
	}
	msg.TellNext = true
	return []Message{msg}, nil
}
