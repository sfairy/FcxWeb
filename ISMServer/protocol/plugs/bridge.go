// Package plugs —— ISMServer 逆向还原（bridge.go）。
// 插件 cgo 边界的 Go 侧桥接：查询/写值走实时总线，日志降级到标准输出。
package plugs

import (
	"archive/zip"
	"bytes"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"sync"
	"time"

	"ISMServer/protocol/common"
)

// plugsCloseSignal 插件采集关闭通道。
var (
	plugsCloseMu     sync.Mutex
	plugsCloseSignal = make(chan struct{})
)

// PlugsCloseChan 触发插件采集关闭。
func PlugsCloseChan() {
	plugsCloseMu.Lock()
	defer plugsCloseMu.Unlock()
	select {
	case <-plugsCloseSignal:
	default:
		close(plugsCloseSignal)
	}
}

// _Cfunc_CString 模拟 cgo 边界：Go 字符串按 C 字符串语义透传（保留符号名）。
func _Cfunc_CString(s string) string {
	return s
}

// _Cfunc_GoString 模拟 cgo 边界：C 字符串按 Go 字符串语义透传（保留符号名）。
func _Cfunc_GoString(s string) string {
	return s
}

// _Cfunc_free 模拟 cgo 边界：释放 C 内存（Go 侧无操作，保留符号名）。
func _Cfunc_free(p uintptr) {
	_ = p
}

// _Cfunc_plug_close 关闭插件宿主（cgo 边界入口）。
func _Cfunc_plug_close(host *PluginHost) bool {
	if host == nil {
		return false
	}
	return host.close() == nil
}

// _Cfunc_plug_open 打开插件宿主：按文件路径建立宿主并置为运行态。
func _Cfunc_plug_open(id string, file string) *PluginHost {
	if strings.TrimSpace(file) == "" {
		return nil
	}
	host := newHost(id, resolvePath(file))
	host.mu.Lock()
	host.state = pluginStateRunning
	host.startedAt = time.Now()
	host.mu.Unlock()
	return host
}

// _cgo_cmalloc 模拟 cgo 边界：分配缓冲（Go 侧按容量分配切片占位）。
func _cgo_cmalloc(size int) []byte {
	if size <= 0 {
		return nil
	}
	return make([]byte, size)
}

// bridgeLog 桥接日志：格式化为 [plugs] 前缀输出。
func bridgeLog(format string, args ...any) {
	bridgeLogf(format, args...)
}

// bridgeQuery 插件查询实时值（数值形式）。
func bridgeQuery(key string) float64 {
	if pv, ok := common.GetRealPoint(splitPlugKey(key)); ok {
		return pv.Numeric
	}
	return 0
}

// bridgeQueryStr 插件查询实时值（字符串形式）。
func bridgeQueryStr(key string) string {
	if pv, ok := common.GetRealPoint(splitPlugKey(key)); ok {
		return pv.Value
	}
	return ""
}

// bridgeSetValue 插件写实时值（数值）。
func bridgeSetValue(key string, value float64) bool {
	device, point := splitPlugKey(key)
	common.SetRealPoint(device, point, strconv.FormatFloat(value, 'g', -1, 64), value, common.QualityGood, time.Now(), true, time.Second)
	return true
}

// bridgeSetValueStr 插件写实时值（字符串）。
func bridgeSetValueStr(key, value string) bool {
	device, point := splitPlugKey(key)
	f, _ := strconv.ParseFloat(strings.TrimSpace(value), 64)
	common.SetRealPoint(device, point, value, f, common.QualityGood, time.Now(), true, time.Second)
	return true
}

// fileState 返回文件状态摘要（存在性与大小）。
func fileState(path string) (bool, int64) {
	info, err := os.Stat(path)
	if err != nil {
		return false, 0
	}
	return true, info.Size()
}

func init() {
	// 插件桥接初始化：确保实时总线可用。
	common.ProtocolCommonInit()
}

// monotonicNowMs 单调时钟毫秒值。
func monotonicNowMs() int64 {
	return time.Now().UnixNano() / int64(time.Millisecond)
}

// plug_go_log Go 侧日志回调（cgo 边界）：透传桥接日志。
func plug_go_log(level int32, format string, args ...any) {
	bridgeLogf(strings.TrimSpace(format), args...)
}

// plug_go_query Go 侧查询回调（cgo 边界）：从实时总线取值。
func plug_go_query(key string) float64 {
	return bridgeQuery(key)
}

// plug_go_query_str Go 侧字符串查询回调（cgo 边界）。
func plug_go_query_str(key string) string {
	return bridgeQueryStr(key)
}

// plug_go_set_value Go 侧写值回调（cgo 边界）。
func plug_go_set_value(key string, value float64) bool {
	return bridgeSetValue(key, value)
}

// plug_go_set_value_str Go 侧字符串写值回调（cgo 边界）。
func plug_go_set_value_str(key, value string) bool {
	return bridgeSetValueStr(key, value)
}

// pluginRootDir 插件根目录。
func pluginRootDir() string {
	return filepath.Join(".", "plugs")
}

// plugsIsChanClose 判断插件关闭通道是否已有信号。
func plugsIsChanClose() bool {
	select {
	case <-plugsCloseSignal:
		return true
	default:
		return false
	}
}

// plugsLogf 插件日志输出。
func plugsLogf(format string, args ...any) {
	bridgeLogf(format, args...)
}

// bridgeLogf 桥接日志格式化输出。
func bridgeLogf(format string, args ...any) {
	fmt.Fprintf(os.Stdout, "[plugs] "+strings.TrimSpace(format)+"\n", args...)
}

// plugsResetChan 复位插件关闭通道（重启采集时使用）。
func plugsResetChan() {
	plugsCloseMu.Lock()
	defer plugsCloseMu.Unlock()
	plugsCloseSignal = make(chan struct{})
}

// plugsRun 插件运行主循环：周期驱动管理器，直至关闭通道触发。
func plugsRun() {
	manager := GetManager()
	ticker := time.NewTicker(time.Second)
	defer ticker.Stop()
	for {
		select {
		case <-plugsCloseSignal:
			return
		case <-ticker.C:
			manager.Tick()
		}
	}
}

// readRealString 读实时点位字符串值。
func readRealString(device, point string) string {
	if pv, ok := common.GetRealPoint(device, point); ok {
		return pv.Value
	}
	return ""
}

// readRealValue 读实时点位数值。
func readRealValue(device, point string) float64 {
	if pv, ok := common.GetRealPoint(device, point); ok {
		return pv.Numeric
	}
	return 0
}

// readZipEntry 从 zip 包读取指定条目内容。
func readZipEntry(archive, entry string) ([]byte, error) {
	zr, err := zip.OpenReader(archive)
	if err != nil {
		return nil, err
	}
	defer func() { _ = zr.Close() }()
	for _, f := range zr.File {
		if f.Name != entry {
			continue
		}
		rc, err := f.Open()
		if err != nil {
			return nil, err
		}
		defer func() { _ = rc.Close() }()
		return io.ReadAll(rc)
	}
	return nil, fmt.Errorf("plugs: entry %q not found", entry)
}

// realDataToFloat 实时值字符串转浮点。
func realDataToFloat(value string) float64 {
	f, _ := strconv.ParseFloat(strings.TrimSpace(value), 64)
	return f
}

// resolvePath 解析相对路径为绝对路径。
func resolvePath(path string) string {
	if filepath.IsAbs(path) {
		return path
	}
	abs, err := filepath.Abs(path)
	if err != nil {
		return path
	}
	return abs
}

// unwrapPluginPackage 解包插件 zip：返回解出的主文件路径与内容。
func unwrapPluginPackage(archive string) (string, []byte, error) {
	data, err := readZipEntry(archive, filepath.Base(archive))
	if err != nil {
		return "", nil, err
	}
	return archive, data, nil
}

// splitPlugKey 拆分插件点位键（device/point，无分隔符时整键为 point）。
func splitPlugKey(key string) (string, string) {
	if i := strings.IndexByte(key, '/'); i >= 0 {
		return key[:i], key[i+1:]
	}
	return "", key
}

// bytesReader 便于单测的字节读取适配。
var _ = bytes.MinRead
