// Package DataInterface —— ISMServer 逆向还原。
// 依据: analysis/symbols.json（pclntab 符号）、analysis/schema.sql（ism.db）
package DataInterface

// StartAllInterface 顺序启动全部数据接口服务：
// IEC104 调试/接口、Modbus RTU/TCP 接口、MQTT 推送接口、URL 推送接口。
func StartAllInterface() {
	AllDataInterfaceServer()
	IEC104InterfaceStart()
	ModbusRTUInterfaceStart()
	ModbusTcpInterfaceStart()
	MqttPushInterfaceStart()
	UrlInterfaceStart()
	UrlPushInterfaceStart()
}
