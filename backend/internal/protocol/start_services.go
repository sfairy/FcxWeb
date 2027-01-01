// Package protocol —— ISMServer 逆向还原（StartServices.go）。
// 协议层统一入口：全部协议采集的启动/停止/基础设施与角色监视。
package protocol

import (
	"log"
	"sync"
	"time"

	"fcxweb/backend/internal/lifecycle"
	"fcxweb/backend/internal/protocol/bacnet"
	"fcxweb/backend/internal/protocol/cjt188"
	"fcxweb/backend/internal/protocol/comli"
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

// protocolOnce 协议启动幂等标记。
var protocolOnce sync.Once

// startProtocolInfrastructure 启动协议基础设施：
// 各协议采集入口逐个拉起（每协议独立协程 + recover 隔离）。
func startProtocolInfrastructure() {
	safeProtocolGo("modbus.ModbusGatherStart", modbus.ModbusGatherStart)
	safeProtocolGo("iec61850.Iec61850GatherStart", iec61850.Iec61850GatherStart)
	safeProtocolGo("bacnet.BacnetGatherStart", bacnet.BacnetGatherStart)
	safeProtocolGo("opcua.OpcuaGatherStart", opcua.OpcuaGatherStart)
	safeProtocolGo("mqttbroken.MqttBrokenServer", mqttbroken.MqttBrokenServer)
	go watchProtocolRole()
	safeProtocolGo("netnode.NetNodeTcpServer", netnode.NetNodeTcpServer)
	safeProtocolGo("netnode.NetNodeTcpClient", netnode.NetNodeTcpClient)
	safeProtocolGo("websocket.RunWebSocketServer", func() { websocket.RunWebSocketServer("") })
	// websocket 推送线程（legacy/analysis/symbols.json 原符号：PthreadSendDataQueue/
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
	safeProtocolGo("mqtt.MqttGatherStart", mqtt.MqttGatherStart)
	safeProtocolGo("hj212.HJ212GatherStart", hj212.HJ212GatherStart)
	safeProtocolGo("cjt188.Cjt188GatherStart", cjt188.Cjt188GatherStart)
	safeProtocolGo("dlt645.DLT645GatherStart", dlt645.DLT645GatherStart)
	safeProtocolGo("snmp.SnmpServer", snmp.SnmpServer)
	safeProtocolGo("iec104.Iec104GatherStart", iec104.Iec104GatherStart)
	safeProtocolGo("dnp3.DNP3GatherStart", dnp3.DNP3GatherStart)
	safeProtocolGo("opcuapub.StartServer", opcuapub.StartServer)
	// GB28181 SIP 服务端（B2 批次接线）：conf/gb28181Server.json 存在且 enable=true
	// 时监听 UDP:5060（legacy/contracts/routes.json non_http_services 登记）；
	// start() 经 sync.Once 幂等，与控制器 GB28181ServerAdvancedControl 的
	// BridgeStart 共用同一单例，重复调用无副作用；配置缺失/端口被占时
	// 仅记录启动错误不阻塞其他协议。
	safeProtocolGo("gb28181server.Start", func() {
		if err := gb28181server.Start(); err != nil {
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
	mqtt.MqttCloseChan()
	hj212.HJ212CloseChan()
	cjt188.Cjt188CloseChan()
	dlt645.DLT645CloseChan()
	snmp.SnmpCloseChan()
	iec104.IEC104CloseChan()
	dnp3.DNP3CloseChan()
	opcuapub.StopServer()
}

// watchProtocolRole 监视主备角色：切换时重启协议采集（备机接管后重新拉起）。
func watchProtocolRole() {
	last := lifecycle.Active()
	for {
		cur := lifecycle.Active()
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
