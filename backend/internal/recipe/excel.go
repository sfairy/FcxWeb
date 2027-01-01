// Package recipe —— ISMServer 逆向还原（Excel.go）。
// 配方 Excel 导入/导出与模板构建（不依赖第三方 xlsx 库，按 CSV 兼容的分隔文本行处理）。
package recipe

import (
	"bytes"
	"errors"
	"fmt"
	"strconv"
	"strings"

	xlst "github.com/ivahaev/go-xlsx-templater"
	"github.com/tealeg/xlsx"
)

// 导入列顺序：设备键、点位键、设备名、点位名、值、是否校验、偏差
var recipeImportColumns = []string{"device_key", "point_key", "device_name", "data_name", "value", "verify", "tolerance"}

// recipeImportColumnIndexes 返回列名 → 列下标的映射。
func recipeImportColumnIndexes() map[string]int {
	mapping := make(map[string]int, len(recipeImportColumns))
	for i, indexesValue := range recipeImportColumns {
		mapping[indexesValue] = i
	}
	return mapping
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
func cellAt(cols []string, itemIndex int) string {
	if itemIndex < 0 || itemIndex >= len(cols) {
		return ""
	}
	return cols[itemIndex]
}

// recipeRowHasData 判断一行是否存在有效数据（至少含设备键与点位键）。
func recipeRowHasData(cols []string) bool {
	rowIndex := recipeImportColumnIndexes()
	return cellAt(cols, rowIndex["device_key"]) != "" && cellAt(cols, rowIndex["point_key"]) != ""
}

// parseIntCell 解析整型单元格。
func parseIntCell(text string) (int, error) {
	text = strings.TrimSpace(text)
	if text == "" {
		return 0, nil
	}
	return strconv.Atoi(text)
}

// parseFloatCell 解析浮点单元格。
func parseFloatCell(text string) (float64, error) {
	text = strings.TrimSpace(text)
	if text == "" {
		return 0, nil
	}
	return strconv.ParseFloat(text, 64)
}

// parseBoolCell 解析布尔单元格（1/true/yes/y/是 视为真）。
func parseBoolCell(text string) (bool, error) {
	text = strings.TrimSpace(strings.ToLower(text))
	switch text {
	case "", "0", "false", "no", "n", "否":
		return false, nil
	case "1", "true", "yes", "y", "是":
		return true, nil
	default:
		return false, fmt.Errorf("recipe: 布尔单元格取值非法: %q", text)
	}
}

// ParseImport 解析导入文本（每行一条明细，首行为表头）。
// 表头缺失或列不识别时按默认列顺序解析。
func ParseImport(content string) ([]Item, error) {
	lines := strings.Split(strings.ReplaceAll(content, "\r\n", "\n"), "\n")
	importIndex := recipeImportColumnIndexes()
	importList := make([]Item, 0, len(lines))
	for i, line := range lines {
		if strings.TrimSpace(line) == "" || strings.HasPrefix(strings.TrimSpace(line), "#") {
			continue
		}
		cols := splitCSVLine(line)
		if i == 0 {
			// 表头：若首列名命中已知列则重建下标映射
			if _, ok := importIndex[strings.ToLower(cols[0])]; ok {
				for pos, importValue := range cols {
					importKey := strings.ToLower(strings.TrimSpace(importValue))
					if _, known := importIndex[importKey]; known {
						importIndex[importKey] = pos
					}
				}
			}
			continue
		}
		if !recipeRowHasData(cols) {
			continue
		}
		verify, err := parseBoolCell(cellAt(cols, importIndex["verify"]))
		if err != nil {
			return nil, fmt.Errorf("recipe: 第 %d 行 %w", i+1, err)
		}
		importList = append(importList, Item{
			DeviceKey:  cellAt(cols, importIndex["device_key"]),
			PointKey:   cellAt(cols, importIndex["point_key"]),
			DeviceName: cellAt(cols, importIndex["device_name"]),
			DataName:   cellAt(cols, importIndex["data_name"]),
			Value:      cellAt(cols, importIndex["value"]),
			Verify:     verify,
			Tolerance:  cellAt(cols, importIndex["tolerance"]),
		})
	}
	sortItems(importList)
	if len(importList) == 0 {
		return nil, errors.New("recipe: 导入内容为空")
	}
	return importList, nil
}

// BuildExport 将明细导出为 CSV 兼容文本（含表头）。
func BuildExport(itemList []Item) string {
	var builder strings.Builder
	builder.WriteString(strings.Join(recipeImportColumns, ",") + "\n")
	for _, it := range itemList {
		cells := []string{
			it.DeviceKey, it.PointKey, it.DeviceName, it.DataName, it.Value,
			strconv.FormatBool(it.Verify), it.Tolerance,
		}
		for i, exportValue := range cells {
			if i > 0 {
				builder.WriteByte(',')
			}
			builder.WriteString(strings.ReplaceAll(strings.TrimSpace(exportValue), "\n", " "))
		}
		builder.WriteByte('\n')
	}
	return builder.String()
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
func recipeCell(rawFieldValue interface{}) string {
	switch cellValue := rawFieldValue.(type) {
	case string:
		return strings.TrimSpace(cellValue)
	case bool:
		return strconv.FormatBool(cellValue)
	case int:
		return strconv.Itoa(cellValue)
	case float64:
		return strconv.FormatFloat(cellValue, 'f', -1, 64)
	case nil:
		return ""
	default:
		return fmt.Sprintf("%v", cellValue)
	}
}

// writeFieldCell 将写入结果字段渲染为单元格文本。
func writeFieldCell(text, observedText string) string {
	return text + "=" + strings.TrimSpace(observedText)
}

// xlsxTemplate 生成 recipe 导入模板的 xlsx 字节（表头 + 示例行占位）。
func xlsxTemplate() ([]byte, error) {
	templateValue := xlsx.NewFile()
	sh, err := templateValue.AddSheet("recipe")
	if err != nil {
		return nil, err
	}
	templateRow := sh.AddRow()
	for _, currentTemplateValue := range recipeImportColumns {
		templateRow.AddCell().SetString(currentTemplateValue)
	}
	resultValue := sh.AddRow()
	for _, textContent := range []string{"{{.DeviceKey}}", "{{.PointKey}}", "{{.DeviceName}}", "{{.DataName}}", "{{.Value}}", "{{.Verify}}", "{{.Tolerance}}"} {
		resultValue.AddCell().SetString(textContent)
	}
	payloadBytes := new(bytes.Buffer)
	if err := templateValue.Write(payloadBytes); err != nil {
		return nil, err
	}
	return payloadBytes.Bytes(), nil
}

// ExportXLSX 使用 go-xlsx-templater 按模板渲染配方明细为 xlsx 字节。
func ExportXLSX(itemList []Item) ([]byte, error) {
	tpl, err := xlsxTemplate()
	if err != nil {
		return nil, err
	}
	xl, err := xlst.NewFromBinary(tpl)
	if err != nil {
		return nil, err
	}
	xlsxRows := make([]map[string]interface{}, 0, len(itemList))
	for _, it := range itemList {
		xlsxRows = append(xlsxRows, map[string]interface{}{
			"DeviceKey": it.DeviceKey, "PointKey": it.PointKey, "DeviceName": it.DeviceName,
			"DataName": it.DataName, "Value": it.Value, "Verify": it.Verify, "Tolerance": it.Tolerance,
		})
	}
	// 模板第 2 行为单行占位，多行时使用 range 语义替换为表格数据。
	if err := xl.Render(map[string]interface{}{"Rows": xlsxRows}); err != nil {
		return nil, err
	}
	payloadBytes := new(bytes.Buffer)
	if err := xl.Write(payloadBytes); err != nil {
		return nil, err
	}
	return payloadBytes.Bytes(), nil
}
