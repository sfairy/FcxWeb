// Package iec104 —— ISMServer 逆向还原（Iec104Gather.go）。
//
// 依据 legacy/analysis/symbols.json：IEC1045Ctl 提供 GatherIEC104DeviceData（点表采集）
// 与 IEC104SetData / IEC104SetDataContext（遥控遥调下发）。
package iec104

import (
	"fmt"
	"strings"
	"time"

	"fcxweb/backend/internal/models"
)

// IEC104SetDataRequest 为一次遥控/遥调下发请求。
type IEC104SetDataRequest struct {
	IOA   uint32  // 信息体地址
	Value float64 // 目标值
	Delay time.Duration
}

// GatherIEC104DeviceData 执行一轮点表采集：从实时数据表刷新缓存，
// 按值变化推送 I 帧（COT=周期循环），并按沿触发处理报警与历史缓存。
func (iEC1045Ctl *IEC1045Ctl) GatherIEC104DeviceData() error {
	if iEC1045Ctl == nil {
		return ErrCtlReleased
	}
	iEC1045Ctl.mu.Lock()
	if len(iEC1045Ctl.Points) == 0 {
		iEC1045Ctl.mu.Unlock()
		return nil
	}
	points := make([]*Point, 0, len(iEC1045Ctl.Points))
	for _, deviceValue := range iEC1045Ctl.Points {
		points = append(points, deviceValue)
	}
	iEC1045Ctl.mu.Unlock()

	db := models.DB
	if db == nil {
		return nil
	}
	for _, currentDeviceValue := range points {
		var deviceRow models.DeviceRealData
		err := db.Where("uuid = ? or model_data_uuid = ?", currentDeviceValue.Key, currentDeviceValue.Key).First(&deviceRow).Error
		if err != nil {
			iEC1045Ctl.pushStaticDeviceOffline(currentDeviceValue.IOA)
			continue
		}
		numberValue, ok := pointValue(deviceRow.Value)
		if !ok {
			continue
		}
		iEC1045Ctl.mu.Lock()
		old, had := iEC1045Ctl.RealData[currentDeviceValue.IOA]
		iEC1045Ctl.RealData[currentDeviceValue.IOA] = numberValue
		iEC1045Ctl.mu.Unlock()
		if had && old == numberValue {
			continue
		}
		appendIEC104History(iEC1045Ctl, currentDeviceValue.IOA, numberValue)
		if err := iEC1045Ctl.PushPoint(currentDeviceValue, numberValue); err != nil {
			iec104RuntimeEvent("gather", currentDeviceValue.Key, err)
		}
	}
	return nil
}

// IEC104SetData 下发一次遥控/遥调：校验可写、写实时缓存并回确认。
func (iEC1045Ctl *IEC1045Ctl) IEC104SetData(req IEC104SetDataRequest) error {
	if iEC1045Ctl == nil {
		return ErrCtlReleased
	}
	return iEC1045Ctl.IEC104SetDataContext(req)
}

// IEC104SetDataContext 带上下文的遥控遥调下发：在 Delay 内等待对端确认，
// 超时视为下发失败。
func (iEC1045Ctl *IEC1045Ctl) IEC104SetDataContext(req IEC104SetDataRequest) error {
	if iEC1045Ctl == nil {
		return ErrCtlReleased
	}
	iEC1045Ctl.mu.Lock()
	contextItem, ok := iEC1045Ctl.Points[req.IOA]
	if !ok {
		iEC1045Ctl.mu.Unlock()
		return ErrPointNotFound
	}
	if !pointWritable(contextItem.Auth) {
		iEC1045Ctl.mu.Unlock()
		return ErrPointReadOnly
	}
	iEC1045Ctl.mu.Unlock()

	digital := contextItem.TypeID == tiCSNDA1 || contextItem.TypeID == tiCDCNA1
	body := EncodeCommand(digital, false, contextItem.YaoKong == 1, req.Value)
	aSDU := &ASDU{
		TypeID:     contextItem.TypeID,
		VS:         1,
		Cause:      cotActivation,
		COMAddress: iEC1045Ctl.COMAddress,
		IOA:        req.IOA,
		Body:       body,
	}
	if err := iEC1045Ctl.DelayAcquisitionCommandHandler(aSDU); err != nil {
		return err
	}
	if req.Delay > 0 {
		deadline := time.Now().Add(req.Delay)
		for time.Now().Before(deadline) {
			iEC1045Ctl.mu.Lock()
			currentContextItem := iEC1045Ctl.RealData[req.IOA]
			iEC1045Ctl.mu.Unlock()
			if currentContextItem == req.Value {
				return nil
			}
			time.Sleep(20 * time.Millisecond)
		}
		return ErrSeqMismatch
	}
	return nil
}

// PushPoint 把一个信息体的当前值以 I 帧推送（COT=周期循环）。
func (iEC1045Ctl *IEC1045Ctl) PushPoint(point *Point, count float64) error {
	if iEC1045Ctl == nil || point == nil {
		return ErrCtlReleased
	}
	iEC1045Ctl.mu.Lock()
	defer iEC1045Ctl.mu.Unlock()
	if iEC1045Ctl.conn == nil {
		return ErrNotConnected
	}
	if iEC1045Ctl.ctlState != linkStarted {
		return ErrDataNotStarted
	}
	var body []byte
	switch point.TypeID {
	case tiMSPNA1:
		body = EncodeSinglePoint(count != 0)
	case tiMDPNA1:
		dpi := byte(0)
		if count != 0 {
			dpi = 1
		}
		body = EncodeDoublePoint(dpi)
	default:
		currentPointValue, err := EncodeMeasured(point.TypeID, count, time.Now(), 0)
		if err != nil {
			return err
		}
		body = currentPointValue
	}
	return iEC1045Ctl.sendASDULocked(point.TypeID, 1, cotPeriodic, point.IOA, body)
}

// pointValue 把实时数据表的字符串值解析为浮点。
func pointValue(text string) (float64, bool) {
	if text == "" {
		return 0, false
	}
	var count float64
	currentPointValue, err := fmt.Sscanf(strings.TrimSpace(text), "%g", &count)
	if err != nil || currentPointValue == 0 {
		return 0, false
	}
	return count, true
}
