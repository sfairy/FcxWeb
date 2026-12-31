// Package controllers —— ISMServer 逆向还原（FinsCtl.go）。
// Fins（欧姆龙）设备点位批量导入辅助：CSV 解析与实时数据校验。
package controllers

import (
	"encoding/csv"
	"errors"
	"fmt"
	"strconv"
	"strings"

	"ISMServer/models"
)

// finsImportColumnNames Fins 导入表头列定义（顺序与模板一致）
var finsImportColumnNames = []string{
	"名称", "区域", "CIO", "地址", "位", "字数", "字序", "字节位置",
	"数据类型", "单位", "转换表达式", "描述",
}

// finsImportColumns 按表头建立列名到列索引的映射（用于按列名读取单元格）。
func finsImportColumns(header []string) map[string]int {
	header = normalizeFinsImportHeader(header)
	columns := make(map[string]int, len(header))
	for index, name := range header {
		if name != "" {
			columns[name] = index
		}
	}
	return columns
}

// normalizeFinsImportHeader 归一化表头：去 BOM/空白，未知列忽略
func normalizeFinsImportHeader(row []string) []string {
	out := make([]string, len(row))
	for i, value := range row {
		value = strings.TrimSpace(strings.TrimPrefix(value, "\ufeff"))
		out[i] = value
	}
	return out
}

// finsImportRowHasData 判断一行是否含有效数据（全空行跳过）
func finsImportRowHasData(row []string) bool {
	for _, value := range row {
		if strings.TrimSpace(value) != "" {
			return true
		}
	}
	return false
}

// finsImportCell 按列名取单元格值（越界返回空串）
func finsImportCell(row []string, col string) string {
	columns := finsImportColumns(row)
	index, ok := columns[col]
	if !ok {
		for i, value := range finsImportColumnNames {
			if value == col {
				index, ok = i, i < len(row)
				break
			}
		}
	}
	if !ok || index >= len(row) {
		return ""
	}
	return strings.TrimSpace(row[index])
}

// finsImportInt 解析整型单元格（空/非法返回 0）
func finsImportInt(row []string, col string) int {
	number, _ := strconv.Atoi(finsImportCell(row, col))
	return number
}

// finsImportDataType 归一化数据类型单元格为模型 Type 字段值
func finsImportDataType(row []string) string {
	text := strings.ToLower(finsImportCell(row, "数据类型"))
	switch text {
	case "bool", "位":
		return "bool"
	case "int", "short", "ushort", "int16", "uint16", "dint", " dword":
		return "int"
	case "float", "real":
		return "float"
	case "string", "字符串":
		return "string"
	default:
		return "int"
	}
}

// parseFinsImportRow 将一行 CSV 解析为 Fins 点位模型（非法行返回错误）
func parseFinsImportRow(row []string, auth, muid string) (*models.FinsDevicesDataModel, error) {
	name := finsImportCell(row, "名称")
	if name == "" {
		return nil, errors.New("名称为空")
	}
	finsDevicesDataModel := &models.FinsDevicesDataModel{
		Name:                 name,
		Area:                 finsImportCell(row, "区域"),
		EmBank:               finsImportInt(row, "CIO"),
		Address:              finsImportInt(row, "地址"),
		Bit:                  finsImportInt(row, "位"),
		WordCount:            finsImportInt(row, "字数"),
		Uuid:                 models.RandString(16),
		Auth:                 auth,
		Type:                 finsImportDataType(row),
		Muid:                 muid,
		DataUnit:             finsImportCell(row, "单位"),
		ConversionExpression: finsImportCell(row, "转换表达式"),
		Description:          finsImportCell(row, "描述"),
	}
	if wo := finsImportCell(row, "字序"); wo != "" {
		finsDevicesDataModel.WordOrder = wo
	}
	if bp := finsImportCell(row, "字节位置"); bp != "" {
		finsDevicesDataModel.BytePosition = bp
	}
	if finsDevicesDataModel.WordCount == 0 {
		finsDevicesDataModel.WordCount = 1
	}
	return finsDevicesDataModel, nil
}

// readFinsImport 解析上传的 Fins 导入文件（CSV），返回点位模型列表
func readFinsImport(data []byte, auth, muid string) ([]*models.FinsDevicesDataModel, []string) {
	modelsList := make([]*models.FinsDevicesDataModel, 0)
	warnings := make([]string, 0)
	value := csv.NewReader(strings.NewReader(string(data)))
	value.FieldsPerRecord = -1
	records, err := value.ReadAll()
	if err != nil {
		warnings = append(warnings, "CSV 解析失败: "+err.Error())
		return modelsList, warnings
	}
	for idx, row := range records {
		if idx == 0 {
			continue // 表头
		}
		if !finsImportRowHasData(row) {
			continue
		}
		value2, err := parseFinsImportRow(normalizeFinsImportHeader(row), auth, muid)
		if err != nil {
			warnings = append(warnings, fmt.Sprintf("第 %d 行: %v", idx+1, err))
			continue
		}
		modelsList = append(modelsList, value2)
	}
	return modelsList, warnings
}

// finsMessage 返回 Fins 协议导入结果消息
func finsMessage(imported int, warnings []string) string {
	msg := fmt.Sprintf("导入完成，成功 %d 条", imported)
	if len(warnings) > 0 {
		msg += fmt.Sprintf("，告警 %d 条", len(warnings))
	}
	return msg
}

// finsPackageRealDataAuth 返回 Fins 实时数据校验所需的鉴权标识（项目内设备 auth 前缀）
func finsPackageRealDataAuth(auth string) string {
	auth = strings.TrimSpace(auth)
	if auth == "" {
		return "fins"
	}
	return auth
}

// validateFinsPackageRealData 校验 Fins 实时数据行：地址/字数/类型合法性
func validateFinsPackageRealData(finsDevicesDataModel *models.FinsDevicesDataModel) error {
	if finsDevicesDataModel == nil {
		return errors.New("点位为空")
	}
	if finsDevicesDataModel.Name == "" {
		return errors.New("名称为空")
	}
	if finsDevicesDataModel.Address < 0 || finsDevicesDataModel.Address > 65535 {
		return errors.New("地址越界")
	}
	if finsDevicesDataModel.WordCount < 1 || finsDevicesDataModel.WordCount > 100 {
		return errors.New("字数非法")
	}
	if finsDevicesDataModel.Bit < 0 || finsDevicesDataModel.Bit > 15 {
		return errors.New("位非法")
	}
	switch finsDevicesDataModel.Type {
	case "bool", "int", "float", "string":
	default:
		return errors.New("未知数据类型: " + finsDevicesDataModel.Type)
	}
	return nil
}
