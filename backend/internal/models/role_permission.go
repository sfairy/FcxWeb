// Package models —— ISMServer 逆向还原（角色 / 权限）。
// 依据: legacy/analysis/symbols.json（pclntab 确证 models.FindUserPermission、FindUserMenuPermission、
// FindUserDevicePermissionList、ParseRoleOperationPermission、ParseRoleDevicePermission、
// UpdateSystemRoleAllPermission、UpdateSystemRoleDevicePermission、FlattenOperationPermission、
// splitOperationPermission、normalizedIdentifierSet、ensureRolePermissionColumnSize），
// legacy/analysis/schema.sql（roles_list.permission / menu_permission / device_permission 为 text），
// routers/ApiPermission.go 中 rolePermission = map[string][]string（controller → 操作数组，"*" 为通配）。
package models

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

// isDuplicateColumnError 判断 ALTER TABLE 报错是否为「列已存在」（并发/重启后重复执行）

// splitOperationPermission 拆分操作列表：兼容 JSON 数组（["add","edit"]）与
// 逗号/分号/竖线分隔字符串两种前端提交形式，逐项去空白、丢弃空项。

// FlattenOperationPermission 将角色的操作权限（controller → 操作数组）拍平为
// 稳定的 "controller:operation" 集合，"*" 展开为 "controller:*"；结果去重并按字典序排序，
// 便于前端做集合比对与后端做变更审计。

// normalizedIdentifierSet 归一化标识符集合：去空白、转小写、丢弃空项与重复项，
// 用于权限标识（菜单 uuid / 设备 uuid）的比对，屏蔽大小写与分隔符差异。

// ParseRoleOperationPermission 解析 roles_list.permission：
// JSON 对象 {controller: [操作...]}（routers.api_permission.loadRolePermission 的约定）；
// 兼容「逗号分隔操作串」的旧格式（视为通配全部控制器下的操作）。

// 旧格式：整串视为操作列表，挂在 "*" 控制器下（由 hasAPIOperationPermission 兜底）

// roleDevicePermission 设备维度权限：设备/分组 uuid 白名单与可选的按设备类型放行集合
type roleDevicePermission struct {
	DeviceIds  map[string]bool // 归一化后的设备 uuid
	DeviceType map[string]bool // 归一化后的设备类型
	All        bool            // 是否放行全部设备
	MenuIds    map[string]bool // 归一化后的菜单 uuid
}

// parseRoleDevicePermissionJSON 解析 device_permission / menu_permission 的 JSON 对象形态。
// 写法：{"device_ids":[...],"device_types":[...],"all":true}。

// stringSliceOfMap 由归一化集合还原切片（仅为复用 normalizedIdentifierSet 的输入形态）

// ParseRoleDevicePermission 解析 roles_list.device_permission，返回设备维度权限集合。
// 兼容三种存储：JSON 对象、逗号/竖线分隔的 uuid 串、单个 "*"（放行全部设备）。

// ParseRoleMenuPermission 解析 roles_list.menu_permission（菜单维度权限），
// 复用设备维度解析逻辑（菜单以 uuid 或路径为标识，语义一致）。

// FindUserPermission 查询用户所属角色的全部权限：
// user.role → roles_list.role_name，返回操作权限 map、设备权限与菜单权限。

// FindUserByUuid 按 uuid 查询用户（user 表）

// FindRoleByRoleName 按角色名查询角色（roles_list.role_name = user.role）

// FindUserMenuPermission 查询用户的菜单权限（roles_list.menu_permission 解析结果）

// FindUserDevicePermissionList 查询用户可见的设备 uuid 列表。
// 角色放行全部设备时返回项目内全部设备；否则返回设备白名单与白名单内属于本项目的设备。

// UpdateSystemRoleAllPermission 更新角色的操作权限（整体覆盖 permission 列）。
// 入参可为 map 或已序列化的 JSON 字符串；写入前先做列宽保护。

// 归一化：能解析则重新序列化，保证格式统一为 {controller:[操作...]}

// UpdateSystemRoleDevicePermission 更新角色的设备维度权限与菜单权限（任一为 nil 时不改动该列）

// marshalPermissionField 将权限入参（字符串或结构体/切片）序列化为落库文本
