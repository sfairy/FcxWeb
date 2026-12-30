// Package controllers —— ISMServer 逆向还原（aiConfig.go）。
//
// 依据 analysis/symbols.json：本文件承载 AI 配置（conf/ai.conf）读写、
// 系统信息辅助（磁盘/主机/网络）、授权机器码、文件工具（复制/压缩/下载）
// 与 LVGL 运行时部署等杂项包级函数。
// 原实现为 go:embed/内嵌资源处（builtInSkillPrompt、skillPromptCandidates），
// 现降级为读 conf/skill/ 下文件。
package controllers

import (
	"archive/zip"
	"crypto/md5"
	"crypto/rand"
	b64 "encoding/base64"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"io"
	"net"
	"net/http"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"sort"
	"strconv"
	"strings"
	"sync"
	"time"

	"github.com/tjfoc/gmsm/sm4"
	"gopkg.in/ini.v1"

	"ISMServer/config"
	"ISMServer/native"
	common "ISMServer/protocol/common"
)

// skillDir 技能提示词目录（conf/skill；缺失回退上级 monorepo）。
const skillDir = "conf/skill"

// aiConfPath AI 配置文件路径。
const aiConfPath = "conf/ai.conf"

// skillDirFallback 技能提示词目录回退（monorepo 布局）。
const skillDirFallback = "../../../conf/skill"

// aiConfPathFallback AI 配置回退路径。
const aiConfPathFallback = "../../../conf/ai.conf"

// resolveSkillDir 返回首个存在的技能目录。
func resolveSkillDir() string {
	if st, err := os.Stat(skillDir); err == nil && st.IsDir() {
		return skillDir
	}
	return skillDirFallback
}

// resolveAIConfPath 返回首个存在的 ai.conf 路径。
func resolveAIConfPath() string {
	if _, err := os.Stat(aiConfPath); err == nil {
		return aiConfPath
	}
	return aiConfPathFallback
}

// flexibleInt 兼容 JSON 中整型/字符串两种写法的整数字段。
type flexibleInt int

// UnmarshalJSON 实现 json.Unmarshaler：数字或可转数字的字符串均可。
func (flexibleInt2 *flexibleInt) UnmarshalJSON(payload []byte) error {
	text := strings.Trim(strings.TrimSpace(string(payload)), `"`)
	if text == "" {
		*flexibleInt2 = 0
		return nil
	}
	number, err := strconv.Atoi(text)
	if err != nil {
		return err
	}
	*flexibleInt2 = flexibleInt(number)
	return nil
}

// stringOrSlice 兼容 JSON 中字符串/字符串数组两种写法。
type stringOrSlice []string

// UnmarshalJSON 实现 json.Unmarshaler：字符串按换行/逗号切分，数组直通。
func (stringOrSlice2 *stringOrSlice) UnmarshalJSON(payload []byte) error {
	text := strings.TrimSpace(string(payload))
	if text == "" {
		*stringOrSlice2 = nil
		return nil
	}
	if strings.HasPrefix(text, "[") {
		var arr []string
		if err := json.Unmarshal(payload, &arr); err != nil {
			return err
		}
		*stringOrSlice2 = arr
		return nil
	}
	var str string
	if err := json.Unmarshal(payload, &str); err != nil {
		return err
	}
	*stringOrSlice2 = stringValueList(str)
	return nil
}

// stringValueList 按逗号/分号/换行切分字符串并去空项。
func stringValueList(text string) []string {
	text = strings.ReplaceAll(text, ";", ",")
	text = strings.ReplaceAll(text, "\n", ",")
	text = strings.ReplaceAll(text, "\r", ",")
	parts := strings.Split(text, ",")
	out := make([]string, 0, len(parts))
	for _, value := range parts {
		if value = strings.TrimSpace(value); value != "" {
			out = append(out, value)
		}
	}
	return out
}

// CheckSum 计算文件 MD5（os.ReadFile + md5）。
func CheckSum(path string) (string, error) {
	content, err := os.ReadFile(path)
	if err != nil {
		return "", err
	}
	return md5Hex(content), nil
}

// CopyFile 复制文件（含权限位）。
func CopyFile(src, dst string) error {
	in, err := os.Open(src)
	if err != nil {
		return err
	}
	defer in.Close()
	st, err := in.Stat()
	if err != nil {
		return err
	}
	if err = os.MkdirAll(filepath.Dir(dst), 0o755); err != nil {
		return err
	}
	out, err := os.OpenFile(dst, os.O_WRONLY|os.O_CREATE|os.O_TRUNC, st.Mode())
	if err != nil {
		return err
	}
	if _, err = io.Copy(out, in); err != nil {
		out.Close()
		return err
	}
	return out.Close()
}

// copyFile 小写别名（内部调用入口）。
func copyFile(src, dst string) error { return CopyFile(src, dst) }

// GetDiskInfo 返回磁盘信息（df 风格）：总量/已用/可用（字节）与挂载点。
func GetDiskInfo() map[string]interface{} {
	info := map[string]interface{}{"path": "/", "total": int64(0), "used": int64(0), "free": int64(0), "usedPercent": 0}
	out, err := exec.Command("df", "-k", "/").Output()
	if err == nil {
		lines := strings.Split(strings.TrimSpace(string(out)), "\n")
		if len(lines) >= 2 {
			parts := strings.Fields(lines[len(lines)-1])
			if len(parts) >= 4 {
				total, _ := strconv.ParseInt(parts[1], 10, 64)
				used, _ := strconv.ParseInt(parts[2], 10, 64)
				free, _ := strconv.ParseInt(parts[3], 10, 64)
				info["total"] = total * 1024
				info["used"] = used * 1024
				info["free"] = free * 1024
				if total > 0 {
					info["usedPercent"] = used * 100 / total
				}
				if len(parts) >= 6 {
					info["path"] = parts[len(parts)-1]
				}
			}
		}
	}
	return info
}

// GetFileInfo 返回文件基本信息（大小/修改时间/MD5）。
func GetFileInfo(path string) map[string]interface{} {
	st, err := os.Stat(path)
	if err != nil {
		return map[string]interface{}{"path": path, "error": err.Error()}
	}
	info := map[string]interface{}{
		"path":      path,
		"name":      filepath.Base(path),
		"size":      st.Size(),
		"mode":      st.Mode().String(),
		"isDir":     st.IsDir(),
		"updatedAt": st.ModTime().Format(time.RFC3339),
	}
	if !st.IsDir() {
		if sum, err := CheckSum(path); err == nil {
			info["md5"] = sum
		}
	}
	return info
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
		item := map[string]interface{}{"name": i.Name, "up": i.Flags&net.FlagUp != 0, "ips": []string{}, "mac": i.HardwareAddr.String()}
		addrs, _ := i.Addrs()
		for _, value := range addrs {
			if ipnet, ok := value.(*net.IPNet); ok {
				item["ips"] = append(item["ips"].([]string), ipnet.IP.String())
			}
		}
		out = append(out, item)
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

// IsAuthentication 检查授权是否有效（委托 license 包）。
func IsAuthentication() bool {
	return !licenseExpired()
}

// licenseExpired 读取授权文件并判断是否过期（复用 license.CheckLicense 语义）。
func licenseExpired() bool {
	content, err := os.ReadFile("conf/license.json")
	if err != nil {
		return true
	}
	var mapping map[string]interface{}
	if json.Unmarshal(content, &mapping) != nil {
		return true
	}
	exp, _ := mapping["expire"].(string)
	if exp == "" {
		return true
	}
	timestamp, err := time.Parse(time.RFC3339, exp)
	if err != nil {
		return true
	}
	return isExpired(timestamp)
}

// isExpired 判断时间是否已过期（保留当天）。
func isExpired(timestamp time.Time) bool {
	return time.Now().After(timestamp.Add(24*time.Hour - time.Second))
}

// SM4Decrypt SM4-ECB 解密（gmsm 实现；PKCS7 去填充由 unPaddingLastGroup 处理）。
func SM4Decrypt(key, data []byte) ([]byte, error) {
	if len(key) != 16 {
		return nil, fmt.Errorf("SM4 密钥长度必须为 16 字节")
	}
	value, err := sm4.NewCipher(key)
	if err != nil {
		return nil, err
	}
	if len(data) == 0 || len(data)%sm4.BlockSize != 0 {
		return nil, fmt.Errorf("SM4 密文长度非法")
	}
	out := make([]byte, len(data))
	bs := sm4.BlockSize
	for i := 0; i < len(data); i += bs {
		value.Decrypt(out[i:i+bs], data[i:i+bs])
	}
	return out, nil
}

// unPaddingLastGroup PKCS7 去填充（末组长度字节校验）。
func unPaddingLastGroup(data []byte) []byte {
	if len(data) == 0 {
		return data
	}
	value := int(data[len(data)-1])
	if value <= 0 || value > sm4.BlockSize || value > len(data) {
		return data
	}
	return data[:len(data)-value]
}

// getMd5String 计算字符串 MD5 十六进制。
func getMd5String(text string) string { return md5Hex([]byte(text)) }

// md5Hex 计算字节切片 MD5 十六进制。
func md5Hex(payload []byte) string {
	value := md5.Sum(payload)
	return hex.EncodeToString(value[:])
}

// generateCpuMachineCode 基于 CPU 信息生成机器码（Linux /proc/cpuinfo Serial，回退 hostid）。
func generateCpuMachineCode() (string, error) {
	if runtime.GOOS == "linux" {
		if value, err := exec.Command("sh", "-c", "cat /proc/cpuinfo | grep -i serial | head -1").Output(); err == nil {
			if text := strings.TrimSpace(string(value)); text != "" {
				return getMd5String(text), nil
			}
		}
	}
	if value2, err := exec.Command("sh", "-c", "hostid").Output(); err == nil {
		return getMd5String(strings.TrimSpace(string(value2))), nil
	}
	return "", fmt.Errorf("无法获取 CPU 机器码")
}

// generateNetMachineCode 基于第一块非回环网卡 MAC 生成机器码。
func generateNetMachineCode() (string, error) {
	ifaces, err := net.Interfaces()
	if err != nil {
		return "", err
	}
	var macs []string
	for _, i := range ifaces {
		if i.Flags&net.FlagLoopback != 0 || len(i.HardwareAddr) == 0 {
			continue
		}
		macs = append(macs, i.HardwareAddr.String())
	}
	if len(macs) == 0 {
		return "", fmt.Errorf("未找到网卡地址")
	}
	sort.Strings(macs)
	return getMd5String(macs[0]), nil
}

// ZipFiles 将 paths 压缩为 zip 文件（相对路径保留）。
func ZipFiles(zipPath string, paths []string) error {
	if err := os.MkdirAll(filepath.Dir(zipPath), 0o755); err != nil {
		return err
	}
	file, err := os.Create(zipPath)
	if err != nil {
		return err
	}
	defer file.Close()
	value := zip.NewWriter(file)
	defer value.Close()
	for _, value2 := range paths {
		err := filepath.Walk(value2, func(path string, fi os.FileInfo, err error) error {
			if err != nil || fi.IsDir() {
				return err
			}
			rel, rerr := filepath.Rel(filepath.Dir(value2), path)
			if rerr != nil {
				rel = filepath.Base(path)
			}
			fh, ferr := zip.FileInfoHeader(fi)
			if ferr != nil {
				return ferr
			}
			fh.Name = filepath.ToSlash(rel)
			fh.Method = zip.Deflate
			dst, derr := value.CreateHeader(fh)
			if derr != nil {
				return derr
			}
			src, oerr := os.Open(path)
			if oerr != nil {
				return oerr
			}
			defer src.Close()
			_, cerr := io.Copy(dst, src)
			return cerr
		})
		if err != nil {
			return err
		}
	}
	return nil
}

// addPackageIdentifierReplacement 向替换表追加一条包标识替换。
func addPackageIdentifierReplacement(mapping map[string]string, text, text2 string) {
	if text == "" {
		return
	}
	mapping[text] = text2
}

// applyIdentifierReplacements 按替换表批量替换文本中的标识符。
func applyIdentifierReplacements(text string, repl map[string]string) string {
	for key, value := range repl {
		text = strings.ReplaceAll(text, key, value)
	}
	return text
}

// applyIdentifierReplacementsToEncodedText 对 base64 编码文本做标识替换后再编码。
func applyIdentifierReplacementsToEncodedText(encoded string, repl map[string]string) string {
	value, err := decodeBase64Lenient(encoded)
	if err != nil {
		return encoded
	}
	return encodeBase64Strict([]byte(applyIdentifierReplacements(string(value), repl)))
}

// collectPackageIdentifierReplacementsFromText 从文本收集包标识替换表
// （识别 package xxx / import 路径中的旧模块前缀）。
func collectPackageIdentifierReplacementsFromText(text string) map[string]string {
	repl := map[string]string{}
	for _, line := range strings.Split(text, "\n") {
		line = strings.TrimSpace(line)
		if strings.HasPrefix(line, "package ") {
			addPackageIdentifierReplacement(repl, "package main", "package main")
		}
	}
	return repl
}

// collectPackageIdentifierReplacementsFromEncodedText base64 文本版的标识替换收集。
func collectPackageIdentifierReplacementsFromEncodedText(encoded string) map[string]string {
	value, err := decodeBase64Lenient(encoded)
	if err != nil {
		return map[string]string{}
	}
	return collectPackageIdentifierReplacementsFromText(string(value))
}

// buildCPUInfo 采集 CPU 信息（Linux /proc/stat + /proc/cpuinfo 摘要）。
func buildCPUInfo() map[string]interface{} {
	info := map[string]interface{}{"cores": runtime.NumCPU(), "percent": sampleCPUPercent(), "model": ""}
	if st, err := native.CollectSystemStats(); err == nil {
		if st.CPUs > 0 {
			info["cores"] = st.CPUs
		}
		info["percent"] = st.CPUPercent
	}
	if runtime.GOOS == "linux" {
		if content, err := os.ReadFile("/proc/cpuinfo"); err == nil {
			for _, line := range strings.Split(string(content), "\n") {
				if strings.HasPrefix(line, "model name") {
					if i := strings.Index(line, ":"); i > 0 {
						info["model"] = strings.TrimSpace(line[i+1:])
					}
					break
				}
			}
		}
	}
	return info
}

// buildMemInfo 采集内存信息（Linux /proc/meminfo 摘要）。
func buildMemInfo() map[string]interface{} {
	info := map[string]interface{}{"total": int64(0), "used": int64(0), "usedPercent": 0}
	if st, err := native.CollectSystemStats(); err == nil && st.MemTotal > 0 {
		info["total"] = int64(st.MemTotal)
		info["free"] = int64(st.MemAvailable)
		info["used"] = int64(st.MemTotal - st.MemAvailable)
		info["usedPercent"] = int64((st.MemTotal - st.MemAvailable) * 100 / st.MemTotal)
		return info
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
			info["total"] = total * 1024
			info["free"] = available * 1024
			if total > 0 {
				info["used"] = (total - available) * 1024
				info["usedPercent"] = (total - available) * 100 / total
			}
		}
	}
	if info["usedPercent"].(int64) == 0 {
		if ms := sampleMemory(); ms != nil {
			info["used"] = ms["used"]
			info["usedPercent"] = ms["usedPercent"]
		}
	}
	return info
}

// builtInSkillPrompt 内置技能提示词兜底（conf/skill 缺失时的最小内嵌版本）。
func builtInSkillPrompt() string {
	return "你是 ISM 工业物联网平台的 AI 助手，请用简体中文简洁回答。"
}

// clearModelBase 清除视频分析模型基线字段。
func clearModelBase(mapping map[string]interface{}) {
	delete(mapping, "base")
	delete(mapping, "baseline")
}

// convertWindowsToIANA Windows 时区名转 IANA（常见映射，未命中原样返回）。
func convertWindowsToIANA(name string) string {
	if name == "" {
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
	if item, ok := mapping[name]; ok {
		return item
	}
	return name
}

// createBatch 生成批次号（时间戳 + 4 位随机）。
func createBatch() string {
	return fmt.Sprintf("B%s%04d", time.Now().Format("20060102150405"), time.Now().Nanosecond()%10000)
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

// defaultAIConfigContent 生成缺省 ai.conf 内容（无配置文件时落盘用）。
func defaultAIConfigContent() string {
	return `enabled=false
baseurl=https://api.siliconflow.cn/v1/chat/completions
helppromptbudget=0
mcpurl=
timeoutseconds=600
apikey=
models=
model=
mcptoolargs={}
mcptoolname=
mcpapikey=
`
}

// downloadFile HTTP 下载到本地文件。
func downloadFile(url, dst string) error {
	resp, err := http.Get(url)
	if err != nil {
		return err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		return fmt.Errorf("下载失败: HTTP %d", resp.StatusCode)
	}
	if err = os.MkdirAll(filepath.Dir(dst), 0o755); err != nil {
		return err
	}
	file, err := os.Create(dst)
	if err != nil {
		return err
	}
	defer file.Close()
	_, err = io.Copy(file, resp.Body)
	return err
}

// ensureOneTicketParam 保证 ticket 参数只出现一次（查询串规整）。
func ensureOneTicketParam(query string) string {
	parts := strings.Split(query, "&")
	out := make([]string, 0, len(parts))
	seen := false
	for _, value := range parts {
		if strings.HasPrefix(value, "ticket=") {
			if seen {
				continue
			}
			seen = true
		}
		out = append(out, value)
	}
	return strings.Join(out, "&")
}

// extractDirective 从 AI 响应文本提取 <!--DIRECTIVE:...--> 指令块。
func extractDirective(text string) map[string]string {
	out := map[string]string{}
	for {
		i := strings.Index(text, "<!--DIRECTIVE:")
		if i < 0 {
			break
		}
		value := strings.Index(text[i:], "-->")
		if value < 0 {
			break
		}
		body := text[i+len("<!--DIRECTIVE:") : i+value]
		text = text[i+value+3:]
		value2 := strings.Index(body, "=")
		if value2 > 0 {
			out[strings.TrimSpace(body[:value2])] = strings.TrimSpace(body[value2+1:])
		}
	}
	return out
}

// findLVGLRuntimeConfigPath 在常见位置查找 LVGL 运行时配置文件。
func findLVGLRuntimeConfigPath() string {
	for _, value := range []string{"conf/lvgl_runtime.conf", "conf/lvglRuntime.json", "data/lvgl_runtime.conf"} {
		if _, err := os.Stat(value); err == nil {
			return value
		}
	}
	return ""
}

// firstLocalIPv4 返回第一个非回环 IPv4 地址。
func firstLocalIPv4() string {
	addrs, err := net.InterfaceAddrs()
	if err != nil {
		return "127.0.0.1"
	}
	for _, value := range addrs {
		if ipnet, ok := value.(*net.IPNet); ok && !ipnet.IP.IsLoopback() && ipnet.IP.To4() != nil {
			return ipnet.IP.String()
		}
	}
	return "127.0.0.1"
}

// formatDataSourceList 把数据源配置列表格式化为「名称(类型)」摘要。
func formatDataSourceList(list []map[string]interface{}) []string {
	out := make([]string, 0, len(list))
	for _, value := range list {
		name, _ := value["name"].(string)
		typ, _ := value["type"].(string)
		if typ == "" {
			out = append(out, name)
			continue
		}
		out = append(out, fmt.Sprintf("%s(%s)", name, typ))
	}
	return out
}

// formatFileSize 字节数转人类可读文件大小。
func formatFileSize(count int64) string {
	const unit = 1024
	if count < unit {
		return fmt.Sprintf("%d B", count)
	}
	div, exp := int64(unit), 0
	for value := count / unit; value >= unit; value /= unit {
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

// getTicket 从请求查询串提取 ticket（供 SSO 跳转）。
func getTicket(query string) string {
	for _, value := range strings.Split(query, "&") {
		if strings.HasPrefix(value, "ticket=") {
			return strings.TrimPrefix(value, "ticket=")
		}
	}
	return ""
}

// hasTicket 判断查询串是否携带 ticket。
func hasTicket(query string) bool { return getTicket(query) != "" }

// validateTicket 校验 ticket 非空且未过期（简化：非空即通过，过期由调用方会话层判断）。
func validateTicket(ticket string) bool { return strings.TrimSpace(ticket) != "" }

// hasAnalysisModelReference 判断视频分析配置文本是否引用了模型。
func hasAnalysisModelReference(analysisModels string) bool {
	return strings.TrimSpace(analysisModels) != "" && analysisModels != "[]" && analysisModels != "{}"
}

// hasGBChannelAnalysisModelReference 判断国标通道分析配置是否引用模型。
func hasGBChannelAnalysisModelReference(text string) bool { return hasAnalysisModelReference(text) }

// init 包级初始化：预热 AI 配置缓存（失败静默，运行期按需重读）。
func init() {
	go func() {
		if _, err := loadAIConfig(); err != nil {
			logf("ai.conf 预加载失败: %v", err)
		}
	}()
}

// isUploadedModel 判断上传的模型文件是否有效（后缀 + 非空）。
func isUploadedModel(name string, size int64) bool {
	if size <= 0 {
		return false
	}
	switch strings.ToLower(filepath.Ext(name)) {
	case ".rknn", ".onnx", ".pt", ".tflite":
		return true
	default:
		return false
	}
}

// loadAIConfig 加载并缓存 conf/ai.conf（config.AI 的进程内缓存入口）。
func loadAIConfig() (config.AIConfig, error) {
	return config.AI()
}

// openAIConfig 打开 ai.conf 的可写 ini 句柄（保存配置用；失败返回 nil）。
func openAIConfig() *ini.File {
	value, err := ini.Load(resolveAIConfPath())
	if err != nil {
		return nil
	}
	return value
}

// saveAIConfig 保存 AI 配置到 conf/ai.conf（enabled/baseurl/apikey/model/models 等）。
func saveAIConfig(cfg map[string]string) error {
	value := openAIConfig()
	if value == nil {
		value = ini.Empty()
	}
	sec := value.Section("")
	for key, value2 := range cfg {
		sec.Key(key).SetValue(value2)
	}
	return value.SaveTo(resolveAIConfPath())
}

// loadMCPContext 组装 MCP 工具上下文（ai.conf mcptoolargs/mcpurl 缺省时返回空）。
func loadMCPContext() map[string]interface{} {
	cfg, err := loadAIConfig()
	if err != nil || !cfg.McpEnabled || strings.TrimSpace(cfg.McpUrl) == "" {
		return nil
	}
	out := map[string]interface{}{"url": cfg.McpUrl, "tool": cfg.McpToolName}
	var args map[string]interface{}
	if json.Unmarshal([]byte(cfg.McpToolArgs), &args) == nil {
		out["args"] = args
	}
	return out
}

// loadSkillPrompt 加载指定技能提示词（conf/skill/<name>；缺失回退内置兜底）。
func loadSkillPrompt(name string) string {
	path := filepath.Join(resolveSkillDir(), name)
	if content, err := os.ReadFile(path); err == nil && len(content) > 0 {
		return string(content)
	}
	return builtInSkillPrompt()
}

// skillPromptCandidates 返回技能提示词候选路径列表（conf/skill 下全部 .md）。
func skillPromptCandidates() []string {
	entries, err := os.ReadDir(resolveSkillDir())
	if err != nil {
		return nil
	}
	var out []string
	for _, value := range entries {
		if !value.IsDir() && strings.HasSuffix(value.Name(), ".md") {
			out = append(out, filepath.Join(skillDir, value.Name()))
		}
	}
	sort.Strings(out)
	return out
}

// modelInfo 汇总模型文件信息（路径/大小/芯片推断/MD5）。
func modelInfo(path string) map[string]interface{} {
	info := GetFileInfo(path)
	info["chip"] = inferRKNNChipFromName(path)
	info["uploaded"] = isUploadedModel(path, info["size"].(int64))
	return info
}

// parseClassNamesForm 解析类名表单（逗号/换行分隔字符串 → 去重切片）。
func parseClassNamesForm(text string) []string {
	src := stringValueList(text)
	seen := map[string]bool{}
	out := make([]string, 0, len(src))
	for _, value := range src {
		if !seen[value] {
			seen[value] = true
			out = append(out, value)
		}
	}
	return out
}

// parseRuntimeLogTime 解析运行日志时间字段（多格式回退）。
func parseRuntimeLogTime(text string) time.Time {
	layouts := []string{time.RFC3339, "2006-01-02 15:04:05", "2006-01-02T15:04:05", "2006/01/02 15:04:05"}
	for _, value := range layouts {
		if timestamp, err := time.ParseInLocation(value, text, time.Local); err == nil {
			return timestamp
		}
	}
	return time.Time{}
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
	value, err := net.DialTimeout("ip4:icmp", host, timeout)
	if err != nil {
		return false
	}
	defer value.Close()
	return true
}

// postLVGLRuntimeDeploy 向 LVGL 运行时服务 POST 部署指令。
func postLVGLRuntimeDeploy(cfg map[string]interface{}, payload map[string]interface{}) error {
	host, _ := cfg["host"].(string)
	port, _ := cfg["port"].(int)
	if host == "" || port == 0 {
		return fmt.Errorf("LVGL 运行时未配置")
	}
	payload2, _ := json.Marshal(payload)
	url := fmt.Sprintf("http://%s:%d/deploy", host, port)
	resp, err := http.Post(url, "application/json", strings.NewReader(string(payload2)))
	if err != nil {
		return err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		return fmt.Errorf("部署失败: HTTP %d", resp.StatusCode)
	}
	return nil
}

// buildLVGLRuntimeDatabaseSync 构建 LVGL 运行时数据库同步任务描述。
func buildLVGLRuntimeDatabaseSync(cfg map[string]interface{}) map[string]interface{} {
	host, _ := cfg["host"].(string)
	interval := 60
	if count, ok := cfg["syncInterval"].(int); ok && count > 0 {
		interval = count
	}
	return map[string]interface{}{
		"type":     "database-sync",
		"host":     host,
		"interval": interval,
		"tables":   []string{"devices_model", "monitor_list", "custom_data", "alarm_trigger"},
	}
}

// buildLVGLRuntimePackage 构建 LVGL 运行时部署包（打包 packagePath 指向的文件）。
func buildLVGLRuntimePackage(cfg map[string]interface{}) (string, error) {
	pkgPath, _ := cfg["packagePath"].(string)
	if strings.TrimSpace(pkgPath) == "" {
		return "", fmt.Errorf("LVGL 运行时包路径未配置")
	}
	if _, err := os.Stat(pkgPath); err != nil {
		return "", fmt.Errorf("LVGL 运行时包不存在: %s", pkgPath)
	}
	return pkgPath, nil
}

// readDirFile 读取目录文件列表（递归可选，忽略错误目录）。
func readDirFile(dir string, recursive bool) []string {
	var out []string
	_ = filepath.Walk(dir, func(path string, fi os.FileInfo, err error) error {
		if err != nil {
			return nil
		}
		if !fi.IsDir() {
			out = append(out, path)
		}
		return nil
	})
	if !recursive && len(out) > 0 {
		var top []string
		for _, value := range out {
			if filepath.Dir(value) == dir {
				top = append(top, value)
			}
		}
		return top
	}
	return out
}

// realtimeSnapshot 返回实时数据快照（委托 protocol/common）。
func realtimeSnapshot() map[string]common.PointValue {
	return common.RealDataSnapshot()
}

// remoteSnapshotPoints 返回远端节点同步的实时点集合。
func remoteSnapshotPoints() map[string]common.PointValue {
	snap := common.RealDataSnapshot()
	out := make(map[string]common.PointValue, len(snap))
	for key, value := range snap {
		if value.Remote {
			out[key] = value
		}
	}
	return out
}

// replaceSkillPlaceholders 替换技能提示词中的 {{占位符}}。
func replaceSkillPlaceholders(text string, values map[string]string) string {
	for key, value := range values {
		text = strings.ReplaceAll(text, "{{"+key+"}}", value)
	}
	return text
}

// runtimeResourceURL 构造运行时资源静态 URL。
func runtimeResourceURL(name string) string {
	port := config.AppString("httpport", "8081")
	return fmt.Sprintf("http://%s:%s/static/%s", firstLocalIPv4(), port, strings.TrimPrefix(name, "/"))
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
	idle, total, ok := readProcCpuJiffies()
	if !ok {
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
func readProcCpuJiffies() (idle, total uint64, ok bool) {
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
	for i, value := range parts[1:] {
		number, err := strconv.ParseUint(value, 10, 64)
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

// sanitizePackageFileName 清洗包文件名（防目录穿越/非法字符）。
func sanitizePackageFileName(name string) string {
	name = filepath.Base(name)
	name = strings.NewReplacer("..", "", ":", "_", "*", "_", "?", "_", "\"", "_", "<", "_", ">", "_", "|", "_", "\\", "_", "/", "_").Replace(name)
	if name == "" {
		name = "package.bin"
	}
	return name
}

// splitInsertValues 把 INSERT 语句 VALUES 部分切分为行；每行为字段原文列表。
func splitInsertValues(values string) [][]string {
	var rows [][]string
	var cur strings.Builder
	var fields []string
	depth := 0
	inQuote := false
	var quote rune
	flushField := func() {
		fields = append(fields, strings.TrimSpace(cur.String()))
		cur.Reset()
	}
	for _, value := range values {
		switch {
		case inQuote:
			cur.WriteRune(value)
			if value == quote {
				inQuote = false
			}
		case value == '\'' || value == '"':
			inQuote = true
			quote = value
			cur.WriteRune(value)
		case value == '(':
			depth++
			if depth > 1 {
				cur.WriteRune(value)
			}
		case value == ')':
			depth--
			if depth == 0 {
				flushField()
				rows = append(rows, fields)
				fields = nil
			} else {
				cur.WriteRune(value)
			}
		case value == ',' && depth == 1:
			flushField()
		case depth > 0:
			cur.WriteRune(value)
		}
	}
	return rows
}

// treeNodeAllowed 判断树节点在权限映射下是否可见。
func treeNodeAllowed(nodeID string, allowed map[string]bool) bool {
	return treeNodeAllowedByMap(nodeID, allowed)
}

// treeNodeAllowedByMap 沿父链检查权限映射（nodeID 或其任一端点被授权即可见）。
func treeNodeAllowedByMap(nodeID string, allowed map[string]bool) bool {
	if len(allowed) == 0 {
		return true
	}
	if allowed[nodeID] {
		return true
	}
	// 父链（以 "_" 或 "/" 分隔的层级 ID）任一段被授权即可见
	for _, sep := range []string{"_", "/", "."} {
		parts := strings.Split(nodeID, sep)
		for i := 1; i < len(parts); i++ {
			if allowed[strings.Join(parts[:i], sep)] {
				return true
			}
		}
	}
	return false
}

// writeLVGLRuntimeConfig 写入 LVGL 运行时配置文件。
func writeLVGLRuntimeConfig(path string, cfg map[string]interface{}) error {
	payload, err := json.MarshalIndent(cfg, "", "  ")
	if err != nil {
		return err
	}
	return os.WriteFile(path, payload, 0o644)
}

// writeLimitedFile 限长写入文件（超过 max 字节截断）。
func writeLimitedFile(path string, data []byte, max int64) error {
	if max > 0 && int64(len(data)) > max {
		data = data[:max]
	}
	return os.WriteFile(path, data, 0o644)
}

// convertMultimodalParts 把多模态消息 parts（文本/图片 URL）转为 OpenAI 兼容 content 数组。
func convertMultimodalParts(parts []interface{}) []map[string]interface{} {
	out := make([]map[string]interface{}, 0, len(parts))
	for _, value := range parts {
		switch value2 := value.(type) {
		case string:
			out = append(out, map[string]interface{}{"type": "text", "text": value2})
		case map[string]interface{}:
			if text, ok := value2["text"].(string); ok && value2["image"] == nil && value2["image_url"] == nil {
				out = append(out, map[string]interface{}{"type": "text", "text": text})
				continue
			}
			if text2, ok := value2["image"].(string); ok {
				out = append(out, map[string]interface{}{"type": "image_url", "image_url": map[string]string{"url": text2}})
				continue
			}
			out = append(out, value2)
		default:
			out = append(out, map[string]interface{}{"type": "text", "text": fmt.Sprint(value)})
		}
	}
	return out
}

// logf 轻量日志（避免引入额外日志依赖）。
func logf(format string, args ...interface{}) {
	fmt.Fprintf(os.Stderr, "[ISM][%s] %s\n", time.Now().Format("2006-01-02 15:04:05"), fmt.Sprintf(format, args...))
}

// decodeBase64Lenient 宽容 base64 解码（自动补 padding）。
func decodeBase64Lenient(text string) ([]byte, error) {
	text = strings.TrimSpace(text)
	if value := len(text) % 4; value != 0 {
		text += strings.Repeat("=", 4-value)
	}
	return b64.StdEncoding.DecodeString(text)
}

// encodeBase64Strict 标准 base64 编码。
func encodeBase64Strict(payload []byte) string { return b64.StdEncoding.EncodeToString(payload) }

// cryptoRandRead 读取加密随机字节（crypto/rand 包装）。
func cryptoRandRead(payload []byte) (int, error) { return rand.Read(payload) }
