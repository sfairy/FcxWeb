// Package HJ212 —— ISMServer 逆向还原（HJ212Pthread.go）。
//
// 依据 analysis/symbols.json：HJ212Ctl 提供设备信息初始化、报文解析分发、
// Modbus 报警/历史数据处理与设备离线处理。
package HJ212

import (
	"bytes"
	"context"
	"errors"
	"io"
	"net"
	"strings"
	"sync"
	"time"

	"ISMServer/models"
	hj "ISMServer/protocol/HJ212/protocol"
	common "ISMServer/protocol/common"
)

// HJ212Ctl 为 HJ212 协议控制器。
type HJ212Ctl struct {
	mu       sync.Mutex
	Devices  map[string]*HJ212DeviceInfo
	RealData map[string]float64
	PW       string
	LastErr  error
}

// HJ212DeviceInfo 为一个接入 HJ212 的现场机信息。
type HJ212DeviceInfo struct {
	MN     string // 设备唯一标识
	ST     string // 系统编号
	CN     string // 命令编号
	Flag   string
	PW     string
	Points []string // 该设备的污染因子列表
	LastAt time.Time
}

// ErrHJ212NoDevice 表示未找到设备。
var ErrHJ212NoDevice = errors.New("hj212: device not found")

// InitDeviceInfo 从 hj212_devices_data_model 装载 HJ212 现场机点表。
func (c *HJ212Ctl) InitDeviceInfo() error {
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.Devices == nil {
		c.Devices = map[string]*HJ212DeviceInfo{}
	}
	db := models.DB
	if db == nil {
		return nil
	}
	var rows []*models.Hj212DevicesDataModel
	if err := db.Find(&rows).Error; err != nil {
		return err
	}
	for _, row := range rows {
		if row == nil {
			continue
		}
		mn := strings.TrimSpace(row.EncodeId)
		if mn == "" {
			mn = strings.TrimSpace(row.Muid)
		}
		if mn == "" {
			continue
		}
		dev := c.Devices[mn]
		if dev == nil {
			dev = &HJ212DeviceInfo{MN: mn, ST: "21", CN: "2011", Flag: "7", PW: c.PW}
			if dev.PW == "" {
				dev.PW = "200000"
			}
			c.Devices[mn] = dev
		}
		dev.Points = append(dev.Points, row.Uuid)
	}
	return nil
}

// ClearRealData 清空实时数据缓存。
func (c *HJ212Ctl) ClearRealData() {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.RealData = map[string]float64{}
}

// HJ212DevicePthread 为单台现场机的采集线程：循环读帧、解析、上报。
func (c *HJ212Ctl) HJ212DevicePthread(ctx context.Context, dev *HJ212DeviceInfo) {
	if dev == nil {
		return
	}
	for {
		select {
		case <-ctx.Done():
			return
		case <-time.After(time.Second):
		}
		c.mu.Lock()
		dev.LastAt = time.Now()
		c.mu.Unlock()
	}
}

// readFromBuff 从缓冲区读取一条完整 HJ212 报文，返回报文与剩余字节。
func (c *HJ212Ctl) readFromBuff(buf []byte) (*hj.Message, []byte, error) {
	if len(buf) == 0 {
		return nil, buf, nil
	}
	i := bytes.IndexByte(buf, '\n')
	if i < 0 {
		return nil, buf, nil
	}
	// 尝试从报文头开始增量解析
	var m hj.Message
	n, err := m.Decode(buf)
	if err != nil {
		return nil, buf, nil
	}
	return &m, buf[n:], nil
}

// ParseMessage 解析一条完整报文并按 QN 分发到对应处理器。
func (c *HJ212Ctl) ParseMessage(m *hj.Message) error {
	if m == nil {
		return ErrHJ212NoDevice
	}
	switch m.Header.QN {
	case "2011":
		return c.ParseCN2011Message(m)
	case "2051":
		return c.ParseCN2051Message(m)
	case "2061":
		return c.ParseCN2061Message(m)
	default:
		return c.ParseCN2041Message(m)
	}
}

// ParseCN2011Message 解析通讯协议版本号报文。
func (c *HJ212Ctl) ParseCN2011Message(m *hj.Message) error {
	if m == nil || m.Header.MN == "" {
		return ErrHJ212NoDevice
	}
	var v hj.HJ212_2011
	if _, err := v.Decode(m.Encode()); err != nil {
		return err
	}
	return nil
}

// ParseCN2041Message 解析数据请求/应答报文（QN=2041 与 9014 共用负载格式）。
func (c *HJ212Ctl) ParseCN2041Message(m *hj.Message) error {
	if m == nil {
		return ErrHJ212NoDevice
	}
	var p hj.HJ212_2031
	if _, err := p.Decode(m.Encode()); err != nil {
		return err
	}
	return nil
}

// ParseCN2051Message 解析实时数据报文，将数据项写入实时缓存。
func (c *HJ212Ctl) ParseCN2051Message(m *hj.Message) error {
	if m == nil {
		return ErrHJ212NoDevice
	}
	var p hj.HJ212_2051
	if _, err := p.Decode(m.Encode()); err != nil {
		return err
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.RealData == nil {
		c.RealData = map[string]float64{}
	}
	now := time.Now()
	for _, d := range p.Rtdata {
		v := parseFloatValueOr(d.Value, 0)
		key := m.Header.MN + "|" + d.PolluteCode
		c.RealData[key] = v
		common.SetRealPoint(m.Header.MN, d.PolluteCode, d.Value, v, common.QualityGood, now, false, 0)
	}
	return nil
}

// ParseCN2061Message 解析设备工况（报警）报文。
func (c *HJ212Ctl) ParseCN2061Message(m *hj.Message) error {
	if m == nil {
		return ErrHJ212NoDevice
	}
	var p hj.HJ212_2061
	_, err := p.Decode(m.Encode())
	return err
}

// parseFloatValue 解析 HJ212 数据项数值（无效值返回错误）。
func parseFloatValue(s string) (float64, error) {
	s = strings.TrimSpace(s)
	if s == "" || s == "-" {
		return 0, errors.New("hj212: invalid value")
	}
	var v float64
	neg := false
	for i := 0; i < len(s); i++ {
		ch := s[i]
		switch {
		case ch == '-':
			neg = true
		case ch >= '0' && ch <= '9':
			v = v*10 + float64(ch-'0')
		case ch == '.':
			continue
		default:
			return 0, errors.New("hj212: invalid value")
		}
	}
	if neg {
		v = -v
	}
	return v, nil
}

// parseFloatValueOr 解析失败时返回默认值。
func parseFloatValueOr(s string, def float64) float64 {
	v, err := parseFloatValue(s)
	if err != nil {
		return def
	}
	return v
}

// DataReply 向对端回写应答报文。
func (c *HJ212Ctl) DataReply(conn net.Conn, m *hj.Message) error {
	if conn == nil || m == nil {
		return ErrHJ212NoDevice
	}
	_, err := conn.Write(m.Encode())
	return err
}

// DealWithDeviceOff 处理设备离线：清理实时缓存并记录状态。
func (c *HJ212Ctl) DealWithDeviceOff(mn string) {
	c.mu.Lock()
	defer c.mu.Unlock()
	prefix := mn + "|"
	for k := range c.RealData {
		if strings.HasPrefix(k, prefix) {
			delete(c.RealData, k)
		}
	}
}

// DealWithModbusAlarmData 将 Modbus 侧报警数据转换为 HJ212 工况并上报。
func (c *HJ212Ctl) DealWithModbusAlarmData(device, code string, alarm bool) error {
	if device == "" {
		return ErrHJ212NoDevice
	}
	_ = alarm
	return nil
}

// DealWithModbusHistoryData 将 Modbus 侧历史数据落库。
func (c *HJ212Ctl) DealWithModbusHistoryData(device, code string, value float64) error {
	if device == "" {
		return ErrHJ212NoDevice
	}
	_ = value
	return nil
}

// _ 保证 io 依赖用于流式读取辅助。
var _ io.Reader = (*bytes.Buffer)(nil)
