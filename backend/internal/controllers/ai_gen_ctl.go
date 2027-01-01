// Package controllers —— ISMServer 逆向还原（AiGenCtl.go）。
//
// 依据 legacy/analysis/symbols.json：Ai2D 模板渲染/单元格处理与通用生成辅助。
package controllers

import (
	"fmt"
	"strings"
)

// renderAi2DTemplate 按需求渲染命中模板：默认值 + 需求关键词覆盖占位符，
// 坐标等比缩放到目标画布，返回 2D 输出契约页面 JSON。
func renderAi2DTemplate(mapping map[string]interface{}, prompt string, targetW, targetH int) map[string]interface{} {
	if mapping == nil {
		return nil
	}
	values := templateDefaultsOf(mapping)
	// 页面标题优先取需求派生标题
	if templateName, ok := mapping["templateName"].(string); ok {
		values["页面标题"] = deriveAi2DTemplateTitle(prompt, templateName)
	}
	baseW, baseH := aiCanvasSize(mapping)
	if targetW <= 0 || targetH <= 0 {
		targetW, targetH = baseW, baseH
	}
	cells := templateCellsOf(mapping)
	cellList, _ := cells.([]interface{})
	cellList = scaleAi2DTemplateCells(cellList, targetW, targetH)
	cellList = filterAi2DTemplateCells(cellList)
	outCells := make([]interface{}, 0, len(cellList))
	for _, templateItem := range cellList {
		cell, ok := templateItem.(map[string]interface{})
		if !ok {
			continue
		}
		outCells = append(outCells, expandAi2DTemplateCell(cell, values, targetW, targetH))
	}
	layer, _ := mapping["layer"].(map[string]interface{})
	if layer == nil {
		layer = map[string]interface{}{}
	}
	layer = replaceAi2DTemplateValues(layer, values).(map[string]interface{})
	layer["width"] = targetW
	layer["height"] = targetH
	return map[string]interface{}{
		"layer":      layer,
		"components": map[string]interface{}{"cells": outCells},
		"_template": map[string]interface{}{
			"templateId":   mapping["templateId"],
			"templateName": mapping["templateName"],
			"matched":      true,
		},
	}
}

// extractAi2DCells 从页面 JSON 提取 cells（兼容 components.cells 与顶层 cells）。
func extractAi2DCells(page map[string]interface{}) []interface{} {
	if page == nil {
		return nil
	}
	if raw, ok := page["cells"].([]interface{}); ok {
		return raw
	}
	if comp, ok := page["components"].(map[string]interface{}); ok {
		if raw, ok := comp["cells"].([]interface{}); ok {
			return raw
		}
	}
	return nil
}

// buildAi2DUserContent 组装 2D 生成user提示：需求 + 画布 + 模板骨架 + MCP 段。
func buildAi2DUserContent(prompt string, canvasW, canvasH int) string {
	if canvasW <= 0 || canvasH <= 0 {
		canvasW, canvasH = 1920, 1080
	}
	var sb strings.Builder
	fmt.Fprintf(&sb, "## 用户需求\n%s\n\n", strings.TrimSpace(prompt))
	fmt.Fprintf(&sb, "## 画布\n目标画布 %d×%d，请按此尺寸输出 cell 坐标。\n\n", canvasW, canvasH)
	if contentValue := matchAi2DTemplate(prompt); contentValue != nil && contentValue.template != nil {
		if section := buildAi2DTemplateSkeletonSection(contentValue.template); section != "" {
			sb.WriteString(section)
			sb.WriteString("\n")
		}
	}
	if mcp := loadMCPContext(); mcp != nil {
		sb.WriteString("## MCP 上下文\n已启用 MCP 工具，可在生成中引用平台实时数据。\n")
	}
	return sb.String()
}
