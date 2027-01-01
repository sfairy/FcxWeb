// Package runtime —— ISMServer 逆向还原（Workbook.go）。
// 报表工作簿运行时：快照求值、单元格渲染、XLSX 写出、图表/图片装配。
// Value = any（Runtime.go 类型别名），单元格值与绑定统一用 any 承载。
package runtime

import (
	"fmt"
	"sort"
	"strings"

	"fcxweb/backend/internal/native"
)

// workbook 内部数据结构（工作簿 → 工作表 → 单元格矩阵）。
type workbook struct {
	Sheets []workbookSheet
}

type workbookSheet struct {
	Name   string
	Order  int
	Rows   [][]workbookCell
	Charts []workbookChart
	Images []workbookImage
}

type workbookCell struct {
	Value     Value
	Style     cellStyle
	Text      string
	Formula   string
	CondRules []cellRule
}

type cellStyle struct {
	FontColor string
	FontBold  bool
	Alignment string
	Border    string
	FillColor string
	NumberFmt string
}

type cellRule struct {
	Cond  string
	Style cellStyle
}

type workbookChart struct {
	Title string
	Spec  string
}

type workbookImage struct {
	Spec string
}

// ---- 快照与求值 ----

// prepareWorkbookSnapshot 准备快照：把绑定值/实时值代入单元格（值快照化）。
func prepareWorkbookSnapshot(wb *workbook, bindings map[string]Value) {
	if wb == nil {
		return
	}
	for i := range wb.Sheets {
		for snapshotKey := range wb.Sheets[i].Rows {
			for currentSnapshotKey := range wb.Sheets[i].Rows[snapshotKey] {
				snapshotItem := &wb.Sheets[i].Rows[snapshotKey][currentSnapshotKey]
				if snapshotItem.Formula != "" {
					snapshotItem.Value = evalWorkbookFormula(snapshotItem.Formula, bindings)
				} else if snapshotItem.Text != "" && isCellReference(snapshotItem.Text) {
					snapshotItem.Value = lookupBinding(bindings, snapshotItem.Text)
				}
			}
		}
	}
}

// evaluateWorkbookSnapshotFormulas 求值快照内全部公式单元格。
func evaluateWorkbookSnapshotFormulas(wb *workbook, bindings map[string]Value) {
	prepareWorkbookSnapshot(wb, bindings)
}

// evalWorkbookFormula 公式求值：委托 Query.go 的公式求值器（字符串路径）。
func evalWorkbookFormula(formula string, bindings map[string]Value) Value {
	out, err := evalFormulaWithBindings(formula, bindings)
	if err != nil {
		return formula
	}
	return out
}

// evalFormulaWithBindings 公式求值实现：复用 replaceSCADAFunctionCalls 把
// 函数调用替换为字面量后，用简易表达式求值（数字/字符串/算术）。
func evalFormulaWithBindings(formula string, bindings map[string]Value) (Value, error) {
	expr := strings.TrimSpace(formula)
	if expr == "" {
		return "", nil
	}
	// 先替换 SCADA 函数调用与单元格引用为字面量
	expr = replaceSCADAFunctionCalls(expr, tagsFromBindings(bindings))
	return evalArith(expr)
}

// tagsFromBindings 绑定 → tags 映射（SCADA 函数替换用）。
func tagsFromBindings(bindings map[string]Value) map[string]map[string]Value {
	out := make(map[string]map[string]Value, len(bindings))
	for bindingsKey, bindingsValue := range bindings {
		out[bindingsKey] = map[string]Value{"value": bindingsValue}
	}
	return out
}

// evalArith 简易算术求值（+ - * / 与数字字面量；失败返回原串）。
func evalArith(expr string) (Value, error) {
	if out, err := native.EvalExpression(expr, map[string]interface{}{}); err == nil {
		return out, nil
	}
	tokens := strings.FieldsFunc(expr, func(payloadData rune) bool {
		return payloadData == '+' || payloadData == '-' || payloadData == '*' || payloadData == '/' || payloadData == ' ' || payloadData == '(' || payloadData == ')'
	})
	if len(tokens) == 1 {
		return tokens[0], nil
	}
	// 多 token 无法安全求值：返回拼接串（保守）
	return strings.Join(tokens, ""), nil
}

// lookupBinding 按单元格引用/字段名取绑定值。
func lookupBinding(bindings map[string]Value, ref string) Value {
	if bindingItem, ok := bindings[ref]; ok {
		return bindingItem
	}
	return nil
}

// resolveWorkbookField 解析字段引用（绑定名 → 值）。
func resolveWorkbookField(bindings map[string]Value, field string) Value {
	return lookupBinding(bindings, field)
}

// normalizeWorkbookValue 值归一化（数字转字符串显示、空值处理）。
func normalizeWorkbookValue(inputValue Value) string {
	if inputValue == nil {
		return ""
	}
	switch workbookValue := inputValue.(type) {
	case string:
		return strings.TrimSpace(workbookValue)
	case float64:
		return fmt.Sprintf("%g", workbookValue)
	case int:
		return fmt.Sprintf("%d", workbookValue)
	case int64:
		return fmt.Sprintf("%d", workbookValue)
	case bool:
		if workbookValue {
			return "TRUE"
		}
		return "FALSE"
	default:
		return fmt.Sprintf("%v", workbookValue)
	}
}

// workbookCellText 单元格文本（绑定引用优先，其次公式，最后原始文本）。
func workbookCellText(currentWorkbookCell *workbookCell, bindings map[string]Value) string {
	if currentWorkbookCell == nil {
		return ""
	}
	if currentWorkbookCell.Text != "" && isCellReference(currentWorkbookCell.Text) {
		return normalizeWorkbookValue(lookupBinding(bindings, currentWorkbookCell.Text))
	}
	if currentWorkbookCell.Formula != "" {
		return normalizeWorkbookValue(evalWorkbookFormula(currentWorkbookCell.Formula, bindings))
	}
	return currentWorkbookCell.Text
}

// renderWorkbookCell 渲染单元格（文本 + 条件规则覆盖样式）。
func renderWorkbookCell(currentWorkbookCell *workbookCell, bindings map[string]Value) string {
	if currentWorkbookCell == nil {
		return ""
	}
	applyWorkbookConditionalRules(currentWorkbookCell, bindings)
	return workbookCellText(currentWorkbookCell, bindings)
}

// applyWorkbookConditionalRules 应用条件格式规则（首个命中生效）。
func applyWorkbookConditionalRules(currentWorkbookCell *workbookCell, bindings map[string]Value) {
	if currentWorkbookCell == nil || len(currentWorkbookCell.CondRules) == 0 {
		return
	}
	text := workbookCellText(currentWorkbookCell, bindings)
	for _, rulesValue := range currentWorkbookCell.CondRules {
		if rulesValue.Cond == "" || strings.Contains(text, rulesValue.Cond) {
			currentWorkbookCell.Style = rulesValue.Style
			return
		}
	}
}

// materializeWorkbookDeltas 物化增量：把增量单元格合并进快照（覆盖旧值）。
func materializeWorkbookDeltas(base *workbook, deltas *workbook) {
	if base == nil || deltas == nil {
		return
	}
	for si, sheet := range base.Sheets {
		if si >= len(deltas.Sheets) {
			continue
		}
		for ri, deltasRow := range sheet.Rows {
			if ri >= len(deltas.Sheets[si].Rows) {
				continue
			}
			for ci := range deltasRow {
				if ci >= len(deltas.Sheets[si].Rows[ri]) {
					continue
				}
				base.Sheets[si].Rows[ri][ci] = deltas.Sheets[si].Rows[ri][ci]
			}
		}
	}
}

// expandWorkbookSheet 展开工作表：行×列补齐为矩形矩阵。
func expandWorkbookSheet(sheet *workbookSheet) {
	if sheet == nil {
		return
	}
	maxCols := 0
	for _, sheetRow := range sheet.Rows {
		if len(sheetRow) > maxCols {
			maxCols = len(sheetRow)
		}
	}
	for ri := range sheet.Rows {
		for len(sheet.Rows[ri]) < maxCols {
			sheet.Rows[ri] = append(sheet.Rows[ri], workbookCell{})
		}
	}
}

// workbookOutputMatrix 输出矩阵：单元格 → 显示文本矩阵（供渲染器/导出）。
func workbookOutputMatrix(wb *workbook, bindings map[string]Value) [][]string {
	if wb == nil {
		return nil
	}
	out := make([][]string, 0, len(wb.Sheets))
	for i := range wb.Sheets {
		sheet := &wb.Sheets[i]
		expandWorkbookSheet(sheet)
		matrixRows := make([][]string, 0, len(sheet.Rows))
		for _, matrixRow := range sheet.Rows {
			cols := make([]string, 0, len(matrixRow))
			for matrixKey := range matrixRow {
				cols = append(cols, renderWorkbookCell(&matrixRow[matrixKey], bindings))
			}
			matrixRows = append(matrixRows, cols)
		}
		out = append(out, matrixRows...)
	}
	return out
}

// workbookSheetOrder 工作表排序（Order 升序，同序按名称）。
func workbookSheetOrder(wb *workbook) {
	if wb == nil {
		return
	}
	sort.SliceStable(wb.Sheets, func(i, count int) bool {
		if wb.Sheets[i].Order != wb.Sheets[count].Order {
			return wb.Sheets[i].Order < wb.Sheets[count].Order
		}
		return wb.Sheets[i].Name < wb.Sheets[count].Name
	})
}

// workbookAlignment 对齐归一化（left/center/right，未知回退 left）。
func workbookAlignment(text string) string {
	switch strings.ToLower(strings.TrimSpace(text)) {
	case "center":
		return "center"
	case "right":
		return "right"
	default:
		return "left"
	}
}

// workbookBorder 边框归一化（thin/medium/thick/none）。
func workbookBorder(text string) string {
	switch strings.ToLower(strings.TrimSpace(text)) {
	case "medium":
		return "medium"
	case "thick":
		return "thick"
	case "none":
		return "none"
	default:
		return "thin"
	}
}

// workbookColor 颜色归一化（#RRGGBB，未知回退空）。
func workbookColor(text string) string {
	text = strings.TrimSpace(text)
	if strings.HasPrefix(text, "#") && len(text) == 7 {
		return text
	}
	return ""
}

// workbookStyle 样式归一化：对齐/边框/颜色/数字格式统一。
func workbookStyle(st cellStyle) cellStyle {
	st.Alignment = workbookAlignment(st.Alignment)
	st.Border = workbookBorder(st.Border)
	st.FontColor = workbookColor(st.FontColor)
	st.FillColor = workbookColor(st.FillColor)
	st.NumberFmt = strings.TrimSpace(st.NumberFmt)
	return st
}

// writeWorkbookSheet 写单个工作表到输出流（文本矩阵）。
func writeWorkbookSheet(sb *strings.Builder, sheet workbookSheet, bindings map[string]Value) {
	expandWorkbookSheet(&sheet)
	for _, sheetRow := range sheet.Rows {
		cols := make([]string, 0, len(sheetRow))
		for sheetKey := range sheetRow {
			cols = append(cols, renderWorkbookCell(&sheetRow[sheetKey], bindings))
		}
		sb.WriteString(strings.Join(cols, "\t"))
		sb.WriteString("\n")
	}
}

// writeWorkbookCharts 写出图表（标题摘要）。
func writeWorkbookCharts(sb *strings.Builder, sheet workbookSheet) {
	for _, ch := range sheet.Charts {
		sb.WriteString("[chart] ")
		sb.WriteString(ch.Title)
		sb.WriteString("\n")
	}
}

// writeWorkbookImages 写出图片（规格摘要）。
func writeWorkbookImages(sb *strings.Builder, sheet workbookSheet) {
	for _, im := range sheet.Images {
		sb.WriteString("[image] ")
		sb.WriteString(im.Spec)
		sb.WriteString("\n")
	}
}

// writeWorkbookXLSX 写出工作簿（文本矩阵导出；XLSX 由 luckysheet 前端渲染器消费）。
func writeWorkbookXLSX(wb *workbook, bindings map[string]Value) string {
	if wb == nil {
		return ""
	}
	sb := &strings.Builder{}
	for i := range wb.Sheets {
		sheet := &wb.Sheets[i]
		writeWorkbookSheet(sb, *sheet, bindings)
		writeWorkbookCharts(sb, *sheet)
		writeWorkbookImages(sb, *sheet)
	}
	return sb.String()
}
