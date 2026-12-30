// Package controllers —— ISMServer 逆向还原（role_menu_permission.go）。
// 角色-菜单-权限辅助：菜单目录读取、角色菜单过滤与权限展开。
package controllers

import (
	"encoding/json"
	"os"
	"path/filepath"
	"strings"

	"ISMServer/models"
)

// roleMenuNode 菜单树节点（conf/MenuConfig.json 与角色 menu_permission 通用结构）
type roleMenuNode struct {
	Router   string         `json:"router,omitempty"`
	Key      string         `json:"key"`
	Name     string         `json:"name"`
	Path     string         `json:"path"`
	Children []roleMenuNode `json:"children"`
}

// normalizeRoleMenu 将 conf/MenuConfig.json 的 {router,children} 结构规范化为
// 前端菜单树使用的 {key,name,path,children}，保留 router 字段兼容两套读取方。
func normalizeRoleMenu(nodes []roleMenuNode) []roleMenuNode {
	for i := range nodes {
		if nodes[i].Key == "" {
			nodes[i].Key = nodes[i].Router
		}
		if nodes[i].Router == "" {
			nodes[i].Router = nodes[i].Key
		}
		if nodes[i].Name == "" {
			nodes[i].Name = nodes[i].Key
		}
		if nodes[i].Path == "" && nodes[i].Key != "" {
			nodes[i].Path = "/" + nodes[i].Key
		}
		nodes[i].Children = normalizeRoleMenu(nodes[i].Children)
	}
	return nodes
}

// roleMenuFile 菜单目录配置文件路径
const roleMenuFile = "conf/MenuConfig.json"

// readRoleMenuFile 读取菜单目录配置文件（失败返回 nil）
func readRoleMenuFile() []roleMenuNode {
	content, err := os.ReadFile(filepath.Clean(roleMenuFile))
	if err != nil {
		return nil
	}
	var nodes []roleMenuNode
	if err := json.Unmarshal(content, &nodes); err != nil {
		return nil
	}
	return normalizeRoleMenu(nodes)
}

// loadRoleMenu 返回菜单目录（缓存文件读取；文件缺失时返回空目录）
func loadRoleMenu() []roleMenuNode {
	return readRoleMenuFile()
}

// allowRoleMenuNode 判断节点 key 是否被允许集合放行（空集合表示全部允许）
func allowRoleMenuNode(allowed map[string]bool, key string) bool {
	if len(allowed) == 0 {
		return true
	}
	return allowed[key]
}

// buildRoleAuthData 由角色记录构建前端鉴权数据：菜单权限 + 功能权限 + 设备权限
func buildRoleAuthData(role *models.RolesList) map[string]interface{} {
	data := map[string]interface{}{
		"role_name":         "",
		"menu_permission":   []string{},
		"permission":        []string{},
		"device_permission": []string{},
	}
	if role == nil {
		return data
	}
	data["role_name"] = role.RoleName
	data["menu_permission"] = maintenanceJSONList(role.MenuPermission)
	data["permission"] = maintenanceJSONList(role.Permission)
	data["device_permission"] = maintenanceJSONList(role.DevicePermission)
	return data
}

// buildRoleMenuPath 计算菜单节点的完整路径（父路径 + 自身 path）
func buildRoleMenuPath(parent string, node roleMenuNode) string {
	value := strings.TrimSuffix(parent, "/") + "/" + strings.TrimPrefix(node.Path, "/")
	return strings.TrimPrefix(value, "/")
}

// expandRoleMenuPermissions 展开角色菜单权限：选中父节点时级联包含全部子孙 key
func expandRoleMenuPermissions(nodes []roleMenuNode, selected map[string]bool) map[string]bool {
	out := make(map[string]bool, len(selected))
	var walk func(ns []roleMenuNode, parentSelected bool)
	walk = func(ns []roleMenuNode, parentSelected bool) {
		for _, value := range ns {
			sel := parentSelected || selected[value.Key]
			if sel {
				out[value.Key] = true
			}
			walk(value.Children, sel)
		}
	}
	walk(nodes, false)
	return out
}

// filterRoleMenu 按角色菜单权限过滤菜单树：保留允许节点及其父链
func filterRoleMenu(nodes []roleMenuNode, allowed map[string]bool) []roleMenuNode {
	out := make([]roleMenuNode, 0, len(nodes))
	for _, value := range nodes {
		children := filterRoleMenu(value.Children, allowed)
		if allowRoleMenuNode(allowed, value.Key) || len(children) > 0 {
			value.Children = children
			out = append(out, value)
		}
	}
	return out
}
