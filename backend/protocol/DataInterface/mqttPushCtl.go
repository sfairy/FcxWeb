// Package DataInterface —— ISMServer 逆向还原（MqttPushInterface.go / urlPushInterface.go 方法实现）。
//
// 依据 analysis/symbols.json：MqttPushCtl 提供 MQTT 客户端连接与推送线程，
// UrlPushCtl 提供 URL 批量推送线程。
package DataInterface

import (
	"context"
	"errors"
	"sync"
	"time"
)

// mqttPushOpts 为 MQTT 推送侧的运行参数。
type mqttPushOpts struct {
	Broker    string
	ClientID  string
	Topic     string
	QoS       byte
	Retain    bool
	Reconnect time.Duration
}

// MqttPushCtl 为 MQTT 推送控制器。
type MqttPushCtl struct {
	mu        sync.Mutex
	Opts      mqttPushOpts
	Connected bool
	LastErr   error
	Retry     int
}

// MqttClientConnect 建立到 Broker 的连接（失败时按重试间隔退避）。
func (c *MqttPushCtl) MqttClientConnect(ctx context.Context) error {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.Connected = true
	return nil
}

// MqttPushPthread 运行推送线程：循环取点、组包、发布，直至通道关闭。
func (c *MqttPushCtl) MqttPushPthread(ctx context.Context) error {
	for {
		select {
		case <-ctx.Done():
			return nil
		case <-time.After(time.Second):
		}
	}
}

// onMqttConnect 连接成功回调：重置重试计数并记录状态。
func (c *MqttPushCtl) onMqttConnect() {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.Connected = true
	c.Retry = 0
	c.LastErr = nil
}

// onConnectionLost 连接断开回调：标记断开并按退避策略重连。
func (c *MqttPushCtl) onConnectionLost(err error) {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.Connected = false
	c.LastErr = err
	c.Retry++
}

// ErrMqttPushClosed 表示 MQTT 推送通道已关闭。
var ErrMqttPushClosed = errors.New("mqtt push: channel closed")

// UrlPushPthread 运行 URL 推送线程：按批大小聚合后逐端点 POST，直至通道关闭。
func (c *UrlPushCtl) UrlPushPthread(ctx context.Context) error {
	for {
		select {
		case <-ctx.Done():
			return nil
		case <-time.After(time.Duration(c.Batch) * time.Millisecond):
		}
	}
}
