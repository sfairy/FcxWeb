// Package controllers —— ISMServer 逆向还原（aiTemplateLoader.go）。
//
// 依据 analysis/symbols.json：loadAi2DTemplates / readAi2DTemplates /
// findAi2DTemplateByID / replaceAi2DTemplateValues / filterAi2DTemplateCells /
// scaleAi2DTemplateCells / expandAi2DTemplateCell / buildAi2DTemplateSkeletonSection。
// 语义：加载 conf/skill/templates/ 下 9 个看板模板 JSON（_schema 约定，
// 下划线开头文件忽略），提供按 ID 查找、占位符替换、等比缩放与骨架段落生成。
package controllers

import (
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"sync"
)

// aiTemplateDir 模板目录（相对运行目录；缺省回退上级 monorepo conf）。
const aiTemplateDir = "conf/skill/templates"

// 注：实际读取通过 resolveAiTemplateDir 解析（候选含 ../conf/skill/templates）。

// ai2DTemplates 模板缓存（懒加载 + sync.Once 语义）。
var (
	ai2DTemplatesMu   sync.Mutex
	ai2DTemplatesOnce sync.Once
	ai2DTemplatesData []map[string]interface{}
)

// aiTemplateDirCandidates 模板目录候选（运行目录/上级目录/仓库根，兼容 monorepo 布局）。
var aiTemplateDirCandidates = []string{
	"conf/skill/templates",
	"../conf/skill/templates",
	"../../conf/skill/templates",
}

// resolveAiTemplateDir 返回首个存在的模板目录。
func resolveAiTemplateDir() string {
	for _, dir := range aiTemplateDirCandidates {
		if st, err := os.Stat(dir); err == nil && st.IsDir() {
			return dir
		}
	}
	return aiTemplateDirCandidates[0]
}

// loadAi2DTemplates 懒加载并缓存全部模板。
func loadAi2DTemplates() []map[string]interface{} {
	ai2DTemplatesOnce.Do(func() { ai2DTemplatesData = readAi2DTemplates() })
	ai2DTemplatesMu.Lock()
	defer ai2DTemplatesMu.Unlock()
	if ai2DTemplatesData == nil {
		ai2DTemplatesData = readAi2DTemplates()
	}
	return ai2DTemplatesData
}

// clearAi2DTemplateCache 清空模板缓存（测试/热更用）。
func clearAi2DTemplateCache() {
	ai2DTemplatesMu.Lock()
	defer ai2DTemplatesMu.Unlock()
	ai2DTemplatesData = nil
	ai2DTemplatesOnce = sync.Once{}
}

// readAi2DTemplates 读取模板目录全部 JSON（文件名须与 templateId 一致）。
func readAi2DTemplates() []map[string]interface{} {
	dir := resolveAiTemplateDir()
	entries, err := os.ReadDir(dir)
	if err != nil {
		return nil
	}
	var out []map[string]interface{}
	names := make([]string, 0, len(entries))
	for _, e := range entries {
		if e.IsDir() || !strings.HasSuffix(e.Name(), ".json") || strings.HasPrefix(e.Name(), "_") {
			continue
		}
		names = append(names, e.Name())
	}
	for _, name := range names {
		b, err := os.ReadFile(filepath.Join(dir, name))
		if err != nil {
			continue
		}
		var t map[string]interface{}
		if json.Unmarshal(b, &t) != nil {
			continue
		}
		if id, _ := t["templateId"].(string); id == "" {
			id = strings.TrimSuffix(name, ".json")
			t["templateId"] = id
		}
		out = append(out, t)
	}
	return out
}

// findAi2DTemplateByID 按 templateId 查找模板；未命中返回 nil。
func findAi2DTemplateByID(id string) map[string]interface{} {
	for _, t := range loadAi2DTemplates() {
		if tid, _ := t["templateId"].(string); tid == id {
			return t
		}
	}
	return nil
}

// replaceAi2DTemplateValues 递归替换模板中的 {{占位符}}：
// values 命中则替换为字符串值，未命中保留原样（由调用方决定兜底）。
func replaceAi2DTemplateValues(v interface{}, values map[string]string) interface{} {
	switch t := v.(type) {
	case string:
		for k, val := range values {
			if strings.Contains(t, "{{"+k+"}}") {
				t = strings.ReplaceAll(t, "{{"+k+"}}", val)
			}
		}
		return t
	case []interface{}:
		for i := range t {
			t[i] = replaceAi2DTemplateValues(t[i], values)
		}
		return t
	case map[string]interface{}:
		for k := range t {
			t[k] = replaceAi2DTemplateValues(t[k], values)
		}
		return t
	default:
		return v
	}
}

// templateDefaultsOf 提取模板 defaults 映射（缺省空 map）。
func templateDefaultsOf(t map[string]interface{}) map[string]string {
	out := map[string]string{}
	if d, ok := t["defaults"].(map[string]interface{}); ok {
		for k, v := range d {
			out[k] = fmt.Sprint(v)
		}
	}
	if name, ok := t["templateName"].(string); ok {
		if _, exists := out["页面标题"]; !exists {
			out["页面标题"] = name
		}
	}
	return out
}

// aiCellRect cell 的矩形（像素）。
type aiCellRect struct {
	x, y, w, h float64
}

// cellRectOf 提取 cell 的 x/y/width/height。
func cellRectOf(cell map[string]interface{}) (aiCellRect, bool) {
	get := func(key string) (float64, bool) {
		switch v := cell[key].(type) {
		case float64:
			return v, true
		case int:
			return float64(v), true
		case json.Number:
			f, _ := v.Float64()
			return f, true
		default:
			return 0, false
		}
	}
	x, ok1 := get("x")
	y, ok2 := get("y")
	w, ok3 := get("width")
	h, ok4 := get("height")
	if !ok1 || !ok2 || !ok3 || !ok4 {
		return aiCellRect{}, false
	}
	return aiCellRect{x: x, y: y, w: w, h: h}, true
}

// aiCanvasSize 返回模板画布尺寸（canvas.width/height，基准 1920×1080）。
func aiCanvasSize(t map[string]interface{}) (int, int) {
	w, h := 1920, 1080
	if c, ok := t["canvas"].(map[string]interface{}); ok {
		if fw, ok := c["width"].(float64); ok && fw > 0 {
			w = int(fw)
		}
		if fh, ok := c["height"].(float64); ok && fh > 0 {
			h = int(fh)
		}
	}
	return w, h
}

// scaleAi2DTemplateCells 按目标画布对模板 cells 等比缩放（基准 1920×1080）。
func scaleAi2DTemplateCells(cells []interface{}, targetW, targetH int) []interface{} {
	baseW, baseH := 1920, 1080
	if targetW <= 0 || targetH <= 0 {
		return cells
	}
	sx := float64(targetW) / float64(baseW)
	sy := float64(targetH) / float64(baseH)
	if sx == 1 && sy == 1 {
		return cells
	}
	for _, item := range cells {
		cell, ok := item.(map[string]interface{})
		if !ok {
			continue
		}
		r, ok := cellRectOf(cell)
		if !ok {
			continue
		}
		cell["x"] = int(r.x * sx)
		cell["y"] = int(r.y * sy)
		cell["width"] = int(r.w * sx)
		cell["height"] = int(r.h * sy)
	}
	return cells
}

// filterAi2DTemplateCells 过滤模板 cells：仅保留带坐标的合法内容组件
// （剔除容器占位与缺失 shape 的项）。
func filterAi2DTemplateCells(cells []interface{}) []interface{} {
	out := make([]interface{}, 0, len(cells))
	for _, item := range cells {
		cell, ok := item.(map[string]interface{})
		if !ok {
			continue
		}
		shape, _ := cell["shape"].(string)
		if strings.TrimSpace(shape) == "" {
			continue
		}
		if _, ok := cellRectOf(cell); !ok {
			continue
		}
		delete(cell, "slot")
		out = append(out, cell)
	}
	return out
}

// expandAi2DTemplateCell 展开模板单元格：应用默认样式、缩放坐标、
// 替换占位符，返回可直接进入输出契约的 cell 副本。
func expandAi2DTemplateCell(cell map[string]interface{}, values map[string]string, targetW, targetH int) map[string]interface{} {
	out := make(map[string]interface{}, len(cell))
	for k, v := range cell {
		out[k] = v
	}
	style, _ := out["style"].(map[string]interface{})
	if style == nil {
		style = map[string]interface{}{}
	}
	for k, v := range defaultAi2DTemplateStyle() {
		if _, exists := style[k]; !exists {
			style[k] = v
		}
	}
	out["style"] = replaceAi2DTemplateValues(style, values)
	out = replaceAi2DTemplateValues(out, values).(map[string]interface{})
	if targetW > 0 && targetH > 0 {
		r, ok := cellRectOf(out)
		if ok {
			sx := float64(targetW) / 1920
			sy := float64(targetH) / 1080
			out["x"] = int(r.x * sx)
			out["y"] = int(r.y * sy)
			out["width"] = int(r.w * sx)
			out["height"] = int(r.h * sy)
		}
	}
	return out
}

// buildAi2DTemplateSkeletonSection 生成注入提示词的模板骨架段落：
// 列出模板全部 cell 的 slot/shape/name/坐标/占位符，供 LLM 复刻结构。
func buildAi2DTemplateSkeletonSection(t map[string]interface{}) string {
	if t == nil {
		return ""
	}
	id, _ := t["templateId"].(string)
	name, _ := t["templateName"].(string)
	desc, _ := t["description"].(string)
	w, h := aiCanvasSize(t)
	var sb strings.Builder
	fmt.Fprintf(&sb, "### 命中模板骨架：%s（%s）\n", name, id)
	fmt.Fprintf(&sb, "说明：%s；基准画布 %d×%d；命中模板时优先按骨架复刻，不调用 LLM 自由发挥。\n", desc, w, h)
	cells, _ := templateCellsOf(t).([]interface{})
	for i, item := range cells {
		cell, ok := item.(map[string]interface{})
		if !ok {
			continue
		}
		slot, _ := cell["slot"].(string)
		shape, _ := cell["shape"].(string)
		cname, _ := cell["name"].(string)
		r, ok := cellRectOf(cell)
		if !ok {
			fmt.Fprintf(&sb, "- cell%d: %s shape=%s name=%s\n", i+1, slot, shape, cname)
			continue
		}
		fmt.Fprintf(&sb, "- cell%d: slot=%s shape=%s name=%s x=%d y=%d w=%d h=%d\n",
			i+1, slot, shape, cname, int(r.x), int(r.y), int(r.w), int(r.h))
	}
	return sb.String()
}

// templateCellsOf 安全提取模板 components.cells。
func templateCellsOf(t map[string]interface{}) interface{} {
	comp, _ := t["components"].(map[string]interface{})
	if comp == nil {
		return nil
	}
	return comp["cells"]
}
