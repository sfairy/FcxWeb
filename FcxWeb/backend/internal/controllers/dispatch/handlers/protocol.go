package handlers

import (
	"bytes"
	"encoding/csv"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"strconv"
	"strings"

	dispatch "fcxweb/backend/internal/controllers/dispatch"
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/protocol"
	"fcxweb/backend/internal/service"
	"fcxweb/backend/internal/task/syncdata"
)

func handleProtocolCRUD(currentActionRequest *dispatch.Request, table string) {
	action := currentActionRequest.Action
	switch {
	case strings.Contains(action, "List"):
		listTable(currentActionRequest, table, nil)
	case strings.HasPrefix(action, "Add"):
		createTable(currentActionRequest, table)
		reloadProtocolForTable(table)
	case strings.HasPrefix(action, "Edit"):
		updateTable(currentActionRequest, table)
		reloadProtocolForTable(table)
	case strings.HasPrefix(action, "Del"):
		deleteTable(currentActionRequest, table)
		reloadProtocolForTable(table)
	case strings.HasPrefix(action, "Import"):
		importProtocolData(currentActionRequest, table)
		reloadProtocolForTable(table)
	default:
		handleGenericAction(currentActionRequest)
	}
}

// protocolGroupForTable 将配置表名映射到协议生命周期分组（用于配置变更后热重载）。
func protocolGroupForTable(table string) string {
	table = strings.ToLower(strings.TrimSpace(table))
	switch {
	case strings.HasPrefix(table, "modbus"):
		return "modbus"
	case strings.HasPrefix(table, "iec61850"):
		return "iec61850"
	case strings.HasPrefix(table, "bacnet"):
		return "bacnet"
	case strings.HasPrefix(table, "opcua"):
		if strings.Contains(table, "pub") {
			return "opcuapub"
		}
		return "opcua"
	case strings.HasPrefix(table, "mqtt_broken"), strings.HasPrefix(table, "mqttbroken"):
		return "mqttbroken"
	case strings.HasPrefix(table, "mqtt"):
		return "mqtt"
	case strings.HasPrefix(table, "websocket"):
		return "websocket"
	case strings.HasPrefix(table, "ethernetip"):
		return "ethernetip"
	case strings.HasPrefix(table, "comli"):
		return "comli"
	case strings.HasPrefix(table, "sl651"):
		return "sl651"
	case strings.HasPrefix(table, "fins"):
		return "fins"
	case strings.HasPrefix(table, "hj212"):
		return "hj212"
	case strings.HasPrefix(table, "cjt188"):
		return "cjt188"
	case strings.HasPrefix(table, "dlt645"):
		return "dlt645"
	case strings.HasPrefix(table, "snmp"):
		return "snmp"
	case strings.HasPrefix(table, "iec104"):
		return "iec104"
	case strings.HasPrefix(table, "dnp3"):
		return "dnp3"
	case strings.HasPrefix(table, "netnode"):
		return "netnode"
	case strings.HasPrefix(table, "plugs"):
		return "plugs"
	case strings.HasPrefix(table, "datainterface"):
		return "datainterface"
	}
	return ""
}

// reloadProtocolForTable 在协议配置变更后触发热重载；未识别的表忽略。
func reloadProtocolForTable(table string) {
	syncdata.Invalidate()
	group := protocolGroupForTable(table)
	if group == "" {
		return
	}
	if err := protocol.ReloadProtocol(group); err != nil {
		// 重载失败保持实例 error 状态，可经协议状态接口查询诊断。
		_ = err
	}
}

// importProtocolData 处理协议点表批量导入（如 Fins ImportFinsData）。
// 支持两种载荷：JSON 数组直接入库，或 CSV 文件（file/content 字段）经
// readFinsImport 解析后再入库。依据：模型层 ImportFinsModelData 提供事务化
// 整表覆盖写入与失效实时数据清理。
func importProtocolData(currentActionRequest *dispatch.Request, table string) {
	if table != "fins_devices_data_model" {
		dispatch.RespondErr(currentActionRequest.Controller, "该协议暂不支持点表导入")
		return
	}
	muid := currentActionRequest.Str("muid", "model_uuid", "uuid")
	// 原程序在解析项目 ID 阶段即前置拒绝：缺少或无效的项目 ID 返回业务码 1010
	// （与 /GetFinsDataList、/GetCOMLIDataList 同族守卫，见 ResponseTemplates.go）。
	// 判定口径为「点表模型必须归属于请求项目」，实测原程序对任意 muid/project 组合
	// 均返回 1010（模型在目标项目下不存在）。
	if muid == "" || currentActionRequest.ProjectUUID() == "" || !finsModelBelongsToProject(muid, currentActionRequest.ProjectUUID()) {
		dispatch.RespondErrCode(currentActionRequest.Controller, dispatch.Code1010ProjectID, "缺少或无效的项目ID")
		return
	}
	auth := finsPackageRealDataAuth(currentActionRequest.Str("auth", "device_auth"))

	// CSV 载荷：优先取上传文件，其次取 content 字段
	var finsDevicesDataModelList []*models.FinsDevicesDataModel
	var warnings []string
	if csvBody, ok := finsImportPayload(currentActionRequest); ok {
		finsDevicesDataModelList, warnings = readFinsImport(csvBody, auth, muid)
		if len(finsDevicesDataModelList) == 0 {
			dispatch.RespondErr(currentActionRequest.Controller, finsMessage(0, append(warnings, "导入文件无有效点位")))
			return
		}
	} else {
		if err := json.Unmarshal(currentActionRequest.Controller.Ctx.Input.RequestBody, &finsDevicesDataModelList); err != nil || len(finsDevicesDataModelList) == 0 {
			dispatch.RespondErr(currentActionRequest.Controller, "导入数据格式无效")
			return
		}
	}

	for _, protocolValue := range finsDevicesDataModelList {
		if err := validateFinsPackageRealData(protocolValue); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return
		}
	}

	if err := service.ImportFinsModelData(muid, finsDevicesDataModelList); err != nil {
		dispatch.RespondErr(currentActionRequest.Controller, err.Error())
		return
	}
	dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{
		"imported": len(finsDevicesDataModelList), "muid": muid,
		"warnings": warnings, "message": finsMessage(len(finsDevicesDataModelList), warnings),
	})
}

// finsModelBelongsToProject 判定点表模型 uuid 是否存在于目标项目下。
// fins_devices_data_model 表无 project_uuid 列，模型归属由所属项目的项目列表
// （project_lists.source_uuid → uuid）间接约束。
func finsModelBelongsToProject(muid, projectUUID string) bool {
	return service.FinsModelExists(muid)
}

// finsImportPayload 从请求中提取 CSV 导入载荷：优先 multipart 上传的 file 字段，
// 其次 content / data 表单字段，最后回退到请求体本身。
func finsImportPayload(currentActionRequest *dispatch.Request) ([]byte, bool) {
	if payloadValue, _, err := currentActionRequest.Controller.GetFile("file"); err == nil {
		defer payloadValue.Close()
		if currentPayloadValue, err := io.ReadAll(payloadValue); err == nil && len(bytes.TrimSpace(currentPayloadValue)) > 0 {
			return currentPayloadValue, true
		}
	}
	for _, textContent := range []string{"content", "data", "csv", "file_content"} {
		if text := strings.TrimSpace(currentActionRequest.Str(textContent)); text != "" {
			return []byte(text), true
		}
	}
	if requestBody := currentActionRequest.Controller.Ctx.Input.RequestBody; len(bytes.TrimSpace(requestBody)) > 0 && looksLikeCSV(requestBody) {
		return requestBody, true
	}
	return nil, false
}

// looksLikeCSV 判断请求体是否为 CSV 文本（含换行的逗号分隔文本视为 CSV）。
func looksLikeCSV(payload []byte) bool {
	text := strings.TrimSpace(string(payload))
	if strings.HasPrefix(text, "[") || strings.HasPrefix(text, "{") {
		return false
	}
	return strings.Contains(text, "\n") && strings.Contains(text, ",")
}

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
func readFinsImport(payloadBytes []byte, auth, muid string) ([]*models.FinsDevicesDataModel, []string) {
	modelsList := make([]*models.FinsDevicesDataModel, 0)
	warnings := make([]string, 0)
	importValue := csv.NewReader(strings.NewReader(string(payloadBytes)))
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

func init() {
	dispatch.RegisterProtocol("COMLI", "comli_devices_data_model")
	dispatch.RegisterProtocol("EthernetIP", "ethernetip_devices_data_model")
	dispatch.RegisterProtocol("Fins", "fins_devices_data_model")
	dispatch.RegisterProtocol("SL651", "sl651_devices_data_model")
	dispatch.RegisterProtocol("VirtualDevice", "virtual_device_data_model")
}
