// Package DataInterface —— ISMServer 逆向还原。
package DataInterface

import "sync"

// StartAllInterface 并发启动全部数据接口服务：
// IEC104/Modbus TCP/RTU/MQTT 推送/URL 接入/URL 推送。
func StartAllInterface() {
	var wg sync.WaitGroup
	workers := []func(){
		IEC104InterfaceStart,
		ModbusTcpInterfaceStart,
		ModbusRTUInterfaceStart,
		MqttPushInterfaceStart,
		UrlInterfaceStart,
		UrlPushInterfaceStart,
	}
	for _, start := range workers {
		wg.Add(1)
		go func(handler func()) {
			defer wg.Done()
			handler()
		}(start)
	}
	wg.Wait()
}
