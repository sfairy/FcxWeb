package native

import (
	"os"
	"runtime"
	"strings"

	"github.com/shirou/gopsutil/v3/cpu"
	"github.com/shirou/gopsutil/v3/disk"
	"github.com/shirou/gopsutil/v3/host"
	"github.com/shirou/gopsutil/v3/load"
	"github.com/shirou/gopsutil/v3/mem"
	gnet "github.com/shirou/gopsutil/v3/net"
)

// CollectSystemAnalysis returns the full GetSystemAnalysis list contract
// expected by the dashboard page.
func CollectSystemAnalysis() map[string]interface{} {
	var memStats runtime.MemStats
	runtime.ReadMemStats(&memStats)

	hostInfo := map[string]interface{}{}
	if hi, err := host.Info(); err == nil && hi != nil {
		hostInfo = map[string]interface{}{
			"hostname":             hi.Hostname,
			"uptime":               hi.Uptime,
			"bootTime":             hi.BootTime,
			"procs":                hi.Procs,
			"os":                   hi.OS,
			"platform":             hi.Platform,
			"platformFamily":       hi.PlatformFamily,
			"platformVersion":      hi.PlatformVersion,
			"kernelVersion":        hi.KernelVersion,
			"kernelArch":           hi.KernelArch,
			"virtualizationSystem": hi.VirtualizationSystem,
			"virtualizationRole":   hi.VirtualizationRole,
			"hostId":               hi.HostID,
		}
	} else {
		hostname, _ := os.Hostname()
		hostInfo = map[string]interface{}{
			"hostname": hostname, "uptime": 0, "bootTime": 0, "procs": 0, "os": runtime.GOOS,
			"platform": runtime.GOOS, "platformFamily": "", "platformVersion": "",
			"kernelVersion": "", "kernelArch": runtime.GOARCH, "virtualizationSystem": "",
			"virtualizationRole": "", "hostId": "",
		}
	}

	logicalCPUs, _ := cpu.Counts(true)
	physicalCPUs, _ := cpu.Counts(false)
	cpuInfoList, _ := cpu.Info()
	cores := 0
	for _, info := range cpuInfoList {
		if info.Cores > 0 {
			cores += int(info.Cores)
		}
	}
	if cores == 0 {
		cores = logicalCPUs
	}
	usedPercent := []float64{0}
	if percents, err := cpu.Percent(0, false); err == nil && len(percents) > 0 {
		usedPercent = []float64{percents[0]}
	}
	loadAvg := map[string]interface{}{"load1": 0.0, "load5": 0.0, "load15": 0.0}
	if avg, err := load.Avg(); err == nil && avg != nil {
		loadAvg = map[string]interface{}{"load1": avg.Load1, "load5": avg.Load5, "load15": avg.Load15}
	}
	cpuInfo := map[string]interface{}{
		"Number":      logicalCPUs,
		"Cores":       cores,
		"UsedPercent": usedPercent,
		"Load":        loadAvg,
	}
	if physicalCPUs > 0 && logicalCPUs == 0 {
		cpuInfo["Number"] = physicalCPUs
	}

	diskInfo := map[string]interface{}{"total": uint64(0), "free": uint64(0), "used": uint64(0), "usedPercent": 0.0}
	mountPoint := "/"
	if runtime.GOOS == "windows" {
		mountPoint = "C:"
	}
	if partitions, err := disk.Partitions(false); err == nil {
		for _, partition := range partitions {
			if partition.Mountpoint == mountPoint || (runtime.GOOS == "windows" && strings.HasPrefix(strings.ToUpper(partition.Mountpoint), "C:")) {
				mountPoint = partition.Mountpoint
				break
			}
		}
	}
	if usage, err := disk.Usage(mountPoint); err == nil && usage != nil {
		diskInfo = map[string]interface{}{
			"total":       usage.Total,
			"free":        usage.Free,
			"used":        usage.Used,
			"usedPercent": usage.UsedPercent,
		}
	}

	memInfo := map[string]interface{}{
		"available": uint64(0), "free": uint64(0), "total": uint64(0), "used": uint64(0),
		"usedPercent": 0.0, "goUsed": memStats.Alloc,
	}
	if vm, err := mem.VirtualMemory(); err == nil && vm != nil {
		memInfo = map[string]interface{}{
			"available":   vm.Available,
			"free":        vm.Free,
			"total":       vm.Total,
			"used":        vm.Used,
			"usedPercent": vm.UsedPercent,
			"goUsed":      memStats.Alloc,
		}
	}

	netWork := map[string]interface{}{"Receive": uint64(0), "Sent": uint64(0)}
	if counters, err := gnet.IOCounters(false); err == nil && len(counters) > 0 {
		var received, sent uint64
		for _, counter := range counters {
			received += counter.BytesRecv
			sent += counter.BytesSent
		}
		netWork = map[string]interface{}{"Receive": received, "Sent": sent}
	}

	timeZone := os.Getenv("TZ")
	if timeZone == "" {
		timeZone = "Asia/Shanghai"
	}

	bootTime := int64(0)
	if value, ok := hostInfo["bootTime"].(uint64); ok {
		bootTime = int64(value)
	}

	return map[string]interface{}{
		"AppCount":       0,
		"DeviceCount":    0,
		"DeviceOffCount": 0,
		"AlarmCount":     0,
		"DataCount":      0,
		"VideoCount":     0,
		"HostInfo":       hostInfo,
		"CpuInfo":        cpuInfo,
		"DiskInfo":       diskInfo,
		"MemInfo":        memInfo,
		"NetWork":        netWork,
		"BootTime":       bootTime,
		"Goroutine":      runtime.NumGoroutine(),
		"TimeZone":       timeZone,
	}
}
