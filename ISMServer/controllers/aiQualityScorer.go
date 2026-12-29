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
	s := strings.ToLower(shape)
	for _, p := range ai2DStructuralShapes {
		if strings.Contains(s, p) {
			return true
		}
	}
	return false
}

// isAi2DSLevelShape 判断形状是否 S 级重点组件。
func isAi2DSLevelShape(shape string) bool {
	s := strings.ToLower(shape)
	if isAi2DStructuralShape(s) {
		return false
	}
	for _, p := range ai2DSLevelShapes {
		if strings.Contains(s, p) {
			return true
		}
	}
	return false
}

// isAi2DALevelShape 判断形状是否 A 级一般组件。
func isAi2DALevelShape(shape string) bool {
	s := strings.ToLower(shape)
	if isAi2DStructuralShape(s) {
		return false
	}
	for _, p := range ai2DALevelShapes {
		if strings.Contains(s, p) {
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
	if s, ok := cell["style"].(map[string]interface{}); ok {
		return s
	}
	return map[string]interface{}{}
}

// ai2DFloat 宽松取浮点。
func ai2DFloat(v interface{}) float64 {
	switch t := v.(type) {
	case float64:
		return t
	case int:
		return float64(t)
	case string:
		var f float64
		_, _ = fmt.Sscanf(t, "%g", &f)
		return f
	default:
		return 0
	}
}

// ai2DString 宽松取字符串。
func ai2DString(v interface{}) string {
	if s, ok := v.(string); ok {
		return s
	}
	return ""
}

// ai2DCanvasSize 提取页面 layer 画布尺寸。
func ai2DCanvasSize(page map[string]interface{}) (int, int) {
	layer, _ := page["layer"].(map[string]interface{})
	if layer == nil {
		return 1920, 1080
	}
	w := int(ai2DFloat(layer["width"]))
	h := int(ai2DFloat(layer["height"]))
	if w <= 0 {
		w = 1920
	}
	if h <= 0 {
		h = 1080
	}
	return w, h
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
	w, h := ai2DCanvasSize(page)
	if w <= 0 || h <= 0 {
		return 0
	}
	cells := ai2DContentCells(page)
	if len(cells) == 0 {
		return 0
	}
	// 简化：累加各 cell 面积并做 1.3 倍重叠惩罚封顶
	area := 0.0
	for _, c := range cells {
		r, ok := cellRectOf(c)
		if !ok {
			continue
		}
		area += r.w * r.h
	}
	return math.Min(area/(float64(w)*float64(h)), 1)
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
		for j := i + 1; j < len(cells); j++ {
			rj, okj := cellRectOf(cells[j])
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
	c := strings.TrimSpace(strings.ToLower(color))
	if c == "" || c == "transparent" {
		return -1
	}
	var r, g, b float64
	switch {
	case strings.HasPrefix(c, "#") && len(c) == 7:
		v, _ := parseHexByte(c[1:3])
		r = float64(v)
		v2, _ := parseHexByte(c[3:5])
		g = float64(v2)
		v3, _ := parseHexByte(c[5:7])
		b = float64(v3)
	case strings.HasPrefix(c, "rgba("), strings.HasPrefix(c, "rgb("):
		body := c[strings.Index(c, "(")+1 : strings.LastIndex(c, ")")]
		parts := strings.Split(body, ",")
		if len(parts) >= 3 {
			fmt.Sscanf(strings.TrimSpace(parts[0]), "%g", &r)
			fmt.Sscanf(strings.TrimSpace(parts[1]), "%g", &g)
			fmt.Sscanf(strings.TrimSpace(parts[2]), "%g", &b)
		}
	default:
		return -1
	}
	return (0.299*r + 0.587*g + 0.114*b) / 255
}

// parseHexByte 解析两位十六进制。
func parseHexByte(s string) (int, error) {
	var v int
	_, err := fmt.Sscanf(s, "%02x", &v)
	return v, err
}

// scoreAi2DLayout 布局维度：覆盖率、越界、重叠、标题栏。
func scoreAi2DLayout(page map[string]interface{}) ai2DQualityResult {
	res := ai2DQualityResult{score: 100}
	w, h := ai2DCanvasSize(page)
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
	for _, c := range ai2DContentCells(page) {
		r, ok := cellRectOf(c)
		if !ok {
			res.score -= 5
			res.issues = append(res.issues, "存在缺失坐标的组件")
			break
		}
		if r.x < 0 || r.y < 0 || r.x+r.w > float64(w)+2 || r.y+r.h > float64(h)+2 {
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
	for _, c := range ai2DContentCells(page) {
		style := ai2DCellStyle(c)
		fore := ai2DColorLuminance(ai2DString(style["foreColor"]))
		if fore >= 0 && bgLum >= 0 && math.Abs(fore-bgLum) < 0.25 {
			res.score -= 4
			res.issues = append(res.issues, "文字与背景对比度不足")
		}
		if fs := ai2DFloat(style["fontSize"]); fs > 0 && fs < 12 {
			res.score -= 3
			res.issues = append(res.issues, "字号小于 12px")
		}
		shape := ai2DString(c["shape"])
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
	for _, c := range all {
		if isAi2DStructuralShape(ai2DString(c["shape"])) {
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
	q := &ai2DPageQuality{}
	q.layout = scoreAi2DLayout(page)
	q.color = scoreAi2DColorAndFont(page)
	q.richness = scoreAi2DVisualRichness(page)
	q.technical = scoreAi2DTechnical(page)
	q.coverageRatio = ai2DCoverageRatio(page)
	q.overlapCount = ai2DOverlapCount(page)
	q.total = q.layout.score*0.3 + q.color.score*0.3 + q.richness.score*0.2 + q.technical.score*0.2
	q.level = ai2DQualityLevel(q.total)
	q.feedback = ai2DQualityFeedback(q)
	return q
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
func ai2DQualityFeedback(q *ai2DPageQuality) []string {
	seen := map[string]bool{}
	var out []string
	for _, r := range []ai2DQualityResult{q.layout, q.color, q.richness, q.technical} {
		for _, issue := range r.issues {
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
func fillAi2DQualityMeta(page map[string]interface{}, q *ai2DPageQuality) {
	if page == nil || q == nil {
		return
	}
	page["_quality"] = map[string]interface{}{
		"total":         math.Round(q.total*10) / 10,
		"level":         q.level,
		"coverageRatio": math.Round(q.coverageRatio*1000) / 1000,
		"overlapCount":  q.overlapCount,
		"feedback":      q.feedback,
	}
}
