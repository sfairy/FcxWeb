// Package controllers —— ISMServer 逆向还原（ProjectMenuCtl.go）。
// 项目菜单辅助：全局池过滤、白名单过滤、菜单目录读取。
package controllers

import (
	"encoding/json"

	"fcxweb/backend/internal/service"
)

// readMenuCatalog 读取全局菜单目录（conf/MenuConfig.json，节点结构同 roleMenuNode）
func readMenuCatalog() []roleMenuNode {
	return readRoleMenuFile()
}

// filterMenuByGlobalPool 按全局菜单池过滤项目菜单：仅保留目录中存在的节点
func filterMenuByGlobalPool(menusText string) string {
	catalog := readMenuCatalog()
	if len(catalog) == 0 {
		return menusText
	}
	allowed := make(map[string]bool)
	var collect func(ns []roleMenuNode)
	collect = func(ns []roleMenuNode) {
		for _, poolValue := range ns {
			allowed[poolValue.Key] = true
			collect(poolValue.Children)
		}
	}
	collect(catalog)
	var menus []interface{}
	if err := json.Unmarshal([]byte(menusText), &menus); err != nil {
		return menusText
	}
	filtered := filterMenuNodesByWhitelist(menus, allowed)
	payload, err := json.Marshal(filtered)
	if err != nil {
		return menusText
	}
	return string(payload)
}

// filterMenuNodesByWhitelist 按 key 白名单递归过滤菜单节点数组
func filterMenuNodesByWhitelist(nodes []interface{}, allowed map[string]bool) []interface{} {
	out := make([]interface{}, 0, len(nodes))
	for _, whitelistValue := range nodes {
		mapping, ok := whitelistValue.(map[string]interface{})
		if !ok {
			continue
		}
		whitelistKey, _ := mapping["key"].(string)
		children, _ := mapping["children"].([]interface{})
		filteredChildren := filterMenuNodesByWhitelist(children, allowed)
		if allowed[whitelistKey] || len(filteredChildren) > 0 {
			if len(filteredChildren) > 0 {
				mapping["children"] = filteredChildren
			}
			out = append(out, mapping)
		}
	}
	return out
}

// projectMenuEnabled 判断项目菜单配置是否启用
func projectMenuEnabled(projectUuid string) bool {
	return service.ProjectMenuEnabled(projectUuid)
}
