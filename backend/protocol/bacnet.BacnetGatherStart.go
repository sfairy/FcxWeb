// Package protocol —— ISMServer 逆向还原（bacnet.BacnetGatherStart.go）。
// 协议层统一入口：全部协议采集的启动/停止/基础设施与角色监视。
package protocol

import (
	"log"
	"sync"
	"time"

	"ISMServer/protocol/MqttBroken"
	"ISMServer/protocol/bacnet"
	"ISMServer/protocol/iec61850"
	"ISMServer/protocol/modbus"
	"ISMServer/protocol/netnode"
	"ISMServer/protocol/opcua"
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
	safeProtocolGo("netnode.NetNodeTcpServer", netnode.NetNodeTcpServer)
	safeProtocolGo("netnode.NetNodeTcpClient", netnode.NetNodeTcpClient)
	safeProtocolGo("websocket.RunWebSocketServer", func() { websocket.RunWebSocketServer("") })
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
