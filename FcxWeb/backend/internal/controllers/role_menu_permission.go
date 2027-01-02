// Package controllers —— FcxWeb 逆向还原（RoleMenuPermission.go）。
// 角色-菜单-权限辅助：菜单目录读取、角色菜单过滤与权限展开。
package controllers

import (
	"encoding/json"
	"os"
	"path/filepath"
	"strings"

	"fcxweb/backend/internal/models"
)

// roleMenuNode 菜单树节点（conf/MenuConfig.json 与角色 menu_permission 通用结构）
type roleMenuNode struct {
	Router    string         `json:"router,omitempty"`
	Key       string         `json:"key"`
	Name      string         `json:"name"`
	Path      string         `json:"path"`
	Invisible bool           `json:"invisible,omitempty"`
	Children  []roleMenuNode `json:"children"`
}

// loginMenuCatalog renders the menu tree in the demo login response shape:
// {router, invisible?, children?} with no empty children arrays.
func loginMenuCatalog(nodes []roleMenuNode) []map[string]interface{} {
	out := make([]map[string]interface{}, 0, len(nodes))
	for _, n := range nodes {
		item := map[string]interface{}{"router": n.Router}
		if n.Invisible {
			item["invisible"] = true
		}
		if len(n.Children) > 0 {
			item["children"] = loginMenuCatalog(n.Children)
		}
		out = append(out, item)
	}
	return out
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

// allowRoleMenuNode 判断节点 key 是否被允许集合放行（空集合表示全部允许）。
// 兼容菜单配置中的叶子名（如 Application）与角色权限的菜单完整路由路径（如 /Application）。
func allowRoleMenuNode(allowed map[string]bool, lookupKey string) bool {
	if len(allowed) == 0 {
		return true
	}
	if allowed["*"] {
		return true
	}
	normLookup := strings.ToLower(strings.Trim(strings.TrimSpace(lookupKey), "/"))
	for key := range allowed {
		normKey := strings.ToLower(strings.Trim(strings.TrimSpace(key), "/"))
		if normKey == "" {
			continue
		}
		if normKey == normLookup {
			return true
		}
		if strings.HasSuffix(normKey, "/"+normLookup) || strings.HasSuffix(normLookup, "/"+normKey) {
			return true
		}
	}
	return false
}

// buildRoleAuthData 由角色记录构建前端鉴权数据：菜单权限 + 功能权限 + 设备权限
func buildRoleAuthData(role *models.RolesList) map[string]interface{} {
	authData := map[string]interface{}{
		"role_name":         "",
		"menu_permission":   []string{},
		"permission":        []string{},
		"device_permission": []string{},
	}
	if role == nil {
		return authData
	}
	authData["role_name"] = role.RoleName
	authData["menu_permission"] = maintenanceJSONList(role.MenuPermission)
	authData["permission"] = maintenanceJSONList(role.Permission)
	authData["device_permission"] = maintenanceJSONList(role.DevicePermission)
	return authData
}

// buildRoleMenuPath 计算菜单节点的完整路径（父路径 + 自身 path）
func buildRoleMenuPath(parent string, node roleMenuNode) string {
	pathValue := strings.TrimSuffix(parent, "/") + "/" + strings.TrimPrefix(node.Path, "/")
	return strings.TrimPrefix(pathValue, "/")
}

// expandRoleMenuPermissions 展开角色菜单权限：选中父节点时级联包含全部子孙 key
func expandRoleMenuPermissions(nodes []roleMenuNode, selected map[string]bool) map[string]bool {
	out := make(map[string]bool, len(selected))
	var walk func(ns []roleMenuNode, parentSelected bool)
	walk = func(ns []roleMenuNode, parentSelected bool) {
		for _, permissionsValue := range ns {
			sel := parentSelected || selected[permissionsValue.Key]
			if sel {
				out[permissionsValue.Key] = true
			}
			walk(permissionsValue.Children, sel)
		}
	}
	walk(nodes, false)
	return out
}

// filterRoleMenu 按角色菜单权限过滤菜单树：保留允许节点及其父链
func filterRoleMenu(nodes []roleMenuNode, allowed map[string]bool) []roleMenuNode {
	out := make([]roleMenuNode, 0, len(nodes))
	for _, menuValue := range nodes {
		children := filterRoleMenu(menuValue.Children, allowed)
		if allowRoleMenuNode(allowed, menuValue.Key) || len(children) > 0 {
			menuValue.Children = children
			out = append(out, menuValue)
		}
	}
	return out
}
