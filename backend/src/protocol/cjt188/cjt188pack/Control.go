// Package cjt188pack —— CJT188 控制码编解码（Control.go）。
package cjt188pack

// Control 为 CJT188 控制码与状态字节。
type Control struct {
	// Code 功能码（低 6 位）
	Code byte
	// Dir 方向位
	Dir byte
	// Started 启动标志
	Started bool
	// CS 状态字节，按位记录设备状态
	CS uint8
}

// NewControl 以功能码构造控制码。
func NewControl(code byte) *Control {
	return &Control{Code: code & 0x3F, Dir: cjt188DirToMeter, Started: true}
}

// Encode 编码 1 字节控制码。
func (control *Control) Encode() []byte {
	controlValue := control.Code & 0x3F
	if control.Dir != 0 {
		controlValue |= 0x80
	}
	if control.Started {
		controlValue |= cjt188StartFlag
	}
	return []byte{controlValue}
}

// Reset 复位控制码（复位功能 + 清除状态字节）。
func (control *Control) Reset() {
	control.Code = cjt188CtrlReset
	control.CS = 0
	control.Started = true
}

// SetState 置位状态字节的第 idx 位。
func (control *Control) SetState(itemIndex uint, on bool) {
	if itemIndex > 7 {
		return
	}
	if on {
		control.CS |= 1 << itemIndex
		return
	}
	control.CS &^= 1 << itemIndex
}

// SetStates 一次性写入完整状态字节。
func (control *Control) SetStates(cs uint8) { control.CS = cs }

// IsState 判断状态字节第 idx 位。
func (control *Control) IsState(itemIndex uint) bool {
	if itemIndex > 7 {
		return false
	}
	return control.CS&(1<<itemIndex) != 0
}

// IsStates 判断状态字节是否命中给定掩码的全部位。
func (control *Control) IsStates(mask uint8) bool { return control.CS&mask == mask }
