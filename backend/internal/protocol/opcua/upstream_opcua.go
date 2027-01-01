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
func upstreamConnect(itemName string, ep *opcuaEndpoint) (*gopcua.Client, error) {
	if ep == nil || ep.URL == "" {
		return nil, fmt.Errorf("opcua: empty endpoint")
	}
	opts := []gopcua.Option{gopcua.SecurityPolicy(ep.SecurityPolicy)}
	if ep.User != "" {
		opts = append(opts, gopcua.AuthUsername(ep.User, ep.Password))
	}
	connectValue, err := gopcua.NewClient(ep.URL, opts...)
	if err != nil {
		return nil, err
	}
	timeout := ep.Timeout
	if timeout <= 0 {
		timeout = defaultTimeout
	}
	ctx, cancel := context.WithTimeout(context.Background(), timeout)
	defer cancel()
	if err := connectValue.Connect(ctx); err != nil {
		return nil, err
	}
	upstreamOpcuaClients.mu.Lock()
	if old := upstreamOpcuaClients.clients[itemName]; old != nil {
		_ = old.Close(context.Background())
	}
	upstreamOpcuaClients.clients[itemName] = connectValue
	upstreamOpcuaClients.mu.Unlock()
	return connectValue, nil
}

// upstreamReadNodes 使用 gopcua/opcua 读取节点值。
func upstreamReadNodes(itemName string, pts []opcuaPoint) ([]float64, error) {
	upstreamOpcuaClients.mu.Lock()
	nodesItem := upstreamOpcuaClients.clients[itemName]
	upstreamOpcuaClients.mu.Unlock()
	if nodesItem == nil {
		return nil, fmt.Errorf("opcua: session %s not connected", itemName)
	}
	req := &ua.ReadRequest{}
	for _, nodesValue := range pts {
		nid, err := ua.ParseNodeID(nodesValue.NodeID)
		if err != nil {
			return nil, err
		}
		req.NodesToRead = append(req.NodesToRead, &ua.ReadValueID{NodeID: nid, AttributeID: ua.AttributeIDValue})
	}
	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()
	resp, err := nodesItem.Read(ctx, req)
	if err != nil {
		return nil, err
	}
	out := make([]float64, 0, len(resp.Results))
	for _, currentNodesValue := range resp.Results {
		if currentNodesValue == nil || currentNodesValue.Value == nil || currentNodesValue.Value.Value() == nil || currentNodesValue.Status != ua.StatusOK {
			out = append(out, 0)
			continue
		}
		out = append(out, toFloat(currentNodesValue.Value.Value()))
	}
	return out, nil
}

// upstreamWriteNode 使用 gopcua/opcua 写入节点值。
func upstreamWriteNode(itemName, nodeID string, count float64) error {
	upstreamOpcuaClients.mu.Lock()
	nodeItem := upstreamOpcuaClients.clients[itemName]
	upstreamOpcuaClients.mu.Unlock()
	if nodeItem == nil {
		return fmt.Errorf("opcua: session %s not connected", itemName)
	}
	nid, err := ua.ParseNodeID(nodeID)
	if err != nil {
		return err
	}
	nodeValue := ua.MustVariant(count)
	req := &ua.WriteRequest{NodesToWrite: []*ua.WriteValue{{NodeID: nid, AttributeID: ua.AttributeIDValue, Value: &ua.DataValue{Value: nodeValue}}}}
	ctx, cancel := context.WithTimeout(context.Background(), defaultTimeout)
	defer cancel()
	resp, err := nodeItem.Write(ctx, req)
	if err != nil {
		return err
	}
	for _, currentNodeValue := range resp.Results {
		if currentNodeValue != ua.StatusOK {
			return fmt.Errorf("opcua: write status %v", currentNodeValue)
		}
	}
	return nil
}

// upstreamCanonicalNodeID 用 awcullen/opcua 解析并规范化 NodeId 字符串。
func upstreamCanonicalNodeID(text string) (string, error) {
	nodeValue := aua.ParseNodeID(text)
	switch recordID := nodeValue.(type) {
	case aua.NodeIDNumeric:
		return recordID.String(), nil
	case aua.NodeIDString:
		return recordID.String(), nil
	case aua.NodeIDGUID:
		return recordID.String(), nil
	case aua.NodeIDOpaque:
		return recordID.String(), nil
	default:
		return "", fmt.Errorf("opcua: invalid node id %q", text)
	}
}

func toFloat(rawFieldValue interface{}) float64 {
	switch currentFieldValueItem := rawFieldValue.(type) {
	case float64:
		return currentFieldValueItem
	case float32:
		return float64(currentFieldValueItem)
	case int:
		return float64(currentFieldValueItem)
	case int16:
		return float64(currentFieldValueItem)
	case int32:
		return float64(currentFieldValueItem)
	case int64:
		return float64(currentFieldValueItem)
	case uint16:
		return float64(currentFieldValueItem)
	case uint32:
		return float64(currentFieldValueItem)
	case uint64:
		return float64(currentFieldValueItem)
	case bool:
		if currentFieldValueItem {
			return 1
		}
		return 0
	default:
		return 0
	}
}

var _ = time.Now
