// Package DataInterface —— ISMServer 逆向还原（MqttPushInterface.go）。
package datainterface

import (
	"context"
	"log"
	"sync"
	"time"
)

// mqttIfMu / mqttIfCh 为 MQTT 推送数据接口通道。
var (
	mqttIfMu sync.Mutex
	mqttIfCh = make(chan struct{})
	MqttWg   sync.WaitGroup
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

// MqttPushInterfaceStart 读取 interface_type=3 配置，逐个建立 MQTT 推送会话。
func MqttPushInterfaceStart() {
	for {
		mqttIfMu.Lock()
		ch := mqttIfCh
		mqttIfMu.Unlock()
		if isMqttPushChanClose() {
			resetMqttPushInterfaceChan()
			mqttIfMu.Lock()
			ch = mqttIfCh
			mqttIfMu.Unlock()
		}

		pushRows := loadInterfaceRows(3)
		if len(pushRows) == 0 {
			select {
			case <-ch:
				return
			case <-time.After(time.Second):
				continue
			}
		}

		ctx, cancel := context.WithCancel(context.Background())
		var wg sync.WaitGroup
		for _, pushRow := range pushRows {
			var conf mqttPushData
			if err := parseFlexibleStringJSON(pushRow.InterfaceContent, &conf); err != nil {
				log.Printf("[MQTT] parse config failed: %s %v", pushRow.InterfaceUuid, err)
				continue
			}
			conf.InterfaceUUID = pushRow.InterfaceUuid
			conf.InterfaceName = pushRow.InterfaceName
			conf.ProjectUUID = pushRow.ProjectUuid
			conf.Subjects = splitCSV(conf.Subject)
			conf.Templates = loadTemplates(splitCSV(pushRow.InterfaceDataUuid))
			ctl := &MqttPushCtl{
				Host:          conf.Host,
				Port:          conf.Port.String(),
				ClientID:      conf.ID,
				User:          conf.User,
				Password:      conf.Password,
				Interval:      durationFromIntervalMs(int(conf.Interval)),
				Subjects:      conf.Subjects,
				Templates:     conf.Templates,
				InterfaceUUID: pushRow.InterfaceUuid,
				InterfaceName: pushRow.InterfaceName,
			}
			log.Printf("[MQTT] interface %s start broker=%s:%s topics=%d tpl=%d", pushRow.InterfaceName, conf.Host, conf.Port, len(conf.Subjects), len(conf.Templates))
			wg.Add(1)
			go func() {
				defer wg.Done()
				if err := ctl.MqttClientConnect(ctx); err != nil {
					log.Printf("[MQTT] connect failed: %v", err)
					return
				}
				_ = ctl.MqttPushPthread(ctx)
			}()
		}

		select {
		case <-ch:
			cancel()
			wg.Wait()
			return
		}
	}
}

// isMqttPushChanClose 报告 MQTT 推送接口通道是否已关闭。
func isMqttPushChanClose() bool {
	mqttIfMu.Lock()
	defer mqttIfMu.Unlock()
	return isChanClose(mqttIfCh)
}

// mqttPushRuntimeEvent 上报一次 MQTT 推送运行事件（通道关闭时清理状态）。
func mqttPushRuntimeEvent() {
	if !isMqttPushChanClose() {
		return
	}
	mqttPushRuntimeStateMu.Lock()
	if mqttPushRuntimeCtl != nil {
		mqttPushRuntimeCtl.onConnectionLost(ErrMqttPushClosed)
	}
	mqttPushRuntimeStateMu.Unlock()
}

var (
	mqttPushRuntimeStateMu sync.Mutex
	mqttPushRuntimeCtl     *MqttPushCtl
)

func resetMqttPushInterfaceChan() {
	mqttIfMu.Lock()
	defer mqttIfMu.Unlock()
	mqttIfCh = make(chan struct{})
}
