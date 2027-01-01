package native

import (
	"errors"
	"fmt"
	"time"

	"github.com/Knetic/govaluate"
	"github.com/bytedance/sonic"
	"github.com/fsnotify/fsnotify"
	"github.com/jakecoffman/cron"
	"github.com/shirou/gopsutil/v3/cpu"
	"github.com/shirou/gopsutil/v3/host"
	"github.com/shirou/gopsutil/v3/mem"
	"go.bug.st/serial"
)

// ---- govaluate: 告警/报表/配方表达式（替代手写表达式解析） ----

// EvalExpression 使用 govaluate 计算表达式（如 "a > 10 && b < 3"）。
func EvalExpression(expr string, requestParams map[string]interface{}) (interface{}, error) {
	expressionValue, err := govaluate.NewEvaluableExpression(expr)
	if err != nil {
		return nil, err
	}
	if requestParams == nil {
		requestParams = map[string]interface{}{}
	}
	return expressionValue.Evaluate(requestParams)
}

// ---- sonic: JSON 编解码（与原 ELF 引入的 sonic 一致） ----

func SonicMarshal(rawFieldValue interface{}) ([]byte, error) { return sonic.Marshal(rawFieldValue) }
func SonicUnmarshal(payload []byte, rawFieldValue interface{}) error {
	return sonic.Unmarshal(payload, rawFieldValue)
}

// ---- fsnotify: 配置热加载/录像目录监视 ----

// WatchDir 创建 fsnotify watcher 并监听目录，事件通过 channel 返回。
func WatchDir(dir string) (*fsnotify.Watcher, <-chan fsnotify.Event, <-chan error, error) {
	dirValue, err := fsnotify.NewWatcher()
	if err != nil {
		return nil, nil, nil, err
	}
	if err := dirValue.Add(dir); err != nil {
		_ = dirValue.Close()
		return nil, nil, nil, err
	}
	return dirValue, dirValue.Events, dirValue.Errors, nil
}

// ---- jakecoffman/cron: task.TaskPlan 调度 ----

type CronScheduler struct {
	currentFieldValue *cron.Cron
}

func NewCronScheduler() *CronScheduler { return &CronScheduler{currentFieldValue: cron.New()} }

func (cronScheduler *CronScheduler) AddFunc(spec, itemName string, callbackFunc func()) error {
	if cronScheduler == nil || cronScheduler.currentFieldValue == nil || callbackFunc == nil {
		return errors.New("native: invalid cron scheduler")
	}
	cronScheduler.currentFieldValue.AddFunc(spec, callbackFunc, itemName)
	return nil
}

func (cronScheduler *CronScheduler) Start() {
	if cronScheduler != nil && cronScheduler.currentFieldValue != nil {
		cronScheduler.currentFieldValue.Start()
	}
}

func (cronScheduler *CronScheduler) Stop() {
	if cronScheduler != nil && cronScheduler.currentFieldValue != nil {
		cronScheduler.currentFieldValue.Stop()
	}
}

// ---- gopsutil: 系统监控/关于页面 ----

type SystemStats struct {
	Hostname     string  `json:"hostname"`
	Platform     string  `json:"platform"`
	CPUs         int     `json:"cpus"`
	CPUPercent   float64 `json:"cpu_percent"`
	MemTotal     uint64  `json:"mem_total"`
	MemAvailable uint64  `json:"mem_available"`
	Uptime       uint64  `json:"uptime"`
}

func CollectSystemStats() (SystemStats, error) {
	var st SystemStats
	hi, err := host.Info()
	if err != nil {
		return st, err
	}
	statsValue, err := mem.VirtualMemory()
	if err != nil {
		return st, err
	}
	cnt, _ := cpu.Counts(true)
	pcts, _ := cpu.Percent(0, false)
	st.Hostname = hi.Hostname
	st.Platform = hi.Platform + " " + hi.PlatformVersion
	st.Uptime = hi.Uptime
	st.CPUs = cnt
	if len(pcts) > 0 {
		st.CPUPercent = pcts[0]
	}
	st.MemTotal = statsValue.Total
	st.MemAvailable = statsValue.Available
	return st, nil
}

// ---- go.bug.st/serial: Linux/Windows 串口（Modbus RTU/DLT645/CJT188 等） ----

type SerialPort struct {
	pointValue serial.Port
}

func OpenSerial(portName string, baud int) (*SerialPort, error) {
	if portName == "" {
		return nil, errors.New("native: empty serial port")
	}
	if baud <= 0 {
		baud = 9600
	}
	serialValue, err := serial.Open(portName, &serial.Mode{BaudRate: baud, DataBits: 8, Parity: serial.NoParity, StopBits: serial.OneStopBit})
	if err != nil {
		return nil, fmt.Errorf("native: open serial %s: %w", portName, err)
	}
	_ = serialValue.SetReadTimeout(500 * time.Millisecond)
	return &SerialPort{pointValue: serialValue}, nil
}

func (serialPort *SerialPort) Read(payloadBytes []byte) (int, error) {
	if serialPort == nil || serialPort.pointValue == nil {
		return 0, errors.New("native: serial closed")
	}
	return serialPort.pointValue.Read(payloadBytes)
}

func (serialPort *SerialPort) Write(payload []byte) (int, error) {
	if serialPort == nil || serialPort.pointValue == nil {
		return 0, errors.New("native: serial closed")
	}
	return serialPort.pointValue.Write(payload)
}

func (serialPort *SerialPort) Close() error {
	if serialPort == nil || serialPort.pointValue == nil {
		return nil
	}
	err := serialPort.pointValue.Close()
	serialPort.pointValue = nil
	return err
}
