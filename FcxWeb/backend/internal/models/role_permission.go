// Package models —— FcxWeb 逆向还原（角色 / 权限）。
// 依据: legacy/analysis/symbols.json（pclntab 确证 models.FindUserPermission、FindUserMenuPermission、
// FindUserDevicePermissionList、ParseRoleOperationPermission、ParseRoleDevicePermission、
// UpdateSystemRoleAllPermission、UpdateSystemRoleDevicePermission、FlattenOperationPermission、
// splitOperationPermission、normalizedIdentifierSet、ensureRolePermissionColumnSize），
// legacy/analysis/schema.sql（roles_list.permission / menu_permission / device_permission 为 text），
// routers/ApiPermission.go 中 rolePermission = map[string][]string（菜单路由路径/通配 "*" → 操作数组）。
package models

import (
	"encoding/json"
	"errors"
	"sort"
	"strings"

	"gorm.io/gorm"
)

// rolePermissionWildcard 操作通配符：命中即视为拥有全部菜单/控制器下的操作
const rolePermissionWildcard = "*"

// rolePermissionMaxColumnSize 权限列长度上限（SQLite text 无硬限，
// 此处按二进制中的截断保护值限制，超限即拒绝写入，避免越权截断导致权限丢失）
const rolePermissionMaxColumnSize = 1 << 20

// 原版操作词表：仅允许 view/add/edit/delete，/DataRecipe 额外支持 execute/approve。
var roleOperationVocab = map[string]bool{
	"view": true, "add": true, "edit": true, "delete": true, "execute": true, "approve": true,
}

// normalizeRoleOperation 将操作别名归一到原版词表；未知操作返回空串。
func normalizeRoleOperation(op string) string {
	op = strings.ToLower(strings.TrimSpace(strings.Trim(op, `"'[] `)))
	switch op {
	case "list", "get", "query", "read", "select", "view":
		return "view"
	case "create", "insert", "add":
		return "add"
	case "update", "modify", "save", "set", "edit":
		return "edit"
	case "del", "remove", "delete":
		return "delete"
	case "execute":
		return "execute"
	case "approve":
		return "approve"
	default:
		if roleOperationVocab[op] {
			return op
		}
		return ""
	}
}

// normalizeRoleKey 归一权限键：保留菜单路由路径大小写语义（去空白、去尾部斜杠），
// "*" 保持为通配符；空键返回空串。
func normalizeRoleKey(key string) string {
	key = strings.TrimSpace(key)
	if key == "" {
		return ""
	}
	if key == "*" {
		return "*"
	}
	key = strings.ReplaceAll(key, `\/`, `/`)
	for strings.Contains(key, "//") {
		key = strings.ReplaceAll(key, "//", "/")
	}
	if strings.HasPrefix(key, "/") {
		key = strings.TrimRight(key, "/")
		if key == "" {
			key = "/"
		}
	}
	return key
}

// splitOperationPermission 拆分操作列表：兼容 JSON 数组（["add","edit"]）与
// 逗号/分号/竖线分隔字符串两种前端提交形式，逐项去空白、丢弃空项。
func splitOperationPermission(raw string) []string {
	raw = strings.TrimSpace(raw)
	if raw == "" {
		return nil
	}
	if strings.HasPrefix(raw, "[") {
		var arr []interface{}
		if json.Unmarshal([]byte(raw), &arr) == nil {
			out := make([]string, 0, len(arr))
			for _, item := range arr {
				if s, ok := item.(string); ok && strings.TrimSpace(s) != "" {
					out = append(out, strings.TrimSpace(s))
				}
			}
			return out
		}
	}
	replacer := strings.NewReplacer(";", ",", "|", ",", "\n", ",")
	parts := strings.Split(replacer.Replace(raw), ",")
	out := make([]string, 0, len(parts))
	for _, part := range parts {
		if trimmed := strings.TrimSpace(part); trimmed != "" {
			out = append(out, trimmed)
		}
	}
	return out
}

// FlattenOperationPermission 将角色的操作权限（菜单路径 → 操作数组）拍平为
// 稳定的 "menuPath:operation" 集合，"*" 保持为 "*:operation"；结果去重并按字典序排序，
// 便于前端做集合比对与后端做变更审计。
func FlattenOperationPermission(perm map[string][]string) []string {
	seen := map[string]bool{}
	out := []string{}
	for key, ops := range perm {
		normKey := normalizeRoleKey(key)
		if normKey == "" {
			continue
		}
		for _, op := range normalizeRoleOperations(ops) {
			entry := normKey + ":" + op
			if !seen[entry] {
				seen[entry] = true
				out = append(out, entry)
			}
		}
	}
	sort.Strings(out)
	return out
}

// NormalizeRoleOperations 导出给路由层复用：归一操作词表并去重。
func NormalizeRoleOperations(ops []string) []string {
	return normalizeRoleOperations(ops)
}

// NormalizeRoleKey 导出给路由层复用：归一权限键（菜单路径/通配）。
func NormalizeRoleKey(key string) string {
	return normalizeRoleKey(key)
}

// normalizeRoleOperations 归一操作数组并去重（保持稳定顺序）。
func normalizeRoleOperations(ops []string) []string {
	seen := map[string]bool{}
	out := make([]string, 0, len(ops))
	for _, raw := range ops {
		op := normalizeRoleOperation(raw)
		if op == "" || seen[op] {
			continue
		}
		seen[op] = true
		out = append(out, op)
	}
	return out
}

// normalizedIdentifierSet 归一化标识符集合：去空白、转小写、丢弃空项与重复项，
// 用于权限标识（菜单 uuid / 设备 uuid）的比对，屏蔽大小写与分隔符差异。
func normalizedIdentifierSet(values []string) map[string]bool {
	out := map[string]bool{}
	for _, raw := range values {
		for _, part := range strings.FieldsFunc(raw, func(r rune) bool {
			return r == ',' || r == ';' || r == '|' || r == '\n'
		}) {
			id := strings.ToLower(strings.TrimSpace(part))
			if id != "" {
				out[id] = true
			}
		}
	}
	return out
}

// ParseRoleOperationPermission 解析 roles_list.permission：
//   - JSON 对象 {menuPath: [操作...]}（含 "*" 通配键，如 {"*":["add","edit","delete","view"]}）；
//   - 兼容「逗号分隔操作串」的旧格式（如 add,edit,delete,view 视为 {"*":[...]}）。
func ParseRoleOperationPermission(raw string) map[string][]string {
	out := map[string][]string{}
	raw = strings.TrimSpace(raw)
	if raw == "" {
		return out
	}
	if strings.HasPrefix(raw, "{") {
		var doc map[string]interface{}
		if json.Unmarshal([]byte(raw), &doc) == nil {
			for key, val := range doc {
				normKey := normalizeRoleKey(key)
				if normKey == "" {
					continue
				}
				var ops []string
				switch t := val.(type) {
				case []interface{}:
					for _, item := range t {
						if s, ok := item.(string); ok {
							ops = append(ops, s)
						}
					}
				case string:
					ops = splitOperationPermission(t)
				case nil:
				default:
					ops = splitOperationPermission(jsonStringOf(t))
				}
				normalized := normalizeRoleOperations(ops)
				if len(normalized) == 0 {
					continue
				}
				out[normKey] = mergeRoleOperations(out[normKey], normalized)
			}
			return out
		}
		return out
	}
	// 旧格式：整串视为操作列表，挂在 "*" 通配键下。
	ops := normalizeRoleOperations(splitOperationPermission(raw))
	if len(ops) > 0 {
		out[rolePermissionWildcard] = ops
	}
	return out
}

func jsonStringOf(v interface{}) string {
	raw, err := json.Marshal(v)
	if err != nil {
		return ""
	}
	return string(raw)
}

func mergeRoleOperations(existing, incoming []string) []string {
	seen := map[string]bool{}
	out := make([]string, 0, len(existing)+len(incoming))
	for _, op := range append(append([]string{}, existing...), incoming...) {
		if op == "" || seen[op] {
			continue
		}
		seen[op] = true
		out = append(out, op)
	}
	return out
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
func parseRoleDevicePermissionJSON(raw map[string]interface{}) roleDevicePermission {
	perm := roleDevicePermission{
		DeviceIds:  map[string]bool{},
		DeviceType: map[string]bool{},
		MenuIds:    map[string]bool{},
	}
	readList := func(v interface{}) []string {
		out := []string{}
		switch t := v.(type) {
		case []interface{}:
			for _, item := range t {
				if s, ok := item.(string); ok {
					out = append(out, s)
				}
			}
		case string:
			out = append(out, splitOperationPermission(t)...)
		}
		return out
	}
	for key, val := range raw {
		switch strings.ToLower(strings.TrimSpace(key)) {
		case "all":
			switch t := val.(type) {
			case bool:
				perm.All = t
			case string:
				perm.All = strings.EqualFold(strings.TrimSpace(t), "true") || t == "1"
			case float64:
				perm.All = t != 0
			}
		case "device_ids", "devices", "deviceids":
			for id := range normalizedIdentifierSet(readList(val)) {
				perm.DeviceIds[id] = true
			}
		case "device_types", "devicetypes":
			for id := range normalizedIdentifierSet(readList(val)) {
				perm.DeviceType[id] = true
			}
		case "menu_ids", "menus", "menuids":
			for id := range normalizedIdentifierSet(readList(val)) {
				perm.MenuIds[id] = true
			}
		}
	}
	return perm
}

// stringSliceOfMap 由归一化集合还原切片（仅为复用 normalizedIdentifierSet 的输入形态）
func stringSliceOfMap(set map[string]bool) []string {
	out := make([]string, 0, len(set))
	for k := range set {
		out = append(out, k)
	}
	sort.Strings(out)
	return out
}

// ParseRoleDevicePermission 解析 roles_list.device_permission，返回设备维度权限集合。
// 兼容三种存储：JSON 对象、逗号/竖线分隔的 uuid 串、单个 "*"（放行全部设备）。
func ParseRoleDevicePermission(raw string) roleDevicePermission {
	perm := roleDevicePermission{
		DeviceIds:  map[string]bool{},
		DeviceType: map[string]bool{},
		MenuIds:    map[string]bool{},
	}
	raw = strings.TrimSpace(raw)
	if raw == "" {
		return perm
	}
	if raw == "*" {
		perm.All = true
		return perm
	}
	if strings.HasPrefix(raw, "{") {
		var doc map[string]interface{}
		if json.Unmarshal([]byte(raw), &doc) == nil {
			return parseRoleDevicePermissionJSON(doc)
		}
		return perm
	}
	var list []string
	if strings.HasPrefix(raw, "[") {
		if json.Unmarshal([]byte(raw), &list) != nil {
			return perm
		}
	} else {
		list = splitOperationPermission(raw)
	}
	for id := range normalizedIdentifierSet(list) {
		if id == "*" {
			perm.All = true
			continue
		}
		perm.DeviceIds[id] = true
	}
	return perm
}

// ParseRoleMenuPermission 解析 roles_list.menu_permission（菜单维度权限），
// 兼容 JSON 数组、逗号/竖线分隔的路径串、JSON 对象（复用设备解析语义）与 "*"。
func ParseRoleMenuPermission(raw string) []string {
	raw = strings.TrimSpace(raw)
	if raw == "" {
		return nil
	}
	if raw == "*" {
		return []string{"*"}
	}
	if strings.HasPrefix(raw, "{") {
		perm := ParseRoleDevicePermission(raw)
		ids := stringSliceOfMap(perm.MenuIds)
		ids = append(ids, stringSliceOfMap(perm.DeviceIds)...)
		return ids
	}
	if strings.HasPrefix(raw, "[") {
		var list []string
		if json.Unmarshal([]byte(raw), &list) == nil {
			return cleanMenuList(list)
		}
		return nil
	}
	return cleanMenuList(splitOperationPermission(raw))
}

func cleanMenuList(list []string) []string {
	seen := map[string]bool{}
	out := make([]string, 0, len(list))
	for _, item := range list {
		key := normalizeRoleKey(item)
		if key == "" || seen[key] {
			continue
		}
		seen[key] = true
		out = append(out, key)
	}
	return out
}

// FindRoleByRoleName 按 role_id 或 role_name 大小写无关查询角色。
func FindRoleByRoleName(roleName string) (*RolesList, error) {
	name := strings.TrimSpace(roleName)
	if name == "" {
		return nil, gorm.ErrRecordNotFound
	}
	db := EnsureDB()
	if db == nil {
		return nil, errors.New("数据库未初始化")
	}
	var role RolesList
	res := db.Where("LOWER(role_id) = LOWER(?) OR LOWER(role_name) = LOWER(?)", name, name).Limit(1).Find(&role)
	if res.Error != nil {
		return nil, res.Error
	}
	if res.RowsAffected == 0 {
		return nil, gorm.ErrRecordNotFound
	}
	return &role, nil
}

// FindUserByUuid 按 uuid 查询用户（user 表）
func FindUserByUuid(uuid string) (*User, error) {
	uuid = strings.TrimSpace(uuid)
	if uuid == "" {
		return nil, gorm.ErrRecordNotFound
	}
	db := EnsureDB()
	if db == nil {
		return nil, errors.New("数据库未初始化")
	}
	var user User
	res := db.Where("LOWER(uuid) = LOWER(?)", uuid).Limit(1).Find(&user)
	if res.Error != nil {
		return nil, res.Error
	}
	if res.RowsAffected == 0 {
		return nil, gorm.ErrRecordNotFound
	}
	return &user, nil
}

// FindUserPermission 查询用户所属角色的全部权限：
// user.role → roles_list.role_id/role_name，返回操作权限 map、设备权限与菜单权限。
func FindUserPermission(userUUID string) (map[string][]string, roleDevicePermission, []string, error) {
	perm := map[string][]string{}
	emptyDevice := roleDevicePermission{DeviceIds: map[string]bool{}, DeviceType: map[string]bool{}, MenuIds: map[string]bool{}}
	user, err := FindUserByUuid(userUUID)
	if err != nil {
		return perm, emptyDevice, nil, err
	}
	if strings.EqualFold(strings.TrimSpace(user.Role), "admin") {
		perm[rolePermissionWildcard] = []string{"add", "edit", "delete", "view"}
		emptyDevice.All = true
		return perm, emptyDevice, []string{"*"}, nil
	}
	role, err := FindRoleByRoleName(user.Role)
	if err != nil {
		return perm, emptyDevice, nil, err
	}
	perm = ParseRoleOperationPermission(role.Permission)
	devicePerm := ParseRoleDevicePermission(role.DevicePermission)
	menuPerm := ParseRoleMenuPermission(role.MenuPermission)
	return perm, devicePerm, menuPerm, nil
}

// FindUserMenuPermission 查询用户的菜单权限（roles_list.menu_permission 解析结果）
func FindUserMenuPermission(userUUID string) []string {
	_, _, menus, err := FindUserPermission(userUUID)
	if err != nil {
		return nil
	}
	return menus
}

// FindUserDevicePermissionList 查询用户可见的设备 uuid 列表。
// 角色放行全部设备时返回空切片（调用方按全量处理）；否则返回设备白名单。
func FindUserDevicePermissionList(userUUID string) []string {
	_, devicePerm, _, err := FindUserPermission(userUUID)
	if err != nil {
		return nil
	}
	if devicePerm.All {
		return nil
	}
	return stringSliceOfMap(devicePerm.DeviceIds)
}

// UpdateSystemRoleAllPermission 更新角色的操作权限（整体覆盖 permission 列）。
// 入参可为 map 或已序列化的 JSON 字符串；写入前先做列宽保护。
func UpdateSystemRoleAllPermission(roleKey string, permission interface{}) error {
	db := EnsureDB()
	if db == nil {
		return errors.New("数据库未初始化")
	}
	role, err := FindRoleByRoleName(roleKey)
	if err != nil {
		return err
	}
	var normalized map[string][]string
	switch t := permission.(type) {
	case string:
		normalized = ParseRoleOperationPermission(t)
	case map[string][]string:
		normalized = map[string][]string{}
		for key, ops := range t {
			normKey := normalizeRoleKey(key)
			normOps := normalizeRoleOperations(ops)
			if normKey != "" && len(normOps) > 0 {
				normalized[normKey] = mergeRoleOperations(normalized[normKey], normOps)
			}
		}
	case map[string]interface{}:
		raw, _ := json.Marshal(t)
		normalized = ParseRoleOperationPermission(string(raw))
	default:
		raw, err := json.Marshal(t)
		if err != nil {
			return err
		}
		normalized = ParseRoleOperationPermission(string(raw))
	}
	if normalized == nil {
		normalized = map[string][]string{}
	}
	if len(normalized[rolePermissionWildcard]) == 0 {
		delete(normalized, rolePermissionWildcard)
	}
	serialized, err := json.Marshal(normalized)
	if err != nil {
		return err
	}
	if len(serialized) > rolePermissionMaxColumnSize {
		return errors.New("角色操作权限超过列长度上限")
	}
	return db.Model(&RolesList{}).Where("id = ?", role.ID).Update("permission", string(serialized)).Error
}

// UpdateSystemRoleDevicePermission 更新角色的设备维度权限与菜单权限（任一为 nil 时不改动该列）
func UpdateSystemRoleDevicePermission(roleKey string, devicePermission, menuPermission interface{}) error {
	db := EnsureDB()
	if db == nil {
		return errors.New("数据库未初始化")
	}
	role, err := FindRoleByRoleName(roleKey)
	if err != nil {
		return err
	}
	updates := map[string]interface{}{}
	if devicePermission != nil {
		text := marshalPermissionField(devicePermission)
		if len(text) > rolePermissionMaxColumnSize {
			return errors.New("角色设备权限超过列长度上限")
		}
		updates["device_permission"] = text
	}
	if menuPermission != nil {
		text := marshalPermissionField(menuPermission)
		if len(text) > rolePermissionMaxColumnSize {
			return errors.New("角色菜单权限超过列长度上限")
		}
		updates["menu_permission"] = text
	}
	if len(updates) == 0 {
		return nil
	}
	return db.Model(&RolesList{}).Where("id = ?", role.ID).Updates(updates).Error
}

// marshalPermissionField 将权限入参（字符串或结构体/切片）序列化为落库文本
func marshalPermissionField(value interface{}) string {
	if text, ok := value.(string); ok {
		return strings.TrimSpace(text)
	}
	raw, err := json.Marshal(value)
	if err != nil {
		return "[]"
	}
	return string(raw)
}

// ensureRolePermissionColumnSize 幂等补齐 roles_list 的权限列与描述列长度。
// 老库缺列/列宽不足时用 ALTER TABLE 修正；重复调用不报错（列已存在时忽略 duplicate column）。
func ensureRolePermissionColumnSize(db *gorm.DB) error {
	if db == nil {
		return nil
	}
	if !db.Migrator().HasTable("roles_list") {
		return nil
	}
	for _, col := range []struct {
		name string
		ddl  string
	}{
		{"description", "VARCHAR(500)"},
		{"permission", "TEXT"},
		{"menu_permission", "TEXT"},
		{"device_permission", "TEXT"},
	} {
		if !db.Migrator().HasColumn("roles_list", col.name) {
			if err := db.Exec("ALTER TABLE roles_list ADD COLUMN " + col.name + " " + col.ddl).Error; err != nil && !isDuplicateColumnError(err) {
				return err
			}
		}
	}
	return nil
}

// isDuplicateColumnError 判断 ALTER TABLE 报错是否为「列已存在」（并发/重启后重复执行）
func isDuplicateColumnError(err error) bool {
	if err == nil {
		return false
	}
	msg := strings.ToLower(err.Error())
	return strings.Contains(msg, "duplicate column") || strings.Contains(msg, "already exists")
}
