// Package protocol —— ISMServer 逆向还原（bacnet.BacnetGatherStart.go）。
// 协议层统一入口：全部协议采集的启动/停止/基础设施与角色监视。
package protocol

import (
	"log"
	"sync"
	"time"

	"ISMServer/protocol/MqttBroken"
	"ISMServer/protocol/bacnet"
	"ISMServer/protocol/comli"
	"ISMServer/protocol/ethernetip"
	"ISMServer/protocol/fins"
	"ISMServer/protocol/gb28281Server"
	"ISMServer/protocol/iec61850"
	"ISMServer/protocol/modbus"
	"ISMServer/protocol/netnode"
	"ISMServer/protocol/opcua"
	"ISMServer/protocol/plugs"
	"ISMServer/protocol/sl651"
	"ISMServer/protocol/websocket"
	"ISMServer/runstate"
)

// protocolOnce 协议启动幂等标记。
var protocolOnce sync.Once

// startProtocolInfrastructure 启动协议基础设施：
// 各协议采集入口逐个拉起（每协议独立协程 + recover 隔离）。
func startProtocolInfrastructure() {
	safeProtocolGo("modbus.ModbusGatherStart", modbus.ModbusGatherStart)
	safeProtocolGo("iec61850.Iec61850GatherStart", iec61850.Iec61850GatherStart)
	safeProtocolGo("bacnet.BacnetGatherStart", bacnet.BacnetGatherStart)
	safeProtocolGo("opcua.OpcuaGatherStart", opcua.OpcuaGatherStart)
	safeProtocolGo("MqttBroken.MqttBrokenServer", MqttBroken.MqttBrokenServer)
	go watchProtocolRole()
	safeProtocolGo("netnode.NetNodeTcpServer", netnode.NetNodeTcpServer)
	safeProtocolGo("netnode.NetNodeTcpClient", netnode.NetNodeTcpClient)
	safeProtocolGo("websocket.RunWebSocketServer", func() { websocket.RunWebSocketServer("") })
	// websocket 推送线程（analysis/symbols.json 原符号：PthreadSendDataQueue/
	// PthreadSendAlarmQueue/…为顶层导出符号）：各通道独立协程，空队列时空转，
	// 无连接时直接 continue，无端口/DB 副作用。
	safeProtocolGo("websocket.PthreadSendDataQueue", websocket.PthreadSendDataQueue)
	safeProtocolGo("websocket.PthreadSendAlarmQueue", websocket.PthreadSendAlarmQueue)
	safeProtocolGo("websocket.PthreadSendSystemDataQueue", websocket.PthreadSendSystemDataQueue)
	safeProtocolGo("websocket.PthreadSendNodeDataQueue", websocket.PthreadSendNodeDataQueue)
	safeProtocolGo("websocket.PthreadSendGB28181PositionQueue", websocket.PthreadSendGB28181PositionQueue)
	safeProtocolGo("websocket.PthreadSendGB28181PTZPositionQueue", websocket.PthreadSendGB28181PTZPositionQueue)
	safeProtocolGo("ethernetip.EthernetIPGatherStart", ethernetip.EthernetIPGatherStart)
	safeProtocolGo("comli.COMLIGatherStart", comli.COMLIGatherStart)
	safeProtocolGo("plugs.PlugsGatherStart", plugs.PlugsGatherStart)
	safeProtocolGo("sl651.SL651TcpServer", sl651.SL651TcpServer)
	safeProtocolGo("fins.FinsGatherStart", fins.FinsGatherStart)
	// GB28181 SIP 服务端（B2 批次接线）：conf/gb28181Server.json 存在且 enable=true
	// 时监听 UDP:5060（contracts/routes.json non_http_services 登记）；
	// start() 经 sync.Once 幂等，与控制器 GB28181ServerAdvancedControl 的
	// BridgeStart 共用同一单例，重复调用无副作用；配置缺失/端口被占时
	// 仅记录启动错误不阻塞其他协议。
	safeProtocolGo("gb28281Server.Start", func() {
		if err := gb28281Server.Start(); err != nil {
			log.Printf("[protocol] gb28281Server 启动失败: %v", err)
		}
	})
}

// startProtocol 启动协议层（幂等）：基础设施一次拉起。
func startProtocol() {
	protocolOnce.Do(startProtocolInfrastructure)
}

// ProtocolsClose 关闭全部协议采集：逐协议关闭通道（采集循环自行退出）。
func ProtocolsClose() {
	stopProtocolWorkers()
}

// stopProtocolWorkers 停止协议 worker：关闭各协议通道。
func stopProtocolWorkers() {
	iec61850.IEC61850CloseChan()
	bacnet.BacnetCloseChan()
	modbus.ModbusCloseChan()
	opcua.OpcuaCloseChan()
	netnode.NodeClientCloseChan()
}

// watchProtocolRole 监视主备角色：切换时重启协议采集（备机接管后重新拉起）。
func watchProtocolRole() {
	last := runstate.Active()
	for {
		cur := runstate.Active()
		if cur != last {
			last = cur
			log.Printf("[protocol] 角色切换 %s，重启协议采集", cur)
			ProtocolsClose()
			startProtocol()
		}
		time.Sleep(5 * time.Second)
	}
}

// safeProtocolGo 以 recover 保护启动单个协议协程。
func safeProtocolGo(name string, fn func()) {
	go func() {
		defer func() {
			if r := recover(); r != nil {
				log.Printf("[protocol] %s 启动失败: %v", name, r)
			}
		}()
		fn()
	}()
}
