// Package controllers —— ISMServer 逆向还原（Default.go）。
//
// 默认值辅助：AI 帮助数据查询行数上限、Ai2D 模板默认样式、LVGL 运行时默认配置。
package controllers

// aiHelpLimits AI 帮助助手数据查询的行列/文本上限。
type aiHelpLimits struct {
	// maxRows 单次查询最大返回行数
	maxRows int
	// maxText 单个文本值最大字符数（超出截断）
	maxText int
	// maxContextTokens 注入提示词上下文的近似 token 预算
	maxContextTokens int
}

// defaultAIHelpLimits 返回 AI 帮助数据查询的默认限制：
// 200 行 / 单值 200 字符 / 约 4000 token 上下文预算。
func defaultAIHelpLimits() aiHelpLimits {
	return aiHelpLimits{maxRows: 200, maxText: 200, maxContextTokens: 4000}
}

// （aiHelpLimits 的权威默认值已下沉 service.DefaultAILimits；
//  此处保留控制器侧同名构造以维持 Default.go 契约不变。）

// defaultAi2DTemplateStyle 返回 Ai2D 模板单元格的默认样式
// （模板 cells 未携带 style 时兜底，深色科技蓝主题）。
func defaultAi2DTemplateStyle() map[string]interface{} {
	return map[string]interface{}{
		"visible":     1,
		"backColor":   "rgba(9,31,48,0.62)",
		"foreColor":   "#d7ecff",
		"borderColor": "#1e3a56",
		"borderWidth": 1,
		"borderStyle": "solid",
		"fontSize":    14,
		"fontWeight":  400,
		"textAlign":   "left",
		"opacity":     1,
	}
}

// defaultLVGLRuntimeConfig 返回 LVGL 运行时部署的默认配置
// （findLVGLRuntimeConfigPath 未找到配置文件时使用）。
func defaultLVGLRuntimeConfig() map[string]interface{} {
	return map[string]interface{}{
		"enabled":      false,
		"host":         "127.0.0.1",
		"port":         8090,
		"chip":         "rk3588",
		"packagePath":  "yolomodels/lvgl_runtime.tar.gz",
		"timeout":      600,
		"syncInterval": 60,
	}
}
