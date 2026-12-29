// Package poc —— ISMServer 逆向还原（data_nodes.go）。
// 通用节点基类与错误定义。
package poc

import (
	"context"
	"errors"
	"fmt"
	"time"
)

// baseNode 节点通用实现：持有配置与初始化状态。
type baseNode struct {
	// nodeType 节点类型
	nodeType string
	// cfg 节点配置
	cfg map[string]interface{}
	// engine 所属引擎
	engine *Engine
	// inited 是否已初始化
	inited bool
}

// Type 返回节点类型。
func (n *baseNode) Type() string { return n.nodeType }

// Init 初始化节点配置。
func (n *baseNode) Init(ctx context.Context, cfg map[string]interface{}) error {
	if err := ctx.Err(); err != nil {
		return err
	}
	n.cfg = cfg
	n.inited = true
	return nil
}

// Destroy 释放节点资源。
func (n *baseNode) Destroy() {
	n.cfg = nil
	n.inited = false
}

// str 取字符串配置项。
func (n *baseNode) str(key, def string) string {
	if n.cfg == nil {
		return def
	}
	if v, ok := n.cfg[key].(string); ok && v != "" {
		return v
	}
	return def
}

// dataKey 返回节点绑定的数据键。
func (n *baseNode) dataKey() string { return n.str("data_key", "") }

// ErrNodeNotFound 节点未注册。
func ErrNodeNotFound(id string) error {
	return fmt.Errorf("poc: 节点未注册: %s", id)
}

// ErrWriteOutcomeUnknown 写入结果未知（既非成功也非明确失败）。
func ErrWriteOutcomeUnknown() error {
	return errors.New("poc: 写入结果未知")
}

// nowOrZero 时间归一：零值返回当前时间。
func nowOrZero(t time.Time) time.Time {
	if t.IsZero() {
		return time.Now()
	}
	return t
}
