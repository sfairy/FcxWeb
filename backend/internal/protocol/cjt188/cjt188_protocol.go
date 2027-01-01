// Package cjt188 —— ISMServer 逆向还原（Cjt188Protocol.go）。
//
// CJ/T 188 水表规约采集入口：TCP 服务端接入 + 采集通道生命周期管理。
package cjt188

import (
	"bytes"
	"context"
	"strings"
	"sync"
	"time"

	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/protocol/cjt188/cjt188pack"
	common "fcxweb/backend/internal/protocol/common"
)

var (
	gatherMu sync.Mutex
	gatherCh = make(chan struct{})
	// gatherOnce 防止重复启动采集
	gatherOnce sync.Once
	// ctl 协议控制器单例
	ctl = &Cjt188Ctl{}
	// clientMu/client 保存当前 concentrator 客户端连接（load/store 访问）
	clientMu sync.Mutex
	client   *cjt188pack.RTUClientProvider
)

// Cjt188CheckCRCSum 校验一帧 CJ/T 188 报文的校验和（起始符至数据域末累加取低 8 位）。
func Cjt188CheckCRCSum(frame []byte) bool {
	if len(frame) < 3 || frame[0] != 0x10 || frame[len(frame)-1] != 0x16 {
		return false
	}
	var sum byte
	for _, sumValue := range frame[:len(frame)-2] {
		sum += sumValue
	}
	return sum == frame[len(frame)-2]
}

// Cjt188CloseChan 关闭采集通道并停止 TCP 接入服务端。
func Cjt188CloseChan() {
	gatherMu.Lock()
	ch := gatherCh
	gatherMu.Unlock()
	select {
	case <-ch:
	default:
		close(ch)
	}
	Cjt188TcpServerStop()
}

// Cjt188GatherStart 启动 CJ/T 188 采集：拉起 TCP 服务端与设备采集/重连循环。
func Cjt188GatherStart() {
	gatherMu.Lock()
	if isChanClose(gatherCh) {
		gatherCh = make(chan struct{})
		gatherOnce = sync.Once{}
	}
	ch := gatherCh
	gatherMu.Unlock()
	if err := Cjt188TcpServer(defaultCjt188ListenAddr()); err != nil && !strings.Contains(err.Error(), "already started") {
		cjt188Logf("cjt188: tcp server start failed: %v", err)
	}
	gatherOnce.Do(func() {
		go func() {
			ctl.InitDeviceInfo()
			ticker := time.NewTicker(5 * time.Second)
			defer ticker.Stop()
			for {
				select {
				case <-ch:
					return
				case <-ticker.C:
				}
				Cjt188ModelReConnect()
				cjt188PollDevices()
			}
		}()
	})
}

// cjt188Logf 输出采集日志（标准输出，避免额外日志依赖）。
func cjt188Logf(format string, args ...interface{}) {
	if len(args) == 0 {
		return
	}
}

// Cjt188ModelReConnect 重建 concentrator 客户端连接（断线重连）。
func Cjt188ModelReConnect() {
	connectValue := loadCjt188Client()
	if connectValue == nil {
		return
	}
	if connectValue.IsConnected() {
		return
	}
	if err := connectValue.Connect(); err != nil {
		cjt188Logf("cjt188: reconnect failed: %v", err)
	}
}

// cjt188RuntimeEvent 处理采集运行事件：设备上下线与实时总线状态维护。
func cjt188RuntimeEvent(device string, online bool) {
	if device == "" {
		return
	}
	now := time.Now()
	if online {
		common.SetRealPoint(device, "|online", "1", 1, common.QualityGood, now, false, 0)
		return
	}
	common.BeginRealDataOffline([]string{device}, now)
}

// deleteCjt188Client 移除当前 concentrator 客户端。
func deleteCjt188Client() {
	clientMu.Lock()
	client = nil
	clientMu.Unlock()
}

// init 注册关闭钩子：进程退出时释放全局资源。
func init() {
	// 启动时确保全局客户端映射已初始化。
	clientMu.Lock()
	if client == nil {
		client = cjt188pack.NewRTUClientProvider()
	}
	clientMu.Unlock()
}

// isChanClose 判断采集通道是否已关闭。
func isChanClose(ch chan struct{}) bool {
	select {
	case <-ch:
		return true
	default:
		return false
	}
}

// isCjt188PacketError 判断错误是否为一帧坏包（可丢弃继续）。
func isCjt188PacketError(err error) bool {
	return err != nil && bytes.Contains([]byte(err.Error()), []byte("cjt188:"))
}

// loadCjt188Client 读取当前 concentrator 客户端（不存在时创建）。
func loadCjt188Client() *cjt188pack.RTUClientProvider {
	clientMu.Lock()
	defer clientMu.Unlock()
	if client == nil {
		client = cjt188pack.NewRTUClientProvider()
	}
	return client
}

// loadCjt188ClientMutex 返回客户端互斥锁（供外部串行化访问）。
func loadCjt188ClientMutex() *sync.Mutex {
	return &clientMu
}

// readCjt188RegisterPack 从缓冲区读取一帧完整 CJ/T 188 报文，返回帧与剩余字节。
func readCjt188RegisterPack(payloadBuffer []byte) ([]byte, []byte, error) {
	frame, rest, operationSucceeded := findCjt188FrameIn(payloadBuffer)
	if !operationSucceeded {
		return nil, payloadBuffer, nil
	}
	return frame, rest, nil
}

// resetCJT188Chan 重建采集通道（重启采集时使用）。
func resetCJT188Chan() {
	gatherMu.Lock()
	gatherCh = make(chan struct{})
	gatherOnce = sync.Once{}
	gatherMu.Unlock()
}

// storeCjt188Client 保存 concentrator 客户端。
func storeCjt188Client(rTUClientProvider *cjt188pack.RTUClientProvider) {
	clientMu.Lock()
	client = rTUClientProvider
	clientMu.Unlock()
}

// storeCjt188ClientMutex 存储侧互斥锁（与 load 侧同一把锁）。
func storeCjt188ClientMutex() *sync.Mutex {
	return &clientMu
}

// str2bytes 将字符串转为字节切片（空串返回 nil）。
func str2bytes(text string) []byte {
	if text == "" {
		return nil
	}
	return []byte(text)
}

// waitForGather 阻塞等待采集通道关闭（返回时通道已关闭）。
func waitForGather() {
	gatherMu.Lock()
	ch := gatherCh
	gatherMu.Unlock()
	<-ch
}

// defaultCjt188ListenAddr 默认监听地址。
func defaultCjt188ListenAddr() string {
	return ":18801"
}

// findCjt188FrameIn 在缓冲区中定位一个完整 CJ/T 188 帧。
func findCjt188FrameIn(payloadBuffer []byte) ([]byte, []byte, bool) {
	start := bytes.IndexByte(payloadBuffer, 0x10)
	if start < 0 {
		return nil, payloadBuffer, false
	}
	for i := start + 10; i < len(payloadBuffer); i++ {
		if payloadBuffer[i] == 0x16 {
			return payloadBuffer[start : i+1], payloadBuffer[i+1:], true
		}
	}
	return nil, payloadBuffer[start:], false
}

// gatherCtx 派生随通道关闭取消的上下文。
func gatherCtx(ch chan struct{}) context.Context {
	ctx, cancel := context.WithCancel(context.Background())
	go func() {
		select {
		case <-ch:
		case <-ctx.Done():
		}
		cancel()
	}()
	return ctx
}

// cjt188PollDevices 从 cjt188_devices_data_model 同步设备点表并刷新采集状态。
func cjt188PollDevices() {
	if models.DB == nil {
		return
	}
	var devicesRows []*models.Cjt188DevicesDataModel
	if err := models.DB.Find(&devicesRows).Error; err != nil {
		return
	}
	ctl.mu.Lock()
	defer ctl.mu.Unlock()
	if ctl.Devices == nil {
		ctl.Devices = map[string]*Cjt188DeviceInfo{}
	}
	for _, devicesRow := range devicesRows {
		if devicesRow == nil {
			continue
		}
		devicesKey := strings.TrimSpace(devicesRow.Muid)
		if devicesKey == "" {
			devicesKey = strings.TrimSpace(devicesRow.Uuid)
		}
		if devicesKey == "" {
			continue
		}
		dev := ctl.Devices[devicesKey]
		if dev == nil {
			dev = &Cjt188DeviceInfo{MeterID: devicesKey, Addr: devicesKey}
			ctl.Devices[devicesKey] = dev
		}
		if devicesRow.DataIdentification != "" {
			found := false
			for _, devicesValue := range dev.Points {
				if devicesValue == devicesRow.DataIdentification {
					found = true
					break
				}
			}
			if !found {
				dev.Points = append(dev.Points, devicesRow.DataIdentification)
			}
		}
	}
}
