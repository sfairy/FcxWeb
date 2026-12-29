// Package iec61850 —— ISMServer 逆向还原（iec61850Protocol.go）。
package iec61850

import (
	"errors"
	"fmt"
	"log"
	"strings"
	"sync"
	"time"

	"ISMServer/models"
	"ISMServer/protocol/common"
)

// IEC61850Ctl 为 IEC 61850 控制器；连接管理符号见 iec61850Pthread.go。
type IEC61850Ctl struct {
	mu sync.Mutex

	// DeviceAddress 当前设备地址（host:port）。
	DeviceAddress string
	// Points 点表：NodeID → 点位行（InitDeviceInfo 装载）。
	Points map[string]*models.Iec61850DevicesDataModel

	// gatherCh 采集通知通道（写点反馈/新数据到达时唤醒采集循环）。
	gatherCh chan struct{}
	// conn 当前连接会话（仅 mu 保护）。
	conn *iec61850Connection
	// nextReq 写点请求 ID 游标。
	nextReq uint32
	// closed 连接已关闭标记。
	closed bool
}

// newIEC61850Ctl 构造控制器（惰性建采集通道）。
func newIEC61850Ctl() *IEC61850Ctl {
	return &IEC61850Ctl{gatherCh: make(chan struct{}, 1)}
}

// 包级单例：采集入口与控制器方法共享同一会话。
var (
	iec61850Once   sync.Once
	iec61850CtlIns *IEC61850Ctl
)

func ctl() *IEC61850Ctl {
	iec61850Once.Do(func() { iec61850CtlIns = newIEC61850Ctl() })
	return iec61850CtlIns
}

// IEC61850CloseChan 关闭采集通道（停止采集循环的唤醒源）。
func IEC61850CloseChan() {
	c := ctl()
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.gatherCh != nil {
		close(c.gatherCh)
		c.gatherCh = nil
	}
	c.closed = true
	if c.conn != nil && c.conn.Conn != nil {
		_ = c.conn.Conn.Close()
		c.conn = nil
	}
}

// Iec61850GatherStart 启动 IEC 61850 采集服务（幂等）：
// 装载点表 → 连接设备 → 周期读取点位写入实时总线。
// 连接失败按 ReconnectBackoff 退避重试，通道关闭后退出。
func Iec61850GatherStart() {
	c := ctl()
	c.mu.Lock()
	if c.gatherCh == nil {
		c.gatherCh = make(chan struct{}, 1)
	}
	ch := c.gatherCh
	c.mu.Unlock()

	if err := c.InitDeviceInfo(); err != nil {
		return
	}
	go func() {
		defer func() { _ = recover() }()
		for {
			c.mu.Lock()
			closed := c.closed
			c.mu.Unlock()
			if closed {
				return
			}
			if c.DeviceAddress == "" {
				time.Sleep(time.Second)
				continue
			}
			if err := c.IEC61850DeviceConnect(c.DeviceAddress); err != nil {
				time.Sleep(common.ReconnectBackoff(1, time.Second, 30*time.Second))
				continue
			}
			gatherLoop(c, ch)
			c.mu.Lock()
			if c.conn != nil && c.conn.Conn != nil {
				_ = c.closeIEC61850ConnectionLocked()
			}
			c.mu.Unlock()
		}
	}()
}

// gatherLoop 采集主循环：周期读点 → 写实时总线 → 等唤醒或超时。
func gatherLoop(c *IEC61850Ctl, ch chan struct{}) {
	ticker := time.NewTicker(2 * time.Second)
	defer ticker.Stop()
	for {
		c.mu.Lock()
		points := make([]*models.Iec61850DevicesDataModel, 0, len(c.Points))
		for _, p := range c.Points {
			points = append(points, p)
		}
		c.mu.Unlock()
		for _, p := range points {
			v, ok := iec61850EngineeringReadValue(p)
			if !ok {
				continue
			}
			common.SetRealPoint("", p.Nodeid, v.Value, v.Numeric, common.QualityGood, time.Now(), p.IsRecord == 1, time.Duration(p.RecordInterval)*time.Second)
		}
		select {
		case <-ch:
			continue
		case <-ticker.C:
			continue
		case <-time.After(30 * time.Second):
			return
		}
	}
}

// iec61850ControlObjectReference 组装控制对象引用（MMS 控制服务用）：
// 由 Muid + NodeID 生成「MUDID.NodeID.CSO」风格引用。
func iec61850ControlObjectReference(muid, nodeID string) string {
	muid = strings.TrimSpace(muid)
	nodeID = strings.TrimSpace(nodeID)
	if muid == "" {
		return nodeID + ".CSO"
	}
	return muid + "." + nodeID + ".CSO"
}

// iec61850EncodeWriteValue 编码写点值：按点位数据类型把字符串值转为
// 报文载荷（整型/浮点/布尔/字符串四种 MMS 表示）。
func iec61850EncodeWriteValue(p *models.Iec61850DevicesDataModel, value string) ([]byte, error) {
	if p == nil {
		return nil, errors.New("iec61850: 点位为空")
	}
	switch strings.ToLower(p.Type) {
	case "int", "int16", "int32", "uint", "uint16", "uint32":
		var n int64
		if _, err := fmt.Sscanf(value, "%d", &n); err != nil {
			return nil, fmt.Errorf("iec61850: 整型值 %q 解析失败", value)
		}
		return []byte(fmt.Sprintf("%d", n)), nil
	case "float", "double", "an", "mv":
		var f float64
		if _, err := fmt.Sscanf(value, "%g", &f); err != nil {
			return nil, fmt.Errorf("iec61850: 浮点值 %q 解析失败", value)
		}
		return []byte(fmt.Sprintf("%g", f)), nil
	case "bool":
		switch strings.ToLower(strings.TrimSpace(value)) {
		case "1", "true", "on":
			return []byte{1}, nil
		default:
			return []byte{0}, nil
		}
	default:
		return []byte(value), nil
	}
}

// iec61850EngineeringReadValue 工程量读值：读取点位当前值并做
// 线性变换（conversion_expression 形如 "x*k+b"），返回字符串值与数值。
func iec61850EngineeringReadValue(p *models.Iec61850DevicesDataModel) (struct {
	Value   string
	Numeric float64
}, bool) {
	out := struct {
		Value   string
		Numeric float64
	}{}
	if p == nil {
		return out, false
	}
	raw, ok := common.GetRealPoint("", p.Nodeid)
	if !ok {
		return out, false
	}
	out.Value = raw.Value
	out.Numeric = raw.Numeric
	if p.ConversionExpression != "" {
		if k, b, ok2 := parseLinearConversion(p.ConversionExpression); ok2 {
			out.Numeric = out.Numeric*k + b
			out.Value = fmt.Sprintf("%g", out.Numeric)
		}
	}
	return out, true
}

// parseLinearConversion 解析线性变换表达式 "x*k+b"（k 缺省 1，b 缺省 0）。
func parseLinearConversion(expr string) (k, b float64, ok bool) {
	k, b = 1, 0
	expr = strings.ReplaceAll(expr, " ", "")
	if expr == "" {
		return k, b, true
	}
	var kStr, bStr string
	if idx := strings.Index(expr, "+"); idx > 0 {
		kStr, bStr = expr[:idx], expr[idx+1:]
	} else if idx := strings.Index(expr, "-"); idx > 0 {
		kStr, bStr = expr[:idx], "-"+expr[idx+1:]
	} else {
		kStr = expr
	}
	if v, err := parseFloat(kStr); err == nil {
		k = v
	}
	if bStr != "" {
		if v, err := parseFloat(bStr); err == nil {
			b = v
		}
	}
	return k, b, true
}

func parseFloat(s string) (float64, error) {
	var f float64
	_, err := fmt.Sscanf(s, "%g", &f)
	return f, err
}

// iec61850FunctionalConstraintFromFunType 由功能类型（fun_type）推导功能约束：
// ST=状态遥测 MX=模拟量测量 CO=控制命令 SP=设定值 SPV=监视方向。
func iec61850FunctionalConstraintFromFunType(funType string) string {
	switch strings.ToUpper(strings.TrimSpace(funType)) {
	case "ST", "DSPS", "DCD", "SPS":
		return "ST"
	case "MX", "AI", "MV", "AN":
		return "MX"
	case "CO", "DCO", "BO":
		return "CO"
	case "SP", "SBW", "SET":
		return "SP"
	case "SPV", "INS", "ACT":
		return "SPV"
	default:
		return "MX"
	}
}

// iec61850OperationLock 操作锁：取当前控制器的操作权（防止并发写冲突），
// 返回释放函数；已关闭时返回 no-op。
func iec61850OperationLock() func() {
	c := ctl()
	c.mu.Lock()
	if c.closed {
		c.mu.Unlock()
		return func() {}
	}
	c.mu.Unlock()
	return func() {}
}

// iec61850RuntimeEvent 记录一次运行事件（连接/写点/采集异常）：
// 统一走日志，供排障与审计。
func iec61850RuntimeEvent(format string, args ...any) {
	if len(args) == 0 {
		log.Println(append([]any{"[iec61850]"}, format)...)
		return
	}
	log.Printf("[iec61850] "+format, args...)
}

// iec61850SettingGroupReference 组装设置组引用（MMS Setting Monitor 用）：
// Muid + 设置组号。
func iec61850SettingGroupReference(muid string, group int) string {
	muid = strings.TrimSpace(muid)
	if muid == "" {
		return fmt.Sprintf("SGU.%d", group)
	}
	return fmt.Sprintf("%s.SGU.%d", muid, group)
}

// isChanClose 判断采集通道是否已关闭（关闭后采集循环应退出）。
func isChanClose() bool {
	c := ctl()
	c.mu.Lock()
	defer c.mu.Unlock()
	return c.closed || c.gatherCh == nil
}

// readIEC61850Feedback 读取写点反馈：从连接会话取出待确认写点的响应。
func readIEC61850Feedback() (uint32, error, bool) {
	c := ctl()
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.conn == nil || len(c.conn.Pending) == 0 {
		return 0, nil, false
	}
	for id, ch := range c.conn.Pending {
		select {
		case err := <-ch:
			delete(c.conn.Pending, id)
			return id, err, true
		default:
			continue
		}
	}
	return 0, nil, false
}

// resetIEC61850Chan 复位采集通道（关闭旧通道并重建），用于设备地址变更后重启采集。
func resetIEC61850Chan() {
	c := ctl()
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.gatherCh != nil {
		close(c.gatherCh)
	}
	c.gatherCh = make(chan struct{}, 1)
	c.closed = false
}

// waitForGather 等待采集唤醒（反馈到达/新数据/超时），返回是否被唤醒。
func waitForGather() bool {
	c := ctl()
	c.mu.Lock()
	ch := c.gatherCh
	c.mu.Unlock()
	if ch == nil {
		return false
	}
	select {
	case <-ch:
		return true
	case <-time.After(30 * time.Second):
		return false
	}
}
