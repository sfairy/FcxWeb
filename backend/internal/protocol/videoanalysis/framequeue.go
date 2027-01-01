// Package videoanalysis —— ISMServer 逆向还原（frameQueue.go）。
package videoanalysis

import "sync"

// packetQueue 有界包队列，满时丢弃最旧包（保延迟优先）
type packetQueue struct {
	mu        sync.Mutex
	cond      *sync.Cond
	queueList []Packet
	depth     int
	closed    bool
	codec     string
	chanMu    sync.Mutex
	waitCh    chan struct{}
}
