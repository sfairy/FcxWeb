// Package dlt645 —— FcxWeb 逆向还原（Dlt645Runtime.go）。
//
// 依据 legacy/analysis/symbols.json：包级提供采集通道、客户端注册表、实时缓存与
// 报警/历史事件投递，以及定时记录周期。
package dlt645

import (
	"os"
	"strings"
	"sync"
	"time"
)

// init 在包加载时确认输出目标可用（stderr 缺失时降级为 no-op）。
func init() {
	if stdLogger.Writer() == nil {
		stdLogger.SetOutput(os.Stderr)
	}
}

var (
	clientMu    sync.RWMutex
	clientTbl   = map[string]*dlt645Client{}
	realMu      sync.RWMutex
	realTbl     = map[string]float64{}
	gatherMu    sync.Mutex
	gatherCh    = make(chan struct{}, 1)
	chanClosed  bool
	gatherRun   bool
	gatherWG    sync.WaitGroup
	histMu      sync.Mutex
	histPending = map[string][]float64{}
	alarmMu     sync.Mutex
	alarmState  = map[string]bool{}
)

// DLT645CloseChan 关闭采集通知通道并停止 TCP 服务端，终止采集循环。
func DLT645CloseChan() {
	gatherMu.Lock()
	if !chanClosed && gatherCh != nil {
		close(gatherCh)
		gatherCh = nil
		chanClosed = true
	}
	hadRun := gatherRun
	gatherRun = false
	gatherMu.Unlock()
	stopDlt645TcpServer()
	if hadRun {
		gatherWG.Wait()
	}
}

// DLT645GatherStart 启动 DL/T645 采集运行时并唤醒一轮采集。
func DLT645GatherStart() {
	gatherMu.Lock()
	if gatherCh == nil || chanClosed {
		gatherCh = make(chan struct{}, 1)
		chanClosed = false
	}
	ch := gatherCh
	start := !gatherRun
	if start {
		gatherRun = true
		gatherWG.Add(1)
	}
	gatherMu.Unlock()
	if start {
		go func() {
			defer gatherWG.Done()
			dlt645GatherLoop(ch)
		}()
	}
	select {
	case ch <- struct{}{}:
	default:
	}
}

// resetDLT645Chan 重建采集通道。
func resetDLT645Chan() {
	gatherMu.Lock()
	defer gatherMu.Unlock()
	if gatherCh != nil && !chanClosed {
		close(gatherCh)
	}
	gatherCh = make(chan struct{}, 1)
	chanClosed = false
	gatherRun = false
}

// isChanClose 判断采集通道是否已关闭。
func isChanClose() bool {
	gatherMu.Lock()
	closed := chanClosed || gatherCh == nil
	gatherMu.Unlock()
	return closed
}

// waitForGather 阻塞等待采集信号，超时返回 false。
func waitForGather(timeout time.Duration) bool {
	gatherMu.Lock()
	ch := gatherCh
	gatherMu.Unlock()
	if ch == nil {
		return false
	}
	timer := time.NewTimer(timeout)
	defer timer.Stop()
	select {
	case <-ch:
		return true
	case <-timer.C:
		return false
	}
}

// storeDlt645Client 注册一个会话客户端。
func storeDlt645Client(itemName string, cl *dlt645Client) {
	clientMu.Lock()
	clientTbl[itemName] = cl
	clientMu.Unlock()
}

// loadDlt645Client 取出一个会话客户端。
func loadDlt645Client(itemName string) (*dlt645Client, bool) {
	clientMu.RLock()
	defer clientMu.RUnlock()
	cl, ok := clientTbl[itemName]
	return cl, ok
}

// deleteDlt645Client 移除一个会话客户端。
func deleteDlt645Client(itemName string) {
	clientMu.Lock()
	delete(clientTbl, itemName)
	clientMu.Unlock()
}

// storeDlt645ClientMutex 以互斥方式注册客户端（用于初始化阶段）。
func storeDlt645ClientMutex(itemName string, cl *dlt645Client) {
	clientMu.Lock()
	clientTbl[itemName] = cl
	clientMu.Unlock()
}

// loadDlt645ClientMutex 以互斥方式取出客户端。
func loadDlt645ClientMutex(itemName string) (*dlt645Client, bool) {
	clientMu.Lock()
	defer clientMu.Unlock()
	cl, ok := clientTbl[itemName]
	return cl, ok
}

// storeDlt645Real 写入一条实时数据。
func storeDlt645Real(lookupKey string, count float64) {
	realMu.Lock()
	realTbl[lookupKey] = count
	realMu.Unlock()
}

// loadDlt645Real 读取一条实时数据。
func loadDlt645Real(lookupKey string) (float64, bool) {
	realMu.RLock()
	defer realMu.RUnlock()
	realItem, ok := realTbl[lookupKey]
	return realItem, ok
}

// cleanupDlt645Global 清理包级全局资源。
func cleanupDlt645Global() {
	clientMu.Lock()
	clientTbl = map[string]*dlt645Client{}
	clientMu.Unlock()
	realMu.Lock()
	realTbl = map[string]float64{}
	realMu.Unlock()
	alarmMu.Lock()
	alarmState = map[string]bool{}
	alarmMu.Unlock()
	histMu.Lock()
	histPending = map[string][]float64{}
	histMu.Unlock()
}

// dlt645AlarmEvent 投递一条报警事件（按沿触发去重）。
func dlt645AlarmEvent(device, lookupKey string, active bool, numericValue float64) {
	alarmID := device + "|" + lookupKey
	alarmMu.Lock()
	prev, had := alarmState[alarmID]
	alarmState[alarmID] = active
	alarmMu.Unlock()
	if had && prev == active {
		return
	}
	stdLogger.Printf("dlt645 alarm %s %s active=%v value=%.3f", device, lookupKey, active, numericValue)
}

// appendDlt645History 缓存一条历史数据，供定时批量落库。
func appendDlt645History(device, lookupKey string, timestamp time.Time, count float64) {
	historyID := device + "|" + lookupKey
	histMu.Lock()
	if histPending == nil {
		histPending = map[string][]float64{}
	}
	histPending[historyID] = append(histPending[historyID], count)
	histMu.Unlock()
	_ = timestamp
}

// dlt645RuntimeEvent 记录一条运行时事件。
func dlt645RuntimeEvent(kind, device string, err error) {
	stdLogger.Printf("dlt645 runtime %s device=%s err=%v", kind, device, err)
}

// Dlt645ModelReConnect 重连指定设备（清理会话并置离线，等待下轮采集重建）。
func Dlt645ModelReConnect(itemName string) bool {
	clientMu.Lock()
	cl, ok := clientTbl[itemName]
	clientMu.Unlock()
	if !ok {
		return false
	}
	if strings.TrimSpace(cl.Addr) == "" && strings.TrimSpace(cl.Conn) == "" {
		return false
	}
	deleteDlt645Client(itemName)
	stdLogger.Printf("dlt645 reconnect requested for %s", itemName)
	return true
}

// getDLT645TimedRecordDuration 返回定时历史记录周期，缺省 5 分钟。
func getDLT645TimedRecordDuration() time.Duration {
	return 5 * time.Minute
}
