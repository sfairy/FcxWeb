// Package recipe —— ISMServer 逆向还原（openapi.go）。
// 数据配方模块 OpenAPI 文档。
package recipe

import _ "embed"

//go:embed openapi.json
var openAPIDocument []byte

// OpenAPIDocument 返回数据配方模块的 OpenAPI 3.0 文档（JSON 文本）。
func OpenAPIDocument() string {
	return string(openAPIDocument)
}
