package plugs

import "os"

// changed 判断插件文件是否发生变更（不可访问或大小变化视为变更）。
func (host *PluginHost) changed() bool {
	if host == nil {
		return false
	}
	host.mu.Lock()
	file := host.file
	host.mu.Unlock()
	if file == "" {
		return false
	}
	changedInfo, err := os.Stat(file)
	if err != nil {
		return false
	}
	host.mu.Lock()
	defer host.mu.Unlock()
	return host.startedAt.IsZero() || changedInfo.ModTime().After(host.startedAt)
}
