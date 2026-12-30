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
func upstreamModbusClient(info *modbusDeviceInfo) (mb.Client, error) {
	if info == nil {
		return nil, fmt.Errorf("modbus: nil device info")
	}
	key := fmt.Sprintf("%d|%s|%d|%d|%d|%d", info.Mode, info.Address, info.UnitID, info.BaudRate, info.DataBits, info.Parity)
	upstreamModbusSessions.mu.Lock()
	defer upstreamModbusSessions.mu.Unlock()
	if item := upstreamModbusSessions.sessions[key]; item != nil && item.IsConnected() {
		return item, nil
	}
	var provider mb.ClientProvider
	if info.Mode == 1 {
		speed := info.BaudRate
		if speed <= 0 {
			speed = 9600
		}
		dataBits := info.DataBits
		if dataBits <= 0 {
			dataBits = 8
		}
		stopBits := info.StopBits
		if stopBits <= 0 {
			stopBits = 1
		}
		parity := "N"
		switch info.Parity {
		case 1:
			parity = "O"
		case 2:
			parity = "E"
		}
		provider = mb.NewRTUClientProvider(mb.WithSerialConfig(serial.Config{
			Address:  info.Address,
			BaudRate: speed,
			DataBits: dataBits,
			StopBits: stopBits,
			Parity:   parity,
			Timeout:  modbusTimeout,
		}))
	} else {
		provider = mb.NewTCPClientProvider(info.Address, mb.WithTCPTimeout(modbusTimeout))
	}
	if err := provider.Connect(); err != nil {
		return nil, err
	}
	value := mb.NewClient(provider)
	upstreamModbusSessions.sessions[key] = value
	return value, nil
}

// upstreamReadRegisters 使用 gomodbus 读取寄存器/线圈（按功能码分派）。
func upstreamReadRegisters(info *modbusDeviceInfo, functionCode, address, quantity int) ([]uint16, error) {
	value, err := upstreamModbusClient(info)
	if err != nil {
		return nil, err
	}
	slave := byte(info.UnitID)
	addr := uint16(address)
	qty := uint16(quantity)
	switch functionCode {
	case 1, 2:
		bits, err := value.ReadCoils(slave, addr, qty)
		if functionCode == 2 {
			bits, err = value.ReadDiscreteInputs(slave, addr, qty)
		}
		if err != nil {
			return nil, err
		}
		out := make([]uint16, 0, len(bits)*8)
		for _, value2 := range bits {
			for bit := 0; bit < 8; bit++ {
				if int(value2)>>bit&1 != 0 {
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
		return value.ReadInputRegisters(slave, addr, qty)
	default:
		return value.ReadHoldingRegisters(slave, addr, qty)
	}
}

// upstreamWriteValue 使用 gomodbus 写入单寄存器/单线圈。
func upstreamWriteValue(info *modbusDeviceInfo, functionCode, address, value int) error {
	value2, err := upstreamModbusClient(info)
	if err != nil {
		return err
	}
	slave := byte(info.UnitID)
	switch functionCode {
	case modbusFuncWriteSingleCoil:
		return value2.WriteSingleCoil(slave, uint16(address), value != 0)
	default:
		return value2.WriteSingleRegister(slave, uint16(address), uint16(value))
	}
}
