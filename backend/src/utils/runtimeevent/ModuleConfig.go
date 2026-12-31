// Package runtimeevent —— 模块级事件开关配置。
package runtimeevent

import (
	"strings"
	"sync"
)

var moduleConfig = struct {
	sync.RWMutex
	enabled map[string]bool
}{enabled: map[string]bool{}}

// SetModuleEnabled 设置模块事件开关（模块名去空白，空名称忽略）。
func SetModuleEnabled(module string, enabledValue bool) {
	module = strings.TrimSpace(module)
	if module == "" {
		return
	}
	moduleConfig.Lock()
	if moduleConfig.enabled == nil {
		moduleConfig.enabled = map[string]bool{}
	}
	moduleConfig.enabled[module] = enabledValue
	moduleConfig.Unlock()
}

// ModuleEnabled 查询模块事件开关，未显式配置的模块默认启用。
func ModuleEnabled(module string) bool {
	module = strings.TrimSpace(module)
	if module == "" {
		return true
	}
	moduleConfig.RLock()
	defer moduleConfig.RUnlock()
	enabledValue, ok := moduleConfig.enabled[module]
	if !ok {
		return true
	}
	return enabledValue
}
