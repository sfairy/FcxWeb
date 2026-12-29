// Package dnp3 —— ISMServer 逆向还原（dnp3Protocol.go）。
package dnp3

import (
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"sync"
	"time"
)

type DNP3Ctl struct{}

func DNP3CloseChan() {
	// 逆向还原：置全局关闭标记并关闭通道
	dnp3ChanMu.Lock()
	dnp3ChanClosed = true
	dnp3ChanMu.Unlock()
}

func getAdapterURL() string {
	// 逆向还原：适配网关基础地址（默认本机适配服务端口）
	return "http://127.0.0.1:8080"
}

func isDNP3ChanClose() bool {
	dnp3ChanMu.Lock()
	defer dnp3ChanMu.Unlock()
	return dnp3ChanClosed
}

func postAdapterRequestContext(ctx context.Context, url string, payload []byte) error {
	if ctx == nil {
		ctx = context.Background()
	}
	cctx, cancel := context.WithTimeout(ctx, 3*time.Second)
	defer cancel()
	req, err := http.NewRequestWithContext(cctx, http.MethodPost, url, bytes.NewReader(payload))
	if err != nil {
		return err
	}
	req.Header.Set("Content-Type", "application/json")
	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		return err
	}
	defer resp.Body.Close()
	if resp.StatusCode >= 300 {
		return fmt.Errorf("dnp3: adapter responded %d", resp.StatusCode)
	}
	return nil
}

// dnp3ChanMu 保护关闭标记。
var dnp3ChanMu sync.Mutex

// dnp3ChanClosed 全局关闭标记（DNP3CloseChan 置位）。
var dnp3ChanClosed bool

// dnp3DataContextMu 保护本地数据上下文。
var dnp3DataContextMu sync.RWMutex

// dnp3DataContext 本地数据上下文：点位 → 最近一次已提交的值。
var dnp3DataContext = map[string]string{}

// DNP3SetDataContext DNP3 写点位后更新数据上下文：
// 向适配网关 POST 一次写点请求，成功后把点位值提交进本地数据上下文缓存
// （读点回读 / 界面刷新使用）；通道已关闭或点位为空时报错。
func (ctl *DNP3Ctl) DNP3SetDataContext(ctx context.Context, pointKey, value string) error {
	if isDNP3ChanClose() {
		return fmt.Errorf("dnp3: channel closed")
	}
	if pointKey == "" {
		return fmt.Errorf("dnp3: empty point key")
	}
	payload, err := json.Marshal(map[string]string{"point": pointKey, "value": value})
	if err != nil {
		return err
	}
	if err := postAdapterRequestContext(ctx, getAdapterURL()+"/api/dnp3/write", payload); err != nil {
		return err
	}
	dnp3DataContextMu.Lock()
	dnp3DataContext[pointKey] = value
	dnp3DataContextMu.Unlock()
	return nil
}
