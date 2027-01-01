// Package netnode —— FcxWeb 逆向还原（netnodeServer.go）。
package netnode

import (
	"net/http"
	"sync"
)

// FcxWebNetNodeServerCtl 网络节点服务端控制器。
type FcxWebNetNodeServerCtl struct {
	handler *FcxWebNetNodeServerHandlerCtl
	mu      sync.Mutex
	closed  bool
}

// FcxWebNetNodeServerHandlerCtl 网络节点处理器。
type FcxWebNetNodeServerHandlerCtl struct {
	mu          sync.Mutex
	ctlRecords  map[string]*nodeRecord
	conns       map[string]*nodeConnection
	closed      bool
	closeSignal chan struct{}
	ready       chan struct{}
	once        sync.Once
}

// httpHandler 适配 http.Handler。
var _ http.Handler = (*FcxWebNetNodeServerCtl)(nil)
