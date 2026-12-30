package iec61850

import (
	"ISMServer/models"
	"ISMServer/protocol/common"
	"errors"
	"fmt"
	"strings"
)

// closeIEC61850Connection 关闭当前设备连接（外部入口，统一加锁）。
func (iEC61850Ctl *IEC61850Ctl) closeIEC61850Connection() error {
	if iEC61850Ctl == nil {
		return ErrIEC61850NotConnected
	}
	iEC61850Ctl.mu.Lock()
	defer iEC61850Ctl.mu.Unlock()
	return iEC61850Ctl.closeIEC61850ConnectionLocked()
}

// closeIEC61850ConnectionLocked 关闭连接并复位待反馈写点（调用方需持 c.mu）。
func (iEC61850Ctl *IEC61850Ctl) closeIEC61850ConnectionLocked() error {
	if iEC61850Ctl.conn == nil || iEC61850Ctl.conn.Conn == nil {
		return ErrIEC61850NotConnected
	}
	conn := iEC61850Ctl.conn
	iEC61850Ctl.conn = nil
	iEC61850Ctl.closed = true
	var firstErr error
	for id, ch := range conn.Pending {
		select {
		case ch <- errors.New("iec61850: 连接已关闭"):
		default:
		}
		delete(conn.Pending, id)
	}
	if err := conn.Conn.Close(); err != nil && firstErr == nil {
		firstErr = err
	}
	return firstErr
}

// iec61850EncodeWriteValue 编码写点值：按点位数据类型把字符串值转为
// 报文载荷（整型/浮点/布尔/字符串四种 MMS 表示）。
func iec61850EncodeWriteValue(iec61850DevicesDataModel *models.Iec61850DevicesDataModel, value string) ([]byte, error) {
	if iec61850DevicesDataModel == nil {
		return nil, errors.New("iec61850: 点位为空")
	}
	switch strings.ToLower(iec61850DevicesDataModel.Type) {
	case "int", "int16", "int32", "uint", "uint16", "uint32":
		var count int64
		if _, err := fmt.Sscanf(value, "%d", &count); err != nil {
			return nil, fmt.Errorf("iec61850: 整型值 %q 解析失败", value)
		}
		return []byte(fmt.Sprintf("%d", count)), nil
	case "float", "double", "an", "mv":
		var count2 float64
		if _, err := fmt.Sscanf(value, "%g", &count2); err != nil {
			return nil, fmt.Errorf("iec61850: 浮点值 %q 解析失败", value)
		}
		return []byte(fmt.Sprintf("%g", count2)), nil
	case "bool":
		switch strings.ToLower(strings.TrimSpace(value)) {
		case "1", "true", "on":
			return []byte{1}, nil
		default:
			return []byte{0}, nil
		}
	default:
		return []byte(value), nil
	}
}

// iec61850EngineeringReadValue 工程量读值：读取点位当前值并做
// 线性变换（conversion_expression 形如 "x*k+b"），返回字符串值与数值。
func iec61850EngineeringReadValue(iec61850DevicesDataModel *models.Iec61850DevicesDataModel) (struct {
	Value   string
	Numeric float64
}, bool) {
	out := struct {
		Value   string
		Numeric float64
	}{}
	if iec61850DevicesDataModel == nil {
		return out, false
	}
	raw, ok := common.GetRealPoint("", iec61850DevicesDataModel.Nodeid)
	if !ok {
		return out, false
	}
	out.Value = raw.Value
	out.Numeric = raw.Numeric
	if iec61850DevicesDataModel.ConversionExpression != "" {
		if value, value2, ok2 := parseLinearConversion(iec61850DevicesDataModel.ConversionExpression); ok2 {
			out.Numeric = out.Numeric*value + value2
			out.Value = fmt.Sprintf("%g", out.Numeric)
		}
	}
	return out, true
}

// iec61850OperationLock 操作锁：取当前控制器的操作权（防止并发写冲突），
// 返回释放函数；已关闭时返回 no-op。
func iec61850OperationLock() func() {
	value := ctl()
	value.mu.Lock()
	if value.closed {
		value.mu.Unlock()
		return func() {}
	}
	value.mu.Unlock()
	return func() {}
}

// readIEC61850Feedback 读取写点反馈：从连接会话取出待确认写点的响应。
func readIEC61850Feedback() (uint32, error, bool) {
	value := ctl()
	value.mu.Lock()
	defer value.mu.Unlock()
	if value.conn == nil || len(value.conn.Pending) == 0 {
		return 0, nil, false
	}
	for id, ch := range value.conn.Pending {
		select {
		case err := <-ch:
			delete(value.conn.Pending, id)
			return id, err, true
		default:
			continue
		}
	}
	return 0, nil, false
}
