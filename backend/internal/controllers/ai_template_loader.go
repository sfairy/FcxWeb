// Package controllers —— ISMServer 逆向还原（AiTemplateLoader.go）。
//
// 依据 legacy/analysis/symbols.json：loadAi2DTemplates / readAi2DTemplates /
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
	for _, templatesValue := range entries {
		if templatesValue.IsDir() || !strings.HasSuffix(templatesValue.Name(), ".json") || strings.HasPrefix(templatesValue.Name(), "_") {
			continue
		}
		names = append(names, templatesValue.Name())
	}
	for _, templatesName := range names {
		content, err := os.ReadFile(filepath.Join(dir, templatesName))
		if err != nil {
			continue
		}
		var mapping map[string]interface{}
		if json.Unmarshal(content, &mapping) != nil {
			continue
		}
		if templatesID, _ := mapping["templateId"].(string); templatesID == "" {
			templatesID = strings.TrimSuffix(templatesName, ".json")
			mapping["templateId"] = templatesID
		}
		out = append(out, mapping)
	}
	return out
}

// findAi2DTemplateByID 按 templateId 查找模板；未命中返回 nil。
func findAi2DTemplateByID(recordID string) map[string]interface{} {
	for _, templateValue := range loadAi2DTemplates() {
		if tid, _ := templateValue["templateId"].(string); tid == recordID {
			return templateValue
		}
	}
	return nil
}

// replaceAi2DTemplateValues 递归替换模板中的 {{占位符}}：
// values 命中则替换为字符串值，未命中保留原样（由调用方决定兜底）。
func replaceAi2DTemplateValues(valueItem interface{}, values map[string]string) interface{} {
	switch templateValue := valueItem.(type) {
	case string:
		for templateKey, currentTemplateValue := range values {
			if strings.Contains(templateValue, "{{"+templateKey+"}}") {
				templateValue = strings.ReplaceAll(templateValue, "{{"+templateKey+"}}", currentTemplateValue)
			}
		}
		return templateValue
	case []interface{}:
		for i := range templateValue {
			templateValue[i] = replaceAi2DTemplateValues(templateValue[i], values)
		}
		return templateValue
	case map[string]interface{}:
		for currentTemplateKey := range templateValue {
			templateValue[currentTemplateKey] = replaceAi2DTemplateValues(templateValue[currentTemplateKey], values)
		}
		return templateValue
	default:
		return valueItem
	}
}

// templateDefaultsOf 提取模板 defaults 映射（缺省空 map）。
func templateDefaultsOf(mapping map[string]interface{}) map[string]string {
	out := map[string]string{}
	if currentMapping, ok := mapping["defaults"].(map[string]interface{}); ok {
		for defaultsKey, defaultsValue := range currentMapping {
			out[defaultsKey] = fmt.Sprint(defaultsValue)
		}
	}
	if defaultsName, ok := mapping["templateName"].(string); ok {
		if _, exists := out["页面标题"]; !exists {
			out["页面标题"] = defaultsName
		}
	}
	return out
}

// aiCellRect cell 的矩形（像素）。
type aiCellRect struct {
	coordinateX, coordinateY, widthValue, heightValue float64
}

// cellRectOf 提取 cell 的 x/y/width/height。
func cellRectOf(cell map[string]interface{}) (aiCellRect, bool) {
	get := func(lookupKey string) (float64, bool) {
		switch rectValue := cell[lookupKey].(type) {
		case float64:
			return rectValue, true
		case int:
			return float64(rectValue), true
		case json.Number:
			currentRectValue, _ := rectValue.Float64()
			return currentRectValue, true
		default:
			return 0, false
		}
	}
	previousRectValue, operationSucceeded := get("x")
	nextRectValue, currentOperationSucceeded := get("y")
	selectedRectValue, previousOperationSucceeded := get("width")
	parsedRectValue, nextOperationSucceeded := get("height")
	if !operationSucceeded || !currentOperationSucceeded || !previousOperationSucceeded || !nextOperationSucceeded {
		return aiCellRect{}, false
	}
	return aiCellRect{coordinateX: previousRectValue, coordinateY: nextRectValue, widthValue: selectedRectValue, heightValue: parsedRectValue}, true
}

// aiCanvasSize 返回模板画布尺寸（canvas.width/height，基准 1920×1080）。
func aiCanvasSize(mapping map[string]interface{}) (int, int) {
	number, currentNumber := 1920, 1080
	if currentMapping, ok := mapping["canvas"].(map[string]interface{}); ok {
		if fw, ok := currentMapping["width"].(float64); ok && fw > 0 {
			number = int(fw)
		}
		if fh, ok := currentMapping["height"].(float64); ok && fh > 0 {
			currentNumber = int(fh)
		}
	}
	return number, currentNumber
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
	for _, cellsItem := range cells {
		cell, ok := cellsItem.(map[string]interface{})
		if !ok {
			continue
		}
		cellsValue, ok := cellRectOf(cell)
		if !ok {
			continue
		}
		cell["x"] = int(cellsValue.coordinateX * sx)
		cell["y"] = int(cellsValue.coordinateY * sy)
		cell["width"] = int(cellsValue.widthValue * sx)
		cell["height"] = int(cellsValue.heightValue * sy)
	}
	return cells
}

// filterAi2DTemplateCells 过滤模板 cells：仅保留带坐标的合法内容组件
// （剔除容器占位与缺失 shape 的项）。
func filterAi2DTemplateCells(cells []interface{}) []interface{} {
	out := make([]interface{}, 0, len(cells))
	for _, cellsItem := range cells {
		cell, ok := cellsItem.(map[string]interface{})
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
	for cellKey, cellValue := range cell {
		out[cellKey] = cellValue
	}
	style, _ := out["style"].(map[string]interface{})
	if style == nil {
		style = map[string]interface{}{}
	}
	for currentCellKey, currentCellValue := range defaultAi2DTemplateStyle() {
		if _, exists := style[currentCellKey]; !exists {
			style[currentCellKey] = currentCellValue
		}
	}
	out["style"] = replaceAi2DTemplateValues(style, values)
	out = replaceAi2DTemplateValues(out, values).(map[string]interface{})
	if targetW > 0 && targetH > 0 {
		previousCellValue, ok := cellRectOf(out)
		if ok {
			sx := float64(targetW) / 1920
			sy := float64(targetH) / 1080
			out["x"] = int(previousCellValue.coordinateX * sx)
			out["y"] = int(previousCellValue.coordinateY * sy)
			out["width"] = int(previousCellValue.widthValue * sx)
			out["height"] = int(previousCellValue.heightValue * sy)
		}
	}
	return out
}

// buildAi2DTemplateSkeletonSection 生成注入提示词的模板骨架段落：
// 列出模板全部 cell 的 slot/shape/name/坐标/占位符，供 LLM 复刻结构。
func buildAi2DTemplateSkeletonSection(mapping map[string]interface{}) string {
	if mapping == nil {
		return ""
	}
	templateID, _ := mapping["templateId"].(string)
	sectionName, _ := mapping["templateName"].(string)
	desc, _ := mapping["description"].(string)
	numberValue, currentNumberValue := aiCanvasSize(mapping)
	var sb strings.Builder
	fmt.Fprintf(&sb, "### 命中模板骨架：%s（%s）\n", sectionName, templateID)
	fmt.Fprintf(&sb, "说明：%s；基准画布 %d×%d；命中模板时优先按骨架复刻，不调用 LLM 自由发挥。\n", desc, numberValue, currentNumberValue)
	cells, _ := templateCellsOf(mapping).([]interface{})
	for i, sectionItem := range cells {
		cell, ok := sectionItem.(map[string]interface{})
		if !ok {
			continue
		}
		slot, _ := cell["slot"].(string)
		shape, _ := cell["shape"].(string)
		cname, _ := cell["name"].(string)
		sectionValue, ok := cellRectOf(cell)
		if !ok {
			fmt.Fprintf(&sb, "- cell%d: %s shape=%s name=%s\n", i+1, slot, shape, cname)
			continue
		}
		fmt.Fprintf(&sb, "- cell%d: slot=%s shape=%s name=%s x=%d y=%d w=%d h=%d\n",
			i+1, slot, shape, cname, int(sectionValue.coordinateX), int(sectionValue.coordinateY), int(sectionValue.widthValue), int(sectionValue.heightValue))
	}
	return sb.String()
}

// templateCellsOf 安全提取模板 components.cells。
func templateCellsOf(mapping map[string]interface{}) interface{} {
	comp, _ := mapping["components"].(map[string]interface{})
	if comp == nil {
		return nil
	}
	return comp["cells"]
}
