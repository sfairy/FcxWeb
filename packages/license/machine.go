package license

import (
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"strings"
	"time"
)

const (
	// DefaultAppID 为机器码派生使用的应用标识。
	DefaultAppID = "FcxWeb"
	// EnvMachineID 可直接覆盖机器标识，便于容器/测试环境固定机器码。
	EnvMachineID = "FCXWEB_MACHINE_ID"
)

// machineIDFile 返回持久化机器标识路径（数据目录随 FCXWEB_DATA_DIR 变化）。
func machineIDFile() string {
	dataDir := strings.TrimSpace(os.Getenv("FCXWEB_DATA_DIR"))
	if dataDir == "" {
		dataDir = "data"
	}
	return filepath.Join(dataDir, "auth", "machine-id")
}

// persistMachineID 把派生出的机器标识落盘，保证容器重建（无宿主 machine-id）
// 时只要数据卷仍在，机器码就保持不变。写入失败时静默忽略，不影响启动。
func persistMachineID(id string) string {
	path := machineIDFile()
	if data, err := os.ReadFile(path); err == nil {
		if existing := strings.TrimSpace(string(data)); existing != "" {
			return existing
		}
	}
	if err := os.MkdirAll(filepath.Dir(path), 0o700); err == nil {
		_ = os.Chmod(filepath.Dir(path), 0o700)
		if err := os.WriteFile(path, []byte(id+"\n"), 0o600); err == nil {
			_ = os.Chmod(path, 0o600)
			return id
		}
	}
	return id
}

// randomMachineID 在无法读取/派生任何系统标识时生成随机持久化标识，
// 避免回退为可预测的固定机器码。
func randomMachineID() string {
	buf := make([]byte, 32)
	if _, err := rand.Read(buf); err == nil {
		return hex.EncodeToString(buf)
	}
	return ""
}

// MachineID 读取稳定的机器标识，优先级：
//  1. FCXWEB_MACHINE_ID 环境变量；
//  2. 容器只读挂载的 /host/etc/machine-id；
//  3. /etc/machine-id、/var/lib/dbus/machine-id；
//  4. 数据目录持久化的 data/auth/machine-id；
//  5. macOS IOPlatformUUID / 主机名派生，并持久化到数据目录。
func MachineID() string {
	if v := strings.TrimSpace(os.Getenv(EnvMachineID)); v != "" {
		return v
	}
	for _, path := range []string{"/host/etc/machine-id", "/etc/machine-id", "/var/lib/dbus/machine-id"} {
		if data, err := os.ReadFile(path); err == nil {
			if id := strings.TrimSpace(string(data)); id != "" {
				return id
			}
		}
	}
	path := machineIDFile()
	if data, err := os.ReadFile(path); err == nil {
		if id := strings.TrimSpace(string(data)); id != "" {
			return id
		}
	}
	if runtime.GOOS == "darwin" {
		if out, err := exec.Command("sh", "-c", `ioreg -rd1 -c IOPlatformExpertDevice | awk -F\" '/IOPlatformUUID/{print $4}'`).Output(); err == nil {
			if id := strings.TrimSpace(string(out)); id != "" {
				return persistMachineID(id)
			}
		}
	}
	if host, err := os.Hostname(); err == nil && strings.TrimSpace(host) != "" {
		return persistMachineID(strings.TrimSpace(host))
	}
	if randomID := randomMachineID(); randomID != "" {
		return persistMachineID(randomID)
	}
	return ProtectedID(DefaultAppID, time.Now().String())
}

// ProtectedID 还原 denisbrodbeck/machineid.ProtectedID 语义：HMAC-SHA256(id, appID)。
func ProtectedID(appID, machineID string) string {
	if strings.TrimSpace(appID) == "" {
		appID = DefaultAppID
	}
	mac := hmac.New(sha256.New, []byte(machineID))
	mac.Write([]byte(appID))
	return hex.EncodeToString(mac.Sum(nil))
}

// MachineCodeFromSource 把机器来源字符串转换为 16 位大写机器码。
func MachineCodeFromSource(source string) string {
	return ShortMachineCode(MD5Upper(source))
}

// GetPhysicalID 基于稳定机器标识生成默认机器码（16 位大写）。
func GetPhysicalID() string {
	return MachineCodeFromSource(ProtectedID(DefaultAppID, MachineID()))
}

// GetPhysicalIDFromEnv 允许测试注入机器标识生成机器码。
func GetPhysicalIDFromEnv(machineID string) string {
	return MachineCodeFromSource(ProtectedID(DefaultAppID, machineID))
}
