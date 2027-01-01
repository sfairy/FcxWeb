package datainterface

import (
	"context"
	"fmt"
	"net"
	"strconv"
	"strings"
	"sync"
	"time"

	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/protocol/common"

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
	for _, ctlValue := range points {
		ctl.points = append(ctl.points, IEC104Point{
			Model: ctlValue,
			IOA:   uint16(ctlValue.DataPoint),
			Key:   ctlValue.BandData,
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
	for _, categoryValue := range iEC104Ctl.points {
		if categoryValue.Model.DataCategory == cat {
			out = append(out, categoryValue)
		}
	}
	return out
}

func pointFloat(lookupKey string) float64 {
	numberValue, _, operationSucceeded := resolvePointNumeric(lookupKey)
	if !operationSucceeded {
		return 0
	}
	return numberValue
}

func pointBool(lookupKey string) bool {
	numberValue, raw, operationSucceeded := resolvePointNumeric(lookupKey)
	if !operationSucceeded {
		return false
	}
	if strings.EqualFold(strings.TrimSpace(raw), "true") {
		return true
	}
	return numberValue != 0
}

func (iEC104Ctl *IEC104Ctl) sendInterrogationData(conn asdu.Connect, cause asdu.Cause) {
	// 遥信 M_SP_NA_1
	if pts := iEC104Ctl.pointsByCategory(1); len(pts) > 0 {
		infos := make([]asdu.SinglePointInfo, 0, len(pts))
		for _, interrogationValue := range pts {
			infos = append(infos, asdu.SinglePointInfo{
				Ioa:   asdu.InfoObjAddr(interrogationValue.IOA),
				Value: pointBool(interrogationValue.Key),
				Qds:   asdu.QDSGood,
			})
		}
		_ = asdu.Single(conn, false, asdu.CauseOfTransmission{Cause: cause}, asdu.CommonAddr(iEC104Ctl.CommonAddr), infos...)
	}
	// 遥测 M_ME_NC_1
	if pts := iEC104Ctl.pointsByCategory(2); len(pts) > 0 {
		infos := make([]asdu.MeasuredValueFloatInfo, 0, len(pts))
		for _, currentInterrogationValue := range pts {
			infos = append(infos, asdu.MeasuredValueFloatInfo{
				Ioa:   asdu.InfoObjAddr(currentInterrogationValue.IOA),
				Value: float32(pointFloat(currentInterrogationValue.Key)),
				Qds:   asdu.QDSGood,
			})
		}
		_ = asdu.MeasuredValueFloat(conn, false, asdu.CauseOfTransmission{Cause: cause}, asdu.CommonAddr(iEC104Ctl.CommonAddr), infos...)
	}
	// 电能/累计量 M_IT_NA_1
	if pts := iEC104Ctl.pointsByCategory(3); len(pts) > 0 {
		infos := make([]asdu.BinaryCounterReadingInfo, 0, len(pts))
		for _, previousInterrogationValue := range pts {
			infos = append(infos, asdu.BinaryCounterReadingInfo{
				Ioa: asdu.InfoObjAddr(previousInterrogationValue.IOA),
				Value: asdu.BinaryCounterReading{
					CounterReading: int32(pointFloat(previousInterrogationValue.Key)),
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
			for _, categoryValue := range pts {
				infos = append(infos, asdu.SinglePointInfo{Ioa: asdu.InfoObjAddr(categoryValue.IOA), Value: pointBool(categoryValue.Key), Qds: asdu.QDSGood})
			}
			_ = asdu.Single(conn, false, asdu.CauseOfTransmission{Cause: cause}, asdu.CommonAddr(iEC104Ctl.CommonAddr), infos...)
		}
	case 2:
		if pts := iEC104Ctl.pointsByCategory(2); len(pts) > 0 {
			infos := make([]asdu.MeasuredValueFloatInfo, 0, len(pts))
			for _, currentCategoryValue := range pts {
				infos = append(infos, asdu.MeasuredValueFloatInfo{Ioa: asdu.InfoObjAddr(currentCategoryValue.IOA), Value: float32(pointFloat(currentCategoryValue.Key)), Qds: asdu.QDSGood})
			}
			_ = asdu.MeasuredValueFloat(conn, false, asdu.CauseOfTransmission{Cause: cause}, asdu.CommonAddr(iEC104Ctl.CommonAddr), infos...)
		}
	case 3:
		if pts := iEC104Ctl.pointsByCategory(3); len(pts) > 0 {
			infos := make([]asdu.BinaryCounterReadingInfo, 0, len(pts))
			for _, previousCategoryValue := range pts {
				infos = append(infos, asdu.BinaryCounterReadingInfo{Ioa: asdu.InfoObjAddr(previousCategoryValue.IOA), Value: asdu.BinaryCounterReading{CounterReading: int32(pointFloat(previousCategoryValue.Key))}})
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
		for _, changeValue := range pts {
			raw, _, operationSucceeded := resolvePointNumeric(changeValue.Key)
			cur := fmt.Sprintf("%v", raw)
			if !operationSucceeded {
				cur = ""
			}
			changeKey := iEC104Ctl.InterfaceUUID + "|" + strconv.Itoa(changeValue.Model.DataCategory) + "|" + strconv.Itoa(int(changeValue.IOA))
			iec104LastMu.Lock()
			prev, seen := iec104LastValues[changeKey]
			if seen && prev == cur {
				iec104LastMu.Unlock()
				continue
			}
			if !seen {
				iec104LastValues[changeKey] = cur
				iec104LastMu.Unlock()
				continue // 首次仅建立基线，避免连接瞬间刷屏
			}
			iec104LastValues[changeKey] = cur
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

func (iEC104Ctl *IEC104Ctl) OnTestCommand(conn asdu.Connect, aSDU *asdu.ASDU) error {
	_ = aSDU
	_ = conn
	return nil
}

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
	for _, ctlValue := range iEC104Ctl.points {
		if asdu.InfoObjAddr(ctlValue.IOA) == ioa {
			iEC104Ctl.sendCategory(conn, ctlValue.Model.DataCategory, asdu.Request)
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
	for _, pointValue := range iEC104Ctl.points {
		if asdu.InfoObjAddr(pointValue.IOA) == ioa {
			return pointValue, true
		}
	}
	return IEC104Point{}, false
}

func writePointValue(pointKey string, textValue string) {
	if pointKey == "" {
		return
	}
	numericValue := float64(0)
	if strings.EqualFold(textValue, "true") {
		numericValue = 1
	} else if strings.EqualFold(textValue, "false") {
		numericValue = 0
	} else if _, err := fmt.Sscanf(textValue, "%g", &numericValue); err != nil {
		numericValue = 0
	}
	common.SetRealPoint("", pointKey, textValue, numericValue, common.QualityGood, time.Now(), false, 0)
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
		if numberValue, ok := iEC104Ctl.findPoint(cmd.Ioa); ok {
			if cmd.Value {
				writePointValue(numberValue.Key, "true")
			} else {
				writePointValue(numberValue.Key, "false")
			}
		}
		return reply()
	case asdu.C_DC_NA_1, asdu.C_DC_TA_1:
		cmd := aSDU.GetDoubleCmd()
		if currentNumberValue, ok := iEC104Ctl.findPoint(cmd.Ioa); ok {
			if cmd.Value == asdu.DCOOn {
				writePointValue(currentNumberValue.Key, "true")
			} else {
				writePointValue(currentNumberValue.Key, "false")
			}
		}
		return reply()
	case asdu.C_RC_NA_1, asdu.C_RC_TA_1:
		cmd := aSDU.GetStepCmd()
		if previousNumberValue, ok := iEC104Ctl.findPoint(cmd.Ioa); ok {
			writePointValue(previousNumberValue.Key, strconv.Itoa(int(cmd.Value)))
		}
		return reply()
	case asdu.C_SE_NA_1, asdu.C_SE_TA_1:
		cmd := aSDU.GetSetpointNormalCmd()
		if nextNumberValue, ok := iEC104Ctl.findPoint(cmd.Ioa); ok {
			writePointValue(nextNumberValue.Key, strconv.FormatFloat(float64(cmd.Value)/32767.0, 'f', -1, 64))
		}
		return reply()
	case asdu.C_SE_NB_1, asdu.C_SE_TB_1:
		cmd := aSDU.GetSetpointCmdScaled()
		if selectedNumberValue, ok := iEC104Ctl.findPoint(cmd.Ioa); ok {
			writePointValue(selectedNumberValue.Key, strconv.Itoa(int(cmd.Value)))
		}
		return reply()
	case asdu.C_SE_NC_1, asdu.C_SE_TC_1:
		cmd := aSDU.GetSetpointFloatCmd()
		if parsedNumberValue, ok := iEC104Ctl.findPoint(cmd.Ioa); ok {
			writePointValue(parsedNumberValue.Key, strconv.FormatFloat(float64(cmd.Value), 'f', -1, 64))
		}
		return reply()
	}
	return nil
}
