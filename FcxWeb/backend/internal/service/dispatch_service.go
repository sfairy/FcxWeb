// Package service —— FcxWeb 业务编排层。
//
// Task 5 分层：把控制器里的纯业务逻辑（值归一化、参数查找、树组装）从 controllers
// 包下沉到本包。分发链与 HTTP 响应仍留在 controllers（见 SubTask 5.4 风险闸门）。
package service

import (
	_ "embed"
	"fmt"
	"strconv"
	"strings"
)

// Int64 把常见入参形式归一化为 int64（解析失败返回 0）
func Int64(rawFieldValue interface{}) int64 {
	switch typedValue := rawFieldValue.(type) {
	case int:
		return int64(typedValue)
	case int64:
		return typedValue
	case float64:
		return int64(typedValue)
	case string:
		number, _ := strconv.ParseInt(strings.TrimSpace(typedValue), 10, 64)
		return number
	}
	return 0
}

// Bool 把常见入参形式归一化为 bool（"1"/"true"/"yes" 视为真）
func Bool(rawFieldValue interface{}) bool {
	switch typedValue := rawFieldValue.(type) {
	case bool:
		return typedValue
	case string:
		return typedValue == "1" || strings.EqualFold(typedValue, "true") || strings.EqualFold(typedValue, "yes")
	case float64:
		return typedValue != 0
	}
	return false
}

// LookupParam 在参数映射中按键查找，回退到大小写不敏感匹配
func LookupParam(mapping map[string]interface{}, lookupKey string) (interface{}, bool) {
	if paramItem, ok := mapping[lookupKey]; ok {
		return paramItem, true
	}
	lk := strings.ToLower(lookupKey)
	for paramKey, paramValue := range mapping {
		if strings.ToLower(paramKey) == lk {
			return paramValue, true
		}
	}
	return nil, false
}

// SanitizeUser 去掉用户记录中的口令字段
func SanitizeUser(databaseRow map[string]interface{}) map[string]interface{} {
	for key := range databaseRow {
		lower := strings.ToLower(key)
		switch lower {
		case "password", "token_hash", "access_token", "device_cert_fingerprint", "device_cert_serial", "device_cert_expires_at", "secret", "auth_secret_key":
			delete(databaseRow, key)
		}
	}
	return databaseRow
}

// BuildMonitorTree 把扁平行按 parent_uuid 组装为树（根节点 parent 为空或不在集合内）
func BuildMonitorTree(queryRows []map[string]interface{}) []map[string]interface{} {
	byParent := map[string][]map[string]interface{}{}
	ids := map[string]bool{}
	for _, treeRow := range queryRows {
		treeID := ""
		for _, textContent := range []string{"uuid", "id"} {
			if treeItem, ok := treeRow[textContent]; ok && treeItem != nil {
				treeID = fmt.Sprint(treeItem)
				break
			}
		}
		treeRow["_id"] = treeID
		ids[treeID] = true
	}
	for _, currentTreeRow := range queryRows {
		parent := ""
		for _, observedTextValue := range []string{"parent_uuid", "parent_id", "puid", "zone_uuid"} {
			if currentTreeItem, ok := currentTreeRow[observedTextValue]; ok && currentTreeItem != nil {
				parent = fmt.Sprint(currentTreeItem)
			}
		}
		if parent == "" || !ids[parent] {
			parent = ""
		}
		byParent[parent] = append(byParent[parent], currentTreeRow)
	}
	var attach func(nodes []map[string]interface{}) []map[string]interface{}
	attach = func(nodes []map[string]interface{}) []map[string]interface{} {
		for _, treeValue := range nodes {
			currentTreeID := fmt.Sprint(treeValue["_id"])
			children := attach(byParent[currentTreeID])
			if len(children) > 0 {
				treeValue["children"] = children
			} else {
				treeValue["children"] = []map[string]interface{}{}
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

//go:embed flow_components_catalog.json
var flowComponentsCatalog []byte

// FlowComponentsCatalog returns the full flow component catalog aligned with the demo baseline.
func FlowComponentsCatalog() []byte {
	return flowComponentsCatalog
}
