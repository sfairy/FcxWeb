// Package recipe —— ISMServer 逆向还原（excel.go）。
// 配方 Excel 导入/导出与模板构建（不依赖第三方 xlsx 库，按 CSV 兼容的分隔文本行处理）。
package recipe

import (
	"errors"
	"fmt"
	"strconv"
	"strings"
)

// 导入列顺序：设备键、点位键、设备名、点位名、值、是否校验、偏差
var recipeImportColumns = []string{"device_key", "point_key", "device_name", "data_name", "value", "verify", "tolerance"}

// recipeImportColumnIndexes 返回列名 → 列下标的映射。
func recipeImportColumnIndexes() map[string]int {
	m := make(map[string]int, len(recipeImportColumns))
	for i, c := range recipeImportColumns {
		m[c] = i
	}
	return m
}

// splitCSVLine 按逗号切分并去除空白（不处理引号内的逗号，配方导入模板不含逗号值）。
func splitCSVLine(line string) []string {
	parts := strings.Split(line, ",")
	for i := range parts {
		parts[i] = strings.TrimSpace(parts[i])
	}
	return parts
}

// cellAt 安全取下标单元格。
func cellAt(cols []string, idx int) string {
	if idx < 0 || idx >= len(cols) {
		return ""
	}
	return cols[idx]
}

// recipeRowHasData 判断一行是否存在有效数据（至少含设备键与点位键）。
func recipeRowHasData(cols []string) bool {
	idx := recipeImportColumnIndexes()
	return cellAt(cols, idx["device_key"]) != "" && cellAt(cols, idx["point_key"]) != ""
}

// parseIntCell 解析整型单元格。
func parseIntCell(s string) (int, error) {
	s = strings.TrimSpace(s)
	if s == "" {
		return 0, nil
	}
	return strconv.Atoi(s)
}

// parseFloatCell 解析浮点单元格。
func parseFloatCell(s string) (float64, error) {
	s = strings.TrimSpace(s)
	if s == "" {
		return 0, nil
	}
	return strconv.ParseFloat(s, 64)
}

// parseBoolCell 解析布尔单元格（1/true/yes/y/是 视为真）。
func parseBoolCell(s string) (bool, error) {
	s = strings.TrimSpace(strings.ToLower(s))
	switch s {
	case "", "0", "false", "no", "n", "否":
		return false, nil
	case "1", "true", "yes", "y", "是":
		return true, nil
	default:
		return false, fmt.Errorf("recipe: 布尔单元格取值非法: %q", s)
	}
}

// ParseImport 解析导入文本（每行一条明细，首行为表头）。
// 表头缺失或列不识别时按默认列顺序解析。
func ParseImport(content string) ([]Item, error) {
	lines := strings.Split(strings.ReplaceAll(content, "\r\n", "\n"), "\n")
	idx := recipeImportColumnIndexes()
	items := make([]Item, 0, len(lines))
	for i, line := range lines {
		if strings.TrimSpace(line) == "" || strings.HasPrefix(strings.TrimSpace(line), "#") {
			continue
		}
		cols := splitCSVLine(line)
		if i == 0 {
			// 表头：若首列名命中已知列则重建下标映射
			if _, ok := idx[strings.ToLower(cols[0])]; ok {
				for pos, c := range cols {
					key := strings.ToLower(strings.TrimSpace(c))
					if _, known := idx[key]; known {
						idx[key] = pos
					}
				}
			}
			continue
		}
		if !recipeRowHasData(cols) {
			continue
		}
		verify, err := parseBoolCell(cellAt(cols, idx["verify"]))
		if err != nil {
			return nil, fmt.Errorf("recipe: 第 %d 行 %w", i+1, err)
		}
		items = append(items, Item{
			DeviceKey:  cellAt(cols, idx["device_key"]),
			PointKey:   cellAt(cols, idx["point_key"]),
			DeviceName: cellAt(cols, idx["device_name"]),
			DataName:   cellAt(cols, idx["data_name"]),
			Value:      cellAt(cols, idx["value"]),
			Verify:     verify,
			Tolerance:  cellAt(cols, idx["tolerance"]),
		})
	}
	sortItems(items)
	if len(items) == 0 {
		return nil, errors.New("recipe: 导入内容为空")
	}
	return items, nil
}

// BuildExport 将明细导出为 CSV 兼容文本（含表头）。
func BuildExport(items []Item) string {
	var b strings.Builder
	b.WriteString(strings.Join(recipeImportColumns, ",") + "\n")
	for _, it := range items {
		cells := []string{
			it.DeviceKey, it.PointKey, it.DeviceName, it.DataName, it.Value,
			strconv.FormatBool(it.Verify), it.Tolerance,
		}
		for i, c := range cells {
			if i > 0 {
				b.WriteByte(',')
			}
			b.WriteString(strings.ReplaceAll(strings.TrimSpace(c), "\n", " "))
		}
		b.WriteByte('\n')
	}
	return b.String()
}

// BuildTemplate 构建导入模板文本（表头 + 示例行）。
func BuildTemplate() string {
	return BuildExport([]Item{{
		DeviceKey:  "device_uuid",
		PointKey:   "model_data_uuid",
		DeviceName: "1#变压器",
		DataName:   "目标温度",
		Value:      "60",
		Verify:     true,
	}})
}

// recipeCell 组装明细项的单元格值（用于导出/展示统一编码）。
func recipeCell(v interface{}) string {
	switch t := v.(type) {
	case string:
		return strings.TrimSpace(t)
	case bool:
		return strconv.FormatBool(t)
	case int:
		return strconv.Itoa(t)
	case float64:
		return strconv.FormatFloat(t, 'f', -1, 64)
	case nil:
		return ""
	default:
		return fmt.Sprintf("%v", t)
	}
}

// writeFieldCell 将写入结果字段渲染为单元格文本。
func writeFieldCell(f, v string) string { return f + "=" + strings.TrimSpace(v) }
