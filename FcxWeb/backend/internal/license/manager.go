// Package license 封装 FcxWeb 主项目授权状态、机器码、激活与 OEM 授权文件。
// 所有编解码与校验规则统一来自共享模块 fcxweb/license。
package license

import (
	"crypto/ed25519"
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

// legacyDevLicensePublicKeyPEM 是与已移除/已泄露开发私钥配对的旧公钥。
// 仅在升级期显式设置 FCXWEB_LICENSE_ALLOW_LEGACY_DEV_KEY=1 时才作为受信公钥加载，
// 默认不再内置任何生产/开发公钥，必须通过 FCXWEB_LICENSE_PUBLIC_KEY(S) 或 *_PATH 注入。
const legacyDevLicensePublicKeyPEM = `-----BEGIN PUBLIC KEY-----
MCowBQYDK2VwAyEA+c7uUKGJarhpKks8b8M6BBbwoElR+31G8gxWCg4FyOA=
-----END PUBLIC KEY-----`

func allowLegacyDevKey() bool {
	switch strings.ToLower(strings.TrimSpace(os.Getenv("FCXWEB_LICENSE_ALLOW_LEGACY_DEV_KEY"))) {
	case "1", "true", "yes", "on":
		return true
	}
	return false
}

var (
	publicKeysMu    sync.Mutex
	cachedKeys      map[string]ed25519.PublicKey
	cachedKeysStamp string
)

// TrustedPublicKeys 返回当前受信任的授权签名公钥集合。
// 默认包含内嵌公钥，并支持通过环境变量追加（PEM 内容或路径）以支持密钥轮换。
func TrustedPublicKeys() (map[string]ed25519.PublicKey, error) {
	pemTexts := []string{}
	if allowLegacyDevKey() {
		pemTexts = append(pemTexts, legacyDevLicensePublicKeyPEM)
	}
	if text := strings.TrimSpace(os.Getenv("FCXWEB_LICENSE_PUBLIC_KEY")); text != "" {
		pemTexts = append(pemTexts, text)
	}
	if text := strings.TrimSpace(os.Getenv("FCXWEB_LICENSE_PUBLIC_KEYS")); text != "" {
		pemTexts = append(pemTexts, text)
	}
	paths := []string{}
	for _, envName := range []string{"FCXWEB_LICENSE_PUBLIC_KEY_PATH", "FCXWEB_LICENSE_PUBLIC_KEYS_PATH"} {
		for _, item := range strings.Split(os.Getenv(envName), ",") {
			if trimmed := strings.TrimSpace(item); trimmed != "" {
				paths = append(paths, trimmed)
			}
		}
	}
	stamp := fmt.Sprintf("%v|%v", pemTexts, paths)
	publicKeysMu.Lock()
	defer publicKeysMu.Unlock()
	if cachedKeys != nil && cachedKeysStamp == stamp {
		return cachedKeys, nil
	}
	keys := map[string]ed25519.PublicKey{}
	if len(pemTexts) > 0 {
		parsed, err := shared.KeysFromPEM(pemTexts...)
		if err != nil {
			return nil, err
		}
		keys = parsed
	}
	fileKeys, err := shared.LoadPublicKeys(paths...)
	if err != nil {
		return nil, err
	}
	for keyID, key := range fileKeys {
		keys[keyID] = key
	}
	cachedKeys = keys
	cachedKeysStamp = stamp
	return keys, nil
}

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

// OEMFile 返回唯一的 OEM license.lic 路径：主项目静态目录 static/company/license.lic。
// 候选顺序与静态资源目录一致：FCXWEB_STATIC_DIR > 部署布局（后端工作目录下 static/）>
// 开发布局（../frontend/public/static/）> dist 布局；优先返回已存在目录下的路径。
func OEMFile() string {
	paths := oemStaticLicensePaths()
	for _, path := range paths {
		if info, err := os.Stat(filepath.Dir(path)); err == nil && info.IsDir() {
			return path
		}
	}
	if len(paths) > 0 {
		return paths[0]
	}
	return filepath.Join("static", "company", "license.lic")
}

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

// oemStaticLicensePaths 返回主项目静态目录中 OEM license.lic 的候选路径：
// 部署布局（后端工作目录下的 static/company）与开发布局（FcxWeb/backend 下的
// ../frontend/public/static/company）都兼容。
func oemStaticLicensePaths() []string {
	paths := make([]string, 0, 4)
	if dir := strings.TrimSpace(os.Getenv("FCXWEB_STATIC_DIR")); dir != "" {
		paths = append(paths, filepath.Join(dir, "company", "license.lic"))
	}
	return append(paths,
		filepath.Join("static", "company", "license.lic"),
		filepath.Join("..", "frontend", "public", "static", "company", "license.lic"),
		filepath.Join("frontend", "public", "static", "company", "license.lic"),
		filepath.Join("..", "dist", "frontend", "static", "company", "license.lic"),
	)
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
		} else if parsed, err := decryptActiveBytes(data); err != nil {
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
	// 唯一 OEM 授权文件：主项目静态目录 static/company/license.lic。
	if data, err := os.ReadFile(oemPath); err == nil {
		if parsed, err := decryptOEMBytes(data); err == nil && parsed.Validate() == nil {
			oem = &parsed
		}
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
	active, err := decryptActiveCode(code)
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
	// 保留原始授权码内容（兼容无签名 Hex 与旧签名信封），仅去除首尾空白。
	normalized := strings.TrimSpace(code)
	if err := os.WriteFile(ActiveFile(), []byte(normalized), 0o644); err != nil {
		return -5, err
	}
	Refresh()
	return 0, nil
}

// SaveOEMLicense 解密、校验并保存 OEM license.lic（兼容无签名旧格式与签名信封）。
// 返回码：0 成功；-2 文件解密/格式错误；-3 写入失败。
func SaveOEMLicense(data []byte) (shared.OEMLicense, int, error) {
	oem, err := decryptOEMBytes(data)
	if err != nil {
		return oem, -2, err
	}
	if err := oem.Validate(); err != nil {
		return oem, -2, err
	}
	// 保留上传/拉取到的原文（签名信封或无签名加密文本），避免破坏格式。
	canonical := strings.TrimSpace(string(data))
	oemPath := OEMFile()
	if err := os.MkdirAll(filepath.Dir(oemPath), 0o755); err != nil {
		return oem, -3, err
	}
	if err := os.WriteFile(oemPath, []byte(canonical), 0o644); err != nil {
		return oem, -3, err
	}
	Refresh()
	return oem, 0, nil
}

// SyncRemoteOEM 从授权商店拉取 /static/company/license.lic 并写入主项目静态目录。
// 失败时保持本地已有授权，不影响离线运行。
func SyncRemoteOEM(baseURL string) error {
	targetURL := strings.TrimSpace(os.Getenv("FCXWEB_LICENSE_URL"))
	if targetURL == "" {
		baseURL = strings.TrimRight(strings.TrimSpace(baseURL), "/")
		if baseURL == "" {
			return nil
		}
		if strings.HasSuffix(baseURL, "/license.lic") {
			targetURL = baseURL
		} else {
			targetURL = baseURL + "/static/company/license.lic"
		}
	}
	client := &http.Client{Timeout: 8 * time.Second}
	req, err := http.NewRequest(http.MethodGet, targetURL, nil)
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
	// 内容未变化时不重复写盘与刷新缓存，避免周期性同步造成无谓的文件抖动。
	canonical := strings.TrimSpace(string(data))
	if existing, readErr := os.ReadFile(OEMFile()); readErr == nil && strings.TrimSpace(string(existing)) == canonical {
		return nil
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

// CheckLicense 兼容旧调用：按当前机器码校验签名授权串。
func CheckLicense(licenseStr string) LicenseInfo {
	info := LicenseInfo{MachineCode: MachineCode()}
	active, err := decryptActiveCode(licenseStr)
	if err != nil {
		info.Message = "授权文件校验失败: " + err.Error()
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

func decryptActiveBytes(data []byte) (shared.ActiveLicense, error) {
	keys, err := TrustedPublicKeys()
	if err != nil {
		return shared.ActiveLicense{}, err
	}
	return shared.DecryptActiveBytesPolicy(data, keys)
}

func decryptActiveCode(code string) (shared.ActiveLicense, error) {
	keys, err := TrustedPublicKeys()
	if err != nil {
		return shared.ActiveLicense{}, err
	}
	return shared.DecryptActiveCodePolicy(strings.TrimSpace(code), keys)
}

func decryptOEMBytes(data []byte) (shared.OEMLicense, error) {
	keys, err := TrustedPublicKeys()
	if err != nil {
		return shared.OEMLicense{}, err
	}
	return shared.DecryptOEMLicenseBytesPolicy(data, keys)
}
