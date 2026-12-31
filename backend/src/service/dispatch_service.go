// Package service —— ISMServer 业务编排层。
//
// Task 5 分层：把控制器里的纯业务逻辑（值归一化、参数查找、树组装）从 controllers
// 包下沉到本包。分发链与 HTTP 响应仍留在 controllers（见 SubTask 5.4 风险闸门）。
package service

import (
	"fmt"
	"strconv"
	"strings"
)

// Int64 把常见入参形式归一化为 int64（解析失败返回 0）
func Int64(value interface{}) int64 {
	switch value2 := value.(type) {
	case int:
		return int64(value2)
	case int64:
		return value2
	case float64:
		return int64(value2)
	case string:
		number, _ := strconv.ParseInt(strings.TrimSpace(value2), 10, 64)
		return number
	}
	return 0
}

// Bool 把常见入参形式归一化为 bool（"1"/"true"/"yes" 视为真）
func Bool(value interface{}) bool {
	switch value2 := value.(type) {
	case bool:
		return value2
	case string:
		return value2 == "1" || strings.EqualFold(value2, "true") || strings.EqualFold(value2, "yes")
	case float64:
		return value2 != 0
	}
	return false
}

// LookupParam 在参数映射中按键查找，回退到大小写不敏感匹配
func LookupParam(mapping map[string]interface{}, key string) (interface{}, bool) {
	if item, ok := mapping[key]; ok {
		return item, true
	}
	lk := strings.ToLower(key)
	for key2, value := range mapping {
		if strings.ToLower(key2) == lk {
			return value, true
		}
	}
	return nil, false
}

// SanitizeUser 去掉用户记录中的口令字段
func SanitizeUser(row map[string]interface{}) map[string]interface{} {
	delete(row, "password")
	delete(row, "Password")
	return row
}

// BuildMonitorTree 把扁平行按 parent_uuid 组装为树（根节点 parent 为空或不在集合内）
func BuildMonitorTree(rows []map[string]interface{}) []map[string]interface{} {
	byParent := map[string][]map[string]interface{}{}
	ids := map[string]bool{}
	for _, row := range rows {
		id := ""
		for _, value := range []string{"uuid", "id"} {
			if item, ok := row[value]; ok && item != nil {
				id = fmt.Sprint(item)
				break
			}
		}
		row["_id"] = id
		ids[id] = true
	}
	for _, row := range rows {
		parent := ""
		for _, value2 := range []string{"parent_uuid", "parent_id", "puid", "zone_uuid"} {
			if item2, ok := row[value2]; ok && item2 != nil {
				parent = fmt.Sprint(item2)
			}
		}
		if parent == "" || !ids[parent] {
			parent = ""
		}
		byParent[parent] = append(byParent[parent], row)
	}
	var attach func(nodes []map[string]interface{}) []map[string]interface{}
	attach = func(nodes []map[string]interface{}) []map[string]interface{} {
		for _, value3 := range nodes {
			id := fmt.Sprint(value3["_id"])
			children := attach(byParent[id])
			if len(children) > 0 {
				value3["children"] = children
			} else {
				value3["children"] = []map[string]interface{}{}
			}
		}
		return nodes
	}
	tree := attach(byParent[""])
	if tree == nil {
		return []map[string]interface{}{}
	}
	return tree
}
