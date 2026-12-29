// Package netnode —— ISMServer 逆向还原（netnodeserver.go）。
package netnode

import (
	"net/http"
	"sync"
)

// ISMNetNodeServerCtl 网络节点服务端控制器。
type ISMNetNodeServerCtl struct {
	handler *ISMNetNodeServerHandlerCtl
	mu      sync.Mutex
	closed  bool
}

// ISMNetNodeServerHandlerCtl 网络节点处理器。
type ISMNetNodeServerHandlerCtl struct {
	mu          sync.Mutex
	records     map[string]*nodeRecord
	conns       map[string]*nodeConnection
	closed      bool
	closeSignal chan struct{}
	ready       chan struct{}
	once        sync.Once
}

func netnodeServerRuntimeEvent() {
	// 逆向还原：运行事件钩子——服务端表刷新由 DealWithOffLine/touch 维护，此处为事件收尾占位。
}

// httpHandler 适配 http.Handler。
var _ http.Handler = (*ISMNetNodeServerCtl)(nil)
