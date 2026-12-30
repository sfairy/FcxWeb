// Package opcua —— 上游 gopcua/opcua 与 awcullen/opcua 接入。
package opcua

import (
	"context"
	"fmt"
	"sync"
	"time"

	gopcua "github.com/gopcua/opcua"
	"github.com/gopcua/opcua/ua"

	aua "github.com/awcullen/opcua/ua"
)

var upstreamOpcuaClients = struct {
	mu      sync.Mutex
	clients map[string]*gopcua.Client
}{clients: map[string]*gopcua.Client{}}

// upstreamConnect 使用 gopcua/opcua 建立真实会话。
func upstreamConnect(name string, ep *opcuaEndpoint) (*gopcua.Client, error) {
	if ep == nil || ep.URL == "" {
		return nil, fmt.Errorf("opcua: empty endpoint")
	}
	opts := []gopcua.Option{gopcua.SecurityPolicy(ep.SecurityPolicy)}
	if ep.User != "" {
		opts = append(opts, gopcua.AuthUsername(ep.User, ep.Password))
	}
	value, err := gopcua.NewClient(ep.URL, opts...)
	if err != nil {
		return nil, err
	}
	timeout := ep.Timeout
	if timeout <= 0 {
		timeout = defaultTimeout
	}
	ctx, cancel := context.WithTimeout(context.Background(), timeout)
	defer cancel()
	if err := value.Connect(ctx); err != nil {
		return nil, err
	}
	upstreamOpcuaClients.mu.Lock()
	if old := upstreamOpcuaClients.clients[name]; old != nil {
		_ = old.Close(context.Background())
	}
	upstreamOpcuaClients.clients[name] = value
	upstreamOpcuaClients.mu.Unlock()
	return value, nil
}

// upstreamReadNodes 使用 gopcua/opcua 读取节点值。
func upstreamReadNodes(name string, pts []opcuaPoint) ([]float64, error) {
	upstreamOpcuaClients.mu.Lock()
	item := upstreamOpcuaClients.clients[name]
	upstreamOpcuaClients.mu.Unlock()
	if item == nil {
		return nil, fmt.Errorf("opcua: session %s not connected", name)
	}
	req := &ua.ReadRequest{}
	for _, value := range pts {
		nid, err := ua.ParseNodeID(value.NodeID)
		if err != nil {
			return nil, err
		}
		req.NodesToRead = append(req.NodesToRead, &ua.ReadValueID{NodeID: nid, AttributeID: ua.AttributeIDValue})
	}
	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()
	resp, err := item.Read(ctx, req)
	if err != nil {
		return nil, err
	}
	out := make([]float64, 0, len(resp.Results))
	for _, value2 := range resp.Results {
		if value2 == nil || value2.Value == nil || value2.Value.Value() == nil || value2.Status != ua.StatusOK {
			out = append(out, 0)
			continue
		}
		out = append(out, toFloat(value2.Value.Value()))
	}
	return out, nil
}

// upstreamWriteNode 使用 gopcua/opcua 写入节点值。
func upstreamWriteNode(name, nodeID string, count float64) error {
	upstreamOpcuaClients.mu.Lock()
	item := upstreamOpcuaClients.clients[name]
	upstreamOpcuaClients.mu.Unlock()
	if item == nil {
		return fmt.Errorf("opcua: session %s not connected", name)
	}
	nid, err := ua.ParseNodeID(nodeID)
	if err != nil {
		return err
	}
	val := ua.MustVariant(count)
	req := &ua.WriteRequest{NodesToWrite: []*ua.WriteValue{{NodeID: nid, AttributeID: ua.AttributeIDValue, Value: &ua.DataValue{Value: val}}}}
	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()
	resp, err := item.Write(ctx, req)
	if err != nil {
		return err
	}
	for _, value := range resp.Results {
		if value != ua.StatusOK {
			return fmt.Errorf("opcua: write status %v", value)
		}
	}
	return nil
}

// upstreamCanonicalNodeID 用 awcullen/opcua 解析并规范化 NodeId 字符串。
func upstreamCanonicalNodeID(text string) (string, error) {
	value := aua.ParseNodeID(text)
	switch id := value.(type) {
	case aua.NodeIDNumeric:
		return id.String(), nil
	case aua.NodeIDString:
		return id.String(), nil
	case aua.NodeIDGUID:
		return id.String(), nil
	case aua.NodeIDOpaque:
		return id.String(), nil
	default:
		return "", fmt.Errorf("opcua: invalid node id %q", text)
	}
}

func toFloat(value interface{}) float64 {
	switch value2 := value.(type) {
	case float64:
		return value2
	case float32:
		return float64(value2)
	case int:
		return float64(value2)
	case int16:
		return float64(value2)
	case int32:
		return float64(value2)
	case int64:
		return float64(value2)
	case uint16:
		return float64(value2)
	case uint32:
		return float64(value2)
	case uint64:
		return float64(value2)
	case bool:
		if value2 {
			return 1
		}
		return 0
	default:
		return 0
	}
}

var _ = time.Now
