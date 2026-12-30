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
	c, err := gopcua.NewClient(ep.URL, opts...)
	if err != nil {
		return nil, err
	}
	timeout := ep.Timeout
	if timeout <= 0 {
		timeout = defaultTimeout
	}
	ctx, cancel := context.WithTimeout(context.Background(), timeout)
	defer cancel()
	if err := c.Connect(ctx); err != nil {
		return nil, err
	}
	upstreamOpcuaClients.mu.Lock()
	if old := upstreamOpcuaClients.clients[name]; old != nil {
		_ = old.Close(context.Background())
	}
	upstreamOpcuaClients.clients[name] = c
	upstreamOpcuaClients.mu.Unlock()
	return c, nil
}

// upstreamReadNodes 使用 gopcua/opcua 读取节点值。
func upstreamReadNodes(name string, pts []opcuaPoint) ([]float64, error) {
	upstreamOpcuaClients.mu.Lock()
	c := upstreamOpcuaClients.clients[name]
	upstreamOpcuaClients.mu.Unlock()
	if c == nil {
		return nil, fmt.Errorf("opcua: session %s not connected", name)
	}
	req := &ua.ReadRequest{}
	for _, p := range pts {
		nid, err := ua.ParseNodeID(p.NodeID)
		if err != nil {
			return nil, err
		}
		req.NodesToRead = append(req.NodesToRead, &ua.ReadValueID{NodeID: nid, AttributeID: ua.AttributeIDValue})
	}
	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()
	resp, err := c.Read(ctx, req)
	if err != nil {
		return nil, err
	}
	out := make([]float64, 0, len(resp.Results))
	for _, r := range resp.Results {
		if r == nil || r.Value == nil || r.Value.Value() == nil || r.Status != ua.StatusOK {
			out = append(out, 0)
			continue
		}
		out = append(out, toFloat(r.Value.Value()))
	}
	return out, nil
}

// upstreamWriteNode 使用 gopcua/opcua 写入节点值。
func upstreamWriteNode(name, nodeID string, v float64) error {
	upstreamOpcuaClients.mu.Lock()
	c := upstreamOpcuaClients.clients[name]
	upstreamOpcuaClients.mu.Unlock()
	if c == nil {
		return fmt.Errorf("opcua: session %s not connected", name)
	}
	nid, err := ua.ParseNodeID(nodeID)
	if err != nil {
		return err
	}
	val := ua.MustVariant(v)
	req := &ua.WriteRequest{NodesToWrite: []*ua.WriteValue{{NodeID: nid, AttributeID: ua.AttributeIDValue, Value: &ua.DataValue{Value: val}}}}
	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()
	resp, err := c.Write(ctx, req)
	if err != nil {
		return err
	}
	for _, r := range resp.Results {
		if r != ua.StatusOK {
			return fmt.Errorf("opcua: write status %v", r)
		}
	}
	return nil
}

// upstreamCanonicalNodeID 用 awcullen/opcua 解析并规范化 NodeId 字符串。
func upstreamCanonicalNodeID(s string) (string, error) {
	n := aua.ParseNodeID(s)
	switch id := n.(type) {
	case aua.NodeIDNumeric:
		return id.String(), nil
	case aua.NodeIDString:
		return id.String(), nil
	case aua.NodeIDGUID:
		return id.String(), nil
	case aua.NodeIDOpaque:
		return id.String(), nil
	default:
		return "", fmt.Errorf("opcua: invalid node id %q", s)
	}
}

func toFloat(v interface{}) float64 {
	switch x := v.(type) {
	case float64:
		return x
	case float32:
		return float64(x)
	case int:
		return float64(x)
	case int16:
		return float64(x)
	case int32:
		return float64(x)
	case int64:
		return float64(x)
	case uint16:
		return float64(x)
	case uint32:
		return float64(x)
	case uint64:
		return float64(x)
	case bool:
		if x {
			return 1
		}
		return 0
	default:
		return 0
	}
}

var _ = time.Now
