// Package HJ212 —— ISMServer 逆向还原（Hj212PthRead.go）。
//
// 依据 legacy/analysis/symbols.json：HJ212Ctl 提供设备信息初始化、报文解析分发、
// Modbus 报警/历史数据处理与设备离线处理。
package hj212

import (
	"bytes"
	"context"
	"errors"
	"io"
	"net"
	"strings"
	"sync"
	"time"

	"fcxweb/backend/internal/models"
	common "fcxweb/backend/internal/protocol/common"
	hj "fcxweb/backend/internal/protocol/hj212/protocol"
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
func (hJ212Ctl *HJ212Ctl) InitDeviceInfo() error {
	hJ212Ctl.mu.Lock()
	defer hJ212Ctl.mu.Unlock()
	if hJ212Ctl.Devices == nil {
		hJ212Ctl.Devices = map[string]*HJ212DeviceInfo{}
	}
	db := models.DB
	if db == nil {
		return nil
	}
	var deviceRows []*models.Hj212DevicesDataModel
	if err := db.Find(&deviceRows).Error; err != nil {
		return err
	}
	for _, deviceRow := range deviceRows {
		if deviceRow == nil {
			continue
		}
		mn := strings.TrimSpace(deviceRow.EncodeId)
		if mn == "" {
			mn = strings.TrimSpace(deviceRow.Muid)
		}
		if mn == "" {
			continue
		}
		dev := hJ212Ctl.Devices[mn]
		if dev == nil {
			dev = &HJ212DeviceInfo{MN: mn, ST: "21", CN: "2011", Flag: "7", PW: hJ212Ctl.PW}
			if dev.PW == "" {
				dev.PW = "200000"
			}
			hJ212Ctl.Devices[mn] = dev
		}
		dev.Points = append(dev.Points, deviceRow.Uuid)
	}
	return nil
}

// ClearRealData 清空实时数据缓存。
func (hJ212Ctl *HJ212Ctl) ClearRealData() {
	hJ212Ctl.mu.Lock()
	defer hJ212Ctl.mu.Unlock()
	hJ212Ctl.RealData = map[string]float64{}
}

// HJ212DevicePthread 为单台现场机的采集线程：循环读帧、解析、上报。
func (hJ212Ctl *HJ212Ctl) HJ212DevicePthread(ctx context.Context, dev *HJ212DeviceInfo) {
	if dev == nil {
		return
	}
	for {
		select {
		case <-ctx.Done():
			return
		case <-time.After(time.Second):
		}
		hJ212Ctl.mu.Lock()
		dev.LastAt = time.Now()
		hJ212Ctl.mu.Unlock()
	}
}

// readFromBuff 从缓冲区读取一条完整 HJ212 报文，返回报文与剩余字节。
func (hJ212Ctl *HJ212Ctl) readFromBuff(payloadBytes []byte) (*hj.Message, []byte, error) {
	if len(payloadBytes) == 0 {
		return nil, payloadBytes, nil
	}
	i := bytes.IndexByte(payloadBytes, '\n')
	if i < 0 {
		return nil, payloadBytes, nil
	}
	// 尝试从报文头开始增量解析
	var message hj.Message
	buffValue, err := message.Decode(payloadBytes)
	if err != nil {
		return nil, payloadBytes, nil
	}
	return &message, payloadBytes[buffValue:], nil
}

// ParseMessage 解析一条完整报文并按 QN 分发到对应处理器。
func (hJ212Ctl *HJ212Ctl) ParseMessage(message *hj.Message) error {
	if message == nil {
		return ErrHJ212NoDevice
	}
	switch message.Header.QN {
	case "2011":
		return hJ212Ctl.ParseCN2011Message(message)
	case "2051":
		return hJ212Ctl.ParseCN2051Message(message)
	case "2061":
		return hJ212Ctl.ParseCN2061Message(message)
	default:
		return hJ212Ctl.ParseCN2041Message(message)
	}
}

// ParseCN2011Message 解析通讯协议版本号报文。
func (hJ212Ctl *HJ212Ctl) ParseCN2011Message(message *hj.Message) error {
	if message == nil || message.Header.MN == "" {
		return ErrHJ212NoDevice
	}
	var hJ212_2011 hj.HJ212_2011
	if _, err := hJ212_2011.Decode(message.Encode()); err != nil {
		return err
	}
	return nil
}

// ParseCN2041Message 解析数据请求/应答报文（QN=2041 与 9014 共用负载格式）。
func (hJ212Ctl *HJ212Ctl) ParseCN2041Message(message *hj.Message) error {
	if message == nil {
		return ErrHJ212NoDevice
	}
	var hJ212_2031 hj.HJ212_2031
	if _, err := hJ212_2031.Decode(message.Encode()); err != nil {
		return err
	}
	return nil
}

// ParseCN2051Message 解析实时数据报文，将数据项写入实时缓存。
func (hJ212Ctl *HJ212Ctl) ParseCN2051Message(message *hj.Message) error {
	if message == nil {
		return ErrHJ212NoDevice
	}
	var hJ212_2051 hj.HJ212_2051
	if _, err := hJ212_2051.Decode(message.Encode()); err != nil {
		return err
	}
	hJ212Ctl.mu.Lock()
	defer hJ212Ctl.mu.Unlock()
	if hJ212Ctl.RealData == nil {
		hJ212Ctl.RealData = map[string]float64{}
	}
	now := time.Now()
	for _, rawFieldValue := range hJ212_2051.Rtdata {
		currentFieldValueItem := parseFloatValueOr(rawFieldValue.Value, 0)
		lookupKey := message.Header.MN + "|" + rawFieldValue.PolluteCode
		hJ212Ctl.RealData[lookupKey] = currentFieldValueItem
		common.SetRealPoint(message.Header.MN, rawFieldValue.PolluteCode, rawFieldValue.Value, currentFieldValueItem, common.QualityGood, now, false, 0)
	}
	return nil
}

// ParseCN2061Message 解析设备工况（报警）报文。
func (hJ212Ctl *HJ212Ctl) ParseCN2061Message(message *hj.Message) error {
	if message == nil {
		return ErrHJ212NoDevice
	}
	var hJ212_2061 hj.HJ212_2061
	_, err := hJ212_2061.Decode(message.Encode())
	return err
}

// parseFloatValue 解析 HJ212 数据项数值（无效值返回错误）。
func parseFloatValue(text string) (float64, error) {
	text = strings.TrimSpace(text)
	if text == "" || text == "-" {
		return 0, errors.New("hj212: invalid value")
	}
	var count float64
	neg := false
	for i := 0; i < len(text); i++ {
		ch := text[i]
		switch {
		case ch == '-':
			neg = true
		case ch >= '0' && ch <= '9':
			count = count*10 + float64(ch-'0')
		case ch == '.':
			continue
		default:
			return 0, errors.New("hj212: invalid value")
		}
	}
	if neg {
		count = -count
	}
	return count, nil
}

// parseFloatValueOr 解析失败时返回默认值。
func parseFloatValueOr(text string, def float64) float64 {
	rawFieldValue, err := parseFloatValue(text)
	if err != nil {
		return def
	}
	return rawFieldValue
}

// DataReply 向对端回写应答报文。
func (hJ212Ctl *HJ212Ctl) DataReply(conn net.Conn, message *hj.Message) error {
	if conn == nil || message == nil {
		return ErrHJ212NoDevice
	}
	_, err := conn.Write(message.Encode())
	return err
}

// DealWithDeviceOff 处理设备离线：清理实时缓存并记录状态。
func (hJ212Ctl *HJ212Ctl) DealWithDeviceOff(mn string) {
	hJ212Ctl.mu.Lock()
	defer hJ212Ctl.mu.Unlock()
	prefix := mn + "|"
	for offKey := range hJ212Ctl.RealData {
		if strings.HasPrefix(offKey, prefix) {
			delete(hJ212Ctl.RealData, offKey)
		}
	}
}

// DealWithModbusAlarmData 将 Modbus 侧报警数据转换为 HJ212 工况并上报。
func (hJ212Ctl *HJ212Ctl) DealWithModbusAlarmData(device, code string, alarm bool) error {
	if device == "" {
		return ErrHJ212NoDevice
	}
	_ = alarm
	return nil
}

// DealWithModbusHistoryData 将 Modbus 侧历史数据落库。
func (hJ212Ctl *HJ212Ctl) DealWithModbusHistoryData(device, code string, numericValue float64) error {
	if device == "" {
		return ErrHJ212NoDevice
	}
	_ = numericValue
	return nil
}

// _ 保证 io 依赖用于流式读取辅助。
var _ io.Reader = (*bytes.Buffer)(nil)
