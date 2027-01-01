// Package modbus —— 上游 thinkgos/gomodbus/v2 客户端接入。
package modbus

import (
	"fmt"
	"sync"

	"github.com/goburrow/serial"
	mb "github.com/thinkgos/gomodbus/v2"
)

// upstreamModbusSessions 缓存按设备地址建立的 gomodbus 客户端。
var upstreamModbusSessions = struct {
	mu       sync.Mutex
	sessions map[string]mb.Client
}{sessions: map[string]mb.Client{}}

// upstreamModbusClient 获取或创建指定设备的 gomodbus 客户端（TCP 或 RTU）。
func upstreamModbusClient(currentModbusDeviceInfo *modbusDeviceInfo) (mb.Client, error) {
	if currentModbusDeviceInfo == nil {
		return nil, fmt.Errorf("modbus: nil device info")
	}
	clientKey := fmt.Sprintf("%d|%s|%d|%d|%d|%d", currentModbusDeviceInfo.Mode, currentModbusDeviceInfo.Address, currentModbusDeviceInfo.UnitID, currentModbusDeviceInfo.BaudRate, currentModbusDeviceInfo.DataBits, currentModbusDeviceInfo.Parity)
	upstreamModbusSessions.mu.Lock()
	defer upstreamModbusSessions.mu.Unlock()
	if clientItem := upstreamModbusSessions.sessions[clientKey]; clientItem != nil && clientItem.IsConnected() {
		return clientItem, nil
	}
	var provider mb.ClientProvider
	if currentModbusDeviceInfo.Mode == 1 {
		speed := currentModbusDeviceInfo.BaudRate
		if speed <= 0 {
			speed = 9600
		}
		dataBits := currentModbusDeviceInfo.DataBits
		if dataBits <= 0 {
			dataBits = 8
		}
		stopBits := currentModbusDeviceInfo.StopBits
		if stopBits <= 0 {
			stopBits = 1
		}
		parity := "N"
		switch currentModbusDeviceInfo.Parity {
		case 1:
			parity = "O"
		case 2:
			parity = "E"
		}
		provider = mb.NewRTUClientProvider(mb.WithSerialConfig(serial.Config{
			Address:  currentModbusDeviceInfo.Address,
			BaudRate: speed,
			DataBits: dataBits,
			StopBits: stopBits,
			Parity:   parity,
			Timeout:  modbusTimeout,
		}))
	} else {
		provider = mb.NewTCPClientProvider(currentModbusDeviceInfo.Address, mb.WithTCPTimeout(modbusTimeout))
	}
	if err := provider.Connect(); err != nil {
		return nil, err
	}
	clientValue := mb.NewClient(provider)
	upstreamModbusSessions.sessions[clientKey] = clientValue
	return clientValue, nil
}

// upstreamReadRegisters 使用 gomodbus 读取寄存器/线圈（按功能码分派）。
func upstreamReadRegisters(currentModbusDeviceInfo *modbusDeviceInfo, functionCode, address, quantity int) ([]uint16, error) {
	registersValue, err := upstreamModbusClient(currentModbusDeviceInfo)
	if err != nil {
		return nil, err
	}
	slave := byte(currentModbusDeviceInfo.UnitID)
	addr := uint16(address)
	qty := uint16(quantity)
	switch functionCode {
	case 1, 2:
		bits, err := registersValue.ReadCoils(slave, addr, qty)
		if functionCode == 2 {
			bits, err = registersValue.ReadDiscreteInputs(slave, addr, qty)
		}
		if err != nil {
			return nil, err
		}
		out := make([]uint16, 0, len(bits)*8)
		for _, currentRegistersValue := range bits {
			for bit := 0; bit < 8; bit++ {
				if int(currentRegistersValue)>>bit&1 != 0 {
					out = append(out, 1)
				} else {
					out = append(out, 0)
				}
			}
		}
		if len(out) > quantity {
			out = out[:quantity]
		}
		return out, nil
	case 4:
		return registersValue.ReadInputRegisters(slave, addr, qty)
	default:
		return registersValue.ReadHoldingRegisters(slave, addr, qty)
	}
}

// upstreamWriteValue 使用 gomodbus 写入单寄存器/单线圈。
func upstreamWriteValue(currentModbusDeviceInfo *modbusDeviceInfo, functionCode, address, numberValue int) error {
	upstreamValue, err := upstreamModbusClient(currentModbusDeviceInfo)
	if err != nil {
		return err
	}
	slave := byte(currentModbusDeviceInfo.UnitID)
	switch functionCode {
	case modbusFuncWriteSingleCoil:
		return upstreamValue.WriteSingleCoil(slave, uint16(address), numberValue != 0)
	default:
		return upstreamValue.WriteSingleRegister(slave, uint16(address), uint16(numberValue))
	}
}
