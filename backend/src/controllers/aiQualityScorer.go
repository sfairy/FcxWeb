// Package controllers —— ISMServer 逆向还原（aiQualityScorer.go）。
//
// 依据 analysis/symbols.json：scoreAi2DPage / scoreAi2DLayout /
// scoreAi2DColorAndFont / scoreAi2DVisualRichness / scoreAi2DTechnical /
// ai2DQualityFeedback / ai2DQualityLevel / ai2DCoverageRatio / ai2DOverlapCount /
// ai2DColorLuminance / isAi2DStructuralShape / isAi2DSLevelShape /
// isAi2DALevelShape / isAi2DTemplateStructuralShape / ai2DCellComplete / ai2DCellStyle。
// 语义：对 AI 生成的 2D 页面 JSON 做纯 Go 规则打分（布局/配色/技术合规），
// 不依赖 LLM 自评。
package controllers

import (
	"fmt"
	"math"
	"strings"
)

// ai2DQualityResult 单维度打分结果。
type ai2DQualityResult struct {
	// score 维度得分 0~100
	score float64
	// issues 扣分项说明
	issues []string
}

// ai2DPageQuality 页面综合质量。
type ai2DPageQuality struct {
	// total 总分 0~100
	total float64
	// level 质量等级（A/B/C/D）
	level string
	// layout / color / richness / technical 各维度
	layout, color, richness, technical ai2DQualityResult
	// feedback 可执行的改进建议
	feedback []string
	// coverageRatio 内容覆盖率（cells 覆盖画布比例）
	coverageRatio float64
	// overlapCount 重叠内容组件对数
	overlapCount int
}

// ai2DStructuralShapes 结构性容器/装饰组件前缀（不参与内容覆盖与重叠统计）。
var ai2DStructuralShapes = []string{
	"dv-", "border-box", "decoration", "view-svg-text", "view-svg-time",
}

// ai2DSLevelShapes S 级（重点内容）组件形状关键词。
var ai2DSLevelShapes = []string{
	"chart", "gauge", "kpi", "card", "table", "rank",
}

// ai2DALevelShapes A 级（一般内容）组件形状关键词。
var ai2DALevelShapes = []string{
	"text", "list", "tab", "icon", "button",
}

// isAi2DStructuralShape 判断形状是否结构性组件（容器/装饰/标题栏）。
func isAi2DStructuralShape(shape string) bool {
	text := strings.ToLower(shape)
	for _, value := range ai2DStructuralShapes {
		if strings.Contains(text, value) {
			return true
		}
	}
	return false
}

// isAi2DSLevelShape 判断形状是否 S 级重点组件。
func isAi2DSLevelShape(shape string) bool {
	text := strings.ToLower(shape)
	if isAi2DStructuralShape(text) {
		return false
	}
	for _, value := range ai2DSLevelShapes {
		if strings.Contains(text, value) {
			return true
		}
	}
	return false
}

// isAi2DALevelShape 判断形状是否 A 级一般组件。
func isAi2DALevelShape(shape string) bool {
	text := strings.ToLower(shape)
	if isAi2DStructuralShape(text) {
		return false
	}
	for _, value := range ai2DALevelShapes {
		if strings.Contains(text, value) {
			return true
		}
	}
	return !isAi2DSLevelShape(shape)
}

// isAi2DTemplateStructuralShape 判断模板 cell 是否结构性（含 slot 判定）。
func isAi2DTemplateStructuralShape(cell map[string]interface{}) bool {
	slot, _ := cell["slot"].(string)
	if strings.HasPrefix(slot, "dec") || slot == "mainTitle" || slot == "clock" ||
		strings.HasPrefix(slot, "bg") || strings.HasPrefix(slot, "frame") {
		return true
	}
	shape, _ := cell["shape"].(string)
	return isAi2DStructuralShape(shape)
}

// ai2DCellStyle 提取 cell 的 style 映射。
func ai2DCellStyle(cell map[string]interface{}) map[string]interface{} {
	if mapping, ok := cell["style"].(map[string]interface{}); ok {
		return mapping
	}
	return map[string]interface{}{}
}

// ai2DFloat 宽松取浮点。
func ai2DFloat(value interface{}) float64 {
	switch value2 := value.(type) {
	case float64:
		return value2
	case int:
		return float64(value2)
	case string:
		var count float64
		_, _ = fmt.Sscanf(value2, "%g", &count)
		return count
	default:
		return 0
	}
}

// ai2DString 宽松取字符串。
func ai2DString(value interface{}) string {
	if text, ok := value.(string); ok {
		return text
	}
	return ""
}

// ai2DCanvasSize 提取页面 layer 画布尺寸。
func ai2DCanvasSize(page map[string]interface{}) (int, int) {
	layer, _ := page["layer"].(map[string]interface{})
	if layer == nil {
		return 1920, 1080
	}
	value := int(ai2DFloat(layer["width"]))
	value2 := int(ai2DFloat(layer["height"]))
	if value <= 0 {
		value = 1920
	}
	if value2 <= 0 {
		value2 = 1080
	}
	return value, value2
}

// ai2DContentCells 返回参与内容统计的 cells（剔除结构性组件）。
func ai2DContentCells(page map[string]interface{}) []map[string]interface{} {
	raw, _ := page["cells"].([]interface{})
	if raw == nil {
		if comp, ok := page["components"].(map[string]interface{}); ok {
			raw, _ = comp["cells"].([]interface{})
		}
	}
	out := make([]map[string]interface{}, 0, len(raw))
	for _, item := range raw {
		cell, ok := item.(map[string]interface{})
		if !ok {
			continue
		}
		shape := ai2DString(cell["shape"])
		if shape == "" {
			continue
		}
		if isAi2DStructuralShape(shape) {
			continue
		}
		out = append(out, cell)
	}
	return out
}

// ai2DCoverageRatio 内容覆盖率：内容组件包围盒并集面积 / 画布面积。
func ai2DCoverageRatio(page map[string]interface{}) float64 {
	value, value2 := ai2DCanvasSize(page)
	if value <= 0 || value2 <= 0 {
		return 0
	}
	cells := ai2DContentCells(page)
	if len(cells) == 0 {
		return 0
	}
	// 简化：累加各 cell 面积并做 1.3 倍重叠惩罚封顶
	area := 0.0
	for _, value3 := range cells {
		value4, ok := cellRectOf(value3)
		if !ok {
			continue
		}
		area += value4.w * value4.h
	}
	return math.Min(area/(float64(value)*float64(value2)), 1)
}

// ai2DOverlapCount 统计内容组件两两重叠对数（面积交 > 25% 记一对）。
func ai2DOverlapCount(page map[string]interface{}) int {
	cells := ai2DContentCells(page)
	count := 0
	for i := 0; i < len(cells); i++ {
		ri, oki := cellRectOf(cells[i])
		if !oki {
			continue
		}
		for value := i + 1; value < len(cells); value++ {
			rj, okj := cellRectOf(cells[value])
			if !okj {
				continue
			}
			ox := math.Max(0, math.Min(ri.x+ri.w, rj.x+rj.w)-math.Max(ri.x, rj.x))
			oy := math.Max(0, math.Min(ri.y+ri.h, rj.y+rj.h)-math.Max(ri.y, rj.y))
			inter := ox * oy
			if inter <= 0 {
				continue
			}
			minArea := math.Min(ri.w*ri.h, rj.w*rj.h)
			if minArea > 0 && inter/minArea > 0.25 {
				count++
			}
		}
	}
	return count
}

// ai2DColorLuminance 计算颜色相对亮度（0~1；解析失败返回 -1）。
func ai2DColorLuminance(color string) float64 {
	text := strings.TrimSpace(strings.ToLower(color))
	if text == "" || text == "transparent" {
		return -1
	}
	var count, count2, count3 float64
	switch {
	case strings.HasPrefix(text, "#") && len(text) == 7:
		value, _ := parseHexByte(text[1:3])
		count = float64(value)
		v2, _ := parseHexByte(text[3:5])
		count2 = float64(v2)
		v3, _ := parseHexByte(text[5:7])
		count3 = float64(v3)
	case strings.HasPrefix(text, "rgba("), strings.HasPrefix(text, "rgb("):
		body := text[strings.Index(text, "(")+1 : strings.LastIndex(text, ")")]
		parts := strings.Split(body, ",")
		if len(parts) >= 3 {
			fmt.Sscanf(strings.TrimSpace(parts[0]), "%g", &count)
			fmt.Sscanf(strings.TrimSpace(parts[1]), "%g", &count2)
			fmt.Sscanf(strings.TrimSpace(parts[2]), "%g", &count3)
		}
	default:
		return -1
	}
	return (0.299*count + 0.587*count2 + 0.114*count3) / 255
}

// parseHexByte 解析两位十六进制。
func parseHexByte(text string) (int, error) {
	var count int
	_, err := fmt.Sscanf(text, "%02x", &count)
	return count, err
}

// scoreAi2DLayout 布局维度：覆盖率、越界、重叠、标题栏。
func scoreAi2DLayout(page map[string]interface{}) ai2DQualityResult {
	res := ai2DQualityResult{score: 100}
	value, value2 := ai2DCanvasSize(page)
	cov := ai2DCoverageRatio(page)
	res.score -= math.Max(0, (0.45-cov)) * 120
	if cov < 0.2 {
		res.issues = append(res.issues, fmt.Sprintf("内容覆盖率偏低(%.0f%%)", cov*100))
	}
	overlaps := ai2DOverlapCount(page)
	res.score -= float64(overlaps) * 4
	if overlaps > 0 {
		res.issues = append(res.issues, fmt.Sprintf("存在 %d 处组件重叠", overlaps))
	}
	for _, value3 := range ai2DContentCells(page) {
		value4, ok := cellRectOf(value3)
		if !ok {
			res.score -= 5
			res.issues = append(res.issues, "存在缺失坐标的组件")
			break
		}
		if value4.x < 0 || value4.y < 0 || value4.x+value4.w > float64(value)+2 || value4.y+value4.h > float64(value2)+2 {
			res.score -= 6
			res.issues = append(res.issues, "组件越出画布边界")
			break
		}
	}
	res.score = math.Max(0, math.Min(100, res.score))
	return res
}

// scoreAi2DColorAndFont 配色维度：深色底、亮色文字、KPI 金色、对比度。
func scoreAi2DColorAndFont(page map[string]interface{}) ai2DQualityResult {
	res := ai2DQualityResult{score: 100}
	layer, _ := page["layer"].(map[string]interface{})
	if layer == nil {
		res.score -= 30
		res.issues = append(res.issues, "缺少 layer 画布配置")
		return res
	}
	bgLum := ai2DColorLuminance(ai2DString(layer["backColor"]))
	if bgLum >= 0 && bgLum > 0.5 {
		res.score -= 20
		res.issues = append(res.issues, "背景应为深色科技蓝")
	}
	sLevel, aLevel := 0, 0
	for _, value := range ai2DContentCells(page) {
		style := ai2DCellStyle(value)
		fore := ai2DColorLuminance(ai2DString(style["foreColor"]))
		if fore >= 0 && bgLum >= 0 && math.Abs(fore-bgLum) < 0.25 {
			res.score -= 4
			res.issues = append(res.issues, "文字与背景对比度不足")
		}
		if fs := ai2DFloat(style["fontSize"]); fs > 0 && fs < 12 {
			res.score -= 3
			res.issues = append(res.issues, "字号小于 12px")
		}
		shape := ai2DString(value["shape"])
		if isAi2DSLevelShape(shape) {
			sLevel++
		} else if isAi2DALevelShape(shape) {
			aLevel++
		}
	}
	if sLevel == 0 {
		res.score -= 15
		res.issues = append(res.issues, "缺少 KPI/图表等重点组件")
	}
	if aLevel < 2 {
		res.score -= 8
		res.issues = append(res.issues, "内容组件种类过于单一")
	}
	res.score = math.Max(0, math.Min(100, res.score))
	return res
}

// scoreAi2DVisualRichness 视觉丰富度：装饰件数量、S/A 级组件配比。
func scoreAi2DVisualRichness(page map[string]interface{}) ai2DQualityResult {
	res := ai2DQualityResult{score: 100}
	all := []map[string]interface{}{}
	if comp, ok := page["components"].(map[string]interface{}); ok {
		if raw, ok := comp["cells"].([]interface{}); ok {
			for _, item := range raw {
				if cell, ok := item.(map[string]interface{}); ok {
					all = append(all, cell)
				}
			}
		}
	}
	decos, contents := 0, 0
	for _, value := range all {
		if isAi2DStructuralShape(ai2DString(value["shape"])) {
			decos++
		} else {
			contents++
		}
	}
	if contents == 0 {
		res.score = 0
		res.issues = append(res.issues, "无内容组件")
		return res
	}
	if decos < 2 {
		res.score -= 15
		res.issues = append(res.issues, "缺少标题装饰，视觉层次不足")
	}
	if float64(decos)/float64(contents) < 0.15 {
		res.score -= 10
		res.issues = append(res.issues, "装饰与内容比例失衡")
	}
	res.score = math.Max(0, math.Min(100, res.score))
	return res
}

// scoreAi2DTechnical 技术合规：必填字段、形状合法、坐标整数。
func scoreAi2DTechnical(page map[string]interface{}) ai2DQualityResult {
	res := ai2DQualityResult{score: 100}
	comp, ok := page["components"].(map[string]interface{})
	if !ok {
		res.score -= 40
		res.issues = append(res.issues, "缺少 components.cells")
		return res
	}
	raw, _ := comp["cells"].([]interface{})
	if len(raw) == 0 {
		res.score -= 50
		res.issues = append(res.issues, "cells 为空")
		return res
	}
	bad := 0
	for _, item := range raw {
		cell, ok := item.(map[string]interface{})
		if !ok {
			bad++
			continue
		}
		if !ai2DCellComplete(cell) {
			bad++
		}
	}
	if bad > 0 {
		res.score -= float64(bad) * 8
		res.issues = append(res.issues, fmt.Sprintf("%d 个组件字段不完整", bad))
	}
	res.score = math.Max(0, math.Min(100, res.score))
	return res
}

// ai2DCellComplete 判断 cell 必填字段是否齐全。
func ai2DCellComplete(cell map[string]interface{}) bool {
	if ai2DString(cell["shape"]) == "" {
		return false
	}
	if _, ok := cellRectOf(cell); !ok {
		return false
	}
	return true
}

// scoreAi2DPage 综合打分（加权平均 + 等级 + 建议）。
func scoreAi2DPage(page map[string]interface{}) *ai2DPageQuality {
	ai2DPageQuality2 := &ai2DPageQuality{}
	ai2DPageQuality2.layout = scoreAi2DLayout(page)
	ai2DPageQuality2.color = scoreAi2DColorAndFont(page)
	ai2DPageQuality2.richness = scoreAi2DVisualRichness(page)
	ai2DPageQuality2.technical = scoreAi2DTechnical(page)
	ai2DPageQuality2.coverageRatio = ai2DCoverageRatio(page)
	ai2DPageQuality2.overlapCount = ai2DOverlapCount(page)
	ai2DPageQuality2.total = ai2DPageQuality2.layout.score*0.3 + ai2DPageQuality2.color.score*0.3 + ai2DPageQuality2.richness.score*0.2 + ai2DPageQuality2.technical.score*0.2
	ai2DPageQuality2.level = ai2DQualityLevel(ai2DPageQuality2.total)
	ai2DPageQuality2.feedback = ai2DQualityFeedback(ai2DPageQuality2)
	return ai2DPageQuality2
}

// ai2DQualityLevel 总分转等级。
func ai2DQualityLevel(total float64) string {
	switch {
	case total >= 90:
		return "A"
	case total >= 75:
		return "B"
	case total >= 60:
		return "C"
	default:
		return "D"
	}
}

// ai2DQualityFeedback 汇总各维度扣分项为改进建议（去重，最多 8 条）。
func ai2DQualityFeedback(ai2DPageQuality2 *ai2DPageQuality) []string {
	seen := map[string]bool{}
	var out []string
	for _, value := range []ai2DQualityResult{ai2DPageQuality2.layout, ai2DPageQuality2.color, ai2DPageQuality2.richness, ai2DPageQuality2.technical} {
		for _, issue := range value.issues {
			if !seen[issue] {
				seen[issue] = true
				out = append(out, issue)
			}
		}
	}
	if len(out) > 8 {
		out = out[:8]
	}
	return out
}

// fillAi2DQualityMeta 把质量元数据写入页面 JSON 的顶层 _quality 字段。
func fillAi2DQualityMeta(page map[string]interface{}, ai2DPageQuality2 *ai2DPageQuality) {
	if page == nil || ai2DPageQuality2 == nil {
		return
	}
	page["_quality"] = map[string]interface{}{
		"total":         math.Round(ai2DPageQuality2.total*10) / 10,
		"level":         ai2DPageQuality2.level,
		"coverageRatio": math.Round(ai2DPageQuality2.coverageRatio*1000) / 1000,
		"overlapCount":  ai2DPageQuality2.overlapCount,
		"feedback":      ai2DPageQuality2.feedback,
	}
}
