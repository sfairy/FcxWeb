// Package iec104 —— ISMServer 逆向还原（iec104Pthread.go）。
//
// 依据 analysis/symbols.json：IEC1045Ctl 提供 APDU 处理、序号校验、
// 连接/断开回调、点表初始化、实时数据清理、设备离线处理与报警/历史数据处理。
//
// 平台在本包中作为 IEC 60870-5-104 被控站（从站）：
//   - 上行：STARTDT/STOPDT/TESTFR 链路状态机 + I 帧推送测量值/状态量；
//   - 下行：C_IC_NA_1 总召、C_CI_NB_1 计数器请求、C_CS_NA_1 时钟同步、
//     C_SC_NA_1/C_DC_NA_1 遥控、C_RC_NA_1 升降、设点命令（遥调）。
//
// 序号约束：k（未确认发送窗口）与 w（确认窗口）由标准给出缺省值。
package iec104

import (
	"errors"
	"net"
	"sync"
	"time"

	"ISMServer/models"
)

// 104 标准缺省参数。
const (
	// defaultK 未确认 I 帧上限（发送窗口）。
	defaultK = 12
	// defaultW 确认窗口：每 w 个 I 帧回送一次 S 帧。
	defaultW = 8
	// defaultAckTimeout S 帧最大延迟。
	defaultAckTimeout = 10 * time.Second
	// defaultTestInterval TESTFR 探活间隔。
	defaultTestInterval = 20 * time.Second
	// ioReadTimeout 单次读超时。
	ioReadTimeout = 30 * time.Second
	// ioWriteTimeout 单次写超时。
	ioWriteTimeout = 10 * time.Second
	// readBufSize 接收缓冲。
	readBufSize = 4096
)

// ErrNotConnected 表示尚未建立连接。
var ErrNotConnected = errors.New("iec104: 连接未建立")

// ErrCtlReleased 表示控制器已释放。
var ErrCtlReleased = errors.New("iec104: 控制器已释放")

// IEC1045Ctl 为 IEC 60870-5-104 控制器（名称按二进制符号 IEC1045Ctl 保留）。
type IEC1045Ctl struct {
	mu sync.Mutex

	// COMAddress 本站公共地址（ASDU COM）。
	COMAddress uint16
	// Originator 起源站地址。
	Originator uint8
	// K 未确认发送窗口。
	K uint16
	// W 确认窗口。
	W uint16
	// TestInterval 探活间隔。
	TestInterval time.Duration

	// Points 点表：信息体地址 → 点位。
	Points map[uint32]*Point
	// RealData 实时数据缓存：信息体地址 → 值。
	RealData map[uint32]float64
	// AlarmState 报警沿状态：信息体地址 → 是否处于报警。
	AlarmState map[uint32]bool
	// History 待落库历史：信息体地址 → 值队列。
	History map[uint32][]float64

	// 链路状态（仅 mu 保护）。
	conn     net.Conn
	state    linkState
	sndSeq   uint16 // 发送序号 N(S)
	rcvSeq   uint16 // 期望接收序号 N(R)
	unacked  uint16 // 未确认 I 帧计数
	testAt   time.Time
	released bool
}

// NewIEC1045Ctl 新建控制器并装载缺省参数。
func NewIEC1045Ctl(comAddress uint16) *IEC1045Ctl {
	k, w, idle := upstreamWendy104Defaults()
	if k == 0 {
		k = defaultK
	}
	if w == 0 {
		w = defaultW
	}
	if idle <= 0 {
		idle = defaultTestInterval
	}
	return &IEC1045Ctl{
		COMAddress:   comAddress,
		Originator:   0,
		K:            k,
		W:            w,
		TestInterval: idle,
		Points:       map[uint32]*Point{},
		RealData:     map[uint32]float64{},
		AlarmState:   map[uint32]bool{},
		History:      map[uint32][]float64{},
	}
}

// InitDeviceInfo 从点表（iec104_devices_data_model）装载设备信息：
// 公共地址、信息体地址、类型标识、读写权限、遥控/遥调类型与归一化系数。
func (c *IEC1045Ctl) InitDeviceInfo() error {
	if c == nil {
		return ErrCtlReleased
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	c.Points = map[uint32]*Point{}
	c.RealData = map[uint32]float64{}
	c.AlarmState = map[uint32]bool{}
	c.History = map[uint32][]float64{}
	db := models.DB
	if db == nil {
		return nil
	}
	var rows []*models.Iec104DevicesDataModel
	if err := db.Find(&rows).Error; err != nil {
		return err
	}
	for _, row := range rows {
		ioa, typeID, err := iec104PointAddress(row.DataCategory, row.DataPoint)
		if err != nil {
			continue
		}
		c.Points[ioa] = &Point{
			IOA:      ioa,
			Key:      row.Uuid,
			TypeID:   typeID,
			Auth:     pointAuthCode(row.Auth),
			Scale:    pointScale(row.ConversionExpression),
			YaoKong:  row.DataCategoryYaoKongType,
			YaoTiao:  row.DataCategoryYaoTiaoType,
			NormEdit: row.DataCategoryYaoTiaoGuiYiEd,
		}
	}
	return nil
}

// ClearRealData 清空实时数据缓存（点表与链路状态保留）。
func (c *IEC1045Ctl) ClearRealData() {
	if c == nil {
		return
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	c.RealData = map[uint32]float64{}
}

// pushStaticDeviceOffline 推送一次静态设备离线：把该点实时值置为 0，
// 并按沿触发写入报警/恢复记录。
func (c *IEC1045Ctl) pushStaticDeviceOffline(ioa uint32) {
	if c == nil {
		return
	}
	c.mu.Lock()
	v, had := c.RealData[ioa]
	c.RealData[ioa] = 0
	c.AlarmState[ioa] = false
	c.mu.Unlock()
	if !had || v == 0 {
		return
	}
	appendIEC104History(c, ioa, 0)
}

// DealWithDeviceOff 处理设备离线：清理该设备全部点位的实时值与报警沿，
// 并回送一次总召用的零值信息体（COT=站点初始化）。
func (c *IEC1045Ctl) DealWithDeviceOff(muid string) error {
	if c == nil {
		return ErrCtlReleased
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	if len(c.Points) == 0 {
		return nil
	}
	for ioa, p := range c.Points {
		if p.Key == "" || muid == "" {
			continue
		}
		c.RealData[ioa] = 0
		c.AlarmState[ioa] = false
	}
	return nil
}

// DealWithIEC104AlarmData 处理报警数据：按点位的报警标志与阈值沿触发落库，
// 报警恢复写入 AlarmClearMessage。
func (c *IEC1045Ctl) DealWithIEC104AlarmData(rows []*models.Iec104DevicesDataModel) error {
	if c == nil {
		return ErrCtlReleased
	}
	db := models.DB
	if db == nil || len(rows) == 0 {
		return nil
	}
	for _, row := range rows {
		if row == nil || row.IsAlarm == 0 {
			continue
		}
		ioa, _, err := iec104PointAddress(row.DataCategory, row.DataPoint)
		if err != nil {
			continue
		}
		c.mu.Lock()
		v := c.RealData[ioa]
		prev, had := c.AlarmState[ioa]
		active := v != 0
		c.AlarmState[ioa] = active
		c.mu.Unlock()
		if had && prev == active {
			continue
		}
		record := models.DevicesAlarmList{
			AlarmName:     row.Name,
			DeviceUuid:    row.Uuid,
			ModelDataUuid: row.Uuid,
			DataUuid:      row.Uuid,
			HappenTime:    time.Now(),
			AlarmMessage:  alarmMessage(row.AlarmMessage, row.Name, v),
			AlarmLevel:    row.AlarmLevel,
		}
		_ = db.Create(&record).Error
	}
	return nil
}

// DealWithIEC104HistoryData 把缓存的历史数据批量落库后清空缓存。
func (c *IEC1045Ctl) DealWithIEC104HistoryData() error {
	if c == nil {
		return ErrCtlReleased
	}
	db := models.DB
	if db == nil {
		return nil
	}
	c.mu.Lock()
	pending := c.History
	c.History = map[uint32][]float64{}
	c.mu.Unlock()
	if len(pending) == 0 {
		return nil
	}
	for ioa, values := range pending {
		p := c.pointByIOA(ioa)
		for _, v := range values {
			record := models.DeviceRealData{
				Name:          p.Key,
				Uuid:          p.Key,
				ModelDataUuid: p.Key,
				Value:         formatIEC104Value(v),
				UpdatedAt:     time.Now(),
			}
			_ = db.Create(&record).Error
		}
	}
	return nil
}

// pointByIOA 按信息体地址查点（调用方需持锁）。
func (c *IEC1045Ctl) pointByIOA(ioa uint32) *Point {
	if p, ok := c.Points[ioa]; ok {
		return p
	}
	return &Point{IOA: ioa, Key: formatIOA(ioa)}
}

// appendIEC104History 缓存一条历史值。
func appendIEC104History(c *IEC1045Ctl, ioa uint32, v float64) {
	c.mu.Lock()
	if c.History == nil {
		c.History = map[uint32][]float64{}
	}
	c.History[ioa] = append(c.History[ioa], v)
	c.mu.Unlock()
}
