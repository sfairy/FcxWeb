// 按业务域拆分自 ProtocolModels.go，保持全部对外符号与行为不变。
package models

import (
	"errors"
	"fmt"
	"gorm.io/gorm"
	"strconv"
	"strings"
)

// ModbusRegisterAddressAdd 向寄存器组内追加一个寄存器地址（保持寄存器功能码 3/4）
func ModbusRegisterAddressAdd(modbusDevicesRegisterGroup *ModbusDevicesRegisterGroup, address int) error {
	if modbusDevicesRegisterGroup == nil {
		return errors.New("Modbus: 寄存器组为空")
	}
	if modbusDevicesRegisterGroup.Function < 3 {
		return fmt.Errorf("Modbus: 功能码 %d 不支持寄存器地址追加（仅 3/4）", modbusDevicesRegisterGroup.Function)
	}
	_, end, err := ModbusRegisterSpan(modbusDevicesRegisterGroup.RegisterStart, modbusDevicesRegisterGroup.RegisterCount)
	if err != nil {
		return err
	}
	if address < end {
		return fmt.Errorf("Modbus: 寄存器地址 %d 与起始地址 %d 冲突", address, modbusDevicesRegisterGroup.RegisterStart)
	}
	span := address - modbusDevicesRegisterGroup.RegisterStart + 1
	number, err := strconv.Atoi(modbusDevicesRegisterGroup.RegisterCount)
	if err != nil {
		return err
	}
	if span < number {
		return fmt.Errorf("Modbus: 寄存器地址 %d 越过组区间 [%d,%d]", address, modbusDevicesRegisterGroup.RegisterStart, end)
	}
	return ensureDB().Model(&ModbusDevicesRegisterGroup{}).Where("uuid = ?", modbusDevicesRegisterGroup.Uuid).
		Update("register_count", strconv.Itoa(span)).Error
}

// ModbusRegisterAddressUpdate 修改寄存器组内某地址的点位类型
func ModbusRegisterAddressUpdate(groupUuid string, address int, dataType string) error {
	_, code, _, err := protoRealDataType(CfgModbus, dataType)
	if err != nil {
		return err
	}
	return ensureDB().Model(&ModbusDevicesDataModel{}).
		Where("register_group_uuid = ? AND register_address = ?", groupUuid, address).
		Update("type", protoDataTypeName(code)).Error
}

// ModbusRegisterAddressDel 从寄存器组中移除指定地址的点位
func ModbusRegisterAddressDel(groupUuid string, address int) error {
	return protoRowDelByColumns[ModbusDevicesDataModel](map[string]interface{}{
		"register_group_uuid": groupUuid,
		"register_address":    address,
	})
}

// ModbusRegisterAddressList 查询寄存器组内全部点位地址
func ModbusRegisterAddressList(groupUuid string) ([]int, error) {
	var addrs []int
	err := ensureDB().Model(&ModbusDevicesDataModel{}).
		Where("register_group_uuid = ?", groupUuid).
		Order("register_address asc").
		Pluck("register_address", &addrs).Error
	return addrs, err
}

// ModbusTcpDataPushAdd 新增 Modbus TCP 数据推送配置
// （function_code 允许 3/4 读、6/16 写；band_data 为「起始;长度」组合）
func ModbusTcpDataPushAdd(modbusTcpDataPushModel *ModbusTcpDataPushModel) error {
	if modbusTcpDataPushModel == nil {
		return errors.New("Modbus: 推送配置为空")
	}
	switch modbusTcpDataPushModel.FunctionCode {
	case 3, 4, 6, 16:
	default:
		return fmt.Errorf("Modbus: 非法功能码 %d（合法 3/4/6/16）", modbusTcpDataPushModel.FunctionCode)
	}
	if _, _, err := ModbusRegisterSpan(modbusTcpDataPushModel.RegisterAddress, modbusTcpDataPushModel.BandData); err != nil {
		return err
	}
	if _, ok := protoNormalizeByteOrder(modbusTcpDataPushModel.ByteOrder); !ok && strings.TrimSpace(modbusTcpDataPushModel.ByteOrder) != "" {
		return fmt.Errorf("Modbus: 非法字节序 %q", modbusTcpDataPushModel.ByteOrder)
	}
	if _, ok := protoTypeCode(modbusTcpDataPushModel.Type); !ok && strings.TrimSpace(modbusTcpDataPushModel.Type) != "" {
		return fmt.Errorf("Modbus: 非法数据类型 %q", modbusTcpDataPushModel.Type)
	}
	ProtoEnsureUUID(modbusTcpDataPushModel)
	ProtoTrimName(modbusTcpDataPushModel)
	return ensureDB().Create(modbusTcpDataPushModel).Error
}

// ModbusTcpDataPushEdit 更新 Modbus TCP 数据推送配置
func ModbusTcpDataPushEdit(modbusTcpDataPushModel *ModbusTcpDataPushModel) error {
	return ModbusTcpDataPushAdd(modbusTcpDataPushModel)
}

// ModbusTcpDataPushDel 删除 Modbus TCP 数据推送配置
func ModbusTcpDataPushDel(recordID interface{}) error {
	return ensureDB().Delete(&ModbusTcpDataPushModel{}, recordID).Error
}

// ModbusTcpDataPushList 分页查询 Modbus TCP 数据推送配置
func ModbusTcpDataPushList(page, size int, muid string) ([]*ModbusTcpDataPushModel, int64, error) {
	filters := map[string]interface{}{}
	if muid != "" {
		filters["muid"] = muid
	}
	return ProtoRowsList[ModbusTcpDataPushModel](page, size, filters)
}

// ==================== IEC104 点表 / 数据推送 ====================

// Iec104Normalize 校验并归一化 IEC104 点位：公共地址、信息体地址、遥控/遥调类型、遥调归一化系数
func Iec104Normalize(iec104DevicesDataModel *Iec104DevicesDataModel) error {
	if iec104DevicesDataModel == nil {
		return errors.New("IEC104: 点位为空")
	}
	if _, _, err := iec104PointAddress(iec104DevicesDataModel.DataCategory, iec104DevicesDataModel.DataPoint); err != nil {
		return err
	}
	if _, ok := protoTypeCode(iec104DevicesDataModel.Type); !ok {
		return fmt.Errorf("IEC104: 非法数据类型 %q", iec104DevicesDataModel.Type)
	}
	if err := protoValidateConversion(iec104DevicesDataModel.ConversionExpression); err != nil {
		return fmt.Errorf("IEC104: %w", err)
	}
	// 遥调归一化系数（gui_yi_ed）：0 表示不做归一化，负值非法
	if iec104DevicesDataModel.DataCategoryYaoTiaoGuiYiEd < 0 {
		return fmt.Errorf("IEC104: 遥调归一化系数非法 %d", iec104DevicesDataModel.DataCategoryYaoTiaoGuiYiEd)
	}
	ProtoEnsureUUID(iec104DevicesDataModel)
	ProtoTrimName(iec104DevicesDataModel)
	return nil
}

// IEC104ModelDel 按设备模型 uuid（muid）批量删除 IEC104 点位
func IEC104ModelDel(muid string) error { return protoDelByMuid[Iec104DevicesDataModel](muid) }

// iec104PushNormalize 校验 IEC104 上送（数据推送）配置：ASDU 类型需与点表一致
func iec104PushNormalize(iec104DataPushModel *Iec104DataPushModel) error {
	if iec104DataPushModel == nil {
		return errors.New("IEC104: 推送配置为空")
	}
	if _, _, err := iec104PointAddress(iec104DataPushModel.DataCategory, iec104DataPushModel.DataPoint); err != nil {
		return err
	}
	if _, ok := protoTypeCode(iec104DataPushModel.Type); !ok {
		return fmt.Errorf("IEC104: 非法数据类型 %q", iec104DataPushModel.Type)
	}
	if iec104DataPushModel.BandData == "" {
		return errors.New("IEC104: band_data 不能为空")
	}
	ProtoEnsureUUID(iec104DataPushModel)
	ProtoTrimName(iec104DataPushModel)
	return nil
}

// IEC104DataPushAdd 新增 IEC104 数据上送配置
func IEC104DataPushAdd(iec104DataPushModel *Iec104DataPushModel) error {
	if err := iec104PushNormalize(iec104DataPushModel); err != nil {
		return err
	}
	return ensureDB().Create(iec104DataPushModel).Error
}

// IEC104DataPushEdit 更新 IEC104 数据上送配置
func IEC104DataPushEdit(iec104DataPushModel *Iec104DataPushModel) error {
	if err := iec104PushNormalize(iec104DataPushModel); err != nil {
		return err
	}
	return ensureDB().Save(iec104DataPushModel).Error
}

// IEC104DataPushDel 删除 IEC104 数据上送配置
func IEC104DataPushDel(recordID interface{}) error {
	return ensureDB().Delete(&Iec104DataPushModel{}, recordID).Error
}

// IEC104DataPushList 分页查询 IEC104 数据上送配置
func IEC104DataPushList(page, size int, muid string) ([]*Iec104DataPushModel, int64, error) {
	filters := map[string]interface{}{}
	if muid != "" {
		filters["muid"] = muid
	}
	return ProtoRowsList[Iec104DataPushModel](page, size, filters)
}

// ==================== IEC61850 逻辑设备/逻辑节点/数据对象 ====================

// iec61850SplitNodeid 拆解 IEC61850 NodeID 为 LD / LN / DO 三段（支持带命名空间前缀）
func iec61850SplitNodeid(nodeid string) (ld, ln, do string, err error) {
	text := strings.TrimSpace(nodeid)
	if i := strings.Index(text, ":"); i >= 0 { // 去掉 ns 前缀（如 "ns=2;LD0/..."）
		text = text[i+1:]
	}
	if i := strings.Index(text, "."); i < 0 {
		return "", "", "", fmt.Errorf("IEC61850: NodeID 缺少数据对象段 %q", nodeid)
	} else {
		do = strings.TrimSpace(text[i+1:])
		text = text[:i]
	}
	if i := strings.Index(text, "/"); i < 0 {
		return "", "", "", fmt.Errorf("IEC61850: NodeID 缺少逻辑设备段 %q", nodeid)
	} else {
		ln = strings.TrimSpace(text[i+1:])
		ld = strings.TrimSpace(text[:i])
	}
	if ld == "" || ln == "" || do == "" {
		return "", "", "", fmt.Errorf("IEC61850: NodeID 层级不完整 %q", nodeid)
	}
	return ld, ln, do, nil
}

// Iec61850Normalize 校验并归一化 IEC61850 点位：NodeID 三层命名 + FunType 合法
func Iec61850Normalize(iec61850DevicesDataModel *Iec61850DevicesDataModel) error {
	if iec61850DevicesDataModel == nil {
		return errors.New("IEC61850: 点位为空")
	}
	ld, ln, do, err := iec61850SplitNodeid(iec61850DevicesDataModel.Nodeid)
	if err != nil {
		return err
	}
	iec61850DevicesDataModel.Nodeid = ld + "/" + ln + "." + do
	// FunType 对应 61850 功能约束：ST/MX/SG/SP/SV/CF/CO/DC/EX/BR
	if strings.TrimSpace(iec61850DevicesDataModel.FunType) != "" {
		switch strings.ToUpper(strings.TrimSpace(iec61850DevicesDataModel.FunType)) {
		case "ST", "MX", "SG", "SP", "SV", "CF", "CO", "DC", "EX", "BR", "SR", "US", "BLK":
			iec61850DevicesDataModel.FunType = strings.ToUpper(strings.TrimSpace(iec61850DevicesDataModel.FunType))
		default:
			return fmt.Errorf("IEC61850: 非法功能约束 %q", iec61850DevicesDataModel.FunType)
		}
	}
	if _, ok := protoTypeCode(iec61850DevicesDataModel.Type); !ok {
		return fmt.Errorf("IEC61850: 非法数据类型 %q", iec61850DevicesDataModel.Type)
	}
	if err := protoValidateConversion(iec61850DevicesDataModel.ConversionExpression); err != nil {
		return fmt.Errorf("IEC61850: %w", err)
	}
	ProtoEnsureUUID(iec61850DevicesDataModel)
	ProtoTrimName(iec61850DevicesDataModel)
	return nil
}

// IEC61850NodeList 按逻辑设备前缀分页查询节点（如 LD0）
func IEC61850NodeList(page, size int, muid, ld string) ([]*Iec61850DevicesDataModel, int64, error) {
	var iec61850DevicesDataModelList []*Iec61850DevicesDataModel
	var total int64
	tx := ensureDB().Model(&Iec61850DevicesDataModel{})
	if muid != "" {
		tx = tx.Where("muid = ?", muid)
	}
	if ld != "" {
		tx = tx.Where("nodeid LIKE ?", ld+"/%")
	}
	tx = tx.Order("nodeid asc")
	if err := listPage(tx, page, size, &iec61850DevicesDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return iec61850DevicesDataModelList, total, nil
}

// IEC61850DelAllNodes 级联删除某设备模型下全部 IEC61850 节点及其实时数据（事务）
func IEC61850DelAllNodes(muid string) error {
	if muid == "" {
		return errors.New("IEC61850: muid 不能为空")
	}
	var uuids []string
	if err := ensureDB().Model(&Iec61850DevicesDataModel{}).Where("muid = ?", muid).Pluck("uuid", &uuids).Error; err != nil {
		return err
	}
	return ensureDB().Transaction(func(tx *gorm.DB) error {
		if len(uuids) > 0 {
			if err := tx.Where("model_data_uuid IN ?", uuids).Delete(&DeviceRealData{}).Error; err != nil {
				return err
			}
		}
		return tx.Where("muid = ?", muid).Delete(&Iec61850DevicesDataModel{}).Error
	})
}

// ==================== 国标报文规约（HJ212 / CJT188 / DLT645 / SL651） ====================

// hj212NormalizeEncodeID 校验并归一化 HJ212 数据项编码：
// 形如 "PN001-Rtd,WN001-Rtd" 的分号/逗号列表，每项为 PQ32 数据标识 + "-" + 因子（Rtd/Min/Max/Avg/Flag）
func hj212NormalizeEncodeID(recordID string) (string, error) {
	raw := strings.TrimSpace(recordID)
	if raw == "" {
		return "", errors.New("HJ212: 数据项编码不能为空")
	}
	parts := strings.FieldsFunc(raw, func(payloadData rune) bool { return payloadData == ';' || payloadData == ',' })
	out := make([]string, 0, len(parts))
	for _, normalizeValue := range parts {
		normalizeValue = strings.TrimSpace(normalizeValue)
		if normalizeValue == "" {
			continue
		}
		i := strings.Index(normalizeValue, "-")
		if i <= 0 || i == len(normalizeValue)-1 {
			return "", fmt.Errorf("HJ212: 数据项 %q 格式非法（应为 数据标识-统计因子）", normalizeValue)
		}
		dataID := strings.TrimSpace(normalizeValue[:i])
		factor := strings.TrimSpace(normalizeValue[i+1:])
		if len(dataID) != 5 || dataID[0] != 'W' && dataID[0] != 'P' {
			return "", fmt.Errorf("HJ212: 数据标识 %q 非法（应为 W/PQ + 3 位序号）", dataID)
		}
		switch factor {
		case "Rtd", "Min", "Max", "Avg", "Flag":
		default:
			return "", fmt.Errorf("HJ212: 统计因子 %q 非法（Rtd/Min/Max/Avg/Flag）", factor)
		}
		out = append(out, dataID+"-"+factor)
	}
	if len(out) == 0 {
		return "", errors.New("HJ212: 无有效数据项")
	}
	SortStrings(out)
	return strings.Join(out, ";"), nil
}

// SortStrings 原地字典序排序（避免额外分配，供编码归一化去重使用）
func SortStrings(itemList []string) {
	for i := 1; i < len(itemList); i++ {
		for stringsValue := i; stringsValue > 0 && itemList[stringsValue] < itemList[stringsValue-1]; stringsValue-- {
			itemList[stringsValue], itemList[stringsValue-1] = itemList[stringsValue-1], itemList[stringsValue]
		}
	}
}

// Hj212Normalize 校验并归一化 HJ212 点位
func Hj212Normalize(hj212DevicesDataModel *Hj212DevicesDataModel) error {
	if hj212DevicesDataModel == nil {
		return errors.New("HJ212: 点位为空")
	}
	recordID, err := hj212NormalizeEncodeID(hj212DevicesDataModel.EncodeId)
	if err != nil {
		return err
	}
	hj212DevicesDataModel.EncodeId = recordID
	if _, ok := protoTypeCode(hj212DevicesDataModel.Type); !ok {
		return fmt.Errorf("HJ212: 非法数据类型 %q", hj212DevicesDataModel.Type)
	}
	if err := protoValidateConversion(hj212DevicesDataModel.ConversionExpression); err != nil {
		return fmt.Errorf("HJ212: %w", err)
	}
	ProtoEnsureUUID(hj212DevicesDataModel)
	ProtoTrimName(hj212DevicesDataModel)
	return nil
}

// HJ212NodeAdd 新增 HJ212 点表节点（同一设备模型下编码去重）
func HJ212NodeAdd(hj212DevicesDataModel *Hj212DevicesDataModel) error {
	if err := Hj212Normalize(hj212DevicesDataModel); err != nil {
		return err
	}
	var count int64
	err := ensureDB().Model(&Hj212DevicesDataModel{}).
		Where("muid = ? AND encode_id = ?", hj212DevicesDataModel.Muid, hj212DevicesDataModel.EncodeId).Count(&count).Error
	if err != nil {
		return err
	}
	if count > 0 {
		return fmt.Errorf("HJ212: 数据项 %s 已存在", hj212DevicesDataModel.EncodeId)
	}
	return ensureDB().Create(hj212DevicesDataModel).Error
}

// HJ212NodeList 分页查询 HJ212 点表节点（按数据项编码排序）
func HJ212NodeList(page, size int, muid string) ([]*Hj212DevicesDataModel, int64, error) {
	var hj212DevicesDataModelList []*Hj212DevicesDataModel
	var total int64
	tx := ensureDB().Model(&Hj212DevicesDataModel{})
	if muid != "" {
		tx = tx.Where("muid = ?", muid)
	}
	tx = tx.Order("encode_id asc")
	if err := listPage(tx, page, size, &hj212DevicesDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return hj212DevicesDataModelList, total, nil
}

// cjt188NormalizeDI 校验并归一化 CJT188（CJ/T 188 水表）数据标识：6 位十六进制 DI，
// 高 2 位为符号位（V/电/流量分组），低位为数据类型
func cjt188NormalizeDI(di string) (string, error) {
	textContent := protoNormalizeHexID(di)
	if len(textContent) != 6 {
		return "", fmt.Errorf("CJT188: 数据标识 %q 应为 6 位十六进制", di)
	}
	if !protoIsHex(textContent) {
		return "", fmt.Errorf("CJT188: 数据标识 %q 含非十六进制字符", di)
	}
	switch textContent[0] {
	case '0', '1', '2', '3':
	default:
		return "", fmt.Errorf("CJT188: 数据标识首段 %q 非法（流量/温度类为 0001xx，累计量为 0002xx）", textContent[:2])
	}
	return textContent, nil
}

// Cjt188Normalize 校验并归一化 CJT188 点位
func Cjt188Normalize(cjt188DevicesDataModel *Cjt188DevicesDataModel) error {
	if cjt188DevicesDataModel == nil {
		return errors.New("CJT188: 点位为空")
	}
	di, err := cjt188NormalizeDI(cjt188DevicesDataModel.DataIdentification)
	if err != nil {
		return err
	}
	cjt188DevicesDataModel.DataIdentification = di
	if _, ok := protoTypeCode(cjt188DevicesDataModel.Type); !ok {
		return fmt.Errorf("CJT188: 非法数据类型 %q", cjt188DevicesDataModel.Type)
	}
	if err := protoValidateConversion(cjt188DevicesDataModel.ConversionExpression); err != nil {
		return fmt.Errorf("CJT188: %w", err)
	}
	ProtoEnsureUUID(cjt188DevicesDataModel)
	ProtoTrimName(cjt188DevicesDataModel)
	return nil
}

// CJT188ModelDel 按设备模型 uuid 删除 CJT188 点位
func CJT188ModelDel(muid string) error { return protoDelByMuid[Cjt188DevicesDataModel](muid) }

// dlt645NormalizeDI 校验并归一化 DLT645（DL/T 645 电表）数据标识：3 字节 DI，
// 低字节在前传输、配置侧按 6 位十六进制（大端）存储
func dlt645NormalizeDI(di string) (string, error) {
	textContent := protoNormalizeHexID(di)
	if len(textContent) != 6 {
		return "", fmt.Errorf("DLT645: 数据标识 %q 应为 6 位十六进制", di)
	}
	if !protoIsHex(textContent) {
		return "", fmt.Errorf("DLT645: 数据标识 %q 含非十六进制字符", di)
	}
	// 末位校验：规约要求 DI0..DI2 组合有效，禁止全 F
	if textContent == "FFFFFF" {
		return "", errors.New("DLT645: 数据标识不能为广播值 FFFFFF")
	}
	return textContent, nil
}

// Dlt645Normalize 校验并归一化 DLT645 点位
func Dlt645Normalize(dlt645DevicesDataModel *Dlt645DevicesDataModel) error {
	if dlt645DevicesDataModel == nil {
		return errors.New("DLT645: 点位为空")
	}
	di, err := dlt645NormalizeDI(dlt645DevicesDataModel.DataIdentification)
	if err != nil {
		return err
	}
	dlt645DevicesDataModel.DataIdentification = di
	if _, ok := protoTypeCode(dlt645DevicesDataModel.Type); !ok {
		return fmt.Errorf("DLT645: 非法数据类型 %q", dlt645DevicesDataModel.Type)
	}
	if err := protoValidateConversion(dlt645DevicesDataModel.ConversionExpression); err != nil {
		return fmt.Errorf("DLT645: %w", err)
	}
	ProtoEnsureUUID(dlt645DevicesDataModel)
	ProtoTrimName(dlt645DevicesDataModel)
	return nil
}

// Dlt645ModelDel 按设备模型 uuid 删除 DLT645 点位
func Dlt645ModelDel(muid string) error { return protoDelByMuid[Dlt645DevicesDataModel](muid) }

// SL651ModelAdd 新增 SL651 点位（标识裁剪 + M2 模式约束）
func SL651ModelAdd(sl651DevicesDataModel *Sl651DevicesDataModel) error {
	if err := sl651TrimModel([]*Sl651DevicesDataModel{sl651DevicesDataModel}); err != nil {
		return err
	}
	if _, ok := protoTypeCode(sl651DataTypeHint(sl651DevicesDataModel.Decimals)); !ok {
		return errors.New("SL651: 数据类型非法")
	}
	if err := protoValidateConversion(sl651DevicesDataModel.ConversionExpression); err != nil {
		return fmt.Errorf("SL651: %w", err)
	}
	return ensureDB().Create(sl651DevicesDataModel).Error
}

// SL651ModelUpdate 更新 SL651 点位
func SL651ModelUpdate(sl651DevicesDataModel *Sl651DevicesDataModel) error {
	if err := sl651TrimModel([]*Sl651DevicesDataModel{sl651DevicesDataModel}); err != nil {
		return err
	}
	return ensureDB().Save(sl651DevicesDataModel).Error
}

// SL651ModelDel 删除 SL651 点位
func SL651ModelDel(recordID interface{}) error { return ProtoRowDel[Sl651DevicesDataModel](recordID) }

// SL651ModelList 分页查询 SL651 点位（按项目 + 数据标识排序）
func SL651ModelList(page, size int, projectUuid string) ([]*Sl651DevicesDataModel, int64, error) {
	var sl651DevicesDataModelList []*Sl651DevicesDataModel
	var total int64
	tx := ensureDB().Model(&Sl651DevicesDataModel{})
	if projectUuid != "" {
		tx = tx.Where("project_uuid = ?", projectUuid)
	}
	tx = tx.Order("identifier asc")
	if err := listPage(tx, page, size, &sl651DevicesDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return sl651DevicesDataModelList, total, nil
}

// SL651ModelDataAdd 批量新增 SL651 数据点位（整体裁剪后校验重复）
func SL651ModelDataAdd(sl651DevicesDataModelList []*Sl651DevicesDataModel) error {
	if err := sl651TrimModel(sl651DevicesDataModelList); err != nil {
		return err
	}
	return protoRowsAdd(sl651DevicesDataModelList, cfgSl651)
}

// SL651ModelDataEdit 更新 SL651 数据点位（按主键，裁剪标识后保存）
func SL651ModelDataEdit(recordID interface{}, sl651DevicesDataModel *Sl651DevicesDataModel) error {
	if err := sl651TrimModel([]*Sl651DevicesDataModel{sl651DevicesDataModel}); err != nil {
		return err
	}
	return ProtoRowEdit(recordID, sl651DevicesDataModel, cfgSl651)
}

// SL651ModelDataDel 删除 SL651 数据点位
func SL651ModelDataDel(recordID interface{}) error {
	return ProtoRowDel[Sl651DevicesDataModel](recordID)
}

// SL651ModelDataList 按设备模型 uuid 分页查询 SL651 数据点位
func SL651ModelDataList(page, size int, muid string) ([]*Sl651DevicesDataModel, int64, error) {
	return ProtoMuidList[Sl651DevicesDataModel](page, size, muid, "")
}

// SL651NewRealData 构造 SL651 实时数据行（数据标识已按 data_bytes 裁剪）
func SL651NewRealData(sl651DevicesDataModel *Sl651DevicesDataModel, deviceUuid string) (*DeviceRealData, error) {
	dev, err := protoDeviceByUuid(deviceUuid)
	if err != nil {
		return nil, err
	}
	return newSL651RealData(sl651DevicesDataModel, dev)
}

// SL651DevicesDataModel 相关：按 M2 模式裁剪整张点表并落库（事务）
func sl651SaveTrimmedList(sl651DevicesDataModelList []*Sl651DevicesDataModel) error {
	if err := sl651TrimModel(sl651DevicesDataModelList); err != nil {
		return err
	}
	return ensureDB().Transaction(func(tx *gorm.DB) error {
		for _, trimmedValue := range sl651DevicesDataModelList {
			if err := tx.Save(trimmedValue).Error; err != nil {
				return err
			}
		}
		return nil
	})
}

// ==================== BACnet / MQTT / OPC UA / SNMP / SimS7 / RESTFul / VirtualDevice ====================

// bacnetObjectTypes BACnet 对象类型编码（ASHRAE 55 编号）：zone 为整数，故用编码表校验
var bacnetObjectTypes = map[int]string{
	0: "analog_input", 1: "analog_output", 2: "analog_value", 3: "binary_input",
	4: "binary_output", 5: "binary_value", 19: "multi_state_input", 20: "multi_state_output",
	21: "multistate_value", 13: "file", 23: "active_value",
}

// BACnetObjectTypeName 返回 BACnet 对象类型编码对应的规范名
func BACnetObjectTypeName(code int) (string, bool) {
	typeItem, ok := bacnetObjectTypes[code]
	return typeItem, ok
}

// BacnetNormalize 校验并归一化 BACnet 点位：
// bacnet_zone 为 Object_Type 编码（0=AI/1=AO/2=AV/…），bacnet_address 为 Instance，
// 采集属性固定 Present_Value
func BacnetNormalize(bacnetDevicesDataModel *BacnetDevicesDataModel) error {
	if bacnetDevicesDataModel == nil {
		return errors.New("BACnet: 点位为空")
	}
	if _, ok := BACnetObjectTypeName(bacnetDevicesDataModel.BacnetZone); !ok {
		return fmt.Errorf("BACnet: 非法对象类型编码 %d（合法 %d..%d）", bacnetDevicesDataModel.BacnetZone, 0, 23)
	}
	if bacnetDevicesDataModel.BacnetAddress < 0 || bacnetDevicesDataModel.BacnetAddress > 4194302 {
		return fmt.Errorf("BACnet: 对象实例越界 %d（上限 4194302）", bacnetDevicesDataModel.BacnetAddress)
	}
	if _, ok := protoTypeCode(bacnetDevicesDataModel.Type); !ok {
		return fmt.Errorf("BACnet: 非法数据类型 %q", bacnetDevicesDataModel.Type)
	}
	if err := protoValidateConversion(bacnetDevicesDataModel.ConversionExpression); err != nil {
		return fmt.Errorf("BACnet: %w", err)
	}
	ProtoEnsureUUID(bacnetDevicesDataModel)
	ProtoTrimName(bacnetDevicesDataModel)
	return nil
}

// BACnetNodeAdd 新增 BACnet 点表节点（同对象类型 + 实例去重）
func BACnetNodeAdd(bacnetDevicesDataModel *BacnetDevicesDataModel) error {
	if err := BacnetNormalize(bacnetDevicesDataModel); err != nil {
		return err
	}
	var count int64
	err := ensureDB().Model(&BacnetDevicesDataModel{}).
		Where("muid = ? AND bacnet_zone = ? AND bacnet_address = ?", bacnetDevicesDataModel.Muid, bacnetDevicesDataModel.BacnetZone, bacnetDevicesDataModel.BacnetAddress).
		Count(&count).Error
	if err != nil {
		return err
	}
	if count > 0 {
		return fmt.Errorf("BACnet: 对象 %d:%d 已存在", bacnetDevicesDataModel.BacnetZone, bacnetDevicesDataModel.BacnetAddress)
	}
	return ensureDB().Create(bacnetDevicesDataModel).Error
}

// BACnetNodeList 按对象类型编码分页查询 BACnet 节点
func BACnetNodeList(page, size int, muid string, objectType int) ([]*BacnetDevicesDataModel, int64, error) {
	var bacnetDevicesDataModelList []*BacnetDevicesDataModel
	var total int64
	tx := ensureDB().Model(&BacnetDevicesDataModel{})
	if muid != "" {
		tx = tx.Where("muid = ?", muid)
	}
	if objectType >= 0 {
		tx = tx.Where("bacnet_zone = ?", objectType)
	}
	tx = tx.Order("bacnet_address asc")
	if err := listPage(tx, page, size, &bacnetDevicesDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return bacnetDevicesDataModelList, total, nil
}

// MqttNormalize 校验并归一化 MQTT 点位：identifier 为 topic（不允许通配符）
func MqttNormalize(mqttDevicesDataModel *MqttDevicesDataModel) error {
	if mqttDevicesDataModel == nil {
		return errors.New("MQTT: 点位为空")
	}
	topic := strings.TrimSpace(mqttDevicesDataModel.Identifier)
	if topic == "" {
		return errors.New("MQTT: topic 不能为空")
	}
	if strings.Contains(topic, "#") || strings.Contains(topic, "+") {
		return fmt.Errorf("MQTT: topic 不允许通配符 %q", topic)
	}
	if _, ok := protoTypeCode(mqttDevicesDataModel.Type); !ok {
		return fmt.Errorf("MQTT: 非法数据类型 %q", mqttDevicesDataModel.Type)
	}
	if err := protoValidateConversion(mqttDevicesDataModel.ConversionExpression); err != nil {
		return fmt.Errorf("MQTT: %w", err)
	}
	mqttDevicesDataModel.Identifier = topic
	ProtoEnsureUUID(mqttDevicesDataModel)
	ProtoTrimName(mqttDevicesDataModel)
	return nil
}

// MqttNodeAdd 新增 MQTT 点表节点（同 topic 去重）
func MqttNodeAdd(mqttDevicesDataModel *MqttDevicesDataModel) error {
	if err := MqttNormalize(mqttDevicesDataModel); err != nil {
		return err
	}
	var count int64
	err := ensureDB().Model(&MqttDevicesDataModel{}).
		Where("muid = ? AND identifier = ?", mqttDevicesDataModel.Muid, mqttDevicesDataModel.Identifier).Count(&count).Error
	if err != nil {
		return err
	}
	if count > 0 {
		return fmt.Errorf("MQTT: topic %s 已存在", mqttDevicesDataModel.Identifier)
	}
	return ensureDB().Create(mqttDevicesDataModel).Error
}

// MqttNodeList 分页查询 MQTT 点表节点（按 topic 排序）
func MqttNodeList(page, size int, muid string) ([]*MqttDevicesDataModel, int64, error) {
	var mqttDevicesDataModelList []*MqttDevicesDataModel
	var total int64
	tx := ensureDB().Model(&MqttDevicesDataModel{})
	if muid != "" {
		tx = tx.Where("muid = ?", muid)
	}
	tx = tx.Order("identifier asc")
	if err := listPage(tx, page, size, &mqttDevicesDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return mqttDevicesDataModelList, total, nil
}

// opcuaNormalizeNodeId 校验并归一化 OPC UA NodeId：
// 形式 "ns=<idx>;s=<ident>" / "ns=<idx>;i=<num>" / "ns=<idx>;g=<guid>"
