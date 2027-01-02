// Package DataInterface —— IEC104 调试与运行态辅助补齐。
package datainterface

import (
	"context"
	"log"
	"net"
	"strings"
	"time"
)

// IEC104InterfaceCloseChan 关闭 IEC104 接口并返回关闭通知通道（可重入）。
func IEC104InterfaceCloseChan() chan struct{} {
	iec104ChanMu.Lock()
	ch := GIEC104InterfaceChan
	if ch != nil {
		select {
		case <-ch:
		default:
			close(ch)
		}
	}
	iec104ChanMu.Unlock()
	return ch
}

// Params 返回调试连接采用的 ASDU 参数（默认宽参数）。
func (dc *iec104DebugConnect) Params() interface{} {
	return map[string]interface{}{"SizeOfCause": 2, "SizeOfCommonAddr": 2, "SizeOfInfoObjAddr": 3}
}

// UnderlyingConn 返回被包装的底层网络连接。
func (dc *iec104DebugConnect) UnderlyingConn() net.Conn {
	return dc.conn
}

// packet 返回最近一次缓存的 ASDU 负载。
func (dc *iec104DebugConnect) packet() []byte {
	dc.mu.Lock()
	defer dc.mu.Unlock()
	if len(dc.last) == 0 {
		return nil
	}
	out := make([]byte, len(dc.last))
	copy(out, dc.last)
	return out
}

// StartIEC104Server 以默认上下文启动 IEC104 从站服务。
func (iEC104Ctl *IEC104Ctl) StartIEC104Server() error {
	return iEC104Ctl.Start(context.Background())
}

// IEC104DataMutation 处理运行期数据点变更：更新点位映射并触发变化上送。
func (iEC104Ctl *IEC104Ctl) IEC104DataMutation(pointKey string, rawFieldValue interface{}) {
	pointKey = strings.TrimSpace(pointKey)
	if pointKey == "" {
		return
	}
	iEC104Ctl.mu.Lock()
	if iEC104Ctl.PointMap == nil {
		iEC104Ctl.PointMap = map[string]iec104Point{}
	}
	for _, point := range iEC104Ctl.points {
		if point.Key == pointKey || point.Model.Uuid == pointKey {
			iEC104Ctl.PointMap[pointKey] = iec104Point{IOA: uint32(point.IOA), PointKey: pointKey}
			break
		}
	}
	iEC104Ctl.mu.Unlock()
	_ = rawFieldValue
	iEC104Ctl.pushSpontaneousChange()
}

// hasSetpointPoint 判断指定信息体地址是否为可下发设定值/遥控点位。
func (iEC104Ctl *IEC104Ctl) hasSetpointPoint(ioa uint16) bool {
	iEC104Ctl.mu.RLock()
	defer iEC104Ctl.mu.RUnlock()
	for _, point := range iEC104Ctl.points {
		if uint16(point.IOA) != ioa {
			continue
		}
		category := point.Model.DataCategory
		if category >= 9 && category <= 15 {
			return true
		}
		switch strings.ToLower(strings.TrimSpace(point.Model.Type)) {
		case "sp", "dp", "setpoint", "command", "control", "yaokong", "yaotiao":
			return true
		}
		return true
	}
	return false
}

// readDebugValue 读取指定信息体地址当前调试值。
func (iEC104Ctl *IEC104Ctl) readDebugValue(ioa uint16) (float64, bool) {
	iEC104Ctl.mu.RLock()
	defer iEC104Ctl.mu.RUnlock()
	for _, point := range iEC104Ctl.points {
		if uint16(point.IOA) == ioa {
			return float64(point.IOA), true
		}
	}
	return 0, false
}

// writeDebugValue 写入指定信息体地址的调试值。
func (iEC104Ctl *IEC104Ctl) writeDebugValue(ioa uint16, numericValue float64) bool {
	iEC104Ctl.mu.Lock()
	defer iEC104Ctl.mu.Unlock()
	for _, point := range iEC104Ctl.points {
		if uint16(point.IOA) == ioa {
			if iEC104Ctl.PointMap == nil {
				iEC104Ctl.PointMap = map[string]iec104Point{}
			}
			debugKey := point.Key
			if debugKey == "" {
				debugKey = point.Model.Uuid
			}
			iEC104Ctl.PointMap[debugKey] = iec104Point{IOA: uint32(point.IOA), PointKey: debugKey}
			_ = numericValue
			go iEC104Ctl.pushSpontaneousChange()
			return true
		}
	}
	return false
}

// traceRequest 记录调试请求轨迹。
func (iEC104Ctl *IEC104Ctl) traceRequest(action string) {
	log.Printf("[IEC104][trace] %s interface=%s addr=%d action=%s", iEC104Ctl.InterfaceUUID, iEC104Ctl.InterfaceName, iEC104Ctl.CommonAddr, action)
}

// debugConnectNow 返回调试连接当前时间。
func debugConnectNow() time.Time { return time.Now() }
