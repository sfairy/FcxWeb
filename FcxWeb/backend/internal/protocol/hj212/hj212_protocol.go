// Package HJ212 —— FcxWeb 逆向还原（Hj212Protocol.go）。
//
// HJ212 协议以 TCP 服务端方式接入：现场机主动连接并上报数据（QN=2011/2051/2061），
// 本文件提供采集线程生命周期管理（启动/停止/重建通道）与运行事件处理。
package hj212

import (
	"context"
	"fmt"
	"os"
	"strings"
	"sync"
	"time"

	common "fcxweb/backend/internal/protocol/common"
)

var (
	// gatherMu 保护 gatherCh 的并发访问
	gatherMu sync.Mutex
	// gatherCh 采集运行通知通道（关闭表示停止采集）
	gatherCh = make(chan struct{})
	// gatherOnce 防止重复启动
	gatherOnce sync.Once
)

// HJ212CloseChan 关闭采集通道并停止 TCP 服务端。
func HJ212CloseChan() {
	gatherMu.Lock()
	ch := gatherCh
	if ch != nil {
		select {
		case <-ch:
		default:
			close(ch)
		}
	}
	gatherMu.Unlock()
	HJ212TcpServerStop()
}

// isChanClose 判断通道是否已关闭。
func isChanClose() bool {
	gatherMu.Lock()
	ch := gatherCh
	gatherMu.Unlock()
	select {
	case <-ch:
		return true
	default:
		return false
	}
}

// resetHJ212Chan 重建采集通道（重启采集时使用）。
func resetHJ212Chan() {
	gatherMu.Lock()
	if gatherCh != nil {
		select {
		case <-gatherCh:
		default:
			close(gatherCh)
		}
	}
	gatherCh = make(chan struct{})
	gatherOnce = sync.Once{}
	gatherMu.Unlock()
}

// HJ212GatherStart 启动 HJ212 采集：拉起 TCP 服务端与逐设备采集线程。
func HJ212GatherStart() {
	if isChanClose() {
		resetHJ212Chan()
	}
	gatherMu.Lock()
	ch := gatherCh
	gatherMu.Unlock()
	// 启动 TCP 接入服务端
	if err := HJ212TcpServer(defaultHJ212ListenAddr()); err != nil && !strings.Contains(err.Error(), "already started") {
		hj212Logf("hj212: tcp server start failed: %v", err)
	}
	// 逐设备拉起采集线程（DB 未配置设备时仍保留缺省线程，等待现场机接入）
	gatherOnce.Do(func() {
		go func() {
			ctl := DefaultHJ212Ctl()
			if err := ctl.InitDeviceInfo(); err != nil {
				hj212Logf("hj212: init device info failed: %v", err)
			}
			ctx := gatherCtx(ch)
			ctl.mu.Lock()
			devs := make([]*HJ212DeviceInfo, 0, len(ctl.Devices))
			for _, gatherValue := range ctl.Devices {
				devs = append(devs, gatherValue)
			}
			ctl.mu.Unlock()
			if len(devs) == 0 {
				devs = []*HJ212DeviceInfo{{MN: "dev", PW: defaultHJ212Password()}}
			}
			for _, currentGatherValue := range devs {
				go ctl.HJ212DevicePthread(ctx, currentGatherValue)
			}
		}()
	})
}

// hj212Logf 输出 HJ212 运行日志（标准输出，避免额外日志依赖）。
func hj212Logf(format string, args ...interface{}) {
	fmt.Printf("[HJ212] "+format+"\n", args...)
}

// defaultHJ212Password HJ212 接入默认访问密码（可从配置覆盖）。
func defaultHJ212Password() string {
	return "200000"
}

// defaultHJ212ListenAddr HJ212 TCP 接入默认监听地址。
func defaultHJ212ListenAddr() string {
	if addrValue := hj212ListenAddr(); addrValue != "" {
		return addrValue
	}
	return ":9801"
}

// defaultHJ212Workers 默认采集线程数。
const defaultHJ212Workers = 2

// hj212ListenAddr 从配置读取 HJ212 监听地址（env HJ212_LISTEN 覆盖，未配置返回空串）。
func hj212ListenAddr() string {
	return os.Getenv("HJ212_LISTEN")
}

// gatherCtx 派生一个随通道关闭而取消的上下文。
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

// hj212RuntimeEvent 处理采集运行事件：设备上线/离线切换与实时总线状态维护。
func hj212RuntimeEvent(device string, online bool) {
	if device == "" {
		return
	}
	now := time.Now()
	if online {
		common.SetRealPoint(device, "|online", "1", 1, common.QualityGood, now, false, 0)
		return
	}
	common.BeginRealDataOffline([]string{device}, now)
	DefaultHJ212Ctl().DealWithDeviceOff(device)
}

// str2bytes 将字符串转为字节切片（空串返回 nil）。
func str2bytes(text string) []byte {
	if text == "" {
		return nil
	}
	return []byte(text)
}
