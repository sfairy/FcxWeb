// Package models —— ISMServer 逆向还原（角色 / 权限）。
// 依据: analysis/symbols.json（pclntab 确证 models.FindUserPermission、FindUserMenuPermission、
// FindUserDevicePermissionList、ParseRoleOperationPermission、ParseRoleDevicePermission、
// UpdateSystemRoleAllPermission、UpdateSystemRoleDevicePermission、FlattenOperationPermission、
// splitOperationPermission、normalizedIdentifierSet、ensureRolePermissionColumnSize），
// analysis/schema.sql（roles_list.permission / menu_permission / device_permission 为 text），
// routers/api_permission.go 中 rolePermission = map[string][]string（controller → 操作数组，"*" 为通配）。
package models

import (
	"encoding/json"
	"errors"
	"fmt"
	"sort"
	"strings"

	"gorm.io/gorm"
)

// rolePermissionWildcard 操作通配符：命中即视为拥有该控制器下的全部操作
const rolePermissionWildcard = "*"

// rolePermissionMaxColumnSize 权限列长度上限（SQLite text 无硬限，
// 此处按二进制中的截断保护值限制，超限即拒绝写入，避免越权截断导致权限丢失）
const rolePermissionMaxColumnSize = 1 << 20

// rolePermissionColumnSizes 权限相关列：schema.sql 中 roles_list 的
// description varchar(500) 与三个 text 权限列，按 SQLite 声明宽度补齐
var rolePermissionColumnSizes = []struct {
	name string
	ddl  string
}{
	{"description", "VARCHAR(500)"},
	{"permission", "TEXT"},
	{"menu_permission", "TEXT"},
	{"device_permission", "TEXT"},
}

// ensureRolePermissionColumnSize 幂等补齐 roles_list 的权限列与描述列长度。
// 老库缺列/列宽不足时（如 description 原为 varchar(250)）用 ALTER TABLE 修正；
// 重复调用不报错（列已存在时忽略 duplicate column）。
func ensureRolePermissionColumnSize() error {
	db := ensureDB()
	for _, value := range rolePermissionColumnSizes {
		var count int64
		if err := db.Raw("SELECT COUNT(*) FROM pragma_table_info('roles_list') WHERE name = ?", value.name).Scan(&count).Error; err != nil {
			return err
		}
		if count > 0 {
			continue
		}
		if err := db.Exec("ALTER TABLE roles_list ADD COLUMN " + value.name + " " + value.ddl).Error; err != nil {
			if isDuplicateColumnError(err) {
				continue
			}
			return err
		}
	}
	return nil
}

// isDuplicateColumnError 判断 ALTER TABLE 报错是否为「列已存在」（并发/重启后重复执行）
func isDuplicateColumnError(err error) bool {
	if err == nil {
		return false
	}
	return strings.Contains(strings.ToLower(err.Error()), "duplicate column")
}

// splitOperationPermission 拆分操作列表：兼容 JSON 数组（["add","edit"]）与
// 逗号/分号/竖线分隔字符串两种前端提交形式，逐项去空白、丢弃空项。
func splitOperationPermission(raw string) []string {
	raw = strings.TrimSpace(raw)
	if raw == "" {
		return nil
	}
	var list []string
	if strings.HasPrefix(raw, "[") {
		if err := json.Unmarshal([]byte(raw), &list); err != nil {
			list = nil
		}
	}
	if list == nil {
		list = strings.FieldsFunc(raw, func(data rune) bool {
			return data == ',' || data == ';' || data == '|' || data == '\n' || data == '\t'
		})
	}
	out := make([]string, 0, len(list))
	for _, op := range list {
		op = strings.TrimSpace(op)
		if op != "" {
			out = append(out, op)
		}
	}
	return out
}

// FlattenOperationPermission 将角色的操作权限（controller → 操作数组）拍平为
// 稳定的 "controller:operation" 集合，"*" 展开为 "controller:*"；结果去重并按字典序排序，
// 便于前端做集合比对与后端做变更审计。
func FlattenOperationPermission(perm map[string][]string) []string {
	seen := make(map[string]bool)
	out := make([]string, 0, len(perm))
	for controller, ops := range perm {
		controller = strings.TrimSpace(controller)
		if controller == "" {
			continue
		}
		ops = splitOperationPermission(strings.Join(ops, ","))
		if len(ops) == 0 {
			continue
		}
		for _, op := range ops {
			key := controller + ":" + op
			if seen[key] {
				continue
			}
			seen[key] = true
			out = append(out, key)
		}
	}
	sort.Strings(out)
	return out
}

// normalizedIdentifierSet 归一化标识符集合：去空白、转小写、丢弃空项与重复项，
// 用于权限标识（菜单 uuid / 设备 uuid）的比对，屏蔽大小写与分隔符差异。
func normalizedIdentifierSet(list []string) map[string]bool {
	set := make(map[string]bool, len(list))
	for _, value := range list {
		value = protoAliasToken(value)
		if value == "" {
			continue
		}
		set[value] = true
	}
	return set
}

// ParseRoleOperationPermission 解析 roles_list.permission：
// JSON 对象 {controller: [操作...]}（routers.api_permission.loadRolePermission 的约定）；
// 兼容「逗号分隔操作串」的旧格式（视为通配全部控制器下的操作）。
func ParseRoleOperationPermission(permission string) (map[string][]string, error) {
	permission = strings.TrimSpace(permission)
	if permission == "" {
		return map[string][]string{}, nil
	}
	if len(permission) > rolePermissionMaxColumnSize {
		return nil, fmt.Errorf("角色操作权限超长：%d 字节", len(permission))
	}
	if strings.HasPrefix(permission, "{") {
		var mapping map[string][]string
		if err := json.Unmarshal([]byte(permission), &mapping); err != nil {
			return nil, err
		}
		if mapping == nil {
			mapping = map[string][]string{}
		}
		return mapping, nil
	}
	// 旧格式：整串视为操作列表，挂在 "*" 控制器下（由 hasAPIOperationPermission 兜底）
	ops := splitOperationPermission(permission)
	if len(ops) == 0 {
		return map[string][]string{}, nil
	}
	return map[string][]string{rolePermissionWildcard: ops}, nil
}

// roleDevicePermission 设备维度权限：设备/分组 uuid 白名单与可选的按设备类型放行集合
type roleDevicePermission struct {
	DeviceIds  map[string]bool // 归一化后的设备 uuid
	DeviceType map[string]bool // 归一化后的设备类型
	All        bool            // 是否放行全部设备
	MenuIds    map[string]bool // 归一化后的菜单 uuid
}

// parseRoleDevicePermissionJSON 解析 device_permission / menu_permission 的 JSON 对象形态。
// 写法：{"device_ids":[...],"device_types":[...],"all":true}。
func parseRoleDevicePermissionJSON(raw string) (roleDevicePermission, error) {
	var roleDevicePermission2 roleDevicePermission
	if err := json.Unmarshal([]byte(raw), &roleDevicePermission2); err != nil {
		return roleDevicePermission{}, err
	}
	roleDevicePermission2.DeviceIds = normalizedIdentifierSet(stringSliceOfMap(roleDevicePermission2.DeviceIds))
	roleDevicePermission2.DeviceType = normalizedIdentifierSet(stringSliceOfMap(roleDevicePermission2.DeviceType))
	return roleDevicePermission2, nil
}

// stringSliceOfMap 由归一化集合还原切片（仅为复用 normalizedIdentifierSet 的输入形态）
func stringSliceOfMap(set map[string]bool) []string {
	out := make([]string, 0, len(set))
	for key := range set {
		out = append(out, key)
	}
	return out
}

// ParseRoleDevicePermission 解析 roles_list.device_permission，返回设备维度权限集合。
// 兼容三种存储：JSON 对象、逗号/竖线分隔的 uuid 串、单个 "*"（放行全部设备）。
func ParseRoleDevicePermission(raw string) (roleDevicePermission, error) {
	var roleDevicePermission2 roleDevicePermission
	raw = strings.TrimSpace(raw)
	if raw == "" {
		return roleDevicePermission2, nil
	}
	if strings.HasPrefix(raw, "{") || strings.HasPrefix(raw, "[") {
		if strings.HasPrefix(raw, "{") {
			return parseRoleDevicePermissionJSON(raw)
		}
		var list []string
		if err := json.Unmarshal([]byte(raw), &list); err != nil {
			return roleDevicePermission2, err
		}
		roleDevicePermission2.DeviceIds = normalizedIdentifierSet(list)
		return roleDevicePermission2, nil
	}
	if raw == rolePermissionWildcard {
		roleDevicePermission2.All = true
		return roleDevicePermission2, nil
	}
	roleDevicePermission2.DeviceIds = normalizedIdentifierSet(splitOperationPermission(raw))
	return roleDevicePermission2, nil
}

// ParseRoleMenuPermission 解析 roles_list.menu_permission（菜单维度权限），
// 复用设备维度解析逻辑（菜单以 uuid 或路径为标识，语义一致）。
func ParseRoleMenuPermission(raw string) (roleDevicePermission, error) {
	value, err := ParseRoleDevicePermission(raw)
	if err != nil {
		return value, err
	}
	value.MenuIds = value.DeviceIds
	value.DeviceIds = nil
	return value, nil
}

// FindUserPermission 查询用户所属角色的全部权限：
// user.role → roles_list.role_name，返回操作权限 map、设备权限与菜单权限。
func FindUserPermission(uuid string) (map[string][]string, roleDevicePermission, roleDevicePermission, error) {
	value, err := FindUserByUuid(uuid)
	if err != nil {
		return nil, roleDevicePermission{}, roleDevicePermission{}, err
	}
	value2, err := FindRoleByRoleName(value.Role)
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return map[string][]string{}, roleDevicePermission{}, roleDevicePermission{}, nil
		}
		return nil, roleDevicePermission{}, roleDevicePermission{}, err
	}
	perm, err := ParseRoleOperationPermission(value2.Permission)
	if err != nil {
		return nil, roleDevicePermission{}, roleDevicePermission{}, err
	}
	dev, err := ParseRoleDevicePermission(value2.DevicePermission)
	if err != nil {
		return nil, roleDevicePermission{}, roleDevicePermission{}, err
	}
	menu, err := ParseRoleMenuPermission(value2.MenuPermission)
	if err != nil {
		return nil, roleDevicePermission{}, roleDevicePermission{}, err
	}
	return perm, dev, menu, nil
}

// FindUserByUuid 按 uuid 查询用户（user 表）
func FindUserByUuid(uuid string) (*User, error) {
	var user User
	err := ensureDB().Where("uuid = ?", uuid).First(&user).Error
	return &user, err
}

// FindRoleByRoleName 按角色名查询角色（roles_list.role_name = user.role）
func FindRoleByRoleName(roleName string) (*RolesList, error) {
	var rolesList RolesList
	err := ensureDB().Where("role_name = ?", roleName).First(&rolesList).Error
	return &rolesList, err
}

// FindUserMenuPermission 查询用户的菜单权限（roles_list.menu_permission 解析结果）
func FindUserMenuPermission(uuid string) (roleDevicePermission, error) {
	_, _, menu, err := FindUserPermission(uuid)
	return menu, err
}

// FindUserDevicePermissionList 查询用户可见的设备 uuid 列表。
// 角色放行全部设备时返回项目内全部设备；否则返回设备白名单与白名单内属于本项目的设备。
func FindUserDevicePermissionList(uuid, projectUuid string) ([]string, error) {
	value, err := FindUserByUuid(uuid)
	if err != nil {
		return nil, err
	}
	value2, err := FindRoleByRoleName(value.Role)
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, nil
		}
		return nil, err
	}
	perm, err := ParseRoleDevicePermission(value2.DevicePermission)
	if err != nil {
		return nil, err
	}
	if perm.All {
		var all []string
		err := ensureDB().Model(&DevicesModel{}).
			Where("project_uuid = ?", projectUuid).
			Pluck("uuid", &all).Error
		return all, err
	}
	if len(perm.DeviceIds) == 0 {
		return nil, nil
	}
	ids := make([]string, 0, len(perm.DeviceIds))
	for id := range perm.DeviceIds {
		ids = append(ids, id)
	}
	sort.Strings(ids)
	return ids, nil
}

// UpdateSystemRoleAllPermission 更新角色的操作权限（整体覆盖 permission 列）。
// 入参可为 map 或已序列化的 JSON 字符串；写入前先做列宽保护。
func UpdateSystemRoleAllPermission(roleId string, permission interface{}) error {
	var raw string
	switch value := permission.(type) {
	case nil:
		raw = "{}"
	case string:
		raw = value
	default:
		payload, err := json.Marshal(value)
		if err != nil {
			return err
		}
		raw = string(payload)
	}
	// 归一化：能解析则重新序列化，保证格式统一为 {controller:[操作...]}
	if _, err := ParseRoleOperationPermission(raw); err != nil {
		return err
	}
	if err := ensureRolePermissionColumnSize(); err != nil {
		return err
	}
	if len(raw) > rolePermissionMaxColumnSize {
		return fmt.Errorf("角色操作权限超长：%d 字节", len(raw))
	}
	return ensureDB().Model(&RolesList{}).Where("role_id = ?", roleId).
		Update("permission", raw).Error
}

// UpdateSystemRoleDevicePermission 更新角色的设备维度权限与菜单权限（任一为 nil 时不改动该列）
func UpdateSystemRoleDevicePermission(roleId string, devicePermission, menuPermission interface{}) error {
	updates := map[string]interface{}{}
	if devicePermission != nil {
		raw, err := marshalPermissionField(devicePermission)
		if err != nil {
			return err
		}
		updates["device_permission"] = raw
	}
	if menuPermission != nil {
		raw, err := marshalPermissionField(menuPermission)
		if err != nil {
			return err
		}
		updates["menu_permission"] = raw
	}
	if len(updates) == 0 {
		return nil
	}
	if err := ensureRolePermissionColumnSize(); err != nil {
		return err
	}
	return ensureDB().Model(&RolesList{}).Where("role_id = ?", roleId).Updates(updates).Error
}

// marshalPermissionField 将权限入参（字符串或结构体/切片）序列化为落库文本
func marshalPermissionField(value interface{}) (string, error) {
	if text, ok := value.(string); ok {
		return text, nil
	}
	payload, err := json.Marshal(value)
	if err != nil {
		return "", err
	}
	return string(payload), nil
}
