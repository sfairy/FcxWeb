// Package DataInterface —— ISMServer 逆向还原（MqttPushInterface.go）。
package DataInterface

import (
	"context"
	"sync"
)

// mqttIfMu / mqttIfCh 为 MQTT 推送数据接口通道。
var (
	mqttIfMu sync.Mutex
	mqttIfCh = make(chan struct{})
)

func MqttPushInterfaceCloseChan() {
	mqttIfMu.Lock()
	defer mqttIfMu.Unlock()
	select {
	case <-mqttIfCh:
	default:
		close(mqttIfCh)
	}
}

func MqttPushInterfaceStart() {
	mqttIfMu.Lock()
	ch := mqttIfCh
	mqttIfMu.Unlock()
	// 上一次关闭信号残留时重建通道，避免启动即退出。
	if isMqttPushChanClose() {
		resetMqttPushInterfaceChan()
		mqttIfMu.Lock()
		ch = mqttIfCh
		mqttIfMu.Unlock()
	}
	c := &MqttPushCtl{}
	go func() {
		select {
		case <-ch:
		}
	}()
	// 启动 MQTT 推送数据接口：先连接 Broker，再运行推送线程，失败即退出。
	_ = c.MqttClientConnect(context.Background())
	_ = c.MqttPushPthread(context.Background())
}

// isMqttPushChanClose 报告 MQTT 推送接口通道是否已关闭。
func isMqttPushChanClose() bool {
	select {
	case <-mqttIfCh:
		return true
	default:
		return false
	}
}

// mqttPushRuntimeEvent 上报一次 MQTT 推送运行事件（通道关闭时清理状态）。
func mqttPushRuntimeEvent() {
	if !isMqttPushChanClose() {
		return
	}
	c := &MqttPushCtl{}
	c.onConnectionLost(ErrMqttPushClosed)
}

func resetMqttPushInterfaceChan() {
	mqttIfMu.Lock()
	defer mqttIfMu.Unlock()
	mqttIfCh = make(chan struct{})
}
