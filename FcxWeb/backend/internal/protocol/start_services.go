// Package protocol —— FcxWeb 逆向还原（StartServices.go）。
// 协议层统一入口：全部协议采集的启动/停止/重载/基础设施与角色监视。
package protocol

import (
	"log"
	"sync"
	"time"

	"fcxweb/backend/internal/lifecycle"
	"fcxweb/backend/internal/protocol/bacnet"
	"fcxweb/backend/internal/protocol/cjt188"
	"fcxweb/backend/internal/protocol/comli"
	"fcxweb/backend/internal/protocol/datainterface"
	"fcxweb/backend/internal/protocol/dlt645"
	"fcxweb/backend/internal/protocol/dnp3"
	"fcxweb/backend/internal/protocol/ethernetip"
	"fcxweb/backend/internal/protocol/fins"
	"fcxweb/backend/internal/protocol/gb28181server"
	"fcxweb/backend/internal/protocol/hj212"
	"fcxweb/backend/internal/protocol/iec104"
	"fcxweb/backend/internal/protocol/iec61850"
	"fcxweb/backend/internal/protocol/modbus"
	"fcxweb/backend/internal/protocol/mqtt"
	"fcxweb/backend/internal/protocol/mqttbroken"
	"fcxweb/backend/internal/protocol/netnode"
	"fcxweb/backend/internal/protocol/opcua"
	"fcxweb/backend/internal/protocol/opcuapub"
	"fcxweb/backend/internal/protocol/plugs"
	"fcxweb/backend/internal/protocol/sl651"
	"fcxweb/backend/internal/protocol/snmp"
	"fcxweb/backend/internal/protocol/websocket"
)

// roleWatchOnce 保证主备角色监听协程只启动一次。
var roleWatchOnce sync.Once

// asyncProtocolStart 以独立协程启动阻塞式协议入口并带 panic 隔离。
func asyncProtocolStart(itemName string, callback func()) func() error {
	return func() error {
		safeProtocolGo(itemName, callback)
		return nil
	}
}

func noopStop() error { return nil }

// buildDefaultLifecycle 构建全局协议注册表：每项均可热启动/停止/重载。
func buildDefaultLifecycle() *LifecycleManager {
	manager := NewLifecycleManager()
	register := func(spec ProtocolSpec) {
		if err := manager.Register(spec); err != nil {
			log.Printf("[protocol] 注册协议 %s 失败: %v", spec.Name, err)
		}
	}

	register(ProtocolSpec{
		Name:  "modbus",
		Start: asyncProtocolStart("modbus.ModbusGatherStart", modbus.ModbusGatherStart),
		Stop: func() error {
			modbus.ModbusCloseChan()
			return nil
		},
	})
	register(ProtocolSpec{
		Name:  "iec61850",
		Start: asyncProtocolStart("iec61850.Iec61850GatherStart", iec61850.Iec61850GatherStart),
		Stop: func() error {
			iec61850.IEC61850CloseChan()
			return nil
		},
	})
	register(ProtocolSpec{
		Name:  "bacnet",
		Start: asyncProtocolStart("bacnet.BacnetGatherStart", bacnet.BacnetGatherStart),
		Stop: func() error {
			bacnet.BacnetCloseChan()
			return nil
		},
	})
	register(ProtocolSpec{
		Name:  "opcua",
		Start: asyncProtocolStart("opcua.OpcuaGatherStart", opcua.OpcuaGatherStart),
		Stop: func() error {
			opcua.OpcuaCloseChan()
			return nil
		},
	})
	register(ProtocolSpec{
		Name:  "mqttbroken",
		Start: asyncProtocolStart("mqttbroken.MqttBrokenServer", mqttbroken.MqttBrokenServer),
		Stop: func() error {
			mqttbroken.MqttBrokenClose()
			return nil
		},
	})
	register(ProtocolSpec{
		Name:  "netnode-server",
		Group: "netnode",
		Start: asyncProtocolStart("netnode.NetNodeTcpServer", netnode.NetNodeTcpServer),
		Stop: func() error {
			netnode.NetNodeServerStop()
			return nil
		},
	})
	register(ProtocolSpec{
		Name:  "netnode-client",
		Group: "netnode",
		Start: asyncProtocolStart("netnode.NetNodeTcpClient", netnode.NetNodeTcpClient),
		Stop: func() error {
			netnode.NodeClientCloseChan()
			return nil
		},
	})
	register(ProtocolSpec{
		Name:  "websocket",
		Start: asyncProtocolStart("websocket.RunWebSocketServer", func() { websocket.RunWebSocketServer("") }),
		Stop: func() error {
			websocket.StopWebSocketServer()
			return nil
		},
	})
	register(ProtocolSpec{
		Name:  "websocket-queues",
		Group: "websocket",
		Start: asyncProtocolStart("websocket.Queues", func() {
			websocket.PthreadSendDataQueue()
			websocket.PthreadSendAlarmQueue()
			websocket.PthreadSendSystemDataQueue()
			websocket.PthreadSendNodeDataQueue()
			websocket.PthreadSendGB28181PositionQueue()
			websocket.PthreadSendGB28181PTZPositionQueue()
		}),
		Stop: func() error {
			websocket.StopWebSocketQueues()
			return nil
		},
	})
	register(ProtocolSpec{
		Name:  "ethernetip",
		Start: asyncProtocolStart("ethernetip.EthernetIPGatherStart", ethernetip.EthernetIPGatherStart),
		Stop: func() error {
			ethernetip.EthernetIPCloseChan()
			return nil
		},
	})
	register(ProtocolSpec{
		Name:  "comli",
		Start: asyncProtocolStart("comli.COMLIGatherStart", comli.COMLIGatherStart),
		Stop: func() error {
			comli.COMLICloseChan()
			return nil
		},
	})
	register(ProtocolSpec{
		Name:  "plugs",
		Start: asyncProtocolStart("plugs.PlugsGatherStart", plugs.PlugsGatherStart),
		Stop: func() error {
			plugs.PlugsCloseChan()
			return nil
		},
	})
	register(ProtocolSpec{
		Name:  "sl651",
		Start: asyncProtocolStart("sl651.SL651TcpServer", sl651.SL651TcpServer),
		Stop: func() error {
			sl651.SL651CloseChan()
			return nil
		},
	})
	register(ProtocolSpec{
		Name:  "fins",
		Start: asyncProtocolStart("fins.FinsGatherStart", fins.FinsGatherStart),
		Stop: func() error {
			fins.FinsCloseChan()
			return nil
		},
	})
	register(ProtocolSpec{
		Name:  "mqtt",
		Start: asyncProtocolStart("mqtt.MqttGatherStart", mqtt.MqttGatherStart),
		Stop: func() error {
			mqtt.MqttCloseChan()
			return nil
		},
	})
	register(ProtocolSpec{
		Name:  "hj212",
		Start: asyncProtocolStart("hj212.HJ212GatherStart", hj212.HJ212GatherStart),
		Stop: func() error {
			hj212.HJ212CloseChan()
			return nil
		},
	})
	register(ProtocolSpec{
		Name:  "cjt188",
		Start: asyncProtocolStart("cjt188.Cjt188GatherStart", cjt188.Cjt188GatherStart),
		Stop: func() error {
			cjt188.Cjt188CloseChan()
			return nil
		},
	})
	register(ProtocolSpec{
		Name:  "dlt645",
		Start: asyncProtocolStart("dlt645.DLT645GatherStart", dlt645.DLT645GatherStart),
		Stop: func() error {
			dlt645.DLT645CloseChan()
			return nil
		},
	})
	register(ProtocolSpec{
		Name:  "snmp",
		Start: asyncProtocolStart("snmp.SnmpServer", snmp.SnmpServer),
		Stop: func() error {
			snmp.SnmpCloseChan()
			return nil
		},
	})
	register(ProtocolSpec{
		Name:  "iec104",
		Start: asyncProtocolStart("iec104.Iec104GatherStart", iec104.Iec104GatherStart),
		Stop: func() error {
			iec104.IEC104CloseChan()
			return nil
		},
	})
	register(ProtocolSpec{
		Name:  "dnp3",
		Start: asyncProtocolStart("dnp3.DNP3GatherStart", dnp3.DNP3GatherStart),
		Stop: func() error {
			dnp3.DNP3CloseChan()
			return nil
		},
	})
	register(ProtocolSpec{
		Name:  "opcuapub",
		Start: asyncProtocolStart("opcuapub.StartServer", opcuapub.StartServer),
		Stop: func() error {
			opcuapub.StopServer()
			return nil
		},
	})
	register(ProtocolSpec{
		Name:  "gb28181server",
		Start: gb28181server.Start,
		Stop: func() error {
			gb28181server.Stop()
			return nil
		},
	})
	register(ProtocolSpec{
		Name:  "datainterface",
		Start: asyncProtocolStart("datainterface.StartAllInterface", datainterface.StartAllInterface),
		Stop: func() error {
			datainterface.StopAllInterfaces()
			return nil
		},
	})
	return manager
}

// startProtocol 启动协议层（可重入）：仅当当前节点为 active 时拉起，否则等待角色切换。
func startProtocol() {
	StartRoleWatcher()
	if lifecycle.IsActive() {
		_ = StartProtocols()
	}
}

// StartRoleWatcher 启动主备角色监听协程（单例）。
func StartRoleWatcher() {
	roleWatchOnce.Do(func() {
		go WatchRole()
	})
}

// ProtocolsClose 关闭全部协议采集与基础设施。
func ProtocolsClose() {
	_ = StopProtocols()
}

// stopProtocolWorkers 兼容旧调用：停止全部协议 worker。
func stopProtocolWorkers() {
	_ = StopProtocols()
}

// WatchRole 监视主备角色：active 启动全部协议，standby/fencing 停止全部协议。
func WatchRole() {
	if lifecycle.IsActive() {
		_ = StartProtocols()
	} else {
		_ = StopProtocols()
	}
	last := lifecycle.Current()
	for {
		next := lifecycle.WaitChange(last, 5*time.Second)
		if next == last {
			continue
		}
		last = next
		if next == lifecycle.StateActive {
			log.Printf("[protocol] 角色切换为 active，启动协议采集")
			if err := StartProtocols(); err != nil {
				log.Printf("[protocol] 启动协议失败: %v", err)
			}
		} else {
			log.Printf("[protocol] 角色切换为 %s，停止协议采集", lifecycle.Active())
			if err := StopProtocols(); err != nil {
				log.Printf("[protocol] 停止协议失败: %v", err)
			}
		}
	}
}

// safeProtocolGo 以 recover 保护启动单个协议协程。
func safeProtocolGo(itemName string, callbackFunc func()) {
	go func() {
		defer func() {
			if goValue := recover(); goValue != nil {
				log.Printf("[protocol] %s 启动失败: %v", itemName, goValue)
			}
		}()
		callbackFunc()
	}()
}
