package DataInterface

import (
	"context"
	"fmt"
	"net"
	"strconv"
	"strings"
	"sync"
	"time"

	"ISMServer/models"
	"ISMServer/protocol/common"

	"github.com/wendy512/go-iecp5/asdu"
	"github.com/wendy512/iec104/server"
)

// IEC104Point 是 IEC104 推送模型中的单个信息对象（IOA 与实时点位键的映射）。
type IEC104Point struct {
	Model models.Iec104DataPushModel
	IOA   uint16
	Key   string
}

// IEC104Ctl 管理一个 IEC104 从站（服务端）实例。
// Seq 为发送方向的活动序列号（APDU 内 3 字节控制域的低 15 位）。
type IEC104Ctl struct {
	mu       sync.RWMutex
	Seq      uint16
	PointMap map[string]iec104Point
	Typed    map[string]iec104TypeInfo

	Addr       string // 兼容 host:port 指定监听地址
	Port       int
	CommonAddr uint16

	InterfaceUUID string
	InterfaceName string
	ProjectUUID   string

	IEC104Server *server.Server
	Conn         net.Conn
	conns        map[asdu.Connect]struct{}

	points []IEC104Point

	cancel context.CancelFunc
	wg     sync.WaitGroup
}

func newIEC104Ctl(conf iec104Data, points []models.Iec104DataPushModel) *IEC104Ctl {
	ctl := &IEC104Ctl{
		Port:          int(conf.Port),
		CommonAddr:    uint16(conf.Addr),
		InterfaceUUID: conf.InterfaceUUID,
		InterfaceName: conf.InterfaceName,
		ProjectUUID:   conf.ProjectUUID,
		conns:         make(map[asdu.Connect]struct{}),
	}
	if ctl.CommonAddr == 0 {
		ctl.CommonAddr = 1
	}
	for _, value := range points {
		ctl.points = append(ctl.points, IEC104Point{
			Model: value,
			IOA:   uint16(value.DataPoint),
			Key:   value.BandData,
		})
	}
	return ctl
}

// Start 启动 IEC104 服务端，阻塞直到 ctx 取消。
func (iEC104Ctl *IEC104Ctl) Start(ctx context.Context) error {
	var settings *server.Settings
	if iEC104Ctl.Port > 0 {
		settings = server.NewSettings()
		settings.Host = "0.0.0.0"
		settings.Port = iEC104Ctl.Port
	} else if iEC104Ctl.Addr != "" {
		host, portStr, err := net.SplitHostPort(iEC104Ctl.Addr)
		if err != nil {
			return err
		}
		port, err := strconv.Atoi(portStr)
		if err != nil {
			return err
		}
		settings = server.NewSettings()
		settings.Host = host
		settings.Port = port
		iEC104Ctl.Port = port
	} else {
		return fmt.Errorf("iec104 listen address is empty")
	}

	srv := server.New(settings, iEC104Ctl)
	iEC104Ctl.mu.Lock()
	iEC104Ctl.IEC104Server = srv
	iEC104Ctl.mu.Unlock()

	srv.SetOnConnectionHandler(func(conn asdu.Connect) {
		iEC104Ctl.mu.Lock()
		iEC104Ctl.conns[conn] = struct{}{}
		iEC104Ctl.Conn = conn.UnderlyingConn()
		iEC104Ctl.mu.Unlock()
	})
	srv.SetConnectionLostHandler(func(conn asdu.Connect) {
		iEC104Ctl.mu.Lock()
		delete(iEC104Ctl.conns, conn)
		if iEC104Ctl.Conn == conn.UnderlyingConn() {
			iEC104Ctl.Conn = nil
		}
		iEC104Ctl.mu.Unlock()
	})

	srv.Start()

	ctx, cancel := context.WithCancel(ctx)
	iEC104Ctl.mu.Lock()
	iEC104Ctl.cancel = cancel
	iEC104Ctl.mu.Unlock()

	iEC104Ctl.wg.Add(1)
	go func() {
		defer iEC104Ctl.wg.Done()
		ticker := time.NewTicker(time.Second)
		defer ticker.Stop()
		for {
			select {
			case <-ctx.Done():
				return
			case <-ticker.C:
				iEC104Ctl.pushSpontaneousChange()
			}
		}
	}()

	<-ctx.Done()
	srv.Stop()
	iEC104Ctl.mu.Lock()
	for conn := range iEC104Ctl.conns {
		delete(iEC104Ctl.conns, conn)
	}
	iEC104Ctl.Conn = nil
	iEC104Ctl.mu.Unlock()
	iEC104Ctl.wg.Wait()
	return nil
}

// Stop 停止 IEC104 服务端。
func (iEC104Ctl *IEC104Ctl) Stop() {
	iEC104Ctl.mu.Lock()
	cancel := iEC104Ctl.cancel
	iEC104Ctl.mu.Unlock()
	if cancel != nil {
		cancel()
	}
}

func (iEC104Ctl *IEC104Ctl) connections() []asdu.Connect {
	iEC104Ctl.mu.RLock()
	defer iEC104Ctl.mu.RUnlock()
	out := make([]asdu.Connect, 0, len(iEC104Ctl.conns))
	for conn := range iEC104Ctl.conns {
		out = append(out, conn)
	}
	return out
}

// pointsByCategory 返回指定数据类别的点位集合。DataCategory: 1=遥信 2=遥测 3=电能 4=遥控 5=遥调。
func (iEC104Ctl *IEC104Ctl) pointsByCategory(cat int) []IEC104Point {
	iEC104Ctl.mu.RLock()
	defer iEC104Ctl.mu.RUnlock()
	var out []IEC104Point
	for _, value := range iEC104Ctl.points {
		if value.Model.DataCategory == cat {
			out = append(out, value)
		}
	}
	return out
}

func pointFloat(key string) float64 {
	value, _, ok := resolvePointNumeric(key)
	if !ok {
		return 0
	}
	return value
}

func pointBool(key string) bool {
	value, raw, ok := resolvePointNumeric(key)
	if !ok {
		return false
	}
	if strings.EqualFold(strings.TrimSpace(raw), "true") {
		return true
	}
	return value != 0
}

func (iEC104Ctl *IEC104Ctl) sendInterrogationData(conn asdu.Connect, cause asdu.Cause) {
	// 遥信 M_SP_NA_1
	if pts := iEC104Ctl.pointsByCategory(1); len(pts) > 0 {
		infos := make([]asdu.SinglePointInfo, 0, len(pts))
		for _, value := range pts {
			infos = append(infos, asdu.SinglePointInfo{
				Ioa:   asdu.InfoObjAddr(value.IOA),
				Value: pointBool(value.Key),
				Qds:   asdu.QDSGood,
			})
		}
		_ = asdu.Single(conn, false, asdu.CauseOfTransmission{Cause: cause}, asdu.CommonAddr(iEC104Ctl.CommonAddr), infos...)
	}
	// 遥测 M_ME_NC_1
	if pts := iEC104Ctl.pointsByCategory(2); len(pts) > 0 {
		infos := make([]asdu.MeasuredValueFloatInfo, 0, len(pts))
		for _, value2 := range pts {
			infos = append(infos, asdu.MeasuredValueFloatInfo{
				Ioa:   asdu.InfoObjAddr(value2.IOA),
				Value: float32(pointFloat(value2.Key)),
				Qds:   asdu.QDSGood,
			})
		}
		_ = asdu.MeasuredValueFloat(conn, false, asdu.CauseOfTransmission{Cause: cause}, asdu.CommonAddr(iEC104Ctl.CommonAddr), infos...)
	}
	// 电能/累计量 M_IT_NA_1
	if pts := iEC104Ctl.pointsByCategory(3); len(pts) > 0 {
		infos := make([]asdu.BinaryCounterReadingInfo, 0, len(pts))
		for _, value3 := range pts {
			infos = append(infos, asdu.BinaryCounterReadingInfo{
				Ioa: asdu.InfoObjAddr(value3.IOA),
				Value: asdu.BinaryCounterReading{
					CounterReading: int32(pointFloat(value3.Key)),
				},
			})
		}
		_ = asdu.IntegratedTotals(conn, false, asdu.CauseOfTransmission{Cause: cause}, asdu.CommonAddr(iEC104Ctl.CommonAddr), infos...)
	}
}

// sendCategory push data of one category to a single connection.
func (iEC104Ctl *IEC104Ctl) sendCategory(conn asdu.Connect, cat int, cause asdu.Cause) {
	switch cat {
	case 1:
		if pts := iEC104Ctl.pointsByCategory(1); len(pts) > 0 {
			infos := make([]asdu.SinglePointInfo, 0, len(pts))
			for _, value := range pts {
				infos = append(infos, asdu.SinglePointInfo{Ioa: asdu.InfoObjAddr(value.IOA), Value: pointBool(value.Key), Qds: asdu.QDSGood})
			}
			_ = asdu.Single(conn, false, asdu.CauseOfTransmission{Cause: cause}, asdu.CommonAddr(iEC104Ctl.CommonAddr), infos...)
		}
	case 2:
		if pts := iEC104Ctl.pointsByCategory(2); len(pts) > 0 {
			infos := make([]asdu.MeasuredValueFloatInfo, 0, len(pts))
			for _, value2 := range pts {
				infos = append(infos, asdu.MeasuredValueFloatInfo{Ioa: asdu.InfoObjAddr(value2.IOA), Value: float32(pointFloat(value2.Key)), Qds: asdu.QDSGood})
			}
			_ = asdu.MeasuredValueFloat(conn, false, asdu.CauseOfTransmission{Cause: cause}, asdu.CommonAddr(iEC104Ctl.CommonAddr), infos...)
		}
	case 3:
		if pts := iEC104Ctl.pointsByCategory(3); len(pts) > 0 {
			infos := make([]asdu.BinaryCounterReadingInfo, 0, len(pts))
			for _, value3 := range pts {
				infos = append(infos, asdu.BinaryCounterReadingInfo{Ioa: asdu.InfoObjAddr(value3.IOA), Value: asdu.BinaryCounterReading{CounterReading: int32(pointFloat(value3.Key))}})
			}
			_ = asdu.IntegratedTotals(conn, false, asdu.CauseOfTransmission{Cause: cause}, asdu.CommonAddr(iEC104Ctl.CommonAddr), infos...)
		}
	}
}

// lastValues tracks last pushed value per point for spontaneous change push.
var iec104LastMu sync.Mutex
var iec104LastValues = map[string]string{}

func (iEC104Ctl *IEC104Ctl) pushSpontaneousChange() {
	conns := iEC104Ctl.connections()
	if len(conns) == 0 {
		return
	}
	for _, cat := range []int{1, 2, 3} {
		pts := iEC104Ctl.pointsByCategory(cat)
		changed := false
		for _, value := range pts {
			raw, _, ok := resolvePointNumeric(value.Key)
			cur := fmt.Sprintf("%v", raw)
			if !ok {
				cur = ""
			}
			key := iEC104Ctl.InterfaceUUID + "|" + strconv.Itoa(value.Model.DataCategory) + "|" + strconv.Itoa(int(value.IOA))
			iec104LastMu.Lock()
			prev, seen := iec104LastValues[key]
			if seen && prev == cur {
				iec104LastMu.Unlock()
				continue
			}
			if !seen {
				iec104LastValues[key] = cur
				iec104LastMu.Unlock()
				continue // 首次仅建立基线，避免连接瞬间刷屏
			}
			iec104LastValues[key] = cur
			iec104LastMu.Unlock()
			changed = true
		}
		if changed {
			for _, conn := range conns {
				iEC104Ctl.sendCategory(conn, cat, asdu.Spontaneous)
			}
		}
	}
	_ = time.Now()
}

// ---- asdu.CommandHandler 实现 ----

func (iEC104Ctl *IEC104Ctl) OnInterrogation(conn asdu.Connect, aSDU *asdu.ASDU, qoi asdu.QualifierOfInterrogation) error {
	iEC104Ctl.sendInterrogationData(conn, asdu.InterrogatedByStation)
	_ = conn.Send(aSDU.Reply(asdu.ActivationTerm, aSDU.CommonAddr))
	return nil
}

func (iEC104Ctl *IEC104Ctl) OnCounterInterrogation(conn asdu.Connect, aSDU *asdu.ASDU, qcc asdu.QualifierCountCall) error {
	iEC104Ctl.sendCategory(conn, 3, asdu.RequestByGeneralCounter)
	_ = conn.Send(aSDU.Reply(asdu.ActivationTerm, aSDU.CommonAddr))
	return nil
}

func (iEC104Ctl *IEC104Ctl) OnRead(conn asdu.Connect, aSDU *asdu.ASDU, ioa asdu.InfoObjAddr) error {
	for _, value := range iEC104Ctl.points {
		if asdu.InfoObjAddr(value.IOA) == ioa {
			iEC104Ctl.sendCategory(conn, value.Model.DataCategory, asdu.Request)
			break
		}
	}
	return nil
}

func (iEC104Ctl *IEC104Ctl) OnClockSync(conn asdu.Connect, aSDU *asdu.ASDU, timestamp time.Time) error {
	return asdu.ClockSynchronizationCmd(conn, asdu.CauseOfTransmission{Cause: asdu.ActivationCon}, aSDU.CommonAddr, timestamp)
}

func (iEC104Ctl *IEC104Ctl) OnResetProcess(conn asdu.Connect, aSDU *asdu.ASDU, qrp asdu.QualifierOfResetProcessCmd) error {
	return aSDU.SendReplyMirror(conn, asdu.ActivationCon)
}

func (iEC104Ctl *IEC104Ctl) OnDelayAcquisition(conn asdu.Connect, aSDU *asdu.ASDU, msec uint16) error {
	return aSDU.SendReplyMirror(conn, asdu.ActivationCon)
}

func (iEC104Ctl *IEC104Ctl) findPoint(ioa asdu.InfoObjAddr) (IEC104Point, bool) {
	iEC104Ctl.mu.RLock()
	defer iEC104Ctl.mu.RUnlock()
	for _, value := range iEC104Ctl.points {
		if asdu.InfoObjAddr(value.IOA) == ioa {
			return value, true
		}
	}
	return IEC104Point{}, false
}

func writePointValue(pointKey string, value string) {
	if pointKey == "" {
		return
	}
	value2 := float64(0)
	if strings.EqualFold(value, "true") {
		value2 = 1
	} else if strings.EqualFold(value, "false") {
		value2 = 0
	} else if _, err := fmt.Sscanf(value, "%g", &value2); err != nil {
		value2 = 0
	}
	common.SetRealPoint("", pointKey, value, value2, common.QualityGood, time.Now(), false, 0)
}

func (iEC104Ctl *IEC104Ctl) OnASDU(conn asdu.Connect, aSDU *asdu.ASDU) error {
	if aSDU == nil {
		return nil
	}
	// 控制方向激活命令都应答 ACT_CON
	reply := func() error {
		return aSDU.SendReplyMirror(conn, asdu.ActivationCon)
	}
	switch aSDU.Type {
	case asdu.C_SC_NA_1, asdu.C_SC_TA_1:
		cmd := aSDU.GetSingleCmd()
		if value, ok := iEC104Ctl.findPoint(cmd.Ioa); ok {
			if cmd.Value {
				writePointValue(value.Key, "true")
			} else {
				writePointValue(value.Key, "false")
			}
		}
		return reply()
	case asdu.C_DC_NA_1, asdu.C_DC_TA_1:
		cmd := aSDU.GetDoubleCmd()
		if value2, ok := iEC104Ctl.findPoint(cmd.Ioa); ok {
			if cmd.Value == asdu.DCOOn {
				writePointValue(value2.Key, "true")
			} else {
				writePointValue(value2.Key, "false")
			}
		}
		return reply()
	case asdu.C_RC_NA_1, asdu.C_RC_TA_1:
		cmd := aSDU.GetStepCmd()
		if value3, ok := iEC104Ctl.findPoint(cmd.Ioa); ok {
			writePointValue(value3.Key, strconv.Itoa(int(cmd.Value)))
		}
		return reply()
	case asdu.C_SE_NA_1, asdu.C_SE_TA_1:
		cmd := aSDU.GetSetpointNormalCmd()
		if value4, ok := iEC104Ctl.findPoint(cmd.Ioa); ok {
			writePointValue(value4.Key, strconv.FormatFloat(float64(cmd.Value)/32767.0, 'f', -1, 64))
		}
		return reply()
	case asdu.C_SE_NB_1, asdu.C_SE_TB_1:
		cmd := aSDU.GetSetpointCmdScaled()
		if value5, ok := iEC104Ctl.findPoint(cmd.Ioa); ok {
			writePointValue(value5.Key, strconv.Itoa(int(cmd.Value)))
		}
		return reply()
	case asdu.C_SE_NC_1, asdu.C_SE_TC_1:
		cmd := aSDU.GetSetpointFloatCmd()
		if value6, ok := iEC104Ctl.findPoint(cmd.Ioa); ok {
			writePointValue(value6.Key, strconv.FormatFloat(float64(cmd.Value), 'f', -1, 64))
		}
		return reply()
	}
	return nil
}
