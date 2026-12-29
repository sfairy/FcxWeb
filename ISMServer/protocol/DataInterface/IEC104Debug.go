// Package DataInterface —— ISMServer 逆向还原（IEC104Debug.go）。
package DataInterface

import (
	"context"
	"encoding/binary"
	"math"
	"net"
	"sync"
	"time"
)

// IEC104Ctl 为 IEC 60870-5-104 数据推送接口控制器。
// Seq 为发送方向的活动序列号（APDU 内 3 字节控制域的低 15 位）。
type IEC104Ctl struct {
	mu       sync.Mutex
	Seq      uint16
	Addr     string
	Conn     net.Conn
	PointMap map[string]iec104Point
	Typed    map[string]iec104TypeInfo
}

// UrlPushCtl 为 URL 推送接口控制器。
type UrlPushCtl struct {
	mu        sync.Mutex
	Endpoints []string
	Batch     int
}

// iec104DebugConnect 为 IEC104 调试用连接，包装底层 net.Conn 并缓存最近一条 ASDU。
type iec104DebugConnect struct {
	mu       sync.Mutex
	conn     net.Conn
	last     []byte
	Addr     string
	Deadline time.Time
}

// IEC104 数据接口监听地址。
const iec104DebugAddr = "127.0.0.1:2404"

// AllDataInterfaceServer 启动全部数据接口服务（IEC104/Modbus/MQTT/URL）。
func AllDataInterfaceServer() {
	IEC104InterfaceStart()
	ModbusTcpInterfaceStart()
	ModbusRTUInterfaceStart()
	MqttPushInterfaceStart()
	UrlInterfaceStart()
	UrlPushInterfaceStart()
}

// PutUint16 大端写入 16 位无符号到缓冲区并返回。
func PutUint16(buf []byte, v uint16) []byte {
	if len(buf) < 2 {
		return buf
	}
	binary.BigEndian.PutUint16(buf, v)
	return buf
}

// Putint16 大端写入 16 位有符号到缓冲区并返回。
func Putint16(buf []byte, v int16) []byte {
	return PutUint16(buf, uint16(v))
}

// findData 在实时数据映射中按键查找数值。
func findData(pointMap map[string]iec104Point, key string) (iec104Point, bool) {
	p, ok := pointMap[key]
	return p, ok
}

// findMinMax 在数值切片中找最小/最大值。
func findMinMax(vals []float64) (min, max float64) {
	if len(vals) == 0 {
		return 0, 0
	}
	min, max = vals[0], vals[0]
	for _, v := range vals[1:] {
		if v < min {
			min = v
		}
		if v > max {
			max = v
		}
	}
	return min, max
}

// float2Bytes 32 位浮点转 4 字节小端。
func float2Bytes(v float32) []byte {
	b := make([]byte, 4)
	binary.LittleEndian.PutUint32(b, math.Float32bits(v))
	return b
}

// int162Bytes 16 位有符号转 2 字节小端。
func int162Bytes(v int16) []byte {
	b := make([]byte, 2)
	binary.LittleEndian.PutUint16(b, uint16(v))
	return b
}

// isChanClose 判断通用接口关闭通道是否已有信号（无通道视为未关闭）。
func isChanClose(ch chan struct{}) bool {
	if ch == nil {
		return false
	}
	select {
	case <-ch:
		return true
	default:
		return false
	}
}

// isIEC104ChanClose 判断 IEC104 接口通道是否已关闭。
func isIEC104ChanClose() bool {
	iec104IfMu.Lock()
	defer iec104IfMu.Unlock()
	return isChanClose(iec104IfCh)
}

// isUrlPushChanClose 判断 URL 推送接口通道是否已关闭。
func isUrlPushChanClose() bool {
	urlPushIfMu.Lock()
	defer urlPushIfMu.Unlock()
	return isChanClose(urlPushIfCh)
}

// urlPushIfMu / urlPushIfCh 为 URL 推送接口通道。
var (
	urlPushIfMu sync.Mutex
	urlPushIfCh = make(chan struct{})
)

// readIEC104Number 从 ASDU 值段按类型信息读取数值。
func readIEC104Number(b []byte, ti iec104TypeInfo) float64 {
	return iec104DecodeValue(b, ti)
}

// sendIEC104CommandReply 经调试连接回一帧命令应答（U/S 格式）。
func sendIEC104CommandReply(dc *iec104DebugConnect, kind byte, ufmt byte) error {
	if dc == nil || dc.conn == nil {
		return errIEC104Closed
	}
	if dc.Deadline.After(time.Time{}) && time.Now().After(dc.Deadline) {
		return errIEC104Closed
	}
	_ = dc.conn.SetDeadline(dc.Deadline)
	_, err := dc.conn.Write(iec104EncodeAPDU(kind, 0, 0, ufmt, nil))
	return err
}

// errIEC104Closed IEC104 连接已关闭。
var errIEC104Closed = &net.OpError{Op: "write", Net: "tcp", Err: net.ErrClosed}

// startUrlServer 启动 URL 数据接收服务（HTTP POST 回写实时总线）。
func startUrlServer(ctx context.Context, addr string) error {
	ln, err := net.Listen("tcp", addr)
	if err != nil {
		return err
	}
	go func() {
		<-ctx.Done()
		_ = ln.Close()
	}()
	for {
		conn, err := ln.Accept()
		if err != nil {
			return err
		}
		go func(c net.Conn) {
			defer func() { _ = c.Close() }()
			_ = c.SetReadDeadline(time.Now().Add(5 * time.Second))
			buf := make([]byte, 4096)
			_, _ = c.Read(buf)
		}(conn)
	}
}

// uint162Bytes 16 位无符号转 2 字节大端。
func uint162Bytes(v uint16) []byte {
	b := make([]byte, 2)
	binary.BigEndian.PutUint16(b, v)
	return b
}
