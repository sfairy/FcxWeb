// Package snmp —— ISMServer 逆向还原（gather_aux.go）。
//
// 二进制确证名（analysis/symbols.json，包 protocol/snmp）：
//
//	indexSNMPPoints / resetSnmpChan / snmpEngineeringValue / snmpReconnectDelay
//
// 语义：SNMP 采集侧的四个私有辅助——
//   - indexSNMPPoints：为点表建立 OID → 下标索引（InitDeviceSnmpInfo 的索引步骤）；
//   - resetSnmpChan：复位采集通道状态（与 SnmpCloseChan 配套，允许重新启动主循环）；
//   - snmpEngineeringValue：按点位的转换表达式把原始 OID 值换算为工程量；
//   - snmpReconnectDelay：返回本轮采集失败后的重连退避时长。
//
// 依据：snmpCtl.go（SnmpCtl.points/byOID、snmpAuthCode、snmpGetMany）、
// snmpserver.go（gatherGuard/SnmpCloseChan/gatherTick）、
// models/snmpDeviceModel.go（ConversionExpression 字段）。
package snmp

import (
	"strconv"
	"strings"
	"time"
)

// indexSNMPPoints 为点表建立 OID → points 下标索引。
// 重复 OID 保留首次出现（与 InitDeviceSnmpInfo 的去重规则一致）。
// 返回新建索引；points 为空时返回空 map。
func indexSNMPPoints(points []*SnmpPoint) map[string]int {
	idx := make(map[string]int, len(points))
	for i, p := range points {
		if p == nil {
			continue
		}
		oid := normalizedSNMPOID(p.OID)
		if oid == "" {
			continue
		}
		if _, dup := idx[oid]; dup {
			continue
		}
		idx[oid] = i
	}
	return idx
}

// resetSnmpChan 复位 SNMP 采集通道：清空点表/历史缓存与请求游标，
// 并释放采集循环的取消函数，使 SnmpServer 可以重新启动。
func resetSnmpChan() {
	gatherGuard.Lock()
	if gatherGuard.cancel != nil {
		gatherGuard.cancel()
	}
	gatherGuard.cancel = nil
	gatherGuard.running = false
	gatherGuard.Unlock()

	// 全局控制器实例若存在，一并复位其运行时状态
	if snmpGlobalCtl != nil {
		snmpGlobalCtl.reset()
	}
}

// snmpEngineeringValue 按点位的转换表达式把原始 OID 值换算为工程量。
// 支持线性表达式 "a+b*x"（b、a 可为小数），表达式为空或非法时原样返回原始值。
func snmpEngineeringValue(p *SnmpPoint, raw string) string {
	if p == nil || p.Point == nil {
		return raw
	}
	expr := strings.TrimSpace(p.Point.ConversionExpression)
	if expr == "" {
		return raw
	}
	x, err := strconv.ParseFloat(strings.TrimSpace(raw), 64)
	if err != nil {
		return raw
	}
	a, b, ok := parseLinearExpression(expr)
	if !ok {
		return raw
	}
	return strconv.FormatFloat(a+b*x, 'f', -1, 64)
}

// parseLinearExpression 解析 "a+b*x" 形式的线性表达式，返回系数 a、b。
// 仅接受 "+"/"-" 两个二元项的简单线性式，无法解析时返回 false。
func parseLinearExpression(expr string) (float64, float64, bool) {
	e := strings.ReplaceAll(strings.TrimSpace(expr), " ", "")
	if e == "" {
		return 0, 0, false
	}
	// 拆出系数项（含 *）与常数项
	constant := float64(0)
	slope := float64(0)
	foundSlope := false
	for _, term := range strings.Split(e, "+") {
		// strings.Split 不会处理 "-x"，此处按符号再切一次
		for _, sub := range splitSignedTerms(term) {
			if !strings.Contains(sub, "*") {
				v, err := strconv.ParseFloat(sub, 64)
				if err != nil {
					return 0, 0, false
				}
				constant += v
				continue
			}
			parts := strings.SplitN(sub, "*", 2)
			k, err := strconv.ParseFloat(strings.TrimSuffix(parts[0], "*"), 64)
			if err != nil {
				return 0, 0, false
			}
			slope += k
			foundSlope = true
		}
	}
	if !foundSlope {
		return 0, 0, false
	}
	return constant, slope, true
}

// splitSignedTerms 把 "-a" 形式的负号项拆为独立子项（"100-2*x" → ["100", "-2*x"]）。
func splitSignedTerms(term string) []string {
	var out []string
	start := 0
	for i := 1; i < len(term); i++ {
		if term[i] == '-' {
			out = append(out, term[start:i])
			start = i
		}
	}
	out = append(out, term[start:])
	return out
}

// snmpReconnectDelay 返回采集失败后的重连退避时长。
// 随连续失败次数线性退避，封顶 snmpMaxReconnectDelay；n<=0 时取缺省间隔。
func snmpReconnectDelay(failedTimes int) time.Duration {
	if failedTimes <= 0 {
		return gatherTick
	}
	d := time.Duration(failedTimes) * snmpReconnectStep
	if d > snmpMaxReconnectDelay {
		return snmpMaxReconnectDelay
	}
	return d
}

// SNMP 重连退避参数。
const (
	// snmpReconnectStep 每次失败增加的退避步长。
	snmpReconnectStep = 5 * time.Second
	// snmpMaxReconnectDelay 退避上限。
	snmpMaxReconnectDelay = 5 * time.Minute
)

// snmpGlobalCtl 包级采集控制器（SnmpServer 主循环持有）。
var snmpGlobalCtl *SnmpCtl

// reset 复位控制器运行时状态（保留点表结构，清空值与历史缓存）。
func (c *SnmpCtl) reset() {
	if c == nil {
		return
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	for _, p := range c.points {
		if p == nil {
			continue
		}
		p.LastValue = ""
		p.AlarmActive = false
	}
	c.history = map[string][]string{}
	c.nextReq = 0
}
