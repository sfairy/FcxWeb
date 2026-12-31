// Package netnode —— ISMServer 逆向还原（netnodeServer.go）。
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
	ctlRecords  map[string]*nodeRecord
	conns       map[string]*nodeConnection
	closed      bool
	closeSignal chan struct{}
	ready       chan struct{}
	once        sync.Once
}

// httpHandler 适配 http.Handler。
var _ http.Handler = (*ISMNetNodeServerCtl)(nil)
