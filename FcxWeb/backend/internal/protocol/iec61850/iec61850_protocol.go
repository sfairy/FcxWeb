// Package iec61850 —— FcxWeb 逆向还原（Iec61850Protocol.go）。
package iec61850

import (
	"fmt"
	"io"
	"log"
	"strings"
	"sync"
	"time"

	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/protocol/common"
)

// IEC61850Ctl 为 IEC 61850 控制器；连接管理符号见 iec61850PthRead.go。
type IEC61850Ctl struct {
	mu       sync.Mutex
	upstream io.Closer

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
	iec61850Once    sync.Once
	iec61850CtlIns  *IEC61850Ctl
	iec61850Running bool
	iec61850WG      sync.WaitGroup
	iec61850RunMu   sync.Mutex
)

func ctl() *IEC61850Ctl {
	iec61850Once.Do(func() { iec61850CtlIns = newIEC61850Ctl() })
	return iec61850CtlIns
}

// IEC61850CloseChan 关闭采集通道并等待采集协程退出（可重入）。
func IEC61850CloseChan() {
	iec61850RunMu.Lock()
	running := iec61850Running
	iec61850Running = false
	iec61850RunMu.Unlock()
	chanValue := ctl()
	chanValue.mu.Lock()
	if chanValue.gatherCh != nil {
		close(chanValue.gatherCh)
		chanValue.gatherCh = nil
	}
	chanValue.closed = true
	if chanValue.conn != nil && chanValue.conn.Conn != nil {
		_ = chanValue.conn.Conn.Close()
		chanValue.conn = nil
	}
	chanValue.mu.Unlock()
	if running {
		iec61850WG.Wait()
	}
}

// Iec61850GatherStart 启动 IEC 61850 采集服务（可重入幂等）：
// 装载点表 → 连接设备 → 周期读取点位写入实时总线。
// 连接失败按 ReconnectBackoff 退避重试，通道关闭后退出。
func Iec61850GatherStart() {
	iec61850RunMu.Lock()
	if iec61850Running {
		iec61850RunMu.Unlock()
		return
	}
	gatherValue := ctl()
	gatherValue.mu.Lock()
	if gatherValue.gatherCh == nil {
		gatherValue.gatherCh = make(chan struct{}, 1)
	}
	gatherValue.closed = false
	ch := gatherValue.gatherCh
	gatherValue.mu.Unlock()
	iec61850Running = true
	iec61850WG.Add(1)
	iec61850RunMu.Unlock()

	if err := gatherValue.InitDeviceInfo(); err != nil {
		iec61850RunMu.Lock()
		iec61850Running = false
		iec61850RunMu.Unlock()
		iec61850WG.Done()
		return
	}
	go func() {
		defer iec61850WG.Done()
		defer func() { _ = recover() }()
		defer func() {
			iec61850RunMu.Lock()
			iec61850Running = false
			iec61850RunMu.Unlock()
		}()
		for {
			gatherValue.mu.Lock()
			closed := gatherValue.closed
			gatherValue.mu.Unlock()
			if closed {
				return
			}
			if gatherValue.DeviceAddress == "" {
				time.Sleep(time.Second)
				continue
			}
			if err := gatherValue.IEC61850DeviceConnect(gatherValue.DeviceAddress); err != nil {
				time.Sleep(common.ReconnectBackoff(1, time.Second, 30*time.Second))
				continue
			}
			gatherLoop(gatherValue, ch)
			gatherValue.mu.Lock()
			if gatherValue.conn != nil && gatherValue.conn.Conn != nil {
				_ = gatherValue.closeIEC61850ConnectionLocked()
			}
			gatherValue.mu.Unlock()
		}
	}()
}

// gatherLoop 采集主循环：周期读点 → 写实时总线 → 等唤醒或超时。
func gatherLoop(iEC61850Ctl *IEC61850Ctl, ch chan struct{}) {
	ticker := time.NewTicker(2 * time.Second)
	defer ticker.Stop()
	for {
		iEC61850Ctl.mu.Lock()
		points := make([]*models.Iec61850DevicesDataModel, 0, len(iEC61850Ctl.Points))
		for _, loopValue := range iEC61850Ctl.Points {
			points = append(points, loopValue)
		}
		iEC61850Ctl.mu.Unlock()
		for _, currentLoopValue := range points {
			previousLoopValue, ok := iec61850EngineeringReadValue(currentLoopValue)
			if !ok {
				continue
			}
			common.SetRealPoint("", currentLoopValue.Nodeid, previousLoopValue.Value, previousLoopValue.Numeric, common.QualityGood, time.Now(), currentLoopValue.IsRecord == 1, time.Duration(currentLoopValue.RecordInterval)*time.Second)
		}
		select {
		case <-ch:
			if isChanClose() {
				return
			}
			continue
		case <-ticker.C:
			if isChanClose() {
				return
			}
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

// parseLinearConversion 解析线性变换表达式 "x*k+b"（k 缺省 1，b 缺省 0）。
func parseLinearConversion(expr string) (count, currentCount float64, operationOK bool) {
	count, currentCount = 1, 0
	expr = strings.ReplaceAll(expr, " ", "")
	if expr == "" {
		return count, currentCount, true
	}
	var kStr, bStr string
	if conversionIndex := strings.Index(expr, "+"); conversionIndex > 0 {
		kStr, bStr = expr[:conversionIndex], expr[conversionIndex+1:]
	} else if currentConversionIndex := strings.Index(expr, "-"); currentConversionIndex > 0 {
		kStr, bStr = expr[:currentConversionIndex], "-"+expr[currentConversionIndex+1:]
	} else {
		kStr = expr
	}
	if conversionValue, err := parseFloat(kStr); err == nil {
		count = conversionValue
	}
	if bStr != "" {
		if currentConversionValue, err := parseFloat(bStr); err == nil {
			currentCount = currentConversionValue
		}
	}
	return count, currentCount, true
}

func parseFloat(text string) (float64, error) {
	var count float64
	_, err := fmt.Sscanf(text, "%g", &count)
	return count, err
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
	chanValue := ctl()
	chanValue.mu.Lock()
	defer chanValue.mu.Unlock()
	return chanValue.closed || chanValue.gatherCh == nil
}

// resetIEC61850Chan 复位采集通道（关闭旧通道并重建），用于设备地址变更后重启采集。
func resetIEC61850Chan() {
	chanValue := ctl()
	chanValue.mu.Lock()
	defer chanValue.mu.Unlock()
	if chanValue.gatherCh != nil {
		close(chanValue.gatherCh)
	}
	chanValue.gatherCh = make(chan struct{}, 1)
	chanValue.closed = false
}

// waitForGather 等待采集唤醒（反馈到达/新数据/超时），返回是否被唤醒。
func waitForGather() bool {
	gatherValue := ctl()
	gatherValue.mu.Lock()
	ch := gatherValue.gatherCh
	gatherValue.mu.Unlock()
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
