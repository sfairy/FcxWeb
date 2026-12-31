// 按业务域拆分自 ProtocolModels.go，保持全部对外符号与行为不变。
package models

import (
	"errors"
	"fmt"
	"gorm.io/gorm"
	"strconv"
	"strings"
)

func validateFinsData(finsDevicesDataModel *FinsDevicesDataModel) error {
	if finsDevicesDataModel == nil {
		return errors.New("Fins: 点位为空")
	}
	switch strings.ToUpper(finsDevicesDataModel.Area) {
	case "CIO", "W", "H", "D", "EM", "E", "A", "B":
	default:
		return fmt.Errorf("Fins: 未知存储区 %q", finsDevicesDataModel.Area)
	}
	if finsDevicesDataModel.Address < 0 {
		return errors.New("Fins: address 不能为负")
	}
	if finsDevicesDataModel.EmBank < 0 {
		return errors.New("Fins: em_bank 不能为负")
	}
	if finsDevicesDataModel.Bit < 0 || finsDevicesDataModel.Bit > 15 {
		return fmt.Errorf("Fins: bit 越界 %d（合法 0..15）", finsDevicesDataModel.Bit)
	}
	if err := validateFinsConversion(finsDevicesDataModel.ConversionExpression); err != nil {
		return err
	}
	finsName, code, _, err := protoRealDataType(cfgFins, finsDevicesDataModel.Type)
	if err != nil {
		return err
	}
	finsDevicesDataModel.Type = finsName
	switch code {
	case realTypeString:
		if finsDevicesDataModel.StringMaxLength <= 0 {
			return errors.New("Fins: 字符串类型必须指定 string_max_length")
		}
		if finsDevicesDataModel.WordCount <= 0 {
			finsDevicesDataModel.WordCount = (finsDevicesDataModel.StringMaxLength + 1) / 2
		}
	case realTypeBool:
		if finsDevicesDataModel.WordCount <= 0 {
			finsDevicesDataModel.WordCount = 1
		}
	default:
		need := (realDataTypeWidth(code) + 15) / 16
		if finsDevicesDataModel.WordCount == 0 {
			finsDevicesDataModel.WordCount = need
		} else if finsDevicesDataModel.WordCount < need {
			return fmt.Errorf("Fins: word_count %d 小于数据类型 %s 所需 %d", finsDevicesDataModel.WordCount, finsName, need)
		}
	}
	if finsDevicesDataModel.IsHaveUnsigned < 0 || finsDevicesDataModel.IsHaveUnsigned > 1 {
		finsDevicesDataModel.IsHaveUnsigned = 0
	}
	return nil
}

// finsByteDataType 将 Fins 数据类型解析为字节宽度；字符串返回 0 并由调用方按长度处理
func finsByteDataType(dataType string) (int, error) {
	_, _, width, err := protoRealDataType(cfgFins, dataType)
	if err != nil {
		return 0, err
	}
	return width, nil
}

// finsNumericDataType Fins 数据类型是否为数值型（bool 除外）
func finsNumericDataType(dataType string) bool {
	code, ok := protoTypeCode(dataType)
	if !ok {
		return false
	}
	return code != realTypeString && code != realTypeBool
}

// finsMultiWordDataType Fins 数据类型是否跨多字（>16 位）
func finsMultiWordDataType(dataType string) bool {
	code, ok := protoTypeCode(dataType)
	if !ok {
		return false
	}
	return realDataTypeWidth(code) > 16 || code == realTypeString
}

// validateEthernetIPConversion 校验 EtherNet/IP 转换表达式
func validateEthernetIPConversion(expr string) error {
	if err := protoValidateConversion(expr); err != nil {
		return fmt.Errorf("EtherNet/IP: %w", err)
	}
	return nil
}

// ethernetIPTagName 匹配 AB 标签名：字母或下划线开头，后接字母/数字/下划线，可含点分成员
var ethernetIPTagRe = func() func(string) bool {
	// 不引入 regexp 依赖以外的复杂度：手写字符扫描
	return func(text string) bool {
		if text == "" {
			return false
		}
		isAlpha := func(payloadData byte) bool {
			return (payloadData >= 'a' && payloadData <= 'z') || (payloadData >= 'A' && payloadData <= 'Z') || payloadData == '_'
		}
		isAlnum := func(payloadData byte) bool { return isAlpha(payloadData) || (payloadData >= '0' && payloadData <= '9') }
		if !isAlpha(text[0]) {
			return false
		}
		for i := 0; i < len(text); i++ {
			closureItem := text[i]
			if isAlnum(closureItem) {
				continue
			}
			if closureItem == '.' {
				if i+1 >= len(text) || !isAlpha(text[i+1]) {
					return false
				}
				continue
			}
			return false
		}
		return true
	}
}()

// validateEthernetIPBitTag 校验 EtherNet/IP 位标签：
// 允许 `Tag`、`Tag.member`、`Tag.member.N`（N 为位序号 0..31），总长不超过 4096。
func validateEthernetIPBitTag(tag string) error {
	text := strings.TrimSpace(tag)
	if len(text) > 4096 {
		return errors.New("EtherNet/IP: 标签名过长（上限 4096）")
	}
	if !ethernetIPTagRe(text) {
		return fmt.Errorf("EtherNet/IP: 非法标签名 %q", tag)
	}
	parts := strings.Split(text, ".")
	if count := len(parts); count == 3 {
		bit, err := strconv.Atoi(parts[2])
		if err != nil || bit < 0 || bit > 31 {
			return fmt.Errorf("EtherNet/IP: 位序号越界 %q", parts[2])
		}
	} else if len(parts) > 3 {
		return fmt.Errorf("EtherNet/IP: 标签层级过深 %q", tag)
	}
	return nil
}

// NormalizeEthernetIPDataType 归一化 EtherNet/IP 数据类型别名（DINT→int32 等）
func NormalizeEthernetIPDataType(dataType string) (string, error) {
	typeName, _, _, err := protoRealDataType(cfgEthernetIP, dataType)
	if err != nil {
		return "", err
	}
	return typeName, nil
}

// NormalizeAndValidateEthernetIPModel 归一化并校验单个 EtherNet/IP 点位
func NormalizeAndValidateEthernetIPModel(ethernetipDevicesDataModel *EthernetipDevicesDataModel) error {
	if ethernetipDevicesDataModel == nil {
		return errors.New("EtherNet/IP: 点位为空")
	}
	ethernetipDevicesDataModel.TagName = strings.TrimSpace(ethernetipDevicesDataModel.TagName)
	if err := validateEthernetIPBitTag(ethernetipDevicesDataModel.TagName); err != nil {
		return err
	}
	modelName, _, _, err := protoRealDataType(cfgEthernetIP, ethernetipDevicesDataModel.Type)
	if err != nil {
		return err
	}
	ethernetipDevicesDataModel.Type = modelName
	if err := validateEthernetIPConversion(ethernetipDevicesDataModel.ConversionExpression); err != nil {
		return err
	}
	protoEnsureUUID(ethernetipDevicesDataModel)
	protoTrimName(ethernetipDevicesDataModel)
	return nil
}

// NormalizeAndValidateEthernetIPDataModel 批量归一化并校验 EtherNet/IP 点表
func NormalizeAndValidateEthernetIPDataModel(ethernetipDevicesDataModelList []*EthernetipDevicesDataModel) error {
	if len(ethernetipDevicesDataModelList) == 0 {
		return errors.New("EtherNet/IP: 数据模型无点位")
	}
	seen := map[string]bool{}
	for i, modelValue := range ethernetipDevicesDataModelList {
		if err := NormalizeAndValidateEthernetIPModel(modelValue); err != nil {
			return fmt.Errorf("第 %d 项: %w", i+1, err)
		}
		if seen[modelValue.TagName] {
			return fmt.Errorf("EtherNet/IP: 标签名重复 %q", modelValue.TagName)
		}
		seen[modelValue.TagName] = true
	}
	return nil
}

// NormalizeAndValidateFinsModel 归一化并校验单个 Fins 点位
func NormalizeAndValidateFinsModel(finsDevicesDataModel *FinsDevicesDataModel) error {
	if err := normalizeFinsData(finsDevicesDataModel); err != nil {
		return err
	}
	if _, err := finsPointWordCount(finsDevicesDataModel.Type, finsDevicesDataModel.StringMaxLength, finsDevicesDataModel.IsHaveUnsigned); err != nil {
		return err
	}
	return nil
}

// NormalizeAndValidateFinsDataModel 批量归一化并校验 Fins 点表
func NormalizeAndValidateFinsDataModel(finsDevicesDataModelList []*FinsDevicesDataModel) error {
	if len(finsDevicesDataModelList) == 0 {
		return errors.New("Fins: 数据模型无点位")
	}
	for i, modelValue := range finsDevicesDataModelList {
		if err := NormalizeAndValidateFinsModel(modelValue); err != nil {
			return fmt.Errorf("第 %d 项: %w", i+1, err)
		}
	}
	return nil
}

// NormalizeAndValidateCOMLIModel 归一化并校验单个 COMLI 点位
func NormalizeAndValidateCOMLIModel(comliDevicesDataModel *ComliDevicesDataModel) error {
	return normalizeCOMLIModel(comliDevicesDataModel)
}

// NormalizeAndValidateCOMLIDataModel 批量归一化并校验 COMLI 点表
func NormalizeAndValidateCOMLIDataModel(comliDevicesDataModelList []*ComliDevicesDataModel) error {
	if len(comliDevicesDataModelList) == 0 {
		return errors.New("COMLI: 数据模型无点位")
	}
	for i, modelValue := range comliDevicesDataModelList {
		if err := NormalizeAndValidateCOMLIModel(modelValue); err != nil {
			return fmt.Errorf("第 %d 项: %w", i+1, err)
		}
	}
	return nil
}

// ==================== 实时数据（DeviceRealData）构造与更新 ====================

// protoGenericPoint 各协议点表归一化后的通用点描述符（协议无关的采集内核视图）
type protoGenericPoint struct {
	Uuid                 string
	ModelDataUuid        string
	Muid                 string
	Name                 string
	Address              string // 归一化后的寻址串（寄存器号/DB 偏移/OID/topic 等）
	Bit                  int
	Type                 int
	Auth                 int
	WordCount            int
	Endian               string
	DataUnit             string
	ConversionExpression string
	IsAlarm              int
	AlarmLevel           int
	AlarmMessage         string
	AlarmClearMessage    string
	IsRecord             int
	RecordType           int
	RecordInterval       int
	RecordDataCharge     string
}

// newDeviceRealData 由通用点描述符 + 设备信息装配实时数据行（value 置零值）
func newDeviceRealData(protoGenericPoint2 protoGenericPoint, dev *DevicesModel) *DeviceRealData {
	projectUuid, deviceUuid := "", ""
	deviceName := ""
	if dev != nil {
		projectUuid = dev.ProjectUuid
		deviceUuid = dev.Uuid
		deviceName = dev.Name
	}
	return &DeviceRealData{
		Name:                 protoGenericPoint2.Name,
		DeviceName:           deviceName,
		Uuid:                 protoGenericPoint2.Uuid,
		ProjectUuid:          projectUuid,
		Auth:                 protoGenericPoint2.Auth,
		Type:                 protoGenericPoint2.Type,
		Value:                "0",
		Muid:                 protoGenericPoint2.Muid,
		ModelDataUuid:        protoGenericPoint2.ModelDataUuid,
		ConversionExpression: protoGenericPoint2.ConversionExpression,
		DeviceUuid:           deviceUuid,
		DeviceType:           devTypeCode(dev),
		DataUnit:             protoGenericPoint2.DataUnit,
		IsAlarm:              protoGenericPoint2.IsAlarm,
		AlarmLevel:           protoGenericPoint2.AlarmLevel,
		AlarmMessage:         protoGenericPoint2.AlarmMessage,
		AlarmClearMessage:    protoGenericPoint2.AlarmClearMessage,
		IsRecord:             protoGenericPoint2.IsRecord,
		RecordType:           protoGenericPoint2.RecordType,
		RecordInterval:       protoGenericPoint2.RecordInterval,
		RecordDataCharge:     protoGenericPoint2.RecordDataCharge,
		AlarmShield:          0,
	}
}

// devTypeCode 设备类型编码（devices_model.type 为空时按 1 处理）
func devTypeCode(dev *DevicesModel) int {
	if dev == nil {
		return 1
	}
	if numberValue, ok := protoColumnInt(dev, "type"); ok {
		return numberValue
	}
	return 1
}

// protoRealDataValue 数据类型对应的零值字符串
func protoRealDataValue(code int) string {
	switch code {
	case realTypeBool:
		return "0"
	case realTypeString:
		return ""
	case realTypeDouble:
		return "0.0"
	case realTypeFloat:
		return "0.0"
	}
	return "0"
}

// comliGenericPoint COMLI 点位 → 通用点描述符（站.区.地址 组成三段寻址）
func comliGenericPoint(comliDevicesDataModel *ComliDevicesDataModel) (*protoGenericPoint, error) {
	if comliDevicesDataModel == nil {
		return nil, errors.New("COMLI: 点位为空")
	}
	code, ok := protoTypeCode(comliDevicesDataModel.Type)
	if !ok {
		return nil, fmt.Errorf("COMLI: 未知数据类型 %q", comliDevicesDataModel.Type)
	}
	words, err := comliRegisterCount(comliDevicesDataModel.Type, comliDevicesDataModel.StringLength)
	if err != nil {
		return nil, err
	}
	return &protoGenericPoint{
		Uuid:                 comliDevicesDataModel.Uuid,
		ModelDataUuid:        comliDevicesDataModel.Uuid,
		Muid:                 comliDevicesDataModel.Muid,
		Name:                 comliDevicesDataModel.Name,
		Address:              strconv.Itoa(comliDevicesDataModel.Station) + "." + strconv.Itoa(comliDevicesDataModel.Area) + "." + strconv.Itoa(comliDevicesDataModel.Address),
		Bit:                  comliDevicesDataModel.Bit,
		Type:                 code,
		WordCount:            words,
		Endian:               comliDevicesDataModel.Endian,
		DataUnit:             comliDevicesDataModel.DataUnit,
		ConversionExpression: comliDevicesDataModel.ConversionExpression,
		IsAlarm:              comliDevicesDataModel.IsAlarm,
		AlarmLevel:           comliDevicesDataModel.AlarmLevel,
		AlarmMessage:         comliDevicesDataModel.AlarmMessage,
		AlarmClearMessage:    comliDevicesDataModel.AlarmClearMessage,
		IsRecord:             comliDevicesDataModel.IsRecord,
		RecordType:           comliDevicesDataModel.RecordType,
		RecordInterval:       comliDevicesDataModel.RecordInterval,
		RecordDataCharge:     comliDevicesDataModel.RecordDataCharge,
	}, nil
}

// comliPointUpdates 将 COMLI 点表批量转成通用点描述符列表（采集调度输入）
func comliPointUpdates(comliDevicesDataModelList []*ComliDevicesDataModel) ([]*protoGenericPoint, error) {
	out := make([]*protoGenericPoint, 0, len(comliDevicesDataModelList))
	for _, updatesValue := range comliDevicesDataModelList {
		if updatesValue == nil {
			continue
		}
		numberValue, err := comliGenericPoint(updatesValue)
		if err != nil {
			return nil, err
		}
		out = append(out, numberValue)
	}
	if len(out) == 0 {
		return nil, errors.New("COMLI: 点表为空")
	}
	return out, nil
}

// comliRealDataUpdates 将 COMLI 点表装配为实时数据行（用于设备接入时初始化）
func comliRealDataUpdates(comliDevicesDataModelList []*ComliDevicesDataModel, dev *DevicesModel) []*DeviceRealData {
	updatesRows := make([]*DeviceRealData, 0, len(comliDevicesDataModelList))
	for _, updatesValue := range comliDevicesDataModelList {
		if updatesValue == nil {
			continue
		}
		numberValue, err := comliGenericPoint(updatesValue)
		if err != nil {
			continue
		}
		numberValue.Auth = protoAuthCode(updatesValue.Auth)
		currentUpdatesValue := newDeviceRealData(*numberValue, dev)
		currentUpdatesValue.Value = protoRealDataValue(numberValue.Type)
		currentUpdatesValue.OID = numberValue.Address
		updatesRows = append(updatesRows, currentUpdatesValue)
	}
	return updatesRows
}

// newCOMLIRealData 为单个 COMLI 点位构造实时数据行
func newCOMLIRealData(comliDevicesDataModel *ComliDevicesDataModel, dev *DevicesModel) (*DeviceRealData, error) {
	if comliDevicesDataModel == nil {
		return nil, errors.New("COMLI: 点位为空")
	}
	numberValue, err := comliGenericPoint(comliDevicesDataModel)
	if err != nil {
		return nil, err
	}
	numberValue.Auth = protoAuthCode(comliDevicesDataModel.Auth)
	realValue := newDeviceRealData(*numberValue, dev)
	realValue.Value = protoRealDataValue(numberValue.Type)
	realValue.OID = numberValue.Address
	return realValue, nil
}

// finsPointUpdates 将 Fins 点表批量转成通用点描述符（区+字地址，EM 区带体号）
func finsPointUpdates(finsDevicesDataModelList []*FinsDevicesDataModel) ([]*protoGenericPoint, error) {
	out := make([]*protoGenericPoint, 0, len(finsDevicesDataModelList))
	for _, updatesValue := range finsDevicesDataModelList {
		if updatesValue == nil {
			continue
		}
		numberValue, err := finsGenericPoint(updatesValue)
		if err != nil {
			return nil, err
		}
		out = append(out, numberValue)
	}
	if len(out) == 0 {
		return nil, errors.New("Fins: 点表为空")
	}
	return out, nil
}

// finsGenericPoint Fins 点位 → 通用点描述符
func finsGenericPoint(finsDevicesDataModel *FinsDevicesDataModel) (*protoGenericPoint, error) {
	if finsDevicesDataModel == nil {
		return nil, errors.New("Fins: 点位为空")
	}
	code, ok := protoTypeCode(finsDevicesDataModel.Type)
	if !ok {
		return nil, fmt.Errorf("Fins: 未知数据类型 %q", finsDevicesDataModel.Type)
	}
	if err := validateFinsData(finsDevicesDataModel); err != nil {
		return nil, err
	}
	words, err := finsPointWordCount(finsDevicesDataModel.Type, finsDevicesDataModel.StringMaxLength, finsDevicesDataModel.IsHaveUnsigned)
	if err != nil {
		return nil, err
	}
	addr := finsDevicesDataModel.Area + "." + strconv.Itoa(finsDevicesDataModel.Address)
	if strings.EqualFold(finsDevicesDataModel.Area, "EM") {
		addr = "EM" + strconv.Itoa(finsDevicesDataModel.EmBank) + "." + strconv.Itoa(finsDevicesDataModel.Address)
	}
	return &protoGenericPoint{
		Uuid:                 finsDevicesDataModel.Uuid,
		ModelDataUuid:        finsDevicesDataModel.Uuid,
		Muid:                 finsDevicesDataModel.Muid,
		Name:                 finsDevicesDataModel.Name,
		Address:              addr,
		Bit:                  finsDevicesDataModel.Bit,
		Type:                 code,
		WordCount:            words,
		Endian:               finsDevicesDataModel.WordOrder + "/" + finsDevicesDataModel.BytePosition,
		DataUnit:             finsDevicesDataModel.DataUnit,
		ConversionExpression: finsDevicesDataModel.ConversionExpression,
		IsAlarm:              finsDevicesDataModel.IsAlarm,
		AlarmLevel:           finsDevicesDataModel.AlarmLevel,
		AlarmMessage:         finsDevicesDataModel.AlarmMessage,
		AlarmClearMessage:    finsDevicesDataModel.AlarmClearMessage,
		IsRecord:             finsDevicesDataModel.IsRecord,
		RecordType:           finsDevicesDataModel.RecordType,
		RecordInterval:       finsDevicesDataModel.RecordInterval,
		RecordDataCharge:     finsDevicesDataModel.RecordDataCharge,
	}, nil
}

// finsRealDataUpdates 将 Fins 点表装配为实时数据行
func finsRealDataUpdates(finsDevicesDataModelList []*FinsDevicesDataModel, dev *DevicesModel) []*DeviceRealData {
	return protoRealDataRows(finsDevicesDataModelList, func(finsDevicesDataModel *FinsDevicesDataModel) (*protoGenericPoint, error) {
		numberValue, err := finsGenericPoint(finsDevicesDataModel)
		if err == nil {
			numberValue.Auth = protoAuthCode(finsDevicesDataModel.Auth)
		}
		return numberValue, err
	}, dev)
}

// protoDeviceByUuid 按 uuid 查询设备（不依赖 crud 层导出符号）
func protoDeviceByUuid(uuid string) (*DevicesModel, error) {
	var devicesModel DevicesModel
	err := ensureDB().Where("uuid = ?", uuid).First(&devicesModel).Error
	return &devicesModel, err
}

// protoRealDataRows 通用装配器：点表 → 实时数据行
func protoRealDataRows[genericType any](tList []*genericType, conv func(*genericType) (*protoGenericPoint, error), dev *DevicesModel) []*DeviceRealData {
	realRows := make([]*DeviceRealData, 0, len(tList))
	for _, realValue := range tList {
		if realValue == nil {
			continue
		}
		currentRealValue, err := conv(realValue)
		if err != nil || currentRealValue == nil {
			continue
		}
		previousRealValue := newDeviceRealData(*currentRealValue, dev)
		previousRealValue.Value = protoRealDataValue(currentRealValue.Type)
		previousRealValue.OID = currentRealValue.Address
		realRows = append(realRows, previousRealValue)
	}
	return realRows
}

// ensureFinsRealData 为 Fins 点表补齐缺失的实时数据行（幂等）
func ensureFinsRealData(deviceUuid string, finsDevicesDataModelList []*FinsDevicesDataModel) (int, error) {
	dev, err := protoDeviceByUuid(deviceUuid)
	if err != nil {
		return 0, err
	}
	realRows := finsRealDataUpdates(finsDevicesDataModelList, dev)
	inserted := 0
	db := ensureDB()
	for _, realValue := range realRows {
		var count int64
		if err := db.Model(&DeviceRealData{}).Where("model_data_uuid = ?", realValue.ModelDataUuid).Count(&count).Error; err != nil {
			return inserted, err
		}
		if count > 0 {
			continue
		}
		if err := db.Create(realValue).Error; err != nil {
			return inserted, err
		}
		inserted++
	}
	return inserted, nil
}

// updateFinsPoint 更新单条 Fins 实时数据的采集结果（值与报警态）
func updateFinsPoint(modelDataUuid, textValue string) error {
	if textValue == "" {
		return errors.New("Fins: 值为空")
	}
	return ensureDB().Model(&DeviceRealData{}).
		Where("model_data_uuid = ?", modelDataUuid).
		Update("value", textValue).Error
}

// finsDataReferenced 判断 Fins 点表 uuid 是否被实时数据引用
func finsDataReferenced(uuid string) (bool, error) {
	var count int64
	err := ensureDB().Model(&DeviceRealData{}).Where("model_data_uuid = ?", uuid).Count(&count).Error
	return count > 0, err
}

// finsStructuredDataReferenced 判断 Fins 结构化（字符串）点位是否被实时数据引用，
// 用于限制修改 string_max_length 造成缓冲区错位
func finsStructuredDataReferenced(uuid string, maxLength int) (bool, error) {
	var deviceRealData DeviceRealData
	err := ensureDB().Where("model_data_uuid = ?", uuid).First(&deviceRealData).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return false, nil
		}
		return false, err
	}
	if deviceRealData.Type != realTypeString {
		return false, nil
	}
	return maxLength > 0, nil
}

// ==================== EtherNet/IP / SL651 / Modbus / IEC 实时数据 ====================

// ethernetIPGenericPoint EtherNet/IP 标签 → 通用点描述符（CIP 标签即地址，无数值偏移）
func ethernetIPGenericPoint(ethernetipDevicesDataModel *EthernetipDevicesDataModel) (*protoGenericPoint, error) {
	if ethernetipDevicesDataModel == nil {
		return nil, errors.New("EtherNet/IP: 点位为空")
	}
	code, ok := protoTypeCode(ethernetipDevicesDataModel.Type)
	if !ok {
		return nil, fmt.Errorf("EtherNet/IP: 未知数据类型 %q", ethernetipDevicesDataModel.Type)
	}
	if err := validateEthernetIPBitTag(ethernetipDevicesDataModel.TagName); err != nil {
		return nil, err
	}
	width := realDataTypeWidth(code)
	words := 1
	if code != realTypeBool && code != realTypeString && width > 16 {
		words = width / 16
	}
	return &protoGenericPoint{
		Uuid:                 ethernetipDevicesDataModel.Uuid,
		ModelDataUuid:        ethernetipDevicesDataModel.Uuid,
		Muid:                 ethernetipDevicesDataModel.Muid,
		Name:                 ethernetipDevicesDataModel.Name,
		Address:              strings.TrimSpace(ethernetipDevicesDataModel.TagName),
		Type:                 code,
		WordCount:            words,
		DataUnit:             ethernetipDevicesDataModel.DataUnit,
		ConversionExpression: ethernetipDevicesDataModel.ConversionExpression,
		IsAlarm:              ethernetipDevicesDataModel.IsAlarm,
		AlarmLevel:           ethernetipDevicesDataModel.AlarmLevel,
		AlarmMessage:         ethernetipDevicesDataModel.AlarmMessage,
		AlarmClearMessage:    ethernetipDevicesDataModel.AlarmClearMessage,
		IsRecord:             ethernetipDevicesDataModel.IsRecord,
		RecordType:           ethernetipDevicesDataModel.RecordType,
		RecordInterval:       ethernetipDevicesDataModel.RecordInterval,
		RecordDataCharge:     ethernetipDevicesDataModel.RecordDataCharge,
	}, nil
}

// ethernetIPPointUpdates 批量转换 EtherNet/IP 点表为通用点描述符
func ethernetIPPointUpdates(ethernetipDevicesDataModelList []*EthernetipDevicesDataModel) ([]*protoGenericPoint, error) {
	out := make([]*protoGenericPoint, 0, len(ethernetipDevicesDataModelList))
	for _, updatesValue := range ethernetipDevicesDataModelList {
		if updatesValue == nil {
			continue
		}
		numberValue, err := ethernetIPGenericPoint(updatesValue)
		if err != nil {
			return nil, err
		}
		out = append(out, numberValue)
	}
	if len(out) == 0 {
		return nil, errors.New("EtherNet/IP: 点表为空")
	}
	return out, nil
}

// ethernetIPRealDataUpdates EtherNet/IP 点表 → 实时数据行
func ethernetIPRealDataUpdates(ethernetipDevicesDataModelList []*EthernetipDevicesDataModel, dev *DevicesModel) []*DeviceRealData {
	return protoRealDataRows(ethernetipDevicesDataModelList, func(ethernetipDevicesDataModel *EthernetipDevicesDataModel) (*protoGenericPoint, error) {
		numberValue, err := ethernetIPGenericPoint(ethernetipDevicesDataModel)
		if err == nil {
			numberValue.Auth = protoAuthCode(ethernetipDevicesDataModel.Auth)
		}
		return numberValue, err
	}, dev)
}

// newEthernetIPRealData 为单个 EtherNet/IP 点位构造实时数据行
func newEthernetIPRealData(ethernetipDevicesDataModel *EthernetipDevicesDataModel, dev *DevicesModel) (*DeviceRealData, error) {
	numberValue, err := ethernetIPGenericPoint(ethernetipDevicesDataModel)
	if err != nil {
		return nil, err
	}
	numberValue.Auth = protoAuthCode(ethernetipDevicesDataModel.Auth)
	realValue := newDeviceRealData(*numberValue, dev)
	realValue.Value = protoRealDataValue(numberValue.Type)
	realValue.OID = numberValue.Address
	return realValue, nil
}

// newFinsRealData 为单个 Fins 点位构造实时数据行
func newFinsRealData(finsDevicesDataModel *FinsDevicesDataModel, dev *DevicesModel) (*DeviceRealData, error) {
	numberValue, err := finsGenericPoint(finsDevicesDataModel)
	if err != nil {
		return nil, err
	}
	numberValue.Auth = protoAuthCode(finsDevicesDataModel.Auth)
	realValue := newDeviceRealData(*numberValue, dev)
	realValue.Value = protoRealDataValue(numberValue.Type)
	realValue.OID = numberValue.Address
	return realValue, nil
}

// newSL651RealData 为单个 SL651 点位构造实时数据行（标识裁剪后的地址）
func newSL651RealData(sl651DevicesDataModel *Sl651DevicesDataModel, dev *DevicesModel) (*DeviceRealData, error) {
	realID, err := sl651TrimPoint(sl651DevicesDataModel.Identifier, sl651DevicesDataModel.DataBytes)
	if err != nil {
		return nil, err
	}
	code, ok := protoTypeCode(sl651DataTypeHint(sl651DevicesDataModel.Decimals))
	if !ok {
		return nil, fmt.Errorf("SL651: 无法推导数据类型 %q", sl651DataTypeHint(sl651DevicesDataModel.Decimals))
	}
	protoGenericPoint2 := protoGenericPoint{
		Uuid:                 sl651DevicesDataModel.Uuid,
		ModelDataUuid:        sl651DevicesDataModel.Uuid,
		Muid:                 sl651DevicesDataModel.Muid,
		Name:                 sl651DevicesDataModel.Name,
		Address:              realID,
		Type:                 code,
		WordCount:            (sl651DevicesDataModel.DataBytes*8 + 15) / 16,
		DataUnit:             sl651DevicesDataModel.DataUnit,
		ConversionExpression: sl651DevicesDataModel.ConversionExpression,
		IsAlarm:              sl651DevicesDataModel.IsAlarm,
		AlarmLevel:           sl651DevicesDataModel.AlarmLevel,
		AlarmMessage:         sl651DevicesDataModel.AlarmMessage,
		AlarmClearMessage:    sl651DevicesDataModel.AlarmClearMessage,
		IsRecord:             sl651DevicesDataModel.IsRecord,
		RecordType:           sl651DevicesDataModel.RecordType,
		RecordInterval:       sl651DevicesDataModel.RecordInterval,
		RecordDataCharge:     sl651DevicesDataModel.RecordDataCharge,
	}
	protoGenericPoint2.Auth = protoAuthCode(sl651DevicesDataModel.Auth)
	realValue := newDeviceRealData(protoGenericPoint2, dev)
	realValue.Value = protoRealDataValue(protoGenericPoint2.Type)
	realValue.OID = realID
	return realValue, nil
}

// sl651DataTypeHint 由小数位数推导 SL651 数据类型名（0 位小数按整型，否则双精度）
func sl651DataTypeHint(decimals int) string {
	if decimals <= 0 {
		return "uint32"
	}
	return "float64"
}

// sl651TrimPoint 裁剪 SL651 数据标识：规约 YC/YX 标识为 4 字节（8 个十六进制字符），
// 超长时截去高位多余字符，不足则左补 0，保证报文数据标识定长。
func sl651TrimPoint(identifier string, dataBytes int) (string, error) {
	pointID := protoNormalizeHexID(identifier)
	if pointID == "" {
		return "", errors.New("SL651: 数据标识不能为空")
	}
	if !protoIsHex(pointID) {
		return "", fmt.Errorf("SL651: 数据标识含非十六进制字符 %q", identifier)
	}
	pointValue := dataBytes * 2
	if pointValue <= 0 {
		pointValue = 8
	}
	if len(pointID) > pointValue {
		pointID = pointID[len(pointID)-pointValue:]
	}
	for len(pointID) < pointValue {
		pointID = "0" + pointID
	}
	return strings.ToUpper(pointID), nil
}

// sl651TrimModel 批量裁剪 SL651 点表标识，并检测裁剪后重复
func sl651TrimModel(sl651DevicesDataModelList []*Sl651DevicesDataModel) error {
	if len(sl651DevicesDataModelList) == 0 {
		return errors.New("SL651: 数据模型无点位")
	}
	seen := map[string]bool{}
	for i, modelValue := range sl651DevicesDataModelList {
		if modelValue == nil {
			return fmt.Errorf("SL651: 第 %d 项为空", i+1)
		}
		modelID, err := sl651TrimPoint(modelValue.Identifier, modelValue.DataBytes)
		if err != nil {
			return fmt.Errorf("第 %d 项: %w", i+1, err)
		}
		if seen[modelID] {
			return fmt.Errorf("SL651: 裁剪后数据标识重复 %q", modelID)
		}
		seen[modelID] = true
		modelValue.Identifier = modelID
		if modelValue.DataBytes <= 0 || modelValue.DataBytes > 8 {
			return fmt.Errorf("SL651: data_bytes 越界 %d（合法 1..8）", modelValue.DataBytes)
		}
		if modelValue.Decimals < 0 || modelValue.Decimals > 6 {
			return fmt.Errorf("SL651: decimals 越界 %d（合法 0..6）", modelValue.Decimals)
		}
		protoEnsureUUID(modelValue)
		protoTrimName(modelValue)
	}
	return nil
}

// modbusPointUpdates 将 Modbus 点表转成通用点描述符：
// 地址 = 寄存器组起始 + 偏移，功能码决定只读/可写
func modbusPointUpdates(modbusDevicesDataModelList []*ModbusDevicesDataModel, group *ModbusDevicesRegisterGroup) ([]*protoGenericPoint, error) {
	if group == nil {
		return nil, errors.New("Modbus: 寄存器组为空")
	}
	start, _, err := modbusRegisterSpan(group.RegisterStart, group.RegisterCount)
	if err != nil {
		return nil, err
	}
	out := make([]*protoGenericPoint, 0, len(modbusDevicesDataModelList))
	for _, updatesValue := range modbusDevicesDataModelList {
		if updatesValue == nil {
			continue
		}
		code, ok := protoTypeCode(updatesValue.Type)
		if !ok {
			return nil, fmt.Errorf("Modbus: 未知数据类型 %q", updatesValue.Type)
		}
		words, err := modbusRegisterCount(updatesValue.Type)
		if err != nil {
			return nil, err
		}
		addr, end, err := modbusRegisterSpan(start, strconv.Itoa(words))
		if err != nil {
			return nil, err
		}
		if updatesValue.RegisterAddress < addr || updatesValue.RegisterAddress > end {
			return nil, fmt.Errorf("Modbus: 点位 %q 寄存器地址 %d 越出寄存器组 [%d,%d]", updatesValue.Name, updatesValue.RegisterAddress, addr, end)
		}
		order, ok := protoNormalizeByteOrder(updatesValue.ByteOrder)
		if !ok {
			return nil, fmt.Errorf("Modbus: 非法字节序 %q", updatesValue.ByteOrder)
		}
		protoGenericPoint2 := protoGenericPoint{
			Uuid:                 updatesValue.Uuid,
			ModelDataUuid:        updatesValue.Uuid,
			Muid:                 updatesValue.Muid,
			Name:                 updatesValue.Name,
			Address:              strconv.Itoa(updatesValue.RegisterAddress),
			Type:                 code,
			WordCount:            words,
			Endian:               order,
			DataUnit:             updatesValue.DataUnit,
			ConversionExpression: updatesValue.ConversionExpression,
			IsAlarm:              updatesValue.IsAlarm,
			AlarmLevel:           updatesValue.AlarmLevel,
			AlarmMessage:         updatesValue.AlarmMessage,
			AlarmClearMessage:    updatesValue.AlarmClearMessage,
			IsRecord:             updatesValue.IsRecord,
			RecordType:           updatesValue.RecordType,
			RecordInterval:       updatesValue.RecordInterval,
			RecordDataCharge:     updatesValue.RecordDataCharge,
		}
		protoGenericPoint2.Auth = protoAuthCode(updatesValue.Auth)
		out = append(out, &protoGenericPoint2)
	}
	if len(out) == 0 {
		return nil, errors.New("Modbus: 点表为空")
	}
	return out, nil
}

// iec104PointAddress 组装 IEC104 点地址：公共地址（data_category）<< 16 | 信息体地址（data_point），
// ASDU 类型标识由 data_category 的高字节决定
func iec104PointAddress(dataCategory, dataPoint int) (uint32, byte, error) {
	if dataCategory < 0 || dataCategory > 0xFFFF {
		return 0, 0, fmt.Errorf("IEC104: 公共地址越界 %d", dataCategory)
	}
	if dataPoint < 0 || dataPoint > 0xFFFF {
		return 0, 0, fmt.Errorf("IEC104: 信息体地址越界 %d", dataPoint)
	}
	typ := byte(dataCategory >> 8)
	switch typ {
	case 1, 9, 11, 13, 30, 36, 45, 46, 50, 100, 101, 103:
	default:
		return 0, 0, fmt.Errorf("IEC104: 不支持的 ASDU 类型标识 %d", typ)
	}
	return uint32(dataCategory&0xFF)<<16 | uint32(dataPoint), typ, nil
}

// iec104Quality 由品质描述词 qds 判断测点是否有效（bit0=IV 测试位需为 0，bit6=NT 非当前值需为 0）
func iec104Quality(qds byte) bool {
	return qds&0x01 == 0 && qds&0x40 == 0
}

// iec61850NodePath 组装 IEC61850 三层命名：LD/LN.DO（如 LD0/PTQV1.Pos）
func iec61850NodePath(ld, ln, do string) (string, error) {
	ld, ln, do = strings.TrimSpace(ld), strings.TrimSpace(ln), strings.TrimSpace(do)
	if ld == "" || ln == "" || do == "" {
		return "", errors.New("IEC61850: LD/LN/DO 均不能为空")
	}
	for _, pathPath := range []string{ld, ln, do} {
		if strings.ContainsAny(pathPath, "/.") {
			return "", fmt.Errorf("IEC61850: 层级名含非法分隔符 %q", pathPath)
		}
	}
	return ld + "/" + ln + "." + do, nil
}

// ==================== Modbus 点位 / 寄存器组 / 数据推送 ====================

// ModbusModelAdd 新增 Modbus 数据点位（校验寄存器地址落在寄存器组区间内）
func ModbusModelAdd(modbusDevicesDataModel *ModbusDevicesDataModel) error {
	if modbusDevicesDataModel == nil {
		return errors.New("Modbus: 点位为空")
	}
	if err := protoPointNormalize(cfgModbus, modbusDevicesDataModel); err != nil {
		return err
	}
	if modbusDevicesDataModel.RegisterAddress < 0 || modbusDevicesDataModel.RegisterAddress > 65535 {
		return fmt.Errorf("Modbus: 寄存器地址越界 %d", modbusDevicesDataModel.RegisterAddress)
	}
	_, _, err := modbusRegisterSpan(modbusDevicesDataModel.RegisterAddress, "1")
	if err != nil {
		return err
	}
	return ensureDB().Create(modbusDevicesDataModel).Error
}

// ModbusModelUpdate 更新 Modbus 数据点位
func ModbusModelUpdate(modbusDevicesDataModel *ModbusDevicesDataModel) error {
	return protoRowEdit(modbusDevicesDataModel.ID, modbusDevicesDataModel, cfgModbus)
}

// ModbusModelDel 按主键删除 Modbus 数据点位（级联清理实时数据）
func ModbusModelDel(recordID interface{}) error { return protoRowDel[ModbusDevicesDataModel](recordID) }

// ModBusModelList 分页查询 Modbus 数据点位（兼容大小写历史命名）
func ModBusModelList(page, size int, muid, keyword string) ([]*ModbusDevicesDataModel, int64, error) {
	return protoMuidList[ModbusDevicesDataModel](page, size, muid, keyword)
}

// ModbusRegisterAdd 新增 Modbus 寄存器组（function: 1 线圈 / 2 离散输入 / 3 输入寄存器 / 4 保持寄存器）
func ModbusRegisterAdd(modbusDevicesRegisterGroup *ModbusDevicesRegisterGroup) error {
	if modbusDevicesRegisterGroup == nil {
		return errors.New("Modbus: 寄存器组为空")
	}
	if modbusDevicesRegisterGroup.Function < 1 || modbusDevicesRegisterGroup.Function > 4 {
		return fmt.Errorf("Modbus: 非法功能码 %d（合法 1..4）", modbusDevicesRegisterGroup.Function)
	}
	if modbusDevicesRegisterGroup.RegisterStart < 0 || modbusDevicesRegisterGroup.RegisterStart > 65535 {
		return fmt.Errorf("Modbus: 寄存器起始地址越界 %d", modbusDevicesRegisterGroup.RegisterStart)
	}
	_, end, err := modbusRegisterSpan(modbusDevicesRegisterGroup.RegisterStart, modbusDevicesRegisterGroup.RegisterCount)
	if err != nil {
		return err
	}
	if end > 65535 {
		return fmt.Errorf("Modbus: 寄存器组末尾地址越界 %d", end)
	}
	protoEnsureUUID(modbusDevicesRegisterGroup)
	protoTrimName(modbusDevicesRegisterGroup)
	return ensureDB().Create(modbusDevicesRegisterGroup).Error
}

// ModbusRegisterEdit 更新 Modbus 寄存器组（区间变化时校验既有点位不越界）
func ModbusRegisterEdit(modbusDevicesRegisterGroup *ModbusDevicesRegisterGroup) error {
	if modbusDevicesRegisterGroup == nil {
		return errors.New("Modbus: 寄存器组为空")
	}
	if err := ModbusRegisterAdd(modbusDevicesRegisterGroup); err != nil {
		return err
	}
	return ensureDB().Save(modbusDevicesRegisterGroup).Error
}

// ModbusRegisterDel 删除 Modbus 寄存器组；组内仍有点位时拒绝，避免悬空引用
func ModbusRegisterDel(recordID interface{}) error {
	var modbusDevicesRegisterGroup ModbusDevicesRegisterGroup
	db := ensureDB()
	if err := db.Where("id = ?", recordID).First(&modbusDevicesRegisterGroup).Error; err != nil {
		return err
	}
	var count int64
	if err := db.Model(&ModbusDevicesDataModel{}).Where("register_group_uuid = ?", modbusDevicesRegisterGroup.Uuid).Count(&count).Error; err != nil {
		return err
	}
	if count > 0 {
		return fmt.Errorf("Modbus: 寄存器组 %s 下仍有 %d 个点位", modbusDevicesRegisterGroup.Uuid, count)
	}
	return db.Delete(&modbusDevicesRegisterGroup).Error
}

// ModbusRegisterList 分页查询 Modbus 寄存器组
