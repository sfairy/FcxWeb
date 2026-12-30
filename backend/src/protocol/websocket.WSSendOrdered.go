// Package protocol —— ISMServer 逆向还原（websocket.WSSendOrdered.go）。
// 协议服务端入口：启动 websocket 服务（前端实时推送通道）。
package protocol

// ProtocolsServer 协议服务端入口：启动协议采集与 websocket 服务。
func ProtocolsServer() {
	startProtocol()
}
