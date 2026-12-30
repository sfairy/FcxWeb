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
func EvalExpression(expr string, params map[string]interface{}) (interface{}, error) {
	value, err := govaluate.NewEvaluableExpression(expr)
	if err != nil {
		return nil, err
	}
	if params == nil {
		params = map[string]interface{}{}
	}
	return value.Evaluate(params)
}

// ---- sonic: JSON 编解码（与原 ELF 引入的 sonic 一致） ----

func SonicMarshal(value interface{}) ([]byte, error) { return sonic.Marshal(value) }
func SonicUnmarshal(payload []byte, value interface{}) error {
	return sonic.Unmarshal(payload, value)
}

// ---- fsnotify: 配置热加载/录像目录监视 ----

// WatchDir 创建 fsnotify watcher 并监听目录，事件通过 channel 返回。
func WatchDir(dir string) (*fsnotify.Watcher, <-chan fsnotify.Event, <-chan error, error) {
	value, err := fsnotify.NewWatcher()
	if err != nil {
		return nil, nil, nil, err
	}
	if err := value.Add(dir); err != nil {
		_ = value.Close()
		return nil, nil, nil, err
	}
	return value, value.Events, value.Errors, nil
}

// ---- jakecoffman/cron: task.TaskPlan 调度 ----

type CronScheduler struct {
	c *cron.Cron
}

func NewCronScheduler() *CronScheduler { return &CronScheduler{c: cron.New()} }

func (cronScheduler *CronScheduler) AddFunc(spec, name string, fn func()) error {
	if cronScheduler == nil || cronScheduler.c == nil || fn == nil {
		return errors.New("native: invalid cron scheduler")
	}
	cronScheduler.c.AddFunc(spec, fn, name)
	return nil
}

func (cronScheduler *CronScheduler) Start() {
	if cronScheduler != nil && cronScheduler.c != nil {
		cronScheduler.c.Start()
	}
}

func (cronScheduler *CronScheduler) Stop() {
	if cronScheduler != nil && cronScheduler.c != nil {
		cronScheduler.c.Stop()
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
	vm, err := mem.VirtualMemory()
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
	st.MemTotal = vm.Total
	st.MemAvailable = vm.Available
	return st, nil
}

// ---- go.bug.st/serial: Linux/Windows 串口（Modbus RTU/DLT645/CJT188 等） ----

type SerialPort struct {
	p serial.Port
}

func OpenSerial(portName string, baud int) (*SerialPort, error) {
	if portName == "" {
		return nil, errors.New("native: empty serial port")
	}
	if baud <= 0 {
		baud = 9600
	}
	value, err := serial.Open(portName, &serial.Mode{BaudRate: baud, DataBits: 8, Parity: serial.NoParity, StopBits: serial.OneStopBit})
	if err != nil {
		return nil, fmt.Errorf("native: open serial %s: %w", portName, err)
	}
	_ = value.SetReadTimeout(500 * time.Millisecond)
	return &SerialPort{p: value}, nil
}

func (serialPort *SerialPort) Read(buf []byte) (int, error) {
	if serialPort == nil || serialPort.p == nil {
		return 0, errors.New("native: serial closed")
	}
	return serialPort.p.Read(buf)
}

func (serialPort *SerialPort) Write(payload []byte) (int, error) {
	if serialPort == nil || serialPort.p == nil {
		return 0, errors.New("native: serial closed")
	}
	return serialPort.p.Write(payload)
}

func (serialPort *SerialPort) Close() error {
	if serialPort == nil || serialPort.p == nil {
		return nil
	}
	err := serialPort.p.Close()
	serialPort.p = nil
	return err
}
