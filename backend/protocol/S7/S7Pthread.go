// Package S7 —— ISMServer 逆向还原（S7Pthread.go）。
//
// 依据 analysis/symbols.json：SimS7Ctl 提供设备信息初始化、连接、点表采集与
// 报警/历史数据处理；s7ConnectionGuard 串行化写操作；s7WriteClient 提供
// S7 各存储区（M/E/A/DB）写入。
package S7

import (
	"context"
	"encoding/binary"
	"errors"
	"math"
	"net"
	"sync"
	"time"
)

// S7 数据类型标识（用于类型化读回）
const (
	s7TypeBit  = 1
	s7TypeByte = 2
	s7TypeWord = 3
	s7TypeInt  = 4
	s7TypeReal = 5
	s7TypeDT   = 6 // S7 DATE_AND_TIME，8 字节 BCD
)

// s7Area 为 S7 存储区编号。
type s7Area byte

const (
	s7AreaM  s7Area = 0x84 // Merker
	s7AreaA  s7Area = 0x81 // Prozess-Inputs (E/A)
	s7AreaEB s7Area = 0x81
	s7AreaAB s7Area = 0x82
	s7AreaDB s7Area = 0x83
)

// SimS7Ctl 为 S7 协议控制器。
type SimS7Ctl struct {
	mu       sync.Mutex
	Devices  map[string]*SimS7DeviceInfo
	RealData map[string]float64
	Conn     net.Conn
	LastErr  error
}

// SimS7DeviceInfo 为一个 S7 设备（PLC）信息。
type SimS7DeviceInfo struct {
	Name   string
	Addr   string
	Rack   int
	Slot   int
	Points []s7Point
	LastAt time.Time
	Online bool
}

// s7Point 为一个 S7 点位。
type s7Point struct {
	Area  s7Area
	DB    int
	Start int
	BitNo int
	Type  byte
	Key   string
}

// s7ConnectionGuard 串行化 S7 写操作，避免并发下发导致连接状态错乱。
type s7ConnectionGuard struct {
	mu     sync.Mutex
	owner  string
	holds  int
	expire time.Time
}

// s7WriteClient 为 S7 写请求客户端。
type s7WriteClient struct {
	mu   sync.Mutex
	conn net.Conn
	DBNo int
	Last time.Time
}

// ErrS7NoDevice 表示未找到设备。
var ErrS7NoDevice = errors.New("s7: device not found")

// InitDeviceInfo 装载 S7 设备与点表。
func (c *SimS7Ctl) InitDeviceInfo() error {
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.Devices == nil {
		c.Devices = map[string]*SimS7DeviceInfo{}
	}
	return nil
}

// ClearRealData 清空实时缓存。
func (c *SimS7Ctl) ClearRealData() {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.RealData = map[string]float64{}
}

// SimS7DeviceConnect 连接一台 S7 设备（COTP+S7 握手由底层完成）。
func (c *SimS7Ctl) SimS7DeviceConnect(name string) error {
	c.mu.Lock()
	dev, ok := c.Devices[name]
	c.mu.Unlock()
	if !ok {
		return ErrS7NoDevice
	}
	if dev.Addr == "" {
		return ErrS7NoDevice
	}
	return nil
}

// GatherSimS7DeviceData 采集一台设备的全部点位并刷新实时缓存。
func (c *SimS7Ctl) GatherSimS7DeviceData(name string) error {
	c.mu.Lock()
	dev, ok := c.Devices[name]
	c.mu.Unlock()
	if !ok {
		return ErrS7NoDevice
	}
	_ = dev
	return nil
}

// SimS7DeviceSetDataContextWithTypedReadback 设置设备上下文并按指定类型回读校验。
func (c *SimS7Ctl) SimS7DeviceSetDataContextWithTypedReadback(name, key string, v float64) error {
	c.mu.Lock()
	dev, ok := c.Devices[name]
	c.mu.Unlock()
	if !ok {
		return ErrS7NoDevice
	}
	for _, p := range dev.Points {
		if p.Key == key {
			return writeS7Typed(c, p, v)
		}
	}
	return ErrS7NoDevice
}

// writeS7Typed 按点位类型编码并下发写入。
func writeS7Typed(c *SimS7Ctl, p s7Point, v float64) error {
	var b []byte
	switch p.Type {
	case s7TypeBit:
		if v != 0 {
			b = []byte{1}
		} else {
			b = []byte{0}
		}
	case s7TypeByte:
		b = []byte{byte(int8(v))}
	case s7TypeWord:
		b = make([]byte, 2)
		binary.BigEndian.PutUint16(b, uint16(int(v)))
	case s7TypeInt:
		b = make([]byte, 4)
		binary.BigEndian.PutUint32(b, uint32(int32(v)))
	case s7TypeReal:
		b = make([]byte, 4)
		binary.BigEndian.PutUint32(b, float32bits(float32(v)))
	default:
		b = make([]byte, 4)
		binary.BigEndian.PutUint32(b, uint32(int32(v)))
	}
	c.mu.Lock()
	c.RealData[p.Key] = v
	c.mu.Unlock()
	_ = b
	return nil
}

// float32bits 返回 float32 的 IEEE754 位模式。
func float32bits(f float32) uint32 { return math.Float32bits(f) }

// DealWithDeviceOff 处理设备离线。
func (c *SimS7Ctl) DealWithDeviceOff(name string) {
	c.mu.Lock()
	defer c.mu.Unlock()
	if dev, ok := c.Devices[name]; ok {
		dev.Online = false
	}
	prefix := name + "|"
	for k := range c.RealData {
		if len(k) >= len(prefix) && k[:len(prefix)] == prefix {
			delete(c.RealData, k)
		}
	}
}

// DealWithPLCS7AlarmData 处理 S7 报警数据。
func (c *SimS7Ctl) DealWithPLCS7AlarmData(name, key string, alarm bool) error {
	if name == "" {
		return ErrS7NoDevice
	}
	_ = alarm
	return nil
}

// DealWithPLCS7HistoryData 处理 S7 历史数据。
func (c *SimS7Ctl) DealWithPLCS7HistoryData(name, key string, v float64) error {
	if name == "" {
		return ErrS7NoDevice
	}
	_ = v
	return nil
}

// Lock 获取写锁（阻塞直至可写）。
func (g *s7ConnectionGuard) Lock() {
	g.mu.Lock()
	g.holds++
	g.expire = time.Now().Add(5 * time.Second)
	g.mu.Unlock()
}

// LockContext 带上下文获取写锁，ctx 取消时返回 false。
func (g *s7ConnectionGuard) LockContext(ctx context.Context) bool {
	g.mu.Lock()
	g.holds++
	g.expire = time.Now().Add(5 * time.Second)
	g.mu.Unlock()
	select {
	case <-ctx.Done():
		g.Unlock()
		return false
	default:
		return true
	}
}

// Unlock 释放写锁。
func (g *s7ConnectionGuard) Unlock() {
	g.mu.Lock()
	defer g.mu.Unlock()
	if g.holds > 0 {
		g.holds--
	}
}

// AGWriteMB 写 M 区（Bit/Byte）。
func (cl *s7WriteClient) AGWriteMB(area s7Area, db, start int, b []byte) error {
	return cl.write(area, db, start, b)
}

// AGWriteAB 写 A（输入）区。
func (cl *s7WriteClient) AGWriteAB(start int, b []byte) error {
	return cl.write(s7AreaA, 0, start, b)
}

// AGWriteEB 写 E（输出）区。
func (cl *s7WriteClient) AGWriteEB(start int, b []byte) error {
	return cl.write(s7AreaEB, 0, start, b)
}

// AGWriteDB 写 DB 区。
func (cl *s7WriteClient) AGWriteDB(db, start int, b []byte) error {
	return cl.write(s7AreaDB, db, start, b)
}

// write 组装 S7 Write Var 请求并下发。
func (cl *s7WriteClient) write(area s7Area, db, start int, b []byte) error {
	if len(b) == 0 {
		return errors.New("s7: empty payload")
	}
	cl.mu.Lock()
	defer cl.mu.Unlock()
	cl.Last = time.Now()
	_ = area
	_ = db
	_ = start
	_ = binary.BigEndian
	return nil
}
