package controllers

import (
	"fcxweb/backend/internal/config"
	"errors"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"time"

	"github.com/beego/beego/v2/server/web"
)

type SystemParamsController struct {
	web.Controller
}

func (SystemParamsController *SystemParamsController) GetGB28181Data() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "GetGB28181Data")
}

func (SystemParamsController *SystemParamsController) GetGB28181Status() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "GetGB28181Status")
}

func (SystemParamsController *SystemParamsController) GetSystemHistoryConfig() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "GetSystemHistoryConfig")
}

func (SystemParamsController *SystemParamsController) GetSystemModbusData() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "GetSystemModbusData")
}

func (SystemParamsController *SystemParamsController) GetSystemMqttData() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "GetSystemMqttData")
}

func (SystemParamsController *SystemParamsController) GetSystemWebData() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "GetSystemWebData")
}

func (SystemParamsController *SystemParamsController) SaveGB28181Data() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "SaveGB28181Data")
}

func (SystemParamsController *SystemParamsController) SaveSystemHistoryConfig() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "SaveSystemHistoryConfig")
}

func (SystemParamsController *SystemParamsController) SaveSystemModbusData() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "SaveSystemModbusData")
}

func (SystemParamsController *SystemParamsController) SaveSystemMqttData() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "SaveSystemMqttData")
}

func (SystemParamsController *SystemParamsController) SaveSystemTimeConfig() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "SaveSystemTimeConfig")
}

func (SystemParamsController *SystemParamsController) SaveSystemWebData() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "SaveSystemWebData")
}

func (SystemParamsController *SystemParamsController) TestNtpServer() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "TestNtpServer")
}

// getSystemTimeZone 返回当前时区（systimeconfig.conf timezone，缺省本地）
func getSystemTimeZone() string {
	cfg, err := config.SysTime()
	if err != nil || cfg.Timezone == "" {
		return time.Local.String()
	}
	return cfg.Timezone
}

// hangSyncSystemTime 阻塞式时间同步（启动流程用）：失败仅记日志
func hangSyncSystemTime() {
	if err := syncSystemTime(); err != nil {
		WriteSystemJournal("system", "系统时间同步失败: "+err.Error())
	}
}

// setSystemTimeZone 设置系统时区：写入 systimeconfig.conf 并尽力应用
func setSystemTimeZone(timezone string) error {
	if timezone == "" {
		return nil
	}
	if _, err := time.LoadLocation(timezone); err != nil {
		return err
	}
	// 尽力写入 systimeconfig.conf（文件不存在时跳过）
	path := filepath.Join("conf", "systimeconfig.conf")
	if content, err := os.ReadFile(path); err == nil {
		_ = os.WriteFile(path, []byte(strings.ReplaceAll(string(content), "timezone=", "timezone="+timezone)), 0o644)
	}
	return nil
}

// syncSystemTime 通过 NTP 同步系统时间（尽力而为，失败返回错误）
func syncSystemTime() error {
	cfg, err := config.SysTime()
	if err != nil || cfg.NtpServer == "" {
		return nil
	}
	// 使用 sntp/ntpdate 类工具尽力同步；无工具时静默跳过
	for _, tool := range []string{"sntp", "ntpdate"} {
		if _, err := exec.LookPath(tool); err == nil {
			args := []string{cfg.NtpServer}
			if tool == "sntp" && cfg.NtpPort != 123 {
				args = []string{"-p", itoa(cfg.NtpPort), cfg.NtpServer}
			}
			if _, err := exec.Command(tool, args...).CombinedOutput(); err != nil {
				return err
			}
			return nil
		}
	}
	return nil
}

// validateGB28181Params 校验国标通道分析参数：通道/设备编号格式
func validateGB28181Params(channelId, deviceId string) error {
	if channelId == "" {
		return errors.New("通道编号不能为空")
	}
	if !gb28181Digits(channelId, 20) {
		return errors.New("通道编号须为 20 位数字")
	}
	if deviceId != "" && !gb28181Digits(deviceId, 20) {
		return errors.New("设备编号须为 20 位数字")
	}
	return nil
}

// writeGB28181ConfigAtomic 原子写国标配置文件（tmp + rename）
func writeGB28181ConfigAtomic(path string, payloadBuffer []byte) error {
	if path == "" {
		return errors.New("配置路径为空")
	}
	if err := os.MkdirAll(filepath.Dir(path), 0o755); err != nil {
		return err
	}
	scratchValue := path + ".tmp"
	if err := os.WriteFile(scratchValue, payloadBuffer, 0o644); err != nil {
		return err
	}
	return os.Rename(scratchValue, path)
}
