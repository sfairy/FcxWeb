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
	Key      string         `json:"key"`
	Name     string         `json:"name"`
	Path     string         `json:"path"`
	Children []roleMenuNode `json:"children"`
}

// roleMenuFile 菜单目录配置文件路径
const roleMenuFile = "conf/MenuConfig.json"

// readRoleMenuFile 读取菜单目录配置文件（失败返回 nil）
func readRoleMenuFile() []roleMenuNode {
	b, err := os.ReadFile(filepath.Clean(roleMenuFile))
	if err != nil {
		return nil
	}
	var nodes []roleMenuNode
	if err := json.Unmarshal(b, &nodes); err != nil {
		return nil
	}
	return nodes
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
	p := strings.TrimSuffix(parent, "/") + "/" + strings.TrimPrefix(node.Path, "/")
	return strings.TrimPrefix(p, "/")
}

// expandRoleMenuPermissions 展开角色菜单权限：选中父节点时级联包含全部子孙 key
func expandRoleMenuPermissions(nodes []roleMenuNode, selected map[string]bool) map[string]bool {
	out := make(map[string]bool, len(selected))
	var walk func(ns []roleMenuNode, parentSelected bool)
	walk = func(ns []roleMenuNode, parentSelected bool) {
		for _, n := range ns {
			sel := parentSelected || selected[n.Key]
			if sel {
				out[n.Key] = true
			}
			walk(n.Children, sel)
		}
	}
	walk(nodes, false)
	return out
}

// filterRoleMenu 按角色菜单权限过滤菜单树：保留允许节点及其父链
func filterRoleMenu(nodes []roleMenuNode, allowed map[string]bool) []roleMenuNode {
	out := make([]roleMenuNode, 0, len(nodes))
	for _, n := range nodes {
		children := filterRoleMenu(n.Children, allowed)
		if allowRoleMenuNode(allowed, n.Key) || len(children) > 0 {
			n.Children = children
			out = append(out, n)
		}
	}
	return out
}
