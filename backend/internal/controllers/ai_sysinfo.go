// Package controllers —— AiConfig 按职责拆分的辅助实现。
package controllers

import (
	"fmt"
	"net"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"strconv"
	"strings"
	"sync"
	"time"

	"fcxweb/backend/internal/config"
	"fcxweb/backend/internal/native"
)

// GetDiskInfo 返回磁盘信息（df 风格）：总量/已用/可用（字节）与挂载点。
func GetDiskInfo() map[string]interface{} {
	diskInfo := map[string]interface{}{"path": "/", "total": int64(0), "used": int64(0), "free": int64(0), "usedPercent": 0}
	out, err := exec.Command("df", "-k", "/").Output()
	if err == nil {
		lines := strings.Split(strings.TrimSpace(string(out)), "\n")
		if len(lines) >= 2 {
			parts := strings.Fields(lines[len(lines)-1])
			if len(parts) >= 4 {
				total, _ := strconv.ParseInt(parts[1], 10, 64)
				used, _ := strconv.ParseInt(parts[2], 10, 64)
				free, _ := strconv.ParseInt(parts[3], 10, 64)
				diskInfo["total"] = total * 1024
				diskInfo["used"] = used * 1024
				diskInfo["free"] = free * 1024
				if total > 0 {
					diskInfo["usedPercent"] = used * 100 / total
				}
				if len(parts) >= 6 {
					diskInfo["path"] = parts[len(parts)-1]
				}
			}
		}
	}
	return diskInfo
}

// GetFileInfo 返回文件基本信息（大小/修改时间/MD5）。
func GetFileInfo(path string) map[string]interface{} {
	st, err := os.Stat(path)
	if err != nil {
		return map[string]interface{}{"path": path, "error": err.Error()}
	}
	fileInfo := map[string]interface{}{
		"path":      path,
		"name":      filepath.Base(path),
		"size":      st.Size(),
		"mode":      st.Mode().String(),
		"isDir":     st.IsDir(),
		"updatedAt": st.ModTime().Format(time.RFC3339),
	}
	if !st.IsDir() {
		if sum, err := CheckSum(path); err == nil {
			fileInfo["md5"] = sum
		}
	}
	return fileInfo
}

// GetHostInfo 返回主机信息：主机名/OS/架构/CPU 核数/运行时长近似。
func GetHostInfo() map[string]interface{} {
	host := currentServerHost()
	out := map[string]interface{}{
		"hostname":   host,
		"os":         runtime.GOOS,
		"arch":       runtime.GOARCH,
		"cpus":       runtime.NumCPU(),
		"goVersion":  runtime.Version(),
		"serverTime": time.Now().Format("2006-01-02 15:04:05"),
	}
	if st, err := native.CollectSystemStats(); err == nil {
		if st.Hostname != "" {
			out["hostname"] = st.Hostname
		}
		if st.Platform != "" {
			out["platform"] = st.Platform
		}
		if st.CPUs > 0 {
			out["cpus"] = st.CPUs
		}
		out["cpuPercent"] = st.CPUPercent
		out["memTotal"] = st.MemTotal
		out["memAvailable"] = st.MemAvailable
		out["uptime"] = st.Uptime
	}
	return out
}

// GetNetStatusInfo 返回网卡状态列表（名称/IP/MAC/UP 状态）。
func GetNetStatusInfo() []map[string]interface{} {
	ifaces, err := net.Interfaces()
	if err != nil {
		return nil
	}
	out := make([]map[string]interface{}, 0, len(ifaces))
	for _, i := range ifaces {
		netItem := map[string]interface{}{"name": i.Name, "up": i.Flags&net.FlagUp != 0, "ips": []string{}, "mac": i.HardwareAddr.String()}
		addrs, _ := i.Addrs()
		for _, netValue := range addrs {
			if ipnet, ok := netValue.(*net.IPNet); ok {
				netItem["ips"] = append(netItem["ips"].([]string), ipnet.IP.String())
			}
		}
		out = append(out, netItem)
	}
	return out
}

// GetTablesListFunc 返回系统表清单（供表结构/SQL 工具枚举）。
func GetTablesListFunc() []string {
	return []string{
		"project_lists", "devices_model", "monitor_list", "custom_data", "static_data",
		"alarm_trigger", "devices_alarm_list", "devices_history_data_list",
		"task_plan_list", "ism_script", "flow_definition", "report_templete",
		"system_journal", "user", "project_user", "alarm_notice", "system_params",
	}
}

// buildCPUInfo 采集 CPU 信息（Linux /proc/stat + /proc/cpuinfo 摘要）。
func buildCPUInfo() map[string]interface{} {
	cpuInfo := map[string]interface{}{"cores": runtime.NumCPU(), "percent": sampleCPUPercent(), "model": ""}
	if st, err := native.CollectSystemStats(); err == nil {
		if st.CPUs > 0 {
			cpuInfo["cores"] = st.CPUs
		}
		cpuInfo["percent"] = st.CPUPercent
	}
	if runtime.GOOS == "linux" {
		if content, err := os.ReadFile("/proc/cpuinfo"); err == nil {
			for _, line := range strings.Split(string(content), "\n") {
				if strings.HasPrefix(line, "model name") {
					if i := strings.Index(line, ":"); i > 0 {
						cpuInfo["model"] = strings.TrimSpace(line[i+1:])
					}
					break
				}
			}
		}
	}
	return cpuInfo
}

// buildMemInfo 采集内存信息（Linux /proc/meminfo 摘要）。
func buildMemInfo() map[string]interface{} {
	memInfo := map[string]interface{}{"total": int64(0), "used": int64(0), "usedPercent": 0}
	if st, err := native.CollectSystemStats(); err == nil && st.MemTotal > 0 {
		memInfo["total"] = int64(st.MemTotal)
		memInfo["free"] = int64(st.MemAvailable)
		memInfo["used"] = int64(st.MemTotal - st.MemAvailable)
		memInfo["usedPercent"] = int64((st.MemTotal - st.MemAvailable) * 100 / st.MemTotal)
		return memInfo
	}
	if runtime.GOOS == "linux" {
		if content, err := os.ReadFile("/proc/meminfo"); err == nil {
			kv := map[string]int64{}
			for _, line := range strings.Split(string(content), "\n") {
				parts := strings.Fields(line)
				if len(parts) >= 2 {
					number, _ := strconv.ParseInt(parts[1], 10, 64)
					kv[strings.TrimSuffix(parts[0], ":")] = number
				}
			}
			total, available := kv["MemTotal"], kv["MemAvailable"]
			memInfo["total"] = total * 1024
			memInfo["free"] = available * 1024
			if total > 0 {
				memInfo["used"] = (total - available) * 1024
				memInfo["usedPercent"] = (total - available) * 100 / total
			}
		}
	}
	if memInfo["usedPercent"].(int64) == 0 {
		if ms := sampleMemory(); ms != nil {
			memInfo["used"] = ms["used"]
			memInfo["usedPercent"] = ms["usedPercent"]
		}
	}
	return memInfo
}

// convertWindowsToIANA Windows 时区名转 IANA（常见映射，未命中原样返回）。
func convertWindowsToIANA(itemName string) string {
	if itemName == "" {
		return "Asia/Shanghai"
	}
	mapping := map[string]string{
		"China Standard Time":            "Asia/Shanghai",
		"Tokyo Standard Time":            "Asia/Tokyo",
		"Singapore Standard Time":        "Asia/Singapore",
		"GMT Standard Time":              "Europe/London",
		"Central European Standard Time": "Europe/Berlin",
		"Eastern Standard Time":          "America/New_York",
		"Pacific Standard Time":          "America/Los_Angeles",
		"UTC":                            "UTC",
	}
	if ianaItem, ok := mapping[itemName]; ok {
		return ianaItem
	}
	return itemName
}

// currentServerHost 返回当前服务主机名。
func currentServerHost() string {
	if hn, err := os.Hostname(); err == nil && hn != "" {
		return hn
	}
	return "ism-server"
}

// dashboardMemoryUsage 返回仪表盘用内存占用百分比。
func dashboardMemoryUsage() float64 {
	if ms := sampleMemory(); ms != nil {
		if count, ok := ms["usedPercent"].(int64); ok {
			return float64(count)
		}
	}
	return 0
}

// firstLocalIPv4 返回第一个非回环 IPv4 地址。
func firstLocalIPv4() string {
	addrs, err := net.InterfaceAddrs()
	if err != nil {
		return "127.0.0.1"
	}
	for _, pvValue := range addrs {
		if ipnet, ok := pvValue.(*net.IPNet); ok && !ipnet.IP.IsLoopback() && ipnet.IP.To4() != nil {
			return ipnet.IP.String()
		}
	}
	return "127.0.0.1"
}

// formatFileSize 字节数转人类可读文件大小。
func formatFileSize(count int64) string {
	const unit = 1024
	if count < unit {
		return fmt.Sprintf("%d B", count)
	}
	div, exp := int64(unit), 0
	for sizeValue := count / unit; sizeValue >= unit; sizeValue /= unit {
		div *= unit
		exp++
	}
	return fmt.Sprintf("%.1f %cB", float64(count)/float64(div), "KMGTPE"[exp])
}

// getICMP 发起 ICMP 探测（无特权时回退 TCP ping）。
func getICMP(host string, timeout time.Duration) bool {
	return ping(host, timeout)
}

// getLocalUrl 构造本机访问 URL（http://ip:port）。
func getLocalUrl() string {
	port := config.AppString("httpport", "8081")
	return fmt.Sprintf("http://%s:%s", firstLocalIPv4(), port)
}

// getNetworkInfo 返回网络概要（首个 IPv4/MAC/网关近似）。
func getNetworkInfo() map[string]interface{} {
	return map[string]interface{}{
		"ip":   firstLocalIPv4(),
		"host": currentServerHost(),
	}
}

// ping TCP/ICMP 近似探测：尝试 TCP 连接 host:80 或 ICMP 回退。
func ping(host string, timeout time.Duration) bool {
	conn, err := net.DialTimeout("tcp", net.JoinHostPort(host, "80"), timeout)
	if err == nil {
		conn.Close()
		return true
	}
	return sendICMPRequest(host, timeout)
}

// sendICMPRequest 无特权 ICMP 回显请求（原始套接字不可用时返回 false）。
func sendICMPRequest(host string, timeout time.Duration) bool {
	requestValue, err := net.DialTimeout("ip4:icmp", host, timeout)
	if err != nil {
		return false
	}
	defer requestValue.Close()
	return true
}

// cpuSample 上一次 CPU 采样点（jiffies 累计值）。
type cpuSample struct {
	idle, total uint64
	at          time.Time
}

var (
	cpuSampleMu sync.Mutex
	cpuPrev     cpuSample
)

// sampleCPUPercent 两次采样差值计算 CPU 使用率（首次调用返回 0）。
func sampleCPUPercent() float64 {
	idle, total, operationSucceeded := readProcCpuJiffies()
	if !operationSucceeded {
		return 0
	}
	cpuSampleMu.Lock()
	defer cpuSampleMu.Unlock()
	defer func() { cpuPrev = cpuSample{idle: idle, total: total, at: time.Now()} }()
	if cpuPrev.at.IsZero() {
		return 0
	}
	dTotal := total - cpuPrev.total
	dIdle := idle - cpuPrev.idle
	if dTotal == 0 {
		return 0
	}
	return float64(dTotal-dIdle) * 100 / float64(dTotal)
}

// readProcCpuJiffies 读取 /proc/stat 首行聚合 jiffies。
func readProcCpuJiffies() (idle, total uint64, operationSucceeded bool) {
	content, err := os.ReadFile("/proc/stat")
	if err != nil {
		return 0, 0, false
	}
	line, _, _ := strings.Cut(string(content), "\n")
	parts := strings.Fields(line)
	if len(parts) < 8 || parts[0] != "cpu" {
		return 0, 0, false
	}
	var sum uint64
	idle = 0
	for i, jiffiesValue := range parts[1:] {
		number, err := strconv.ParseUint(jiffiesValue, 10, 64)
		if err != nil {
			return 0, 0, false
		}
		sum += number
		if i == 3 {
			idle = number
		}
	}
	return idle, sum, true
}

// sampleMemory 读取内存占用（Linux /proc/meminfo；其他平台基于 runtime 近似）。
func sampleMemory() map[string]interface{} {
	if runtime.GOOS == "linux" {
		if content, err := os.ReadFile("/proc/meminfo"); err == nil {
			kv := map[string]int64{}
			for _, line := range strings.Split(string(content), "\n") {
				parts := strings.Fields(line)
				if len(parts) >= 2 {
					number, _ := strconv.ParseInt(parts[1], 10, 64)
					kv[strings.TrimSuffix(parts[0], ":")] = number
				}
			}
			total, available := kv["MemTotal"]*1024, kv["MemAvailable"]*1024
			if total > 0 {
				return map[string]interface{}{
					"total":       total,
					"used":        total - available,
					"free":        available,
					"usedPercent": (total - available) * 100 / total,
				}
			}
		}
	}
	var ms runtime.MemStats
	runtime.ReadMemStats(&ms)
	return map[string]interface{}{"total": ms.Sys, "used": ms.Alloc, "usedPercent": 0}
}
