// Package netnode —— ISMServer 逆向还原（netnodeserver.go）。
package netnode

import (
	"log"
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

// netnodeServerRuntimeEvent 服务端运行事件收尾：节点表刷新由
// DealWithOffLine/touch 维护，此处仅做事件日志输出（排障审计）。
func netnodeServerRuntimeEvent() {
	log.Println("[netnode] server runtime event")
}

// httpHandler 适配 http.Handler。
var _ http.Handler = (*ISMNetNodeServerCtl)(nil)
