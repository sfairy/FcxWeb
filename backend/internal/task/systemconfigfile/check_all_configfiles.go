// Package SystemConfigFile —— 系统配置文件完整性检查（CheckAllConfigfiles.go）。
//
// 依据：原 ELF 符号 task/SystemConfigFile.CheckAllConfigFiles / checkAndCreateConfigFile；
// conf/ 目录下 app.conf、historyData.conf、mqtt.conf、opcuaserver.conf、ai.conf、
// gb28181Server.json、videoConfig.json、MenuConfig.json、integrity.json 等。
package systemconfigfile

import (
	"encoding/json"
	"fmt"
	"log"
	"os"
	"path/filepath"
	"strings"

	"fcxweb/backend/internal/config"
)

// defaultConfigFiles 启动必须存在的配置文件及缺省内容。
var defaultConfigFiles = map[string]string{
	"app.conf":              "appname = FcxWeb\nrunmode = prod\nhttpport = 8081\n",
	"historyData.conf":      "{\n  \"StorageType\": \"sqlite\"\n}\n",
	"mqtt.conf":             "{\n  \"port\": 1883,\n  \"enabled\": false\n}\n",
	"opcuaserver.conf":      "{\n  \"port\": 4841,\n  \"enabled\": false\n}\n",
	"ai.conf":               "{\n  \"provider\": \"\",\n  \"enabled\": false\n}\n",
	"gb28181Server.json":    "{\n  \"sipPort\": 5060,\n  \"enabled\": false\n}\n",
	"videoConfig.json":      "{\n  \"mode\": \"local\"\n}\n",
	"MenuConfig.json":       "[]\n",
	"FcxWebNodeConfig.conf": "[]\n",
}

// CheckAllConfigFiles 启动时检查全部关键配置文件：缺失则按默认内容创建，
// 存在则校验 JSON / ini 可解析性；同时校验 integrity.json 清单可用。
func CheckAllConfigFiles() {
	confDir := configDir()
	if err := os.MkdirAll(confDir, 0o755); err != nil {
		log.Printf("[SystemConfigFile] 无法创建配置目录 %s: %v", confDir, err)
		return
	}
	names := make([]string, 0, len(defaultConfigFiles))
	for filesName := range defaultConfigFiles {
		names = append(names, filesName)
	}
	for _, currentFilesName := range names {
		if err := checkAndCreateConfigFile(confDir, currentFilesName, defaultConfigFiles[currentFilesName]); err != nil {
			log.Printf("[SystemConfigFile] 配置文件 %s 检查失败: %v", currentFilesName, err)
		}
	}
	// 校验 app.conf 可被配置模块解析
	if err := config.ReloadAppConf(); err != nil {
		log.Printf("[SystemConfigFile] app.conf 解析失败: %v", err)
	}
	checkIntegrityManifest(confDir)
}

// checkAndCreateConfigFile 检查单个配置文件：不存在则写入默认内容并返回 nil；
// 存在时对 .json 文件做语法校验。
func checkAndCreateConfigFile(confDir, itemName, defaultContent string) error {
	path := filepath.Join(confDir, itemName)
	fileInfo, err := os.Stat(path)
	if os.IsNotExist(err) {
		if err := os.WriteFile(path, []byte(defaultContent), 0o644); err != nil {
			return err
		}
		log.Printf("[SystemConfigFile] 已创建缺省配置文件 %s", path)
		return nil
	}
	if err != nil {
		return err
	}
	if fileInfo.IsDir() {
		return fmt.Errorf("%s 是目录而非文件", path)
	}
	if strings.HasSuffix(strings.ToLower(itemName), ".json") {
		content, err := os.ReadFile(path)
		if err != nil {
			return err
		}
		if len(strings.TrimSpace(string(content))) == 0 {
			return nil
		}
		var fileValue interface{}
		if err := json.Unmarshal(content, &fileValue); err != nil {
			return fmt.Errorf("JSON 语法错误: %w", err)
		}
	}
	return nil
}

// checkIntegrityManifest 校验 conf/integrity.json 存在且可解析（缺失时仅告警）。
func checkIntegrityManifest(confDir string) {
	path := filepath.Join(confDir, "integrity.json")
	content, err := os.ReadFile(path)
	if os.IsNotExist(err) {
		log.Printf("[SystemConfigFile] 未找到 integrity.json，跳过静态资源完整性清单校验")
		return
	}
	if err != nil {
		log.Printf("[SystemConfigFile] 读取 integrity.json 失败: %v", err)
		return
	}
	var manifest struct {
		Version int               `json:"version"`
		Files   map[string]string `json:"files"`
	}
	if err := json.Unmarshal(content, &manifest); err != nil {
		log.Printf("[SystemConfigFile] integrity.json 解析失败: %v", err)
	}
}

// configDir 返回配置目录（测试可通过 FCXWEB_CONF_DIR 覆盖）。
func configDir() string {
	if text := strings.TrimSpace(os.Getenv("FCXWEB_CONF_DIR")); text != "" {
		return text
	}
	return "conf"
}
