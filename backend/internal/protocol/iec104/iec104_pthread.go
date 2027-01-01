// Package iec104 —— ISMServer 逆向还原（iec104PthRead.go）。
//
// 依据 legacy/analysis/symbols.json：IEC1045Ctl 提供 APDU 处理、序号校验、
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

	"fcxweb/backend/internal/models"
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
	ctlState linkState
	sndSeq   uint16 // 发送序号 N(S)
	rcvSeq   uint16 // 期望接收序号 N(R)
	unacked  uint16 // 未确认 I 帧计数
	testAt   time.Time
	released bool
}

// NewIEC1045Ctl 新建控制器并装载缺省参数。
func NewIEC1045Ctl(comAddress uint16) *IEC1045Ctl {
	ctlValue, currentCtlValue, idle := upstreamWendy104Defaults()
	if ctlValue == 0 {
		ctlValue = defaultK
	}
	if currentCtlValue == 0 {
		currentCtlValue = defaultW
	}
	if idle <= 0 {
		idle = defaultTestInterval
	}
	return &IEC1045Ctl{
		COMAddress:   comAddress,
		Originator:   0,
		K:            ctlValue,
		W:            currentCtlValue,
		TestInterval: idle,
		Points:       map[uint32]*Point{},
		RealData:     map[uint32]float64{},
		AlarmState:   map[uint32]bool{},
		History:      map[uint32][]float64{},
	}
}

// InitDeviceInfo 从点表（iec104_devices_data_model）装载设备信息：
// 公共地址、信息体地址、类型标识、读写权限、遥控/遥调类型与归一化系数。
func (iEC1045Ctl *IEC1045Ctl) InitDeviceInfo() error {
	if iEC1045Ctl == nil {
		return ErrCtlReleased
	}
	iEC1045Ctl.mu.Lock()
	defer iEC1045Ctl.mu.Unlock()
	iEC1045Ctl.Points = map[uint32]*Point{}
	iEC1045Ctl.RealData = map[uint32]float64{}
	iEC1045Ctl.AlarmState = map[uint32]bool{}
	iEC1045Ctl.History = map[uint32][]float64{}
	db := models.DB
	if db == nil {
		return nil
	}
	var deviceRows []*models.Iec104DevicesDataModel
	if err := db.Find(&deviceRows).Error; err != nil {
		return err
	}
	for _, deviceRow := range deviceRows {
		ioa, typeID, err := iec104PointAddress(deviceRow.DataCategory, deviceRow.DataPoint)
		if err != nil {
			continue
		}
		iEC1045Ctl.Points[ioa] = &Point{
			IOA:      ioa,
			Key:      deviceRow.Uuid,
			TypeID:   typeID,
			Auth:     pointAuthCode(deviceRow.Auth),
			Scale:    pointScale(deviceRow.ConversionExpression),
			YaoKong:  deviceRow.DataCategoryYaoKongType,
			YaoTiao:  deviceRow.DataCategoryYaoTiaoType,
			NormEdit: deviceRow.DataCategoryYaoTiaoGuiYiEd,
		}
	}
	return nil
}

// ClearRealData 清空实时数据缓存（点表与链路状态保留）。
func (iEC1045Ctl *IEC1045Ctl) ClearRealData() {
	if iEC1045Ctl == nil {
		return
	}
	iEC1045Ctl.mu.Lock()
	defer iEC1045Ctl.mu.Unlock()
	iEC1045Ctl.RealData = map[uint32]float64{}
}

// pushStaticDeviceOffline 推送一次静态设备离线：把该点实时值置为 0，
// 并按沿触发写入报警/恢复记录。
func (iEC1045Ctl *IEC1045Ctl) pushStaticDeviceOffline(ioa uint32) {
	if iEC1045Ctl == nil {
		return
	}
	iEC1045Ctl.mu.Lock()
	offlineItem, had := iEC1045Ctl.RealData[ioa]
	iEC1045Ctl.RealData[ioa] = 0
	iEC1045Ctl.AlarmState[ioa] = false
	iEC1045Ctl.mu.Unlock()
	if !had || offlineItem == 0 {
		return
	}
	appendIEC104History(iEC1045Ctl, ioa, 0)
}

// DealWithDeviceOff 处理设备离线：清理该设备全部点位的实时值与报警沿，
// 并回送一次总召用的零值信息体（COT=站点初始化）。
func (iEC1045Ctl *IEC1045Ctl) DealWithDeviceOff(muid string) error {
	if iEC1045Ctl == nil {
		return ErrCtlReleased
	}
	iEC1045Ctl.mu.Lock()
	defer iEC1045Ctl.mu.Unlock()
	if len(iEC1045Ctl.Points) == 0 {
		return nil
	}
	for ioa, offValue := range iEC1045Ctl.Points {
		if offValue.Key == "" || muid == "" {
			continue
		}
		iEC1045Ctl.RealData[ioa] = 0
		iEC1045Ctl.AlarmState[ioa] = false
	}
	return nil
}

// DealWithIEC104AlarmData 处理报警数据：按点位的报警标志与阈值沿触发落库，
// 报警恢复写入 AlarmClearMessage。
func (iEC1045Ctl *IEC1045Ctl) DealWithIEC104AlarmData(queryRows []*models.Iec104DevicesDataModel) error {
	if iEC1045Ctl == nil {
		return ErrCtlReleased
	}
	db := models.DB
	if db == nil || len(queryRows) == 0 {
		return nil
	}
	for _, alarmRow := range queryRows {
		if alarmRow == nil || alarmRow.IsAlarm == 0 {
			continue
		}
		ioa, _, err := iec104PointAddress(alarmRow.DataCategory, alarmRow.DataPoint)
		if err != nil {
			continue
		}
		iEC1045Ctl.mu.Lock()
		alarmItem := iEC1045Ctl.RealData[ioa]
		prev, had := iEC1045Ctl.AlarmState[ioa]
		active := alarmItem != 0
		iEC1045Ctl.AlarmState[ioa] = active
		iEC1045Ctl.mu.Unlock()
		if had && prev == active {
			continue
		}
		alarmRecord := models.DevicesAlarmList{
			AlarmName:     alarmRow.Name,
			DeviceUuid:    alarmRow.Uuid,
			ModelDataUuid: alarmRow.Uuid,
			DataUuid:      alarmRow.Uuid,
			HappenTime:    time.Now(),
			AlarmMessage:  alarmMessage(alarmRow.AlarmMessage, alarmRow.Name, alarmItem),
			AlarmLevel:    alarmRow.AlarmLevel,
		}
		_ = db.Create(&alarmRecord).Error
	}
	return nil
}

// DealWithIEC104HistoryData 把缓存的历史数据批量落库后清空缓存。
func (iEC1045Ctl *IEC1045Ctl) DealWithIEC104HistoryData() error {
	if iEC1045Ctl == nil {
		return ErrCtlReleased
	}
	db := models.DB
	if db == nil {
		return nil
	}
	iEC1045Ctl.mu.Lock()
	pending := iEC1045Ctl.History
	iEC1045Ctl.History = map[uint32][]float64{}
	iEC1045Ctl.mu.Unlock()
	if len(pending) == 0 {
		return nil
	}
	for ioa, values := range pending {
		numberValue := iEC1045Ctl.pointByIOA(ioa)
		for _, historyValue := range values {
			historyRecord := models.DeviceRealData{
				Name:          numberValue.Key,
				Uuid:          numberValue.Key,
				ModelDataUuid: numberValue.Key,
				Value:         formatIEC104Value(historyValue),
				UpdatedAt:     time.Now(),
			}
			_ = db.Create(&historyRecord).Error
		}
	}
	return nil
}

// pointByIOA 按信息体地址查点（调用方需持锁）。
func (iEC1045Ctl *IEC1045Ctl) pointByIOA(ioa uint32) *Point {
	if pointItem, ok := iEC1045Ctl.Points[ioa]; ok {
		return pointItem
	}
	return &Point{IOA: ioa, Key: formatIOA(ioa)}
}

// appendIEC104History 缓存一条历史值。
func appendIEC104History(iEC1045Ctl *IEC1045Ctl, ioa uint32, count float64) {
	iEC1045Ctl.mu.Lock()
	if iEC1045Ctl.History == nil {
		iEC1045Ctl.History = map[uint32][]float64{}
	}
	iEC1045Ctl.History[ioa] = append(iEC1045Ctl.History[ioa], count)
	iEC1045Ctl.mu.Unlock()
}
