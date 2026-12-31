// Package runtime —— 报表渲染、导出与公式辅助补齐。
package runtime

import (
	"bytes"
	"encoding/csv"
	"fmt"
	"html"
	"io"
	"math"
	"regexp"
	"sort"
	"strconv"
	"strings"
	"time"

	"github.com/tealeg/xlsx"
)

// writeCSVMatrix 将字符串矩阵写成 CSV。
func writeCSVMatrix(outputWriter io.Writer, matrix [][]string) error {
	if outputWriter == nil {
		return fmt.Errorf("runtime: 输出流为空")
	}
	writer := csv.NewWriter(outputWriter)
	for _, row := range matrix {
		if err := writer.Write(row); err != nil {
			return err
		}
	}
	writer.Flush()
	return writer.Error()
}

// writeOutput 按格式写出报表输出（csv/html/xlsx/pdf）。
func writeOutput(outputWriter io.Writer, format string, sheets map[string][][]string) error {
	if outputWriter == nil {
		return fmt.Errorf("runtime: 输出流为空")
	}
	format = normalizeFormat(format)
	if format == "html" {
		_, err := io.WriteString(outputWriter, renderHTML("report", sheets))
		return err
	}
	if format == "xlsx" {
		return writeXLSX(outputWriter, sheets)
	}
	if format == "pdf" {
		return writePDF(outputWriter, "report", sheets)
	}
	names := make([]string, 0, len(sheets))
	for name := range sheets {
		names = append(names, name)
	}
	sort.Strings(names)
	for _, name := range names {
		if err := writeCSVMatrix(outputWriter, sheets[name]); err != nil {
			return err
		}
	}
	return nil
}

// writeXLSX 将多工作表矩阵写成 xlsx。
func writeXLSX(outputWriter io.Writer, sheets map[string][][]string) error {
	if outputWriter == nil {
		return fmt.Errorf("runtime: 输出流为空")
	}
	file := xlsx.NewFile()
	names := make([]string, 0, len(sheets))
	for name := range sheets {
		names = append(names, name)
	}
	if len(names) == 0 {
		names = append(names, "Sheet1")
	}
	sort.Strings(names)
	for _, name := range names {
		sheet, err := file.AddSheet(safeSheetName(name))
		if err != nil {
			return err
		}
		for _, row := range sheets[name] {
			sheetRow := sheet.AddRow()
			for _, value := range row {
				cell := sheetRow.AddCell()
				cell.Value = value
			}
		}
	}
	var buf bytes.Buffer
	if err := file.Write(&buf); err != nil {
		return err
	}
	_, err := outputWriter.Write(buf.Bytes())
	return err
}

// writePDF 写出最小可用 PDF 文档（纯文本表格）。
func writePDF(outputWriter io.Writer, title string, sheets map[string][][]string) error {
	if outputWriter == nil {
		return fmt.Errorf("runtime: 输出流为空")
	}
	content := &strings.Builder{}
	content.WriteString("BT /F1 12 Tf 40 800 Td (")
	content.WriteString(pdfEscape(title))
	content.WriteString(") Tj ET\n")
	cursorY := 780
	names := make([]string, 0, len(sheets))
	for name := range sheets {
		names = append(names, name)
	}
	sort.Strings(names)
	for _, name := range names {
		content.WriteString(fmt.Sprintf("BT /F1 10 Tf 40 %d Td (%s) Tj ET\n", cursorY, pdfEscape(name)))
		cursorY -= 14
		for _, row := range sheets[name] {
			if cursorY < 40 {
				break
			}
			line := strings.Join(row, " | ")
			content.WriteString(fmt.Sprintf("BT /F1 9 Tf 40 %d Td (%s) Tj ET\n", cursorY, pdfEscape(line)))
			cursorY -= 12
		}
	}
	stream := content.String()
	objects := []string{
		"1 0 obj<< /Type /Catalog /Pages 2 0 R >>endobj\n",
		"2 0 obj<< /Type /Pages /Kids [3 0 R] /Count 1 >>endobj\n",
		"3 0 obj<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>endobj\n",
		"4 0 obj<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>endobj\n",
		fmt.Sprintf("5 0 obj<< /Length %d >>stream\n%s\nendstream endobj\n", len(stream), stream),
	}
	out := &strings.Builder{}
	out.WriteString("%PDF-1.4\n")
	offsets := make([]int, len(objects))
	for i, obj := range objects {
		offsets[i] = out.Len()
		out.WriteString(obj)
	}
	xref := out.Len()
	out.WriteString(fmt.Sprintf("xref\n0 %d\n0000000000 65535 f \n", len(objects)+1))
	for _, off := range offsets {
		out.WriteString(fmt.Sprintf("%010d 00000 n \n", off))
	}
	out.WriteString(fmt.Sprintf("trailer<< /Size %d /Root 1 0 R >>\nstartxref\n%d\n%%%%EOF\n", len(objects)+1, xref))
	_, err := io.WriteString(outputWriter, out.String())
	return err
}

func pdfEscape(text string) string {
	text = strings.ReplaceAll(text, "\\", "\\\\")
	text = strings.ReplaceAll(text, "(", "\\(")
	text = strings.ReplaceAll(text, ")", "\\)")
	return text
}

// renderHTML 将多工作表矩阵渲染为 HTML 文档。
func renderHTML(title string, sheets map[string][][]string) string {
	var sb strings.Builder
	sb.WriteString("<!DOCTYPE html><html><head><meta charset=\"utf-8\"><title>")
	sb.WriteString(html.EscapeString(title))
	sb.WriteString("</title><style>table{border-collapse:collapse;margin:12px 0}td{border:1px solid #ccc;padding:4px 8px}</style></head><body>")
	names := make([]string, 0, len(sheets))
	for name := range sheets {
		names = append(names, name)
	}
	sort.Strings(names)
	for _, name := range names {
		sb.WriteString("<h3>")
		sb.WriteString(html.EscapeString(name))
		sb.WriteString("</h3><table>")
		for _, row := range sheets[name] {
			sb.WriteString("<tr>")
			for _, cell := range row {
				sb.WriteString("<td>")
				sb.WriteString(html.EscapeString(cell))
				sb.WriteString("</td>")
			}
			sb.WriteString("</tr>")
		}
		sb.WriteString("</table>")
	}
	sb.WriteString("</body></html>")
	return sb.String()
}

// renderSchemaHTML 按报表 schema 渲染带标题的 HTML。
func renderSchemaHTML(schema map[string]any, sheets map[string][][]string) string {
	title := "report"
	if schema != nil {
		for _, key := range []string{"name", "title", "report_name"} {
			if value, ok := schema[key]; ok && fmt.Sprint(value) != "" {
				title = fmt.Sprint(value)
				break
			}
		}
	}
	return renderHTML(title, sheets)
}

// renderSchemaChartsHTML 按 schema 图表配置渲染 SVG 图表 HTML 片段。
func renderSchemaChartsHTML(schema map[string]any, charts []map[string]any) string {
	var sb strings.Builder
	for _, chart := range charts {
		title := ""
		if chart != nil {
			for _, key := range []string{"title", "name"} {
				if value, ok := chart[key]; ok {
					title = fmt.Sprint(value)
					break
				}
			}
			chartType := strings.ToLower(fmt.Sprint(chart["type"]))
			values := chartNumericValues(chart)
			if strings.Contains(chartType, "pie") {
				sb.WriteString(renderPieChartSVG(320, 220, values))
			} else {
				sb.WriteString(renderAxisChartSVG(320, 220, values))
			}
		}
		if title != "" {
			sb.WriteString("<div class=\"chart-title\">")
			sb.WriteString(html.EscapeString(title))
			sb.WriteString("</div>")
		}
	}
	_ = schema
	return sb.String()
}

func chartNumericValues(chart map[string]any) []float64 {
	for _, key := range []string{"values", "data", "series"} {
		switch value := chart[key].(type) {
		case []float64:
			return value
		case []int:
			out := make([]float64, len(value))
			for i, itemValue := range value {
				out[i] = float64(itemValue)
			}
			return out
		case []any:
			out := make([]float64, 0, len(value))
			for _, item := range value {
				if numericFloat, ok := numberValue(item); ok {
					out = append(out, numericFloat)
				}
			}
			return out
		}
	}
	return nil
}

// renderAxisChartSVG 渲染简单柱状坐标图 SVG。
func renderAxisChartSVG(width, height int, values []float64) string {
	if width <= 0 {
		width = 320
	}
	if height <= 0 {
		height = 220
	}
	var sb strings.Builder
	sb.WriteString(fmt.Sprintf(`<svg xmlns="http://www.w3.org/2000/svg" width="%d" height="%d" viewBox="0 0 %d %d">`, width, height, width, height))
	sb.WriteString(fmt.Sprintf(`<line x1="30" y1="%d" x2="%d" y2="%d" stroke="#999"/>`, height-20, width-10, height-20))
	sb.WriteString(fmt.Sprintf(`<line x1="30" y1="10" x2="30" y2="%d" stroke="#999"/>`, height-20))
	maxValue := 0.0
	for _, itemValue := range values {
		if itemValue > maxValue {
			maxValue = itemValue
		}
	}
	if maxValue <= 0 {
		maxValue = 1
	}
	plotH := float64(height - 35)
	barW := 0.0
	if len(values) > 0 {
		barW = float64(width-45) / float64(len(values)+1)
	}
	for i, itemValue := range values {
		if itemValue < 0 {
			itemValue = 0
		}
		barH := itemValue / maxValue * plotH
		posX := 35 + float64(i)*(barW+1)
		cursorY := float64(height-20) - barH
		sb.WriteString(fmt.Sprintf(`<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="#4a90d9"/>`, posX, cursorY, barW, barH))
	}
	sb.WriteString("</svg>")
	return sb.String()
}

// renderPieChartSVG 渲染简单饼图 SVG。
func renderPieChartSVG(width, height int, values []float64) string {
	if width <= 0 {
		width = 320
	}
	if height <= 0 {
		height = 220
	}
	cx := float64(width) / 2
	cy := float64(height) / 2
	radius := math.Min(float64(width), float64(height))/2 - 10
	total := 0.0
	for _, itemValue := range values {
		if itemValue > 0 {
			total += itemValue
		}
	}
	var sb strings.Builder
	sb.WriteString(fmt.Sprintf(`<svg xmlns="http://www.w3.org/2000/svg" width="%d" height="%d" viewBox="0 0 %d %d">`, width, height, width, height))
	if total <= 0 {
		sb.WriteString(fmt.Sprintf(`<circle cx="%.1f" cy="%.1f" r="%.1f" fill="#eee"/>`, cx, cy, radius))
		sb.WriteString("</svg>")
		return sb.String()
	}
	angle := -math.Pi / 2
	colors := []string{"#4a90d9", "#e67e22", "#2ecc71", "#9b59b6", "#e74c3c", "#1abc9c"}
	for i, itemValue := range values {
		if itemValue <= 0 {
			continue
		}
		delta := itemValue / total * 2 * math.Pi
		path := pieSlicePath(cx, cy, radius, angle, angle+delta)
		sb.WriteString(fmt.Sprintf(`<path d="%s" fill="%s"/>`, path, colors[i%len(colors)]))
		angle += delta
	}
	sb.WriteString("</svg>")
	return sb.String()
}

// pieSlicePath 生成扇形 SVG path。
func pieSlicePath(cx, cy, radius, start, end float64) string {
	x1 := cx + radius*math.Cos(start)
	y1 := cy + radius*math.Sin(start)
	x2 := cx + radius*math.Cos(end)
	y2 := cy + radius*math.Sin(end)
	large := 0
	if end-start > math.Pi {
		large = 1
	}
	return fmt.Sprintf("M %.2f %.2f L %.2f %.2f A %.2f %.2f 0 %d 1 %.2f %.2f Z", cx, cy, x1, y1, radius, radius, large, x2, y2)
}

// replaceCellBindings 替换文本中的 {field} / {{field}} 绑定为对应值。
func replaceCellBindings(text string, bindings map[string]Value) string {
	out := text
	for key, value := range bindings {
		replacement := valueToString(value)
		out = strings.ReplaceAll(out, "{{"+key+"}}", replacement)
		out = strings.ReplaceAll(out, "{"+key+"}", replacement)
	}
	return out
}

// replaceFormulaVariables 将公式中的变量名替换为字面量值。
func replaceFormulaVariables(formula string, vars map[string]Value) string {
	return replaceParameterFormulaNames(formula, vars)
}

// replaceParameterFormulaNames 将参数名按长度倒序替换为公式字面量。
func replaceParameterFormulaNames(formula string, params map[string]Value) string {
	names := make([]string, 0, len(params))
	for name := range params {
		if strings.TrimSpace(name) != "" {
			names = append(names, name)
		}
	}
	sort.Slice(names, func(i, otherIndex int) bool {
		if len(names[i]) != len(names[otherIndex]) {
			return len(names[i]) > len(names[otherIndex])
		}
		return names[i] < names[otherIndex]
	})
	out := formula
	for _, name := range names {
		out = strings.ReplaceAll(out, name, excelFormulaLiteral(params[name]))
	}
	return out
}

// reportBucket 将时间戳归入指定桶（默认按秒对齐）。
func reportBucket(ts time.Time, bucket time.Duration) time.Time {
	if bucket <= 0 {
		return ts
	}
	return ts.Truncate(bucket)
}

// reportChartAnchorStyle 将单元格引用转换为图表定位样式（left/top 像素）。
func reportChartAnchorStyle(ref string) string {
	ref = strings.TrimSpace(strings.ToUpper(ref))
	letters := ""
	digits := ""
	for i := 0; i < len(ref); i++ {
		character := ref[i]
		if character >= 'A' && character <= 'Z' {
			if digits != "" {
				break
			}
			letters += string(character)
		} else if character >= '0' && character <= '9' {
			digits += string(character)
		}
	}
	col := 0
	for i := 0; i < len(letters); i++ {
		col = col*26 + int(letters[i]-'A'+1)
	}
	row, _ := strconv.Atoi(digits)
	if col <= 0 {
		col = 1
	}
	if row <= 0 {
		row = 1
	}
	return fmt.Sprintf("left:%dpx;top:%dpx;", (col-1)*80, (row-1)*24)
}

// reportChartFields 从图表配置提取引用的字段列表。
func reportChartFields(chart map[string]any) []string {
	if chart == nil {
		return nil
	}
	keys := []string{"fields", "dimensions", "metrics", "series", "category", "value"}
	seen := map[string]bool{}
	var out []string
	add := func(text string) {
		text = strings.TrimSpace(text)
		if text != "" && !seen[text] {
			seen[text] = true
			out = append(out, text)
		}
	}
	for _, key := range keys {
		switch value := chart[key].(type) {
		case string:
			add(value)
		case []string:
			for _, item := range value {
				add(item)
			}
		case []any:
			for _, item := range value {
				add(fmt.Sprint(item))
			}
		}
	}
	return out
}

// reportConditionMatches 判断条件表达式是否匹配指定数据行。
func reportConditionMatches(cond string, row Row) bool {
	cond = strings.TrimSpace(cond)
	if cond == "" {
		return true
	}
	if out, err := evalFormulaWithBindings(cond, row); err == nil {
		if booleanValue, ok := out.(bool); ok {
			return booleanValue
		}
		if number, ok := numberValue(out); ok {
			return number != 0
		}
	}
	return false
}

// reportParameterValues 归一化报表参数为运行时值表。
func reportParameterValues(params map[string]any) map[string]Value {
	return runtimeParameters(params)
}

var rangeDurationRe = regexp.MustCompile(`(?i)^(?:last|最近)?\s*(\d+)\s*(s|sec|m|min|h|d|w)$`)

// resolveRangeAt 解析相对/绝对时间范围表达式。
func resolveRangeAt(text string, at time.Time) (time.Time, time.Time, bool) {
	text = strings.TrimSpace(text)
	if text == "" {
		return time.Time{}, time.Time{}, false
	}
	if at.IsZero() {
		at = time.Now()
	}
	if parts := strings.Split(text, "~"); len(parts) == 2 {
		start := parseTimeAt(strings.TrimSpace(parts[0]))
		end := parseTimeAt(strings.TrimSpace(parts[1]))
		if !start.IsZero() && !end.IsZero() {
			return start, end, true
		}
	}
	if strings.Contains(text, "..") {
		parts := strings.SplitN(text, "..", 2)
		start := parseTimeAt(strings.TrimSpace(parts[0]))
		end := parseTimeAt(strings.TrimSpace(parts[1]))
		if !start.IsZero() && !end.IsZero() {
			return start, end, true
		}
	}
	if start := parseTimeAt(text); !start.IsZero() {
		return start, at, true
	}
	if matches := rangeDurationRe.FindStringSubmatch(text); len(matches) == 3 {
		number, _ := strconv.Atoi(matches[1])
		unit := strings.ToLower(matches[2])
		var duration time.Duration
		switch unit {
		case "s", "sec":
			duration = time.Duration(number) * time.Second
		case "m", "min":
			duration = time.Duration(number) * time.Minute
		case "h":
			duration = time.Duration(number) * time.Hour
		case "d":
			duration = time.Duration(number) * 24 * time.Hour
		case "w":
			duration = time.Duration(number) * 7 * 24 * time.Hour
		}
		if duration > 0 {
			return at.Add(-duration), at, true
		}
	}
	return time.Time{}, time.Time{}, false
}

// resolveReportPeriodAt 解析报表周期（today/yesterday/week/month/year 或相对时长）。
func resolveReportPeriodAt(period string, at time.Time) (time.Time, time.Time) {
	if at.IsZero() {
		at = time.Now()
	}
	switch strings.ToLower(strings.TrimSpace(period)) {
	case "today", "day":
		start := time.Date(at.Year(), at.Month(), at.Day(), 0, 0, 0, 0, at.Location())
		return start, start.Add(24 * time.Hour)
	case "yesterday":
		start := time.Date(at.Year(), at.Month(), at.Day(), 0, 0, 0, 0, at.Location()).Add(-24 * time.Hour)
		return start, start.Add(24 * time.Hour)
	case "week":
		start := time.Date(at.Year(), at.Month(), at.Day(), 0, 0, 0, 0, at.Location())
		for start.Weekday() != time.Monday {
			start = start.Add(-24 * time.Hour)
		}
		return start, start.Add(7 * 24 * time.Hour)
	case "month":
		start := time.Date(at.Year(), at.Month(), 1, 0, 0, 0, 0, at.Location())
		return start, start.AddDate(0, 1, 0)
	case "year":
		start := time.Date(at.Year(), 1, 1, 0, 0, 0, 0, at.Location())
		return start, start.AddDate(1, 0, 0)
	}
	if start, end, ok := resolveRangeAt(period, at); ok {
		return start, end
	}
	start := time.Date(at.Year(), at.Month(), at.Day(), 0, 0, 0, 0, at.Location())
	return start, at
}

// schemaOutputKeys 收集报表 schema 中声明的输出键。
func schemaOutputKeys(schema map[string]any) []string {
	seen := map[string]bool{}
	var out []string
	add := func(key string) {
		key = strings.TrimSpace(key)
		if key != "" && !seen[key] {
			seen[key] = true
			out = append(out, key)
		}
	}
	for _, top := range []string{"outputs", "output_keys", "columns", "fields"} {
		switch value := schema[top].(type) {
		case []string:
			for _, item := range value {
				add(item)
			}
		case []any:
			for _, item := range value {
				if mapping, ok := item.(map[string]any); ok {
					for _, key := range []string{"key", "name", "field", "id"} {
						if itemValue, found := mapping[key]; found {
							add(fmt.Sprint(itemValue))
							break
						}
					}
				} else {
					add(fmt.Sprint(item))
				}
			}
		case map[string]any:
			for key := range value {
				add(key)
			}
		}
	}
	sort.Strings(out)
	return out
}

var cellRefRe = regexp.MustCompile(`(\$?[A-Za-z]{1,3})(\$?)(\d+)`)

// shiftFormulaRows 平移公式中的单元格行引用。
func shiftFormulaRows(formula string, delta int) string {
	if delta == 0 {
		return formula
	}
	return cellRefRe.ReplaceAllStringFunc(formula, func(ref string) string {
		return cellRefRe.ReplaceAllStringFunc(ref, func(inner string) string {
			matches := cellRefRe.FindStringSubmatch(inner)
			if len(matches) != 4 {
				return inner
			}
			row, err := strconv.Atoi(matches[3])
			if err != nil {
				return inner
			}
			row += delta
			if row < 1 {
				row = 1
			}
			return matches[1] + matches[2] + strconv.Itoa(row)
		})
	})
}

// shiftObjectRows 平移对象行内的行号字段。
func shiftObjectRows(rows []Row, delta int) []Row {
	if delta == 0 || len(rows) == 0 {
		return rows
	}
	out := make([]Row, len(rows))
	for i, row := range rows {
		clone := make(Row, len(row))
		for key, value := range row {
			clone[key] = value
		}
		for _, key := range []string{"row", "row_index", "Row", "RowIndex"} {
			if raw, ok := clone[key]; ok {
				if number, ok := numberValue(raw); ok {
					next := int(number) + delta
					if next < 1 {
						next = 1
					}
					clone[key] = next
				}
			}
		}
		out[i] = clone
	}
	return out
}

func numberValue(value any) (float64, bool) {
	switch itemValue := value.(type) {
	case int:
		return float64(itemValue), true
	case int64:
		return float64(itemValue), true
	case float32:
		return float64(itemValue), true
	case float64:
		return itemValue, true
	case string:
		numericFloat, err := strconv.ParseFloat(strings.TrimSpace(itemValue), 64)
		if err == nil {
			return numericFloat, true
		}
	}
	return 0, false
}
