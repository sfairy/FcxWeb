// Package reporting —— ISMServer 逆向还原（Schema.go）。
package reporting

import "errors"

// errInvalidSchema 报表 schema 不合法。
var errInvalidSchema = errors.New("reporting: 非法的报表 schema")

// errSchemaUnsupported 报表 schema 含不支持的版本。
var errSchemaUnsupported = errors.New("reporting: 不支持的 schema 版本")

// schemaVersionKey schema 版本字段名（缺省视为 1）。
const schemaVersionKey = "version"

// ValidateSchema 校验报表模板 schema（JSON 解码为通用结构后做结构校验）：
//   - 必须为对象，允许 sheet/fields/dataset/params/charts 等业务键；
//   - version 字段若存在必须为正整数（缺省视为 1）；
//   - dataset 若存在必须为字符串或对象。
//
// 调用方传入原始 JSON 字节（模板 schema 列内容），空内容视为非法。
func ValidateSchema(raw []byte) error {
	if len(raw) == 0 {
		return errInvalidSchema
	}
	doc := decodeSchema(raw)
	if doc == nil {
		return errInvalidSchema
	}
	if schemaItem, ok := doc[schemaVersionKey]; ok {
		numberValue, ok := numericInt(schemaItem)
		if !ok || numberValue < 1 {
			return errSchemaUnsupported
		}
	}
	if currentSchemaItem, ok := doc["dataset"]; ok {
		switch currentSchemaItem.(type) {
		case string, map[string]any:
		default:
			return errInvalidSchema
		}
	}
	return nil
}

// numericInt 把 JSON 数值收敛为 int（兼容 float64/json.Number）。
func numericInt(valueItem any) (int, bool) {
	switch numericValue := valueItem.(type) {
	case float64:
		return int(numericValue), numericValue == float64(int(numericValue))
	case int:
		return numericValue, true
	case int64:
		return int(numericValue), true
	}
	return 0, false
}
