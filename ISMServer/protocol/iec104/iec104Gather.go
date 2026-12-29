// Package iec104 —— ISMServer 逆向还原（iec104Gather.go）。
//
// 依据 analysis/symbols.json：IEC1045Ctl 提供 GatherIEC104DeviceData（点表采集）
// 与 IEC104SetData / IEC104SetDataContext（遥控遥调下发）。
package iec104

import (
	"fmt"
	"strings"
	"time"

	"ISMServer/models"
)

// IEC104SetDataRequest 为一次遥控/遥调下发请求。
type IEC104SetDataRequest struct {
	IOA   uint32  // 信息体地址
	Value float64 // 目标值
	Delay time.Duration
}

// GatherIEC104DeviceData 执行一轮点表采集：从实时数据表刷新缓存，
// 按值变化推送 I 帧（COT=周期循环），并按沿触发处理报警与历史缓存。
func (c *IEC1045Ctl) GatherIEC104DeviceData() error {
	if c == nil {
		return ErrCtlReleased
	}
	c.mu.Lock()
	if len(c.Points) == 0 {
		c.mu.Unlock()
		return nil
	}
	points := make([]*Point, 0, len(c.Points))
	for _, p := range c.Points {
		points = append(points, p)
	}
	c.mu.Unlock()

	db := models.DB
	if db == nil {
		return nil
	}
	for _, p := range points {
		var row models.DeviceRealData
		err := db.Where("uuid = ? or model_data_uuid = ?", p.Key, p.Key).First(&row).Error
		if err != nil {
			c.pushStaticDeviceOffline(p.IOA)
			continue
		}
		v, ok := pointValue(row.Value)
		if !ok {
			continue
		}
		c.mu.Lock()
		old, had := c.RealData[p.IOA]
		c.RealData[p.IOA] = v
		c.mu.Unlock()
		if had && old == v {
			continue
		}
		appendIEC104History(c, p.IOA, v)
		if err := c.PushPoint(p, v); err != nil {
			iec104RuntimeEvent("gather", p.Key, err)
		}
	}
	return nil
}

// IEC104SetData 下发一次遥控/遥调：校验可写、写实时缓存并回确认。
func (c *IEC1045Ctl) IEC104SetData(req IEC104SetDataRequest) error {
	if c == nil {
		return ErrCtlReleased
	}
	return c.IEC104SetDataContext(req)
}

// IEC104SetDataContext 带上下文的遥控遥调下发：在 Delay 内等待对端确认，
// 超时视为下发失败。
func (c *IEC1045Ctl) IEC104SetDataContext(req IEC104SetDataRequest) error {
	if c == nil {
		return ErrCtlReleased
	}
	c.mu.Lock()
	p, ok := c.Points[req.IOA]
	if !ok {
		c.mu.Unlock()
		return ErrPointNotFound
	}
	if !pointWritable(p.Auth) {
		c.mu.Unlock()
		return ErrPointReadOnly
	}
	c.mu.Unlock()

	digital := p.TypeID == tiCSNDA1 || p.TypeID == tiCDCNA1
	body := EncodeCommand(digital, false, p.YaoKong == 1, req.Value)
	a := &ASDU{
		TypeID:     p.TypeID,
		VS:         1,
		Cause:      cotActivation,
		COMAddress: c.COMAddress,
		IOA:        req.IOA,
		Body:       body,
	}
	if err := c.DelayAcquisitionCommandHandler(a); err != nil {
		return err
	}
	if req.Delay > 0 {
		deadline := time.Now().Add(req.Delay)
		for time.Now().Before(deadline) {
			c.mu.Lock()
			v := c.RealData[req.IOA]
			c.mu.Unlock()
			if v == req.Value {
				return nil
			}
			time.Sleep(20 * time.Millisecond)
		}
		return ErrSeqMismatch
	}
	return nil
}

// PushPoint 把一个信息体的当前值以 I 帧推送（COT=周期循环）。
func (c *IEC1045Ctl) PushPoint(p *Point, v float64) error {
	if c == nil || p == nil {
		return ErrCtlReleased
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.conn == nil {
		return ErrNotConnected
	}
	if c.state != linkStarted {
		return ErrDataNotStarted
	}
	var body []byte
	switch p.TypeID {
	case tiMSPNA1:
		body = EncodeSinglePoint(v != 0)
	case tiMDPNA1:
		dpi := byte(0)
		if v != 0 {
			dpi = 1
		}
		body = EncodeDoublePoint(dpi)
	default:
		b, err := EncodeMeasured(p.TypeID, v, time.Now(), 0)
		if err != nil {
			return err
		}
		body = b
	}
	return c.sendASDULocked(p.TypeID, 1, cotPeriodic, p.IOA, body)
}

// pointValue 把实时数据表的字符串值解析为浮点。
func pointValue(s string) (float64, bool) {
	if s == "" {
		return 0, false
	}
	var v float64
	n, err := fmt.Sscanf(strings.TrimSpace(s), "%g", &v)
	if err != nil || n == 0 {
		return 0, false
	}
	return v, true
}
