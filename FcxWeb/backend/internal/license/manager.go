// Package license 封装 FcxWeb 主项目授权状态、机器码、激活与 OEM 授权文件。
// 所有编解码与校验规则统一来自共享模块 fcxweb/license。
package license

import (
	"errors"
	"fmt"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"time"

	shared "fcxweb/license"
)

// DataDir 返回 FcxWeb 运行期数据目录（默认 data，可用 FCXWEB_DATA_DIR 覆盖）。
func DataDir() string {
	if dir := strings.TrimSpace(os.Getenv("FCXWEB_DATA_DIR")); dir != "" {
		return dir
	}
	return "data"
}

// AuthDir 返回授权文件目录。
func AuthDir() string { return filepath.Join(DataDir(), "auth") }

// ActiveFile 返回 active.dat 路径。
func ActiveFile() string { return filepath.Join(AuthDir(), "active.dat") }

// OEMFile 返回 OEM license.lic 路径。
func OEMFile() string { return filepath.Join(AuthDir(), "license.lic") }

// MachineCode 返回当前机器的授权机器码（16 位大写）。
func MachineCode() string { return shared.GetPhysicalID() }

type cacheState struct {
	state           shared.State
	activeMod       time.Time
	activeSize      int64
	oemMod          time.Time
	oemSize         int64
	initialized     bool
	lastActiveError string
}

var (
	managerMu sync.Mutex
	cache     cacheState
)

// State 返回当前授权状态；授权文件 mtime/size 变化时自动刷新。
func State() shared.State {
	managerMu.Lock()
	defer managerMu.Unlock()
	refreshLocked(false)
	return cache.state
}

// Refresh 强制重新加载授权文件并返回最新状态。
func Refresh() shared.State {
	managerMu.Lock()
	defer managerMu.Unlock()
	refreshLocked(true)
	return cache.state
}

// Configure 预留配置入口（兼容多数据目录测试），强制下一次读取刷新。
func Configure(_ string) {
	managerMu.Lock()
	cache.initialized = false
	managerMu.Unlock()
}

func statSig(path string) (time.Time, int64) {
	info, err := os.Stat(path)
	if err != nil {
		return time.Time{}, -1
	}
	return info.ModTime(), info.Size()
}

func refreshLocked(force bool) {
	activePath := ActiveFile()
	oemPath := OEMFile()
	activeMod, activeSize := statSig(activePath)
	oemMod, oemSize := statSig(oemPath)

	if !force && cache.initialized && activeMod.Equal(cache.activeMod) && activeSize == cache.activeSize &&
		oemMod.Equal(cache.oemMod) && oemSize == cache.oemSize {
		// 剩余时间随时间流逝变化，仍需按当前时间重算。
		recomputeRemaining()
		return
	}

	machineCode := MachineCode()
	var active *shared.ActiveLicense
	var state shared.State
	if activeSize >= 0 {
		data, err := os.ReadFile(activePath)
		if err != nil {
			cache.lastActiveError = err.Error()
			state = shared.Evaluate(nil, machineCode, time.Now())
		} else if parsed, err := shared.DecryptActiveBytes(data); err != nil {
			cache.lastActiveError = err.Error()
			state = shared.Evaluate(nil, machineCode, time.Now())
			state.Message = "授权文件无效: " + err.Error()
		} else {
			active = &parsed
			cache.lastActiveError = ""
			state = shared.Evaluate(active, machineCode, time.Now())
		}
	} else {
		cache.lastActiveError = ""
		state = shared.Evaluate(nil, machineCode, time.Now())
	}

	var oem *shared.OEMLicense
	// 优先 data/auth/license.lic，兼容 static/company/license.lic 只读放置。
	for _, path := range []string{oemPath, filepath.Join("static", "company", "license.lic")} {
		data, err := os.ReadFile(path)
		if err != nil {
			continue
		}
		parsed, err := shared.DecryptOEMLicenseBytes(data)
		if err != nil || parsed.Validate() != nil {
			continue
		}
		oem = &parsed
		break
	}
	state.OEM = oem
	state.IsOEM = oem != nil

	cache.state = state
	cache.activeMod, cache.activeSize = activeMod, activeSize
	cache.oemMod, cache.oemSize = oemMod, oemSize
	cache.initialized = true
}

func recomputeRemaining() {
	if !cache.state.IsAuthLimit || cache.state.ExpireAt == nil {
		return
	}
	now := time.Now()
	if !now.Before(*cache.state.ExpireAt) {
		cache.state.Licensed = false
		cache.state.IsLicense = false
		cache.state.IsAuthTimeLimit = true
		cache.state.RemainingSeconds = 0
		cache.state.RemainingDays = 0
		cache.state.RemainingHours = 0
		cache.state.RemainingMinutes = 0
		cache.state.Message = "授权已过期"
		return
	}
	remaining := cache.state.ExpireAt.Sub(now)
	cache.state.RemainingSeconds = int64(remaining / time.Second)
	cache.state.RemainingDays = int(remaining / (24 * time.Hour))
	remaining -= time.Duration(cache.state.RemainingDays) * 24 * time.Hour
	cache.state.RemainingHours = int(remaining / time.Hour)
	remaining -= time.Duration(cache.state.RemainingHours) * time.Hour
	cache.state.RemainingMinutes = int(remaining / time.Minute)
	cache.state.Licensed = true
	cache.state.IsLicense = true
	cache.state.IsAuthTimeLimit = false
}

// WriteActiveCode 校验并写入 active.dat：成功返回 code=0；无效返回 -1；写入失败返回 -5。
func WriteActiveCode(code string) (int, error) {
	code = strings.TrimSpace(code)
	if code == "" {
		return -1, errors.New("授权码不能为空")
	}
	active, err := shared.DecryptActiveCode(code)
	if err != nil {
		return -1, fmt.Errorf("授权码无效: %w", err)
	}
	state := shared.Evaluate(&active, MachineCode(), time.Now())
	if !state.Licensed {
		return -1, errors.New(state.Message)
	}
	if err := os.MkdirAll(AuthDir(), 0o755); err != nil {
		return -5, err
	}
	normalized := strings.ToLower(strings.TrimSpace(code))
	if err := os.WriteFile(ActiveFile(), []byte(normalized), 0o644); err != nil {
		return -5, err
	}
	Refresh()
	return 0, nil
}

// SaveOEMLicense 解密、校验并保存 OEM license.lic。
// 返回码：0 成功；-2 文件解密/格式错误；-3 写入失败。
func SaveOEMLicense(data []byte) (shared.OEMLicense, int, error) {
	oem, err := shared.DecryptOEMLicenseBytes(data)
	if err != nil {
		return oem, -2, err
	}
	if err := oem.Validate(); err != nil {
		return oem, -2, err
	}
	if err := os.MkdirAll(AuthDir(), 0o755); err != nil {
		return oem, -3, err
	}
	canonical, err := shared.EncryptOEMLicense(oem)
	if err != nil {
		return oem, -2, err
	}
	if err := os.WriteFile(OEMFile(), []byte(canonical), 0o644); err != nil {
		return oem, -3, err
	}
	// 同步一份到 static/company/license.lic（若目录存在），保持静态访问一致。
	staticDir := filepath.Join("static", "company")
	if info, err := os.Stat(staticDir); err == nil && info.IsDir() {
		_ = os.WriteFile(filepath.Join(staticDir, "license.lic"), []byte(canonical), 0o644)
	}
	Refresh()
	return oem, 0, nil
}

// SyncRemoteOEM 从授权商店拉取 /static/company/license.lic 并缓存到本地。
// 失败时保持本地已有授权，不影响离线运行。
func SyncRemoteOEM(baseURL string) error {
	baseURL = strings.TrimRight(strings.TrimSpace(baseURL), "/")
	if baseURL == "" {
		return nil
	}
	client := &http.Client{Timeout: 8 * time.Second}
	req, err := http.NewRequest(http.MethodGet, baseURL+"/static/company/license.lic", nil)
	if err != nil {
		return err
	}
	resp, err := client.Do(req)
	if err != nil {
		return err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		return fmt.Errorf("远端 license.lic 返回 %d", resp.StatusCode)
	}
	data, err := io.ReadAll(io.LimitReader(resp.Body, 4<<20))
	if err != nil {
		return err
	}
	if _, code, err := SaveOEMLicense(data); err != nil {
		return fmt.Errorf("远端 license.lic 无效(%d): %w", code, err)
	}
	return nil
}

// AuthLicenseInfoView 构造 GetAuthLicenseInfo 的 list 载荷。
func AuthLicenseInfoView() map[string]interface{} {
	state := State()
	view := map[string]interface{}{
		"AuthRemainingTimeDays":    state.RemainingDays,
		"AuthRemainingTimeHours":   state.RemainingHours,
		"AuthRemainingTimeMinutes": state.RemainingMinutes,
		"IsAuthLimit":              state.IsAuthLimit,
		"IsAuthTimeLimit":          state.IsAuthTimeLimit,
		"IsLicense":                state.IsLicense,
		"IsOEM":                    state.IsOEM,
		"IsBatch":                  state.IsBatch,
		"ProtectedID":              state.MachineCode,
		"AuthorizationDays":        state.AuthorizationDays,
		"AuthorizationCreateDate":  state.CreateDate,
		"Message":                  state.Message,
	}
	if state.OEM != nil {
		view["SystemName"] = state.OEM.SystemName
		view["SystemUrl"] = state.OEM.SystemUrl
		view["SystemDynamicUrl"] = state.OEM.SystemDynamicUrl
		view["SystemAPPName"] = state.OEM.SystemAPPName
		view["SystemCompany"] = state.OEM.SystemCompany
		view["copyright"] = state.OEM.Copyright
		view["SystemLogo"] = state.OEM.SystemLogo
		view["SystemLoginBg"] = state.OEM.SystemLoginBg
		view["SystemBg"] = state.OEM.SystemBg
	}
	return view
}

// LicenseInfo 兼容旧调用方的授权摘要类型。
type LicenseInfo struct {
	ProductName string
	LicenseTo   string
	MachineCode string
	IssueAt     time.Time
	ExpiresAt   time.Time
	Valid       bool
	Message     string
}

// CheckLicense 兼容旧调用：按当前机器码校验授权串。
func CheckLicense(licenseStr string) LicenseInfo {
	info := LicenseInfo{MachineCode: MachineCode()}
	active, err := shared.DecryptActiveCode(licenseStr)
	if err != nil {
		info.Message = "授权文件解密失败: " + err.Error()
		return info
	}
	state := shared.Evaluate(&active, info.MachineCode, time.Now())
	info.Valid = state.Licensed
	info.Message = state.Message
	info.IssueAt = func() time.Time {
		t, _ := shared.ParseCreateDate(active.CreateDate)
		return t
	}()
	if state.ExpireAt != nil {
		info.ExpiresAt = *state.ExpireAt
	}
	return info
}

// GetPhysicalID 兼容旧调用，返回真实机器码。
func GetPhysicalID() string { return MachineCode() }

// Expired 返回当前是否未授权或已过期。
func Expired() bool { return !State().Licensed }
