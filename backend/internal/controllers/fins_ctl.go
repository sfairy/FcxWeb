// Package controllers —— ISMServer 逆向还原（FinsCtl.go）。
// Fins（欧姆龙）设备点位批量导入辅助：CSV 解析与实时数据校验。
package controllers

import (
	"encoding/csv"
	"errors"
	"fcxweb/backend/internal/service"
	"fmt"
	"strconv"
	"strings"

	"fcxweb/backend/internal/models"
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
	for columnsIndex, columnsName := range header {
		if columnsName != "" {
			columns[columnsName] = columnsIndex
		}
	}
	return columns
}

// normalizeFinsImportHeader 归一化表头：去 BOM/空白，未知列忽略
func normalizeFinsImportHeader(databaseRow []string) []string {
	out := make([]string, len(databaseRow))
	for i, headerValue := range databaseRow {
		headerValue = strings.TrimSpace(strings.TrimPrefix(headerValue, "\ufeff"))
		out[i] = headerValue
	}
	return out
}

// finsImportRowHasData 判断一行是否含有效数据（全空行跳过）
func finsImportRowHasData(databaseRow []string) bool {
	for _, importValue := range databaseRow {
		if strings.TrimSpace(importValue) != "" {
			return true
		}
	}
	return false
}

// finsImportCell 按列名取单元格值（越界返回空串）
func finsImportCell(databaseRow []string, col string) string {
	columns := finsImportColumns(databaseRow)
	cellIndex, ok := columns[col]
	if !ok {
		for i, cellValue := range finsImportColumnNames {
			if cellValue == col {
				cellIndex, ok = i, i < len(databaseRow)
				break
			}
		}
	}
	if !ok || cellIndex >= len(databaseRow) {
		return ""
	}
	return strings.TrimSpace(databaseRow[cellIndex])
}

// finsImportInt 解析整型单元格（空/非法返回 0）
func finsImportInt(databaseRow []string, col string) int {
	number, _ := strconv.Atoi(finsImportCell(databaseRow, col))
	return number
}

// finsImportDataType 归一化数据类型单元格为模型 Type 字段值
func finsImportDataType(databaseRow []string) string {
	text := strings.ToLower(finsImportCell(databaseRow, "数据类型"))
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
func parseFinsImportRow(databaseRow []string, auth, muid string) (*models.FinsDevicesDataModel, error) {
	importName := finsImportCell(databaseRow, "名称")
	if importName == "" {
		return nil, errors.New("名称为空")
	}
	finsDevicesDataModel := &models.FinsDevicesDataModel{
		Name:                 importName,
		Area:                 finsImportCell(databaseRow, "区域"),
		EmBank:               finsImportInt(databaseRow, "CIO"),
		Address:              finsImportInt(databaseRow, "地址"),
		Bit:                  finsImportInt(databaseRow, "位"),
		WordCount:            finsImportInt(databaseRow, "字数"),
		Uuid:                 service.RandString(16),
		Auth:                 auth,
		Type:                 finsImportDataType(databaseRow),
		Muid:                 muid,
		DataUnit:             finsImportCell(databaseRow, "单位"),
		ConversionExpression: finsImportCell(databaseRow, "转换表达式"),
		Description:          finsImportCell(databaseRow, "描述"),
	}
	if wo := finsImportCell(databaseRow, "字序"); wo != "" {
		finsDevicesDataModel.WordOrder = wo
	}
	if bp := finsImportCell(databaseRow, "字节位置"); bp != "" {
		finsDevicesDataModel.BytePosition = bp
	}
	if finsDevicesDataModel.WordCount == 0 {
		finsDevicesDataModel.WordCount = 1
	}
	return finsDevicesDataModel, nil
}

// readFinsImport 解析上传的 Fins 导入文件（CSV），返回点位模型列表
func readFinsImport(payloadBuffer []byte, auth, muid string) ([]*models.FinsDevicesDataModel, []string) {
	modelsList := make([]*models.FinsDevicesDataModel, 0)
	warnings := make([]string, 0)
	importValue := csv.NewReader(strings.NewReader(string(payloadBuffer)))
	importValue.FieldsPerRecord = -1
	importRecords, err := importValue.ReadAll()
	if err != nil {
		warnings = append(warnings, "CSV 解析失败: "+err.Error())
		return modelsList, warnings
	}
	for importIndex, importRow := range importRecords {
		if importIndex == 0 {
			continue // 表头
		}
		if !finsImportRowHasData(importRow) {
			continue
		}
		currentImportValue, err := parseFinsImportRow(normalizeFinsImportHeader(importRow), auth, muid)
		if err != nil {
			warnings = append(warnings, fmt.Sprintf("第 %d 行: %v", importIndex+1, err))
			continue
		}
		modelsList = append(modelsList, currentImportValue)
	}
	return modelsList, warnings
}

// finsMessage 返回 Fins 协议导入结果消息
func finsMessage(imported int, warnings []string) string {
	currentFinsMessage := fmt.Sprintf("导入完成，成功 %d 条", imported)
	if len(warnings) > 0 {
		currentFinsMessage += fmt.Sprintf("，告警 %d 条", len(warnings))
	}
	return currentFinsMessage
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
